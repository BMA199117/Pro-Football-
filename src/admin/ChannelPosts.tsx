// Admin panel → Telegram bot → "Kanalga rejali postlar": posts written ahead that the server
// publishes to the Telegram channel at the chosen time (supabase/telegram-posts.sql, functions/api/tg/cron.js).
import { useEffect, useState } from 'react'
import { supabase } from '../sync'
import { when, ago } from './api'

export interface TgPost {
  id: number
  text: string
  media_url: string | null
  media_type: 'photo' | 'video' | null
  button: boolean
  send_at: string
  status: 'scheduled' | 'sending' | 'sent' | 'failed'
  sent_at: string | null
  message_id: number | null
  error: string | null
  approved: boolean
  review_sent_at: string | null
  // supabase/instagram.sql (absent until it is run)
  ig?: boolean
  ig_media?: string[] | null
  ig_status?: 'pending' | 'creating' | 'processing' | 'publishing' | 'sent' | 'failed' | 'skipped' | null
  ig_error?: string | null
  ig_permalink?: string | null
}
interface IgStatus { missing?: string[]; redirect?: string; account?: { username: string; expires_at: string; error: string | null } | null; error?: string }
interface Channel { chat_id: number; title: string; username: string | null }
interface PostsStatus { channel?: Channel | null; reviewer?: { name: string } | null; lastRun?: string | null; tableMissing?: boolean; error?: string }
type Msg = { text: string; err?: boolean } | null
type Call = <T>(body: Record<string, unknown>) => Promise<T>

const CAPTION = 1024
const PHOTO_MB = 5 // Telegram takes photos up to 5 MB by link
const VIDEO_MB = 20 // and other files up to 20 MB

const pad = (n: number) => String(n).padStart(2, '0')
/** Date → value for <input type="datetime-local"> in the device's time zone. */
const toInput = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
function tomorrowEvening() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  d.setHours(19, 0, 0, 0)
  return d
}
const firstLine = (t: string) => (t.split('\n').find((l) => l.trim()) || '').replace(/\*\*/g, '').slice(0, 90)

async function upload(file: File): Promise<{ url?: string; type?: 'photo' | 'video'; error?: string }> {
  if (!supabase) return { error: 'Server ulanmagan.' }
  const type = file.type.startsWith('video/') ? 'video' : file.type.startsWith('image/') ? 'photo' : null
  if (!type) return { error: 'Rasm (JPG, PNG, WEBP) yoki video (MP4) tanlang.' }
  const max = type === 'photo' ? PHOTO_MB : VIDEO_MB
  if (file.size > max * 1048576) return { error: `Fayl juda katta (${Math.round(file.size / 1048576)} MB). Telegram ${type === 'photo' ? 'rasmni' : 'videoni'} ${max} MB gacha qabul qiladi.` }
  const ext = (file.name.split('.').pop() || (type === 'photo' ? 'jpg' : 'mp4')).toLowerCase().replace(/[^a-z0-9]/g, '')
  const path = `tg/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.${ext}`
  const { error } = await supabase.storage.from('media').upload(path, file, { contentType: file.type, upsert: false })
  if (error) {
    const m = error.message.toLowerCase()
    return { error: m.includes('bucket') ? "Fayl saqlash joyi yoqilmagan: Supabase'da admin.sql ni ishga tushiring." : m.includes('mime') ? "Bu turdagi faylni yuklab bo'lmaydi. JPG, PNG, WEBP yoki MP4 tanlang." : "Yuklab bo'lmadi: " + error.message }
  }
  return { url: supabase.storage.from('media').getPublicUrl(path).data.publicUrl, type }
}

interface Draft { id: number | null; text: string; media_url: string | null; media_type: 'photo' | 'video' | null; button: boolean; at: string; ig: boolean; igMedia: boolean }
const emptyDraft = (ig = false): Draft => ({ id: null, text: '', media_url: null, media_type: null, button: true, at: toInput(tomorrowEvening()), ig, igMedia: false })

