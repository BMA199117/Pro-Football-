import { ballAt, extend, posAt, tracks, type BookScene, type More, type Step } from './scene'
import { MORE_U6 } from './more-u6'
import { MORE_U8 } from './more-u8'
import { MORE_U10 } from './more-u10'
import { MORE_U12 } from './more-u12'
import { MORE_F82 } from './more-fifa82'
import { MORE_F81 } from './more-fifa81'
import { MORE_RFS69 } from './more-rfs69'
import { MORE_A14 } from './more-adidas1014'
import { MORE_A17 } from './more-adidas1517'
import { MORE_S100 } from './more-ssg100'
import { U6_SCENES } from './epysa-u6'
import { U8_SCENES } from './epysa-u8'
import { U10_SCENES } from './epysa-u10'
import { U12_SCENES } from './epysa-u12'
import { FIFA82_SCENES } from './fifa82'
import { FIFA81_SCENES } from './fifa81'
import { RFS69_A } from './rfs69a'
import { RFS69_B } from './rfs69b'
import { RFS69_C } from './rfs69c'
import { ADIDAS1014 } from './adidas1014'
import { ADIDAS1517 } from './adidas1517'
import { SSG100 } from './ssg100'
import { PP_SCENES, MORE_PP } from './pos-pp'
import { XA_SCENES, MORE_XA } from './pos-xa'
import { IP_SCENES, MORE_IP } from './pos-ip'
import { DZ_SCENES, MORE_DZ } from './pos-dz'
import { AD_SCENES, MORE_AD } from './pos-ad'
import { VP_SCENES, MORE_VP } from './pos-vp'
import { BC_A, MORE_BC_A } from './barca-a'
import { keepBall } from './more-util'
import { findGk } from './narrate'
import type { Item, Pt } from './scene'
import { BC_B, MORE_BC_B } from './barca-b'
import { BC_C, MORE_BC_C } from './barca-c'
import { FTC, MORE_FTC } from './ftc'
import { FG_A, MORE_FG_A } from './fg-a'
import { FG_B, MORE_FG_B } from './fg-b'
import { FG_C, MORE_FG_C } from './fg-c'

export const RAW: Record<string, BookScene> = { ...U6_SCENES, ...U8_SCENES, ...U10_SCENES, ...U12_SCENES, ...FIFA82_SCENES, ...FIFA81_SCENES, ...RFS69_A, ...RFS69_B, ...RFS69_C, ...ADIDAS1014, ...ADIDAS1517, ...SSG100, ...PP_SCENES, ...XA_SCENES, ...IP_SCENES, ...DZ_SCENES, ...AD_SCENES, ...VP_SCENES, ...BC_A, ...BC_B, ...BC_C, ...FTC, ...FG_A, ...FG_B, ...FG_C }

/** Continuations after the book moment (animation only; the drawing stays as in the book). */
/** keepBall options for Barça drills without their own continuation: [max pass length, defender reach]. */
const KEEP: Record<string, [number, number, Record<string, string>?]> = {
  'bc-26': [30, 25, { tb: 'T', ty: 'T', rr: 'T', tw: 'dT', ly: 'L', lw: 'L', tr: 'L', lb: 'dL', ry: 'R', rb: 'R', lr: 'R', rw: 'dR' }], 'bc-62': [60, 40, { p1: 'B', p3: 'B', p4: 'B', p5: 'B', d: 'B', p2: 'dT', t1: 'T', t2: 'T', t3: 'T', t4: 'T', t5: 'T' }],
  'bc-40': [90, 200, { j1: 'b', j2: 'b' }],
  'bc-22': [90, 200, { d: 'x1', e: 'x2' }],
  'bc-78': [90, 200, { jl: 'w', jt: 'w', jr: 'w', jb: 'w' }],
  'bc-80': [90, 200, { jr: 'b', jc: 'b' }],
  'bc-59': [90, 200, { b1: 'w', b2: 'w', nx: 'x' }], 'bc-46': [40, 200] }
export const MORE: Record<string, More> = { ...MORE_U6, ...MORE_U8, ...MORE_U10, ...MORE_U12, ...MORE_F82, ...MORE_F81, ...MORE_RFS69, ...MORE_A14, ...MORE_A17, ...MORE_S100, ...MORE_PP, ...MORE_XA, ...MORE_IP, ...MORE_DZ, ...MORE_AD, ...MORE_VP, ...MORE_BC_A, ...MORE_BC_B, ...MORE_BC_C, ...MORE_FTC, ...MORE_FG_A, ...MORE_FG_B, ...MORE_FG_C }

/**
 * Every field player gets a number, so the coach can follow who does what ("ko'k 3 pas beradi, to'pni ko'k 5 qabul qiladi").
 * Teams whose players carry role letters from the book (A attacker, D defender…) keep them; keepers and coaches stay unnumbered.
 * Numbers run left to right, top to bottom, at the start position.
 */
