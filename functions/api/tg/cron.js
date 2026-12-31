// Scheduled posts to the Telegram channel (supabase/telegram-posts.sql).
// POST /api/tg/cron with the header X-Cron-Secret: Supabase pg_cron calls it every 5 minutes.
// The admin panel runs the same sending through admin.js (action 'posts_run').
import { config, json, tg, sb } from './_lib.js'
import { processInstagram, images } from '../ig/_ig.js'

const PER_RUN = 5 // posts per call; Cloudflare's free plan allows 50 outgoing requests per call
const CAPTION = 1024 // Telegram's limit for a photo/video caption
const REVIEW_AHEAD = 24 * 3600e3 // show a post to the reviewer this long before it goes out
const REVIEWS_PER_RUN = 3

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
const WEEKDAYS = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba']
/** "14-dekabr, dushanba, 19:00" in Tashkent time (UTC+5, no daylight saving). */
export function tashkent(iso) {
  const d = new Date(Date.parse(iso) + 5 * 3600e3)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getUTCDate()}-${MONTHS[d.getUTCMonth()]}, ${WEEKDAYS[d.getUTCDay()]}, ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`
}

export const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Plain text → Telegram HTML: everything escaped, **bold** becomes bold. */
export function toHtml(text) {
  return escapeHtml(text).replace(/\*\*([^*\n][^*]*?)\*\*/g, '<b>$1</b>')
}

export async function getConfig(cfg, key) {
  const r = await sb(cfg, `/rest/v1/tg_config?key=eq.${encodeURIComponent(key)}&select=value`)
  return r.ok && Array.isArray(r.data) && r.data[0] ? r.data[0].value : null
}

export async function setConfig(cfg, key, value) {
  return sb(cfg, '/rest/v1/tg_config?on_conflict=key', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ key, value, updated_at: new Date().toISOString() }),
  })
}

function sameSecret(a, b) {
  if (!a || !b || a.length !== b.length) return false
  let d = 0
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return d === 0
}

/** Send one post to the channel. Returns { ok, message_id } or { ok: false, error }. */
export async function sendPost(cfg, chatId, post, appUrl) {
  const text = String(post.text || '').trim()
  const html = toHtml(text)
  const markup = post.button && appUrl
    ? { inline_keyboard: [[{ text: 'Ilovani ochish · Открыть', url: appUrl }]] }
    : undefined
  const base = { chat_id: chatId }

  if (!post.media_url) {
    const r = await tg(cfg.token, 'sendMessage', { ...base, text: html, parse_mode: 'HTML', reply_markup: markup, link_preview_options: { is_disabled: true } })
    return r.ok ? { ok: true, message_id: r.result.message_id } : { ok: false, error: r.description || 'send failed' }
  }

  // A caption longer than Telegram allows: the media goes first, the text right after it.
  const fits = text.replace(/\*\*/g, '').length <= CAPTION // Telegram counts the visible characters
  const cap = fits && text ? { caption: html, parse_mode: 'HTML' } : {}
  const withMarkup = fits ? { reply_markup: markup } : {}
  let r
  // a photo album: media_url first, then media_extra (up to 10 photos); the caption sits on the first photo.
  // Albums cannot carry a button, so a long text (with the button) follows as its own message.
  const extra = Array.isArray(post.media_extra) ? post.media_extra.filter((u) => typeof u === 'string' && u) : []
  if (post.media_type !== 'video' && extra.length) {
    const media = [post.media_url, ...extra].slice(0, 10).map((u, i) => ({ type: 'photo', media: u, ...(i === 0 ? cap : {}) }))
    r = await tg(cfg.token, 'sendMediaGroup', { ...base, media })
    if (!r.ok) return { ok: false, error: r.description || 'send failed' }
    const first = Array.isArray(r.result) && r.result[0] ? r.result[0].message_id : null
    if (!fits && text) {
      const t = await tg(cfg.token, 'sendMessage', { ...base, text: html, parse_mode: 'HTML', reply_markup: markup, link_preview_options: { is_disabled: true } })
      if (!t.ok) return { ok: false, error: 'album sent, text failed: ' + (t.description || '') }
    }
    return { ok: true, message_id: first }
  }
  if (post.media_type === 'video') {
    r = await tg(cfg.token, 'sendVideo', { ...base, video: post.media_url, supports_streaming: true, ...cap, ...withMarkup })
    // formats Telegram does not play inline (e.g. some WEBM files) still go out as a file
    if (!r.ok) r = await tg(cfg.token, 'sendDocument', { ...base, document: post.media_url, ...cap, ...withMarkup })
  } else {
    r = await tg(cfg.token, 'sendPhoto', { ...base, photo: post.media_url, ...cap, ...withMarkup })
  }
  if (!r.ok) return { ok: false, error: r.description || 'send failed' }
  const id = r.result.message_id
  if (!fits && text) {
    const t = await tg(cfg.token, 'sendMessage', { ...base, text: html, parse_mode: 'HTML', reply_markup: markup, link_preview_options: { is_disabled: true } })
    if (!t.ok) return { ok: false, error: 'media sent, text failed: ' + (t.description || '') }
  }
  return { ok: true, message_id: id }
}

/** Show one post to the reviewer: the post itself as it will look in the channel, then the question with two buttons. */
export async function sendReview(cfg, chatId, post) {
  const shown = await sendPost(cfg, chatId, { ...post, button: false }, null)
  const late = Date.parse(post.send_at) <= Date.now()
  const head = shown.ok
    ? `⬆️ <b>Shu post ${late ? 'tasdiqlangan zahoti' : tashkent(post.send_at) + ' da'} kanalga${post.ig ? " va Instagram'ga" : ''} chiqadi.</b>`
    : `⚠️ Postni ko'rsatib bo'lmadi (${escapeHtml(String(shown.error || '').slice(0, 200))}). Admin panelda tekshiring. Vaqti: ${tashkent(post.send_at)}.`
  return tg(cfg.token, 'sendMessage', {
    chat_id: chatId,
    text: `${head}\nChiqarilsinmi? Tasdiqlamasangiz, chiqmaydi.`,
    parse_mode: 'HTML',
    reply_parameters: shown.ok ? { message_id: shown.message_id, allow_sending_without_reply: true } : undefined,
    reply_markup: { inline_keyboard: [[{ text: '✅ Chiqarish', callback_data: `rv:ok:${Number(post.id)}` }, { text: '❌ Bekor qilish', callback_data: `rv:no:${Number(post.id)}` }]] },
  })
}

/** Posts waiting for review whose time is less than a day away: each is shown to the reviewer once. */
async function sendReviews(cfg) {
  const reviewer = await getConfig(cfg, 'reviewer')
  if (!reviewer || !reviewer.chat_id) return 0
  const until = new Date(Date.now() + REVIEW_AHEAD).toISOString()
  const r = await sb(cfg, `/rest/v1/tg_posts?select=id&status=eq.scheduled&approved=eq.false&review_sent_at=is.null&send_at=lte.${encodeURIComponent(until)}&order=send_at.asc&limit=${REVIEWS_PER_RUN}`)
  if (!r.ok) return 0
  let shown = 0
  for (const { id } of r.data || []) {
    // mark first, so a parallel run (scheduler + admin panel) does not show the same post twice
    const c = await sb(cfg, `/rest/v1/tg_posts?id=eq.${Number(id)}&review_sent_at=is.null`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ review_sent_at: new Date().toISOString() }) })
    const post = c.ok && Array.isArray(c.data) ? c.data[0] : null
    if (!post) continue
    await sendReview(cfg, reviewer.chat_id, post)
    shown++
  }
  return shown
}

/** Send every post that is due (up to PER_RUN). Used by the scheduler and by the admin panel. */
export async function processDue(cfg, appUrl) {
  const channel = await getConfig(cfg, 'channel')
  const cron = (await getConfig(cfg, 'cron')) || {}
  await setConfig(cfg, 'cron', { ...cron, last_run: new Date().toISOString() })
  const reviews = await sendReviews(cfg)
  if (!channel || !channel.chat_id) return { sent: 0, failed: 0, reviews, note: 'no_channel' }

  const claim = await sb(cfg, '/rest/v1/rpc/tg_claim_due_posts', { method: 'POST', body: JSON.stringify({ n: PER_RUN }) })
  if (!claim.ok) return { error: 'claim_failed', detail: claim.data }
  let sent = 0, failed = 0
  for (const post of claim.data || []) {
    const res = await sendPost(cfg, channel.chat_id, post, appUrl)
    const now = new Date().toISOString()
    const patch = res.ok
      ? { status: 'sent', sent_at: now, message_id: res.message_id, error: null, updated_at: now }
      : { status: 'failed', error: String(res.error).slice(0, 500), updated_at: now }
    // Instagram follows the channel: only posts that reached Telegram, and only with a photo or video
    if (res.ok && post.ig && !post.ig_status) {
      const media = post.media_type === 'video' || images(post).length
      Object.assign(patch, media ? { ig_status: 'pending' } : { ig_status: 'skipped', ig_error: "Instagram'ga faqat rasm yoki video bilan chiqadi" })
    }
    await sb(cfg, `/rest/v1/tg_posts?id=eq.${Number(post.id)}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(patch) })
    if (res.ok) sent++
    else failed++
  }
  const ig = await processInstagram(cfg).catch((e) => ({ igError: String(e.message || e) }))
  return { sent, failed, reviews, ...ig }
}

export async function onRequestPost({ request, env }) {
  const cfg = config(env)
  if (cfg.missing.length) return json({ error: 'not_configured', missing: cfg.missing }, 503)
  const cron = await getConfig(cfg, 'cron')
  if (!cron || !sameSecret(String(request.headers.get('X-Cron-Secret') || ''), String(cron.secret || ''))) {
    return json({ error: 'forbidden' }, 403)
  }
  const appUrl = (env.APP_URL || cron.url || new URL(request.url).origin).replace(/\/$/, '') + '/'
  return json(await processDue(cfg, appUrl))
}