const IG_CAPTION = 2200
const IG_STATUS: Record<string, [string, string]> = {
  pending: ["Instagram: navbatda", 'badge cone'],
  creating: ["Instagram: tayyorlanmoqda", 'badge cone'],
  processing: ["Instagram: tayyorlanmoqda", 'badge cone'],
  publishing: ["Instagram: chiqarilmoqda", 'badge cone'],
  sent: ["Instagram: chiqdi", 'badge'],
  failed: ["Instagram: xato", 'badge gray'],
  skipped: ["Instagram: o'tkazildi", 'badge gray'],
}
const IG_BACK: Record<string, string> = {
  ok: "Instagram ulandi. Endi «Instagram'ga ham» belgilangan postlar kanal bilan birga Instagram'ga ham chiqadi.",
  denied: "Instagram'da ruxsat berilmadi. Qayta urinib, «Разрешить» ni bosing.",
  expired: "Ulash havolasining muddati o'tdi. «Instagram'ni ulash» ni qayta bosing.",
  not_configured: "Cloudflare'da IG_APP_ID va IG_APP_SECRET qo'yilmagan.",
  save_failed: "Instagram ulandi, lekin saqlab bo'lmadi: Supabase'ni tekshiring.",
}

const STATUS: Record<TgPost['status'], [string, string]> = {
  scheduled: ['rejada', 'badge blue'],
  sending: ['yuborilmoqda', 'badge cone'],
  sent: ['yuborildi', 'badge'],
  failed: ['xato', 'badge gray'],
}

