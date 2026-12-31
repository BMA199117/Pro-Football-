// Admin panel → "Telegram bot". Only for admins (checked with the same is_admin() as the rest of the app).
// POST { action: 'status' | 'setup' | 'broadcast' | 'posts_status' | 'channel_set' | 'posts_run' | 'review_link' | 'review_off' | 'review_send' | 'ig_status' | 'ig_link' | 'ig_off', ... } with Authorization: Bearer <admin's access token>.
import { config, json, tg, sb, isAdmin, bearer, webhookSecret } from './_lib.js'
import { appUrl, openButton } from './webhook.js'
import { getConfig, setConfig, processDue, sendReview } from './cron.js'
import { igApp, callbackUrl, SCOPES, account } from '../ig/_ig.js'

const BATCH = 30 // Cloudflare's free plan allows 50 outgoing requests per call

async function count(cfg, filter) {
  const r = await fetch(`${cfg.sbUrl}/rest/v1/tg_users?select=tg_id${filter}`, {
    method: 'HEAD',
    headers: { apikey: cfg.service, Authorization: `Bearer ${cfg.service}`, Prefer: 'count=exact' },
  })
  const n = Number((r.headers.get('Content-Range') || '').split('/')[1])
  return r.ok && Number.isFinite(n) ? n : null
}

async function runSetup(cfg, url) {
    const steps = {}
    steps.webhook = await tg(cfg.token, 'setWebhook', {
      url: new URL('/api/tg/webhook', url).href,
      secret_token: await webhookSecret(cfg.token),
      allowed_updates: ['message', 'my_chat_member', 'callback_query'],
    })
    const cmds = (l) => [
      { command: 'start', description: l === 'ru' ? 'Открыть приложение' : 'Ilovani ochish' },
      { command: 'help', description: l === 'ru' ? 'Помощь' : 'Yordam' },
      { command: 'stop', description: l === 'ru' ? 'Отключить уведомления' : "Xabarlarni o'chirish" },
    ]
    steps.commands = await tg(cfg.token, 'setMyCommands', { commands: cmds('uz') })
    steps.commandsRu = await tg(cfg.token, 'setMyCommands', { commands: cmds('ru'), language_code: 'ru' })
    steps.menu = await tg(cfg.token, 'setChatMenuButton', { menu_button: { type: 'web_app', text: 'Pro Football', web_app: { url } } })
    steps.desc = await tg(cfg.token, 'setMyDescription', { description: "Futbol murabbiylari uchun: kitobdagi chizma va animatsiyali 300+ mashq, tayyor mashg'ulot va mavsum rejalari, taktik doska, davomat. «Start» bosing." })
    steps.descRu = await tg(cfg.token, 'setMyDescription', { language_code: 'ru', description: 'Для футбольных тренеров: 300+ упражнений со схемами и анимацией из книг, готовые планы тренировок и сезона, тактическая доска, посещаемость. Нажмите «Старт».' })
    steps.short = await tg(cfg.token, 'setMyShortDescription', { short_description: "Futbol murabbiylari uchun mashqlar va mashg'ulot rejalari" })
    steps.shortRu = await tg(cfg.token, 'setMyShortDescription', { language_code: 'ru', short_description: 'Упражнения и планы тренировок для футбольных тренеров' })
    const failed = Object.entries(steps).filter(([, r]) => !r.ok).map(([k, r]) => `${k}: ${r.description}`)
    return { ok: !failed.length, failed }
}

