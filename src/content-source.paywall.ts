/* Production version of content-source.ts: only the catalog ships; details come from the server. */
import type { Drill } from './types'
import type { Details } from './premium/split'
import catalog from './generated/catalog.json'
import { FTC_ROWS, BENEFITS_FTC, OPEN_DRILLS } from './library-ftc'
import { FTC, MORE_FTC } from './book/ftc'
import { extend } from './book/scene'

export const PAYWALL_BUILD = true
/** open drills (FIFA Training Centre) ship whole, so they need no server row */
const open = new Map(FTC_ROWS.map(([id, , , , , , , , desc, , points]) => [id, { desc: { uz: desc[0], ru: desc[1] }, points: points.map(([uz, ru]) => ({ uz, ru })) }]))
export const CATALOG: Drill[] = (catalog as Drill[]).map((d) => (OPEN_DRILLS.has(d.id) ? { ...d, ...open.get(d.id)! } : d))
export const localDetails = (id: string): Details | undefined => {
  if (!OPEN_DRILLS.has(id)) return undefined
  const sc = FTC[id]
  return { ...open.get(id), scene: sc && MORE_FTC[id] ? extend(sc, MORE_FTC[id]) : sc, benefit: BENEFITS_FTC[id] }
}
