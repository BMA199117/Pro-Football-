// Instagram sends the admin back here after "Instagram'ni ulash" (admin panel → Telegram bot → Instagram).
// GET /api/ig/callback?code=…&state=…  → saves the account, then returns to the admin panel with #admin?ig=…
// This exact address must be in the Meta app: Instagram → API setup with Instagram login → Set up Instagram business login → OAuth redirect URIs.
import { config } from '../tg/_lib.js'
import { getConfig, setConfig } from '../tg/cron.js'
import { igApp, connect, callbackUrl } from './_ig.js'

const back = (origin, result) => new Response(null, { status: 302, headers: { Location: `${origin}/#admin?ig=${encodeURIComponent(result)}`, 'Cache-Control': 'no-store' } })

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url)
  const origin = url.origin
  const cfg = config(env)
  const app = igApp(env)
  if (!cfg.sbUrl || !cfg.service || app.missing.length) return back(origin, 'not_configured')
  if (url.searchParams.get('error')) return back(origin, 'denied') // "Не разрешать" was pressed

  const state = url.searchParams.get('state') || ''
  const code = (url.searchParams.get('code') || '').replace(/#_$/, '')
  const saved = await getConfig(cfg, 'ig_state')
  if (!saved || !state || saved.state !== state || Date.parse(saved.exp) < Date.now()) return back(origin, 'expired')
  await setConfig(cfg, 'ig_state', { state: null }) // one use only
  if (!code) return back(origin, 'denied')

  try {
    const acc = await connect(app, code, callbackUrl(origin))
    const r = await setConfig(cfg, 'instagram', acc)
    return back(origin, r.ok ? 'ok' : 'save_failed')
  } catch (e) {
    return back(origin, 'error:' + String(e.message || e).slice(0, 160))
  }
}