function numberPlayers(sc: BookScene): BookScene {
  const gk = findGk(sc)
  const field = sc.players.filter((p) => p.t !== 'c' && p.id !== 'co' && !gk.has(p.id))
  const teams = new Map<string, typeof field>()
  for (const p of field) teams.set(p.t, [...(teams.get(p.t) ?? []), p])
  const label = new Map<string, string>()
  for (const [, ps] of teams) {
    // role letters / numbers from the book stay; their unlabelled team-mates (the queue) continue the numbering
    const free = ps.filter((p) => !p.l)
    if (ps.length < 2 || !free.length) continue
    const top = Math.max(0, ...ps.map((p) => (p.l && /^\d+$/.test(p.l) ? Number(p.l) : 0)))
    const st = (p: (typeof ps)[number]): Pt => { const s = p.p[0]; return (Array.isArray(s[0]) ? (s as Pt[])[(s as Pt[]).length - 1] : s) as Pt }
    ;[...free].sort((a, b) => st(a)[0] - st(b)[0] || st(a)[1] - st(b)[1]).forEach((p, i) => label.set(p.id, String(top + i + 1)))
  }
  return label.size ? { ...sc, players: sc.players.map((p) => (label.has(p.id) ? { ...p, l: label.get(p.id) } : p)) } : sc
}

/**
 * Station letters must stay readable: a letter that a player stands on (at any step) moves to the free side of its cone.
 */
function placeLabels(sc: BookScene): BookScene {
  const spots: Pt[] = []
  for (const p of sc.players) for (let k = 0; k < sc.steps; k++) spots.push(posAt(sc, p, k))
  const clear = (q: Pt) => Math.min(...spots.map((s) => Math.hypot(s[0] - q[0], s[1] - q[1] + 2)))
  let changed = false
  const field = sc.field.map((it): Item => {
    if (it[0] !== 'text' || it[3].length > 2 || clear([it[1], it[2]]) >= 8.5) return it
    // nearest free place (smallest shift that clears every player), else the clearest one in reach
    let best: Pt = [it[1], it[2]], bestD = clear(best)
    for (const r of [5, 7, 9, 11]) {
      for (let a = 0; a < 16; a++) {
        const q: Pt = [it[1] + Math.cos((a * Math.PI) / 8) * r, it[2] + Math.sin((a * Math.PI) / 8) * r]
        if (q[0] < 3 || q[0] > 197 || q[1] < 5 || q[1] > 107) continue
        const d = clear(q)
        if (d > bestD) { best = q; bestD = d }
      }
      if (bestD >= 8.5) break
    }
    changed = true
    return ['text', Math.round(best[0] * 10) / 10, Math.round(best[1] * 10) / 10, it[3]]
  })
  return changed ? { ...sc, field } : sc
}

/**
 * Orderly pressing in the continuation: when the ball moves, only the two nearest opponents close it down;
 * the rest of their team shifts a little and keeps its shape (no swarm around the ball).
 * Players who touch the ball in the next steps are left alone, so tackles and interceptions still happen.
 */
function calm(sc: BookScene): BookScene {
  const book = sc.book
  const trs = tracks(sc)
  if (book === undefined || trs.length !== 1) return sc
  const tr = trs[0]
  const gk = findGk(sc)
  const pos = sc.players.map((p) => Array.from({ length: sc.steps }, (_, k) => posAt(sc, p, k)))
  const changed = new Set<number>()
  const d = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1])
  for (let k = book; k < sc.steps; k++) {
    const h = tr[k]
    const holder = typeof h === 'string' ? sc.players.find((p) => p.id === h) : undefined
    const ball = ballAt(sc, tr, k)
    if (!holder || !ball) continue
    const touches = (id: string) => [k - 1, k, k + 1, k + 2].some((j) => tr[j] === id)
    const press = sc.players.map((p, i) => ({ p, i })).filter(({ p, i }) => p.t !== holder.t && p.t !== 'c' && !p.quiet && !p.ball && !gk.has(p.id) && !touches(p.id)
      && d(pos[i][k], pos[i][k - 1]) > 4 && d(pos[i][k], ball) < d(pos[i][k - 1], ball) - 2)
    if (press.length < 3) continue
    press.sort((a, b) => d(pos[a.i][k], ball) - d(pos[b.i][k], ball))
    for (const { i } of press.slice(2)) {
      const a = pos[i][k - 1], b = pos[i][k]
      const q: Pt = [a[0] + (b[0] - a[0]) * 0.3, a[1] + (b[1] - a[1]) * 0.3]
      // the rest of his continuation keeps the same offset, so later runs start from where he now stands
      const off: Pt = [q[0] - b[0], q[1] - b[1]]
      for (let j = k; j < sc.steps; j++) { if (touches2(tr, sc.players[i].id, j)) break; pos[i][j] = [pos[i][j][0] + off[0], pos[i][j][1] + off[1]] }
      changed.add(i)
    }
  }
  if (!changed.size) return sc
  return { ...sc, players: sc.players.map((p, i) => (changed.has(i) ? { ...p, p: [...Array.from({ length: book }, (_, k) => (p.p[Math.min(k, p.p.length - 1)])), ...pos[i].slice(book)] as Step[] } : p)) }
}
const touches2 = (tr: unknown[], id: string, j: number) => [j, j + 1].some((x) => tr[x] === id)

export const BOOK_SCENES: Record<string, BookScene> = Object.fromEntries(
  Object.entries(RAW).map(([id, sc]) => [id, placeLabels(numberPlayers(calm(MORE[id] ? extend(sc, MORE[id]) : id.startsWith('bc-') ? extend(sc, keepBall(sc, 4, ...(KEEP[id] ?? []))) : sc)))]),
)