export async function onRequestPost({ request, env }) {
  const cfg = config(env)
  if (!cfg.sbUrl) return json({ error: 'not_configured', missing: cfg.missing }, 503)
  if (!(await isAdmin(cfg, bearer(request)))) return json({ error: 'not_admin' }, 403)
  if (cfg.missing.length) return json({ error: 'not_configured', missing: cfg.missing })
  const body = await request.json().catch(() => ({}))
  const url = appUrl(env, request)

  if (body.action === 'status') {
    const [me, hook, total, subs, linked] = await Promise.all([
      tg(cfg.token, 'getMe'),
      tg(cfg.token, 'getWebhookInfo'),
      count(cfg, ''),
      count(cfg, '&subscribed=eq.true&blocked=eq.false'),
      count(cfg, '&user_id=not.is.null'),
    ])
    if (!me.ok) {
      // a hint about what was pasted, never the token itself
      const raw = String(env.TG_BOT_TOKEN || env.TELEGRAM_BOT_TOKEN || '')
      return json({ error: 'bad_token', detail: me.description, shape: { length: raw.length, colon: raw.includes(':'), digitsBefore: (raw.trim().split(':')[0] || '').replace(/\D/g, '').length, spaces: /\s/.test(raw), quotes: /["'`]/.test(raw), tail: cfg.token ? cfg.token.slice(-4) : '' } })
    }
    const want = new URL('/api/tg/webhook', url).href
    // first open of the admin page on the live site: connect the bot by itself (no button needed)
    const live = url === (env.APP_URL ? env.APP_URL + '/' : 'https://pro-football.pages.dev/')
    const hookOk = hook.ok && hook.result.url === want && (hook.result.allowed_updates || []).includes('callback_query')
    if (live && !hookOk) {
      const r = await runSetup(cfg, url)
      if (r.ok) { const h2 = await tg(cfg.token, 'getWebhookInfo'); if (h2.ok) Object.assign(hook, h2) }
    }
    return json({
      bot: { username: me.result.username, name: me.result.first_name },
      webhook: { ok: hook.ok && hook.result.url === want, url: hook.ok ? hook.result.url : '', error: hook.ok ? hook.result.last_error_message || null : hook.description },
      users: { total, subscribed: subs, linked },
      tableMissing: total === null,
      appUrl: url,
    })
  }

  if (body.action === 'setup') return json(await runSetup(cfg, url))

  if (body.action === 'broadcast') {
    const text = String(body.text || '').trim()
    if (!text || text.length > 3500) return json({ error: 'bad_text' }, 400)
    const after = Number(body.after || 0)
    const r = await sb(cfg, `/rest/v1/tg_users?select=tg_id,lang&subscribed=eq.true&blocked=eq.false&tg_id=gt.${after}&order=tg_id.asc&limit=${BATCH}`)
    if (!r.ok) return json({ error: 'read_failed', detail: r.data }, 502)
    const rows = r.data || []
    let sent = 0, failed = 0
    const gone = []
    for (const row of rows) {
      const lang = row.lang === 'ru' ? 'ru' : 'uz'
      const res = await tg(cfg.token, 'sendMessage', {
        chat_id: row.tg_id, text,
        reply_markup: body.button === false ? undefined : openButton(lang, url),
        link_preview_options: { is_disabled: true },
      })
      if (res.ok) sent++
      else { failed++; if (res.error_code === 403) gone.push(row.tg_id) }
    }
    if (gone.length) await sb(cfg, `/rest/v1/tg_users?tg_id=in.(${gone.join(',')})`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ blocked: true, subscribed: false }) })
    return json({ sent, failed, next: rows.length === BATCH ? rows[rows.length - 1].tg_id : null })
  }

  /* ---------- scheduled channel posts (cron.js) ---------- */
  if (body.action === 'posts_status') {
    const [channel, cron, reviewer] = await Promise.all([getConfig(cfg, 'channel'), getConfig(cfg, 'cron'), getConfig(cfg, 'reviewer')])
    return json({ channel: channel || null, reviewer: reviewer && reviewer.chat_id ? { name: reviewer.name || '' } : null, lastRun: cron ? cron.last_run || null : null, tableMissing: !cron })
  }

  if (body.action === 'channel_set') {
    // accept @name, t.me/name links or a numeric id (-100…)
    let id = String(body.chat || '').trim().replace(/^https?:\/\/t\.me\//i, '').replace(/\/.*$/, '')
    if (!id) return json({ error: 'bad_chat' }, 400)
    if (!/^-?\d+$/.test(id) && !id.startsWith('@')) id = '@' + id
    const chat = await tg(cfg.token, 'getChat', { chat_id: id })
    if (!chat.ok) return json({ error: 'chat_not_found', detail: chat.description })
    const me = await tg(cfg.token, 'getMe')
    const member = await tg(cfg.token, 'getChatMember', { chat_id: chat.result.id, user_id: me.result.id })
    const st = member.ok ? member.result : null
    const canPost = st && (st.status === 'creator' || (st.status === 'administrator' && (chat.result.type !== 'channel' || st.can_post_messages)))
    if (!canPost) return json({ error: 'bot_not_admin', title: chat.result.title || id })
    const value = { chat_id: chat.result.id, title: chat.result.title || id, username: chat.result.username || null }
    const saved = await setConfig(cfg, 'channel', value)
    if (!saved.ok) return json({ error: 'save_failed', detail: saved.data })
    return json({ ok: true, channel: value })
  }

  if (body.action === 'posts_run') return json(await processDue(cfg, url))

  /* ---------- review in Telegram: the admin sees each post a day before it goes out ---------- */
  if (body.action === 'review_link') {
    const me = await tg(cfg.token, 'getMe')
    if (!me.ok) return json({ error: 'bad_token' })
    // the buttons need callback_query updates: older setups did not ask for them
    const hook = await tg(cfg.token, 'getWebhookInfo')
    if (!(hook.ok && (hook.result.allowed_updates || []).includes('callback_query'))) await runSetup(cfg, url)
    const bytes = crypto.getRandomValues(new Uint8Array(12))
    const code = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')
    const saved = await setConfig(cfg, 'review_code', { code, exp: new Date(Date.now() + 3600e3).toISOString() })
    if (!saved.ok) return json({ error: 'save_failed', detail: saved.data })
    return json({ link: `https://t.me/${me.result.username}?start=rv_${code}` })
  }

  if (body.action === 'review_off') {
    await setConfig(cfg, 'reviewer', { chat_id: null })
    return json({ ok: true })
  }

  if (body.action === 'review_send') {
    const reviewer = await getConfig(cfg, 'reviewer')
    if (!reviewer || !reviewer.chat_id) return json({ error: 'no_reviewer' })
    const r = await sb(cfg, `/rest/v1/tg_posts?id=eq.${Number(body.id)}&status=eq.scheduled`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ review_sent_at: new Date().toISOString() }) })
    const post = r.ok && Array.isArray(r.data) ? r.data[0] : null
    if (!post) return json({ error: 'not_found' })
    const res = await sendReview(cfg, reviewer.chat_id, post)
    return json(res.ok ? { ok: true } : { error: 'send_failed', detail: res.description })
  }

  /* ---------- Instagram (functions/api/ig): posts that reach the channel also go to Instagram ---------- */
  if (body.action === 'ig_status') {
    const app = igApp(env)
    const acc = await account(cfg)
    return json({
      missing: app.missing,
      redirect: callbackUrl(new URL(request.url).origin),
      account: acc ? { username: acc.username, expires_at: acc.expires_at, error: acc.error || null } : null,
    })
  }

  if (body.action === 'ig_link') {
    const app = igApp(env)
    if (app.missing.length) return json({ error: 'not_configured', missing: app.missing })
    const bytes = crypto.getRandomValues(new Uint8Array(16))
    const state = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')
    const saved = await setConfig(cfg, 'ig_state', { state, exp: new Date(Date.now() + 15 * 60e3).toISOString() })
    if (!saved.ok) return json({ error: 'save_failed', detail: saved.data })
    const q = new URLSearchParams({ client_id: app.id, redirect_uri: callbackUrl(new URL(request.url).origin), response_type: 'code', scope: SCOPES, state, force_reauth: 'true' })
    return json({ url: `https://www.instagram.com/oauth/authorize?${q}` })
  }

  if (body.action === 'ig_off') {
    await setConfig(cfg, 'instagram', { token: null })
    return json({ ok: true })
  }

  return json({ error: 'bad_action' }, 400)
}
