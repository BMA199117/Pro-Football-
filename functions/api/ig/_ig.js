// Instagram: posts that went to the Telegram channel also go to Instagram (supabase/instagram.sql).
// Uses "Instagram API with Instagram Login": a Professional (Author or Business) account, no Facebook Page needed.
//
// Settings (Cloudflare → Workers & Pages → pro-football → Settings → Variables and Secrets):
//   IG_APP_ID      Meta app → Instagram → API setup with Instagram login → "Instagram app ID"
//   IG_APP_SECRET  the "Instagram app secret" next to it (Secret type)
// The account itself is connected from the admin panel ("Instagram'ni ulash"): no password ever reaches the site.
// The token lives in tg_config 'instagram' (server only), lasts 60 days and is renewed here before it runs out.
import { sb } from '../tg/_lib.js'
import { getConfig, setConfig } from '../tg/cron.js'

const GRAPH = 'https://graph.instagram.com/v23.0'
const CAPTION = 2200 // Instagram's caption limit
const PER_RUN = 2 // Cloudflare's free plan allows 50 outgoing requests per call
const RENEW_BEFORE = 20 * 86400e3 // renew the 60-day token when less than this is left
const GIVE_UP = 3600e3 // a video Instagram has not processed within an hour is marked failed

export const SCOPES = 'instagram_business_basic,instagram_business_content_publish'

export function igApp(env) {
  const id = String(env.IG_APP_ID || '').trim()
  const secret = String(env.IG_APP_SECRET || '').trim()
  return { id, secret, missing: [!id && 'IG_APP_ID', !secret && 'IG_APP_SECRET'].filter(Boolean) }
}

export const callbackUrl = (origin) => new URL('/api/ig/callback', origin).href

async function graph(path, params = {}, method = 'GET') {
  const qs = new URLSearchParams(params)
  const r = await fetch(method === 'GET' ? `${GRAPH}${path}?${qs}` : `${GRAPH}${path}`, method === 'GET' ? {} : { method, body: qs })
  const j = await r.json().catch(() => ({}))
  if (!r.ok || j.error) {
    const e = j.error || {}
    return { ok: false, code: e.code, error: e.error_user_msg || e.message || `HTTP ${r.status}` }
  }
  return { ok: true, ...j }
}

/** code → long-lived token + account. Throws a short message on failure. */
export async function connect(app, code, redirectUri) {
  const form = new URLSearchParams({ client_id: app.id, client_secret: app.secret, grant_type: 'authorization_code', redirect_uri: redirectUri, code })
  const r = await fetch('https://api.instagram.com/oauth/access_token', { method: 'POST', body: form })
  const j = await r.json().catch(() => ({}))
  const short = (Array.isArray(j.data) ? j.data[0] : j) || {}
  if (!short.access_token) throw new Error(j.error_message || (j.error && j.error.message) || 'code_exchange_failed')
  const lr = await fetch(`https://graph.instagram.com/access_token?${new URLSearchParams({ grant_type: 'ig_exchange_token', client_secret: app.secret, access_token: short.access_token })}`)
  const lj = await lr.json().catch(() => ({}))
  if (!lj.access_token) throw new Error((lj.error && lj.error.message) || 'long_token_failed')
  const me = await graph('/me', { fields: 'id,user_id,username', access_token: lj.access_token })
  if (!me.ok) throw new Error(me.error)
  const now = Date.now()
  return {
    token: lj.access_token,
    id: String(me.id || short.user_id || ''),
    user_id: String(me.user_id || ''),
    username: me.username || '',
    expires_at: new Date(now + (Number(lj.expires_in) || 60 * 86400) * 1000).toISOString(),
    renewed_at: new Date(now).toISOString(),
  }
}

/** The saved account, renewing its token when it is close to running out. null when not connected. */
export async function account(cfg) {
  const acc = await getConfig(cfg, 'instagram')
  if (!acc || !acc.token) return null
  const left = Date.parse(acc.expires_at || 0) - Date.now()
  const renewedAgo = Date.now() - Date.parse(acc.renewed_at || 0)
  if (left > 0 && left < RENEW_BEFORE && renewedAgo > 86400e3) {
    const r = await fetch(`https://graph.instagram.com/refresh_access_token?${new URLSearchParams({ grant_type: 'ig_refresh_token', access_token: acc.token })}`)
    const j = await r.json().catch(() => ({}))
    if (j.access_token) {
      Object.assign(acc, { token: j.access_token, expires_at: new Date(Date.now() + (Number(j.expires_in) || 60 * 86400) * 1000).toISOString(), renewed_at: new Date().toISOString(), error: null })
    } else {
      acc.error = (j.error && j.error.message) || 'refresh_failed'
      acc.renewed_at = new Date().toISOString() // try again tomorrow, not every 5 minutes
    }
    await setConfig(cfg, 'instagram', acc)
  }
  return acc
}

/** Telegram text → Instagram caption: no **bold** markers, within 2200 characters. */
export function caption(post) {
  const t = String(post.ig_caption || post.text || '').replace(/\*\*/g, '').trim()
  return t.length <= CAPTION ? t : t.slice(0, CAPTION - 1).replace(/\s+\S*$/, '') + '…'
}