export function ChannelPosts({ call }: { call: Call }) {
  const [st, setSt] = useState<PostsStatus | null>(null)
  const [posts, setPosts] = useState<TgPost[] | null>(null)
  const [tab, setTab] = useState<'plan' | 'sent' | 'failed'>('plan')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [chat, setChat] = useState('')
  const [msg, setMsg] = useState<Msg>(null)
  const [busy, setBusy] = useState(false)
  const [ig, setIg] = useState<IgStatus | null>(null)

  const loadPosts = async () => {
    if (!supabase) return
    const { data, error } = await supabase.from('tg_posts').select('*').order('send_at', { ascending: true }).limit(500)
    setPosts(error ? [] : (data as TgPost[]))
  }
  const load = async () => {
    const s: PostsStatus = await call<PostsStatus>({ action: 'posts_status' }).catch(() => ({ error: 'no_function' }))
    setSt(s)
    call<IgStatus>({ action: 'ig_status' }).then(setIg, () => setIg({ error: 'no_function' }))
    if (s.channel) setChat(s.channel.username ? '@' + s.channel.username : String(s.channel.chat_id))
    await loadPosts()
  }
  useEffect(() => {
    // back from Instagram's "allow" page (functions/api/ig/callback.js): #admin?ig=ok
    const back = new URLSearchParams(location.hash.split('?')[1] || '').get('ig')
    if (back) {
      setMsg(IG_BACK[back] ? { text: IG_BACK[back], err: back !== 'ok' } : { text: "Instagram'ni ulab bo'lmadi: " + back.replace(/^error:/, ''), err: true })
      history.replaceState(null, '', location.pathname + '#admin')
    }
    // opening this page also sends anything that is already due (a backup for the 5-minute scheduler)
    call({ action: 'posts_run' }).catch(() => null).finally(load)
  }, [])

  const saveChannel = async () => {
    setBusy(true); setMsg(null)
    try {
      const r = await call<{ ok?: boolean; error?: string; detail?: string; title?: string; channel?: Channel }>({ action: 'channel_set', chat })
      if (r.ok) setMsg({ text: `Kanal ulandi: ${r.channel?.title}. Postlar shu kanalga chiqadi.` })
      else if (r.error === 'bot_not_admin') setMsg({ text: `Bot «${r.title}» kanalida administrator emas yoki post joylash huquqi yo'q. Kanal sozlamalari → Administratorlar → botni qo'shing va «Xabar joylash» huquqini yoqing.`, err: true })
      else if (r.error === 'chat_not_found') setMsg({ text: "Kanal topilmadi. Manzilni tekshiring (masalan @profootball_uz). Yopiq kanal bo'lsa, avval botni administrator qilib qo'shing.", err: true })
      else setMsg({ text: "Saqlab bo'lmadi: " + (r.detail || r.error), err: true })
      await load()
    } catch { setMsg({ text: "Serverga ulanib bo'lmadi.", err: true }) }
    setBusy(false)
  }

  const save = async (now: boolean) => {
    if (!draft || !supabase) return
    const text = draft.text.trim()
    if (!text && !draft.media_url) { setMsg({ text: 'Matn yozing yoki rasm/video qo\'shing.', err: true }); return }
    const at = now ? new Date() : new Date(draft.at)
    if (Number.isNaN(at.getTime())) { setMsg({ text: 'Sana va vaqtni tanlang.', err: true }); return }
    setBusy(true); setMsg(null)
    // written or checked here by the admin: no separate review in Telegram is needed
    const igCols = draft.ig || (posts || []).some((p) => 'ig' in p) // the columns exist once instagram.sql is run
    const row = { text, media_url: draft.media_url, media_type: draft.media_type, button: draft.button, send_at: at.toISOString(), status: 'scheduled', error: null, approved: true, updated_at: new Date().toISOString(), ...(igCols ? { ig: draft.ig && !!draft.media_url } : {}) }
    const { error } = draft.id
      ? await supabase.from('tg_posts').update(row).eq('id', draft.id)
      : await supabase.from('tg_posts').insert(row)
    if (error) {
      setMsg({ text: error.message.includes("'ig'") ? "Supabase'da Instagram ustunlari yo'q: instagram.sql ni ishga tushiring." : error.message.includes('tg_posts') ? "Supabase'da tg_posts jadvali yo'q: telegram-posts.sql ni ishga tushiring." : "Saqlab bo'lmadi: " + error.message, err: true })
      setBusy(false); return
    }
    setDraft(null)
    if (now) {
      const r = await call<{ sent?: number; failed?: number; note?: string }>({ action: 'posts_run' }).catch(() => null)
      setMsg(r?.sent ? { text: 'Post kanalga yuborildi.' } : r?.note === 'no_channel' ? { text: 'Post saqlandi, lekin kanal ulanmagan. Yuqorida kanalni ulang.', err: true } : { text: "Post yuborilmadi. «Xato» ro'yxatida sababini ko'ring.", err: true })
      setTab(r?.sent ? 'sent' : 'failed')
    } else {
      setMsg({ text: `Post rejalashtirildi: ${when(at.toISOString())}.` })
      setTab('plan')
    }
    await load()
    setBusy(false)
  }

  const remove = async (p: TgPost) => {
    if (!supabase || !confirm(p.status === 'sent' ? "Ro'yxatdan o'chirilsinmi? Kanaldagi post o'zi qoladi." : "Post o'chirilsinmi?")) return
    await supabase.from('tg_posts').delete().eq('id', p.id)
    loadPosts()
  }
  const retry = async (p: TgPost) => {
    if (!supabase) return
    await supabase.from('tg_posts').update({ status: 'scheduled', error: null, approved: true, send_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq('id', p.id)
    const r = await call<{ sent?: number }>({ action: 'posts_run' }).catch(() => null)
    setMsg(r?.sent ? { text: 'Post kanalga yuborildi.' } : { text: 'Yana yuborilmadi. Sababini quyida ko\'ring.', err: true })
    load()
  }
  const igRetry = async (p: TgPost) => {
    if (!supabase) return
    if (!p.ig_status && !confirm("Shu post Instagram'ga chiqarilsinmi?")) return
    await supabase.from('tg_posts').update({ ig: true, ig_status: 'pending', ig_error: null, ig_container: null, updated_at: new Date().toISOString() }).eq('id', p.id)
    await call({ action: 'posts_run' }).catch(() => null)
    setMsg({ text: "Instagram'ga yuborildi. Rasm bir daqiqada, video bir necha daqiqada chiqadi: ro'yxatda holatini ko'rasiz." })
    loadPosts()
  }
  const igLink = async () => {
    setBusy(true); setMsg(null)
    const r: { url?: string; error?: string; missing?: string[] } = await call<{ url?: string; error?: string; missing?: string[] }>({ action: 'ig_link' }).catch(() => ({ error: 'net' }))
    setBusy(false)
    if (r.url) { location.href = r.url; return }
    setMsg({ text: r.error === 'not_configured' ? `Cloudflare'da ${(r.missing || []).join(' va ')} qo'yilmagan.` : "Ulash havolasini yaratib bo'lmadi: " + (r.error || ''), err: true })
  }
  const igOff = async () => {
    if (!confirm("Instagram uzilsinmi? Postlar faqat Telegram'ga chiqadi.")) return
    await call({ action: 'ig_off' }).catch(() => null)
    load()
  }
  const approve = async (p: TgPost) => {
    if (!supabase) return
    await supabase.from('tg_posts').update({ approved: true, updated_at: new Date().toISOString() }).eq('id', p.id)
    setMsg({ text: Date.parse(p.send_at) <= Date.now() ? 'Tasdiqlandi: 5 daqiqa ichida kanalga chiqadi.' : `Tasdiqlandi: ${when(p.send_at)} chiqadi.` })
    loadPosts()
  }
  const reviewNow = async (p: TgPost) => {
    const r: { ok?: boolean; error?: string } = await call<{ ok?: boolean; error?: string }>({ action: 'review_send', id: p.id }).catch(() => ({ error: 'net' }))
    setMsg(r.ok ? { text: "Post Telegram'ga yuborildi: botdagi chatni oching." } : { text: "Telegram'ga yuborib bo'lmadi" + (r.error === 'no_reviewer' ? ": avval yuqorida «Telegram'da tasdiqlash» ni ulang." : '.'), err: true })
    loadPosts()
  }
  const linkReviewer = async () => {
    setBusy(true); setMsg(null)
    const r: { link?: string; error?: string } = await call<{ link?: string; error?: string }>({ action: 'review_link' }).catch(() => ({ error: 'net' }))
    setBusy(false)
    if (!r.link) { setMsg({ text: "Havola yaratib bo'lmadi: " + (r.error || ''), err: true }); return }
    window.open(r.link, '_blank', 'noopener')
    setMsg({ text: "Telegram ochildi: botda «Start» ni bosing. Keyin shu sahifani yangilang." })
  }
  const unlinkReviewer = async () => {
    if (!confirm("Telegram'da tasdiqlash o'chirilsinmi? Tasdiqlanmagan postlar baribir chiqmaydi: ularni shu yerda «Tasdiqlash» bilan chiqarasiz.")) return
    await call({ action: 'review_off' }).catch(() => null)
    load()
  }
  const edit = (p: TgPost, copy = false) => {
    setDraft({ id: copy ? null : p.id, text: p.text, media_url: p.media_url, media_type: p.media_type, button: p.button, at: toInput(copy ? tomorrowEvening() : new Date(p.send_at)), ig: !!p.ig, igMedia: !copy && !!p.ig_media?.length })
    setMsg(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!st) return <section className="panel"><h2 className="label">Kanalga rejali postlar</h2><p className="muted">Yuklanmoqda…</p></section>
  if (st.tableMissing || st.error) {
    return (
      <section className="panel">
        <h2 className="label">Kanalga rejali postlar</h2>
        <p className="note err">Bu bo'lim hali yoqilmagan: Supabase → SQL Editor'da <code>supabase/telegram-posts.sql</code> faylini ishga tushiring, keyin sahifani yangilang.</p>
      </section>
    )
  }

  const list = (posts || []).filter((p) => (tab === 'plan' ? p.status === 'scheduled' || p.status === 'sending' : p.status === tab))
  if (tab !== 'plan') list.reverse()
  const count = (s: TgPost['status'][]) => (posts || []).filter((p) => s.includes(p.status)).length
  const stale = !st.lastRun || Date.now() - Date.parse(st.lastRun) > 20 * 60000
  const plain = draft ? draft.text.replace(/\*\*/g, '') : ''

  return (
    <>
      {msg && <p className={'note' + (msg.err ? ' err' : ' ok')} role="status">{msg.text}</p>}

      <section className="panel">
        <h2 className="label">Kanalga rejali postlar</h2>
        <p className="muted small">Postlarni oldindan yozib, kun va soatini belgilaysiz. Server har 5 daqiqada tekshiradi va vaqti kelgan postni kanalga o'zi joylaydi.</p>
        <label className="full" style={{ display: 'block' }}>
          Kanal
          <div className="row" style={{ justifyContent: 'flex-start', flexWrap: 'wrap', marginTop: 4 }}>
            <input value={chat} onChange={(e) => setChat(e.target.value)} placeholder="@kanal_nomi" style={{ flex: '1 1 200px', minWidth: 0 }} />
            <button className="btn" disabled={busy || !chat.trim()} onClick={saveChannel}>{st.channel ? 'Tekshirish va saqlash' : 'Kanalni ulash'}</button>
          </div>
        </label>
        {st.channel
          ? <p className="small">✅ Kanal: <b>{st.channel.title}</b>{st.channel.username && <> · <a href={`https://t.me/${st.channel.username}`} target="_blank" rel="noreferrer">@{st.channel.username}</a></>}</p>
          : <p className="muted small">Avval botni kanalga administrator qilib qo'shing («Xabar joylash» huquqi bilan), keyin kanal manzilini yozib «Kanalni ulash» ni bosing.</p>}
        <p className="muted small">
          {st.lastRun ? <>Avtomatik jo'natuvchi oxirgi marta {ago(st.lastRun)} ishladi.</> : <>Avtomatik jo'natuvchi hali bir marta ham ishlamadi.</>}
          {stale && <> Agar 20 daqiqadan ko'p vaqt o'tgan bo'lsa, Supabase'da <code>telegram-posts.sql</code> ishga tushirilganini tekshiring. Bu sahifani ochganda ham vaqti kelgan postlar yuboriladi.</>}
        </p>
        <h3 className="label" style={{ marginTop: 14 }}>Telegram'da tasdiqlash</h3>
        {st.reviewer ? (
          <p className="small">✅ Har bir post chiqishidan bir kun oldin {st.reviewer.name ? <b>{st.reviewer.name}</b> : 'sizga'} Telegram'da ko'rsatiladi. «✅ Chiqarish» bosilmaguncha post chiqmaydi. <button className="btn ghost small" onClick={unlinkReviewer}>O'chirish</button></p>
        ) : (
          <>
            <p className="muted small">Ulang: har bir post chiqishidan bir kun oldin bot uni sizga shaxsiy chatda ko'rsatadi, ostida «Chiqarish» va «Bekor qilish» tugmalari bo'ladi.</p>
            <button className="btn" disabled={busy} onClick={linkReviewer}>Telegram'da tasdiqlashni ulash</button>
          </>
        )}
        <p className="muted small">Shu sahifada yozilgan postlar tasdiqlangan hisoblanadi. Tayyor SQL bilan qo'shilgan postlar tasdiqni kutadi.</p>

        <h3 className="label" style={{ marginTop: 14 }}>Instagram</h3>
        {!ig ? <p className="muted small">Tekshirilmoqda…</p> : ig.error ? null : ig.account ? (
          <>
            <p className="small">✅ Instagram: <a href={`https://instagram.com/${ig.account.username}`} target="_blank" rel="noreferrer">@{ig.account.username}</a>. «Instagram'ga ham» belgilangan postlar kanalga chiqqan zahoti Instagram'ga ham chiqadi. <button className="btn ghost small" onClick={igOff}>Uzish</button></p>
            <p className="muted small">Ruxsat {when(ig.account.expires_at)} gacha, server uni o'zi yangilab turadi.{ig.account.error && <> Oxirgi yangilashda xato: {ig.account.error}. «Instagram'ni ulash» ni qayta bosing.</>}</p>
            {ig.account.error && <button className="btn small" disabled={busy} onClick={igLink}>Instagram'ni qayta ulash</button>}
          </>
        ) : ig.missing?.length ? (
          <p className="muted small">Instagram hali sozlanmagan: Cloudflare → pro-football → Settings → Variables and Secrets bo'limiga <code>IG_APP_ID</code> va <code>IG_APP_SECRET</code> qo'shing. Meta ilovasida «OAuth redirect URI» sifatida shu manzilni yozing: <code>{ig.redirect}</code></p>
        ) : (
          <>
            <p className="muted small">Instagram'ga kirib, «Разрешить» ni bosasiz, parol saytga berilmaydi. Akkaunt professional («Автор» yoki «Бизнес») bo'lishi kerak.</p>
            <button className="btn" disabled={busy} onClick={igLink}>Instagram'ni ulash</button>
          </>
        )}
      </section>

      {draft ? (
        <section className="panel">
          <h2 className="label">{draft.id ? 'Postni tahrirlash' : 'Yangi post'}</h2>
          <label className="full" style={{ display: 'block' }}>
            Matn
            <textarea rows={9} maxLength={4096} value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} style={{ width: '100%' }} placeholder={"**Sarlavha qalin bo'ladi**\n\nPost matni…"} />
          </label>
          <p className="muted small">
            {plain.length} / {draft.media_url ? CAPTION : 4096} belgi. <code>**so'z**</code> qalin bo'lib chiqadi.
            {draft.media_url && plain.length > CAPTION && <> Matn rasm ostiga sig'maydi: avval rasm, keyin matn alohida xabar bo'lib chiqadi.</>}
          </p>
          <div className="row" style={{ justifyContent: 'flex-start', flexWrap: 'wrap', alignItems: 'center' }}>
            {draft.media_url ? (
              <>
                {draft.media_type === 'video'
                  ? <video src={draft.media_url} style={{ maxHeight: 140, maxWidth: '100%', borderRadius: 8 }} muted controls />
                  : <img src={draft.media_url} alt="" style={{ maxHeight: 140, maxWidth: '100%', borderRadius: 8 }} />}
                <button className="btn ghost small" disabled={busy} onClick={() => setDraft({ ...draft, media_url: null, media_type: null })}>Rasm/videoni olib tashlash</button>
              </>
            ) : (
              <label className="btn ghost small">
                + Rasm yoki video
                <input type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime" hidden disabled={busy} onChange={async (e) => {
                  const f = e.target.files?.[0]; e.target.value = ''
                  if (!f) return
                  setBusy(true); setMsg(null)
                  const r = await upload(f)
                  if (r.url) setDraft((d) => d && { ...d, media_url: r.url!, media_type: r.type! })
                  else setMsg({ text: r.error || "Yuklab bo'lmadi.", err: true })
                  setBusy(false)
                }} />
              </label>
            )}
          </div>
          <label className="full" style={{ display: 'block', marginTop: 8 }}>
            Qachon chiqsin
            <input type="datetime-local" value={draft.at} onChange={(e) => setDraft({ ...draft, at: e.target.value })} style={{ display: 'block', marginTop: 4 }} />
          </label>
          <label className="check"><input type="checkbox" checked={draft.button} onChange={(e) => setDraft({ ...draft, button: e.target.checked })} /> Ostida «Ilovani ochish» tugmasi</label>
          {ig?.account && (
            <>
              <label className="check"><input type="checkbox" checked={draft.ig && !!draft.media_url} disabled={!draft.media_url} onChange={(e) => setDraft({ ...draft, ig: e.target.checked })} /> Instagram'ga ham</label>
              <p className="muted small">
                {!draft.media_url ? "Instagram'ga faqat rasm yoki video bilan chiqadi." : draft.igMedia ? "Instagram'ga alohida 4:5 karusel rasmlari chiqadi." : draft.media_type === 'photo' ? "Rasm bo'yi eniga nisbatan 4:5 dan uzun bo'lmasin (masalan 1080×1350), aks holda Instagram qabul qilmaydi." : 'Video Reels bo\'lib chiqadi.'}
                {draft.ig && plain.length > IG_CAPTION && <> Instagram izohi {IG_CAPTION} belgigacha: matn qisqartiriladi.</>}
              </p>
            </>
          )}
          <div className="row" style={{ justifyContent: 'flex-start', flexWrap: 'wrap' }}>
            <button className="btn" disabled={busy} onClick={() => save(false)}>{busy ? 'Saqlanmoqda…' : 'Rejalashtirish'}</button>
            <button className="btn ghost" disabled={busy || !st.channel} onClick={() => save(true)}>Hozir yuborish</button>
            <button className="btn ghost" disabled={busy} onClick={() => setDraft(null)}>Bekor qilish</button>
          </div>
        </section>
      ) : (
        <div className="row" style={{ justifyContent: 'flex-start', margin: '12px 0' }}>
          <button className="btn" onClick={() => { setDraft(emptyDraft(!!ig?.account)); setMsg(null) }}>+ Yangi post</button>
        </div>
      )}

      <section className="panel">
        <div className="filters" role="tablist" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
          <button className={'btn small' + (tab === 'plan' ? '' : ' ghost')} onClick={() => setTab('plan')}>Rejada ({count(['scheduled', 'sending'])})</button>
          <button className={'btn small' + (tab === 'sent' ? '' : ' ghost')} onClick={() => setTab('sent')}>Yuborilgan ({count(['sent'])})</button>
          <button className={'btn small' + (tab === 'failed' ? '' : ' ghost')} onClick={() => setTab('failed')}>Xato ({count(['failed'])})</button>
        </div>
        {!posts ? <p className="muted">Yuklanmoqda…</p> : !list.length ? (
          <p className="muted small">{tab === 'plan' ? "Rejada post yo'q. «+ Yangi post» bilan qo'shing." : tab === 'sent' ? 'Hali post yuborilmagan.' : "Xato bilan to'xtagan post yo'q."}</p>
        ) : (
          <div className="adm-list">
            {list.map((p) => {
              const link = p.status === 'sent' && p.message_id && st.channel?.username ? `https://t.me/${st.channel.username}/${p.message_id}` : null
              return (
                <article key={p.id} className="adm-row">
                  {p.media_url && (p.media_type === 'video'
                    ? <div className="adm-thumb" aria-hidden="true" style={{ fontSize: 24 }}>🎬</div>
                    : <img className="adm-thumb" src={p.media_url} alt="" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8 }} />)}
                  <div className="adm-main">
                    <b>{firstLine(p.text) || <span className="muted">(matnsiz)</span>}</b>
                    <span className="muted small">{when(p.status === 'sent' && p.sent_at ? p.sent_at : p.send_at)}</span>
                    <span className="badges"><span className={STATUS[p.status][1]}>{STATUS[p.status][0]}</span>{p.ig && (p.ig_status ? <span className={IG_STATUS[p.ig_status][1]}>{IG_STATUS[p.ig_status][0]}</span> : <span className="badge gray">+ Instagram</span>)}{p.status === 'scheduled' && !p.approved && <span className="badge cone">tasdiq kutilmoqda{p.review_sent_at ? " · Telegram'ga yuborilgan" : ''}</span>}</span>
                    {p.ig_error && (p.ig_status === 'failed' || p.ig_status === 'skipped') && <span className="small" style={{ color: 'var(--danger)' }}>Instagram: {p.ig_error === 'interrupted' ? "yuborish uzilib qoldi, Instagram'ni tekshiring" : p.ig_error}</span>}
                    {p.error && <span className="small" style={{ color: 'var(--danger)' }}>{p.error === 'interrupted' ? "Yuborish uzilib qoldi. Kanalni tekshiring: post chiqmagan bo'lsa, qayta yuboring." : p.error === 'rejected' ? "Telegram'da «Bekor qilish» bosilgan. Tahrirlab, qayta yuborishingiz mumkin." : p.error}</span>}
                  </div>
                  <div className="adm-act">
                    {p.status === 'scheduled' && !p.approved && <button className="btn small" onClick={() => approve(p)}>Tasdiqlash</button>}
                    {p.status === 'scheduled' && !p.approved && st.reviewer && <button className="btn ghost small" onClick={() => reviewNow(p)}>Telegram'da ko'rish</button>}
                    {(p.status === 'scheduled' || p.status === 'failed') && <button className="btn small" onClick={() => edit(p)}>Tahrirlash</button>}
                    {p.status === 'failed' && <button className="btn ghost small" onClick={() => retry(p)}>Qayta yuborish</button>}
                    {link && <a className="btn ghost small" href={link} target="_blank" rel="noreferrer">Kanalda ko'rish</a>}
                    {p.ig_permalink && <a className="btn ghost small" href={p.ig_permalink} target="_blank" rel="noreferrer">Instagram'da ko'rish</a>}
                    {ig?.account && p.status === 'sent' && p.media_url && (p.ig_status === 'failed' || !p.ig_status) && <button className="btn ghost small" onClick={() => igRetry(p)}>{p.ig_status === 'failed' ? "Instagram'ga qayta" : "Instagram'ga chiqarish"}</button>}
                    <button className="btn ghost small" onClick={() => edit(p, true)}>Nusxa</button>
                    {p.status !== 'sending' && <button className="btn ghost small danger" onClick={() => remove(p)}>O'chirish</button>}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}
