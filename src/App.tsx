import { lazy, Suspense, useEffect, useState } from 'react'
import { Ic } from './components/Icon'
import { usePrefs, setPrefs, type Tab } from './store'
import { useTabHistory } from './back'
import { useT } from './hooks'
import { Plan } from './pages/Plan'
import { Home } from './pages/Home'
import { Drills } from './pages/Drills'
import { Team } from './pages/Team'
import { Calendar } from './pages/Calendar'
import { Knowledge } from './pages/Knowledge'
import { Profile } from './pages/Profile'
import { Library } from './pages/Library'
import { useSync } from './sync'
import { SyncBadge, SyncPanel, OfflineBar, StorageBar } from './components/SyncPanel'
import { useIsAdmin } from './admin/api'

const AdminApp = lazy(() => import('./admin/Admin'))
const isAdminHash = () => location.hash.replace(/^#\/?/, '').startsWith('admin')
import { SharedDrill } from './components/SharedDrill'

const ICON: Record<Tab, React.ReactNode> = {
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>,
  plan: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>,
  drills: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4l7 15H5z" /><path d="M8 13h8" /></svg>,
  team: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 20c0-2.5 1.5-4.5 4-4.5" /></svg>,
  know: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M8 7h6" /></svg>,
  books: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="5" height="16" rx="1" /><rect x="9.5" y="4" width="5" height="16" rx="1" /><path d="M16.5 5.5l3.6-1 3 14.5-3.6 1z" /></svg>,
  cal: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>,
  me: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></svg>,
}
const TABS: Tab[] = ['home', 'plan', 'drills', 'know', 'books', 'team', 'cal']

export default function App() {
  const [adminView, setAdminView] = useState(isAdminHash)
  const { theme } = usePrefs()
  useEffect(() => { if (theme) document.documentElement.dataset.theme = theme; else delete document.documentElement.dataset.theme }, [theme])
  useEffect(() => {
    const on = () => setAdminView(isAdminHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  if (adminView) return <Suspense fallback={<p className="muted" style={{ padding: 24 }}>…</p>}><AdminApp /></Suspense>
  return <CoachApp />
}

function CoachApp() {
  const { tab, lang, theme } = usePrefs()
  useTabHistory<Tab>(tab, (t) => setPrefs({ tab: t }))
  const admin = useIsAdmin()
  const { t } = useT()
  const [sync, setSync] = useState(false)
  const { email } = useSync()
  useEffect(() => { const on = () => setSync(true); window.addEventListener('pf-open-account', on); return () => window.removeEventListener('pf-open-account', on) }, [])
  useEffect(() => { document.documentElement.lang = lang; document.title = t('appName') }, [lang, t])
  const Page = { home: Home, plan: Plan, drills: Drills, team: Team, cal: Calendar, know: Knowledge, books: Library, me: Profile }[tab]
  return (
    <div className="app">
      <header className="mtop" aria-hidden="true"><span className="mbrand">{t('appName')}</span></header>
      <aside className="rail">
        <div className="brand">{t('appName')}<small>{t('sub')}</small></div>
        <nav className="nav">
          {TABS.map((k) => (
            <button key={k} aria-current={tab === k} onClick={() => setPrefs({ tab: k })}>{ICON[k]}<span>{t(k)}</span></button>
          ))}
          {/* on the phone the profile opens from the avatar in the top bar */}
          <button className="nav-me" aria-current={tab === 'me'} onClick={() => setPrefs({ tab: 'me' })}>{ICON.me}<span>{t('me')}</span></button>
        </nav>
        <div className="rail-foot">
          {admin && <a className="admin-link" href="#admin" title="Admin panel"><Ic n="gear" /><span className="slabel"> Admin panel</span></a>}
          <div className="row-ctl">
            <SyncBadge onClick={() => (email ? setPrefs({ tab: 'me' }) : setSync(true))} />
            <ThemeButton theme={theme} />
          </div>
          <div className="lang" role="group" aria-label="Til / Язык">
            {(['uz', 'ru'] as const).map((l) => (
              <button key={l} aria-pressed={lang === l} onClick={() => setPrefs({ lang: l })}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </aside>
      <main><StorageBar /><OfflineBar /><div className="wrap"><Page /></div></main>
      {sync && <SyncPanel onClose={() => setSync(false)} />}
      <SharedDrill />
    </div>
  )
}

/** Sun / moon switch: shows the mode you switch TO, with its name as the tooltip. */
function ThemeButton({ theme }: { theme?: 'light' | 'dark' }) {
  const { t } = useT()
  const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const label = dark ? t('themeLight') : t('themeDark')
  return (
    <button className="theme-btn" aria-label={label} title={label} onClick={() => setPrefs({ theme: dark ? 'light' : 'dark' })}>
      <Ic n={dark ? 'sun' : 'moon'} />
    </button>
  )
}