/** The images of a post for Instagram: ig_media (a carousel, made in 4:5) or the Telegram photo. */
export function images(post) {
  const list = Array.isArray(post.ig_media) ? post.ig_media.filter((u) => typeof u === 'string' && /^https:\/\//.test(u)) : []
  return list.length ? list.slice(0, 10) : post.media_type === 'photo' && post.media_url ? [post.media_url] : []
}

/** Create the container(s) for one post. Returns { ok, container } or { ok: false, error }. */
async function createContainer(acc, post) {
  const base = { access_token: acc.token }
  const ids = [acc.id, acc.user_id].filter(Boolean)
  const cap = caption(post)
  // the publishing id: the account's id from /me, or its Instagram user_id if Meta wants that one
  let uid = acc.use_id || ids[0]
  const make = async (params) => {
    let r = await graph(`/${uid}/media`, { ...base, ...params }, 'POST')
    if (!r.ok && r.code === 100 && !acc.use_id && ids[1] && uid !== ids[1]) {
      uid = ids[1]
      r = await graph(`/${uid}/media`, { ...base, ...params }, 'POST')
    }
    return r
  }
  if (post.media_type === 'video' && !(Array.isArray(post.ig_media) && post.ig_media.length)) {
    const r = await make({ media_type: 'REELS', video_url: post.media_url, caption: cap, share_to_feed: 'true' })
    return r.ok ? { ok: true, container: r.id, uid } : r
  }
  const imgs = images(post)
  if (!imgs.length) return { ok: false, error: 'no_media' }
  if (imgs.length === 1) {
    const r = await make({ image_url: imgs[0], caption: cap })
    return r.ok ? { ok: true, container: r.id, uid } : r
  }
  const children = []
  for (const url of imgs) {
    const r = await make({ image_url: url, is_carousel_item: 'true' })
    if (!r.ok) return r
    children.push(r.id)
  }
  const r = await make({ media_type: 'CAROUSEL', children: children.join(','), caption: cap })
  return r.ok ? { ok: true, container: r.id, uid } : r
}

const patch = (cfg, id, filter, body) =>
  sb(cfg, `/rest/v1/tg_posts?id=eq.${Number(id)}${filter}`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ ...body, updated_at: new Date().toISOString() }) })
    .then((r) => (r.ok && Array.isArray(r.data) ? r.data[0] || null : null))

/**
 * Move Instagram posts along: pending → creating → processing → publishing → sent (or failed).
 * Each step is claimed with a conditional update, so the scheduler and the admin panel never publish one post twice.
 */
export async function processInstagram(cfg) {
  const acc = await account(cfg) // also renews the token in time, even in weeks without Instagram posts
  const r = await sb(cfg, `/rest/v1/tg_posts?select=id,ig_status,ig_container,ig_started_at&ig_status=in.(pending,creating,processing)&order=send_at.asc&limit=${PER_RUN}`)
  if (!r.ok || !(r.data || []).length) return { ig: 0 }
  let done = 0, failed = 0
  for (const row of r.data) {
    if (!acc) { await patch(cfg, row.id, '', { ig_status: 'failed', ig_error: "Instagram ulanmagan" }); failed++; continue }
    if (row.ig_status === 'creating') {
      // a run that broke off between claiming and saving the container
      if (Date.now() - Date.parse(row.ig_started_at || 0) > 10 * 60e3) { await patch(cfg, row.id, '&ig_status=eq.creating', { ig_status: 'failed', ig_error: 'interrupted' }); failed++ }
      continue
    }
    let post = null
    if (row.ig_status === 'pending') {
      post = await patch(cfg, row.id, '&ig_status=eq.pending', { ig_status: 'creating', ig_started_at: new Date().toISOString(), ig_error: null })
      if (!post) continue
      const c = await createContainer(acc, post)
      if (!c.ok) { await patch(cfg, row.id, '', { ig_status: 'failed', ig_error: String(c.error).slice(0, 500) }); failed++; continue }
      if (c.uid && c.uid !== acc.use_id) { acc.use_id = c.uid; await setConfig(cfg, 'instagram', acc) }
      post = await patch(cfg, row.id, '&ig_status=eq.creating', { ig_status: 'processing', ig_container: c.container })
      if (!post) continue
    } else post = row

    // photos are usually ready at once; videos take a few minutes, so a later run picks them up
    const s = await graph(`/${post.ig_container}`, { fields: 'status_code,status', access_token: acc.token })
    const code = s.ok ? s.status_code : null
    if (code === 'ERROR' || code === 'EXPIRED') { await patch(cfg, row.id, '', { ig_status: 'failed', ig_error: String(s.status || code).slice(0, 500) }); failed++; continue }
    if (code !== 'FINISHED') {
      if (Date.now() - Date.parse(post.ig_started_at || 0) > GIVE_UP) { await patch(cfg, row.id, '&ig_status=eq.processing', { ig_status: 'failed', ig_error: s.ok ? 'Instagram videoni bir soatda tayyorlamadi' : s.error }); failed++ }
      continue
    }
    const mine = await patch(cfg, row.id, '&ig_status=eq.processing', { ig_status: 'publishing' })
    if (!mine) continue
    const p = await graph(`/${acc.use_id || acc.id}/media_publish`, { creation_id: post.ig_container, access_token: acc.token }, 'POST')
    if (!p.ok) { await patch(cfg, row.id, '', { ig_status: 'failed', ig_error: String(p.error).slice(0, 500) }); failed++; continue }
    const link = await graph(`/${p.id}`, { fields: 'permalink', access_token: acc.token })
    await patch(cfg, row.id, '', { ig_status: 'sent', ig_media_id: String(p.id), ig_permalink: link.ok ? link.permalink || null : null, ig_error: null })
    done++
  }
  return { ig: done, igFailed: failed }
}
