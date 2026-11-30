import { initKV, kvFlush } from './kv'

// Read the device storage into memory first: the app modules read their records when they load.
// A dynamic import keeps them from loading before that.
initKV()
  .catch(() => { /* kv falls back to localStorage on its own */ })
  .then(() => import('./boot'))
  .then(({ start }) => start())

// Push any queued save to the device when the app goes to the background (phones may kill it there).
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void kvFlush() })
