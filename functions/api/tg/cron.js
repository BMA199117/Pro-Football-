// Scheduled posts to the Telegram channel (supabase/telegram-posts.sql).
// POST /api/tg/cron with the header X-Cron-Secret: Supabase pg_cron calls it every 5 minutes.
// The admin panel runs the same sending through admin.js (action 'posts_run').
import { config, json, tg, sb } from './_lib.js'

const PER_RUN = 5 // posts per call; Cloudflare's free plan allows 50 outgoing requests per call
const CAPTION = 1024 // Telegram's limit for a photo/video caption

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

/** Send every post that is due (up to PER_RUN). Used by the scheduler and by the admin panel. */
export async function processDue(cfg, appUrl) {
  const channel = await getConfig(cfg, 'channel')
  const cron = (await getConfig(cfg, 'cron')) || {}
  await setConfig(cfg, 'cron', { ...cron, last_run: new Date().toISOString() })
  if (!channel || !channel.chat_id) return { sent: 0, failed: 0, note: 'no_channel' }

  const claim = await sb(cfg, '/rest/v1/rpc/tg_claim_due_posts', { method: 'POST', body: JSON.stringify({ n: PER_RUN }) })
  if (!claim.ok) return { error: 'claim_failed', detail: claim.data }
  let sent = 0, failed = 0
  for (const post of claim.data || []) {
    const res = await sendPost(cfg, channel.chat_id, post, appUrl)
    const now = new Date().toISOString()
    const patch = res.ok
      ? { status: 'sent', sent_at: now, message_id: res.message_id, error: null, updated_at: now }
      : { status: 'failed', error: String(res.error).slice(0, 500), updated_at: now }
    await sb(cfg, `/rest/v1/tg_posts?id=eq.${Number(post.id)}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(patch) })
    if (res.ok) sent++
    else failed++
  }
  return { sent, failed }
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
