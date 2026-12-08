import type { BookScene, More, Pt, Step } from './scene'

/** Shared helpers for the FIFA Training Centre drawings (ftc.ts, ftc812.ts). */
export const S = { speed: 1.25 }
/** A run with waypoints ends where it stops: add that point (when the run is not the last step), so it is not repeated. */
const stop = (st: Step[], n: number): Step[] => { const l = st[st.length - 1]; return st.length < n && Array.isArray(l[0]) ? [...st, (l as Pt[])[(l as Pt[]).length - 1]] : st }
export const settle = (sc: BookScene): BookScene => ({ ...sc, players: sc.players.map((p) => ({ ...p, p: stop(p.p, sc.steps) })) })
/** In the continuation, a player whose book run ends the drawing stops at its end instead of running it again. */
export const settleMore = (m: More, sc: BookScene): More => {
  const p: Record<string, Step[]> = Object.fromEntries(Object.entries(m.p).map(([k, v]) => [k, stop(v, m.n)]))
  for (const pl of settle(sc).players) {
    const l = pl.p[pl.p.length - 1]
    if (!p[pl.id] && Array.isArray(l[0])) p[pl.id] = [(l as Pt[])[(l as Pt[]).length - 1]]
  }
  return { ...m, p }
}
