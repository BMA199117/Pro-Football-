import { useId, useMemo, type ReactNode } from 'react'
import { frameAt, marks, posAt, type BookScene, type Item, type Player, type Pt } from '../book/scene'
import { Frame, MarkPaths, TEAM, fieldItem, viewOf } from './BookPitch'

/**
 * "3D" look of a drill: the pitch is seen from behind one touchline at an angle (as from a stand),
 * and the players are small running figures with their number above the head.
 *
 * The grass and everything lying on it (lines, cones, letters, arrows) is the normal flat drawing,
 * tilted with CSS 3D. The figures and the ball stand upright on top; their place is projected with
 * the same numbers as the CSS tilt, so their feet stay on the right spot of the grass.
 */
const TILT = 42 // degrees the pitch leans back
const P = 260 // eye distance, in drawing units
const CROP = 0.84 // the tilted pitch is lower than the flat one: show only the band it fills
const S = 0.88 // near side looks bigger: draw the pitch a little smaller so its near corners stay in the picture
const sin = Math.sin((TILT * Math.PI) / 180), cos = Math.cos((TILT * Math.PI) / 180)

/** Screen point (drawing units) of pitch point q, and how much nearer/farther things there look. */
function project(q: Pt, c: Pt): { at: Pt; k: number } {
  const dx = q[0] - c[0], dy = q[1] - c[1]
  const z = dy * sin
  const k = P / (P - z)
  return { at: [c[0] + S * dx * k, c[1] + S * dy * cos * k], k: S * k }
}

/**
 * Close-up on where the drill happens: the box of every player's spot (all steps) and the field items,
 * as seen tilted. Returns the zoom and the box point (fractions) to put in the middle.
 */
function closeUp(sc: BookScene, view: [number, number], c: Pt): { z: number; q: Pt } {
  if (sc.field.some((it) => it[0] === 'pitch')) return { z: 1, q: [0.5, 0.5] }
  const pts: Pt[] = []
  for (const p of sc.players) for (let k = 0; k < sc.steps; k++) pts.push(posAt(sc, p, k))
  for (const it of sc.field as Item[]) {
    if (it[0] === 'area' || it[0] === 'zone') { const [, x, y, w, h] = it as [string, number, number, number, number]; pts.push([x, y], [x + w, y + h], [x + w, y], [x, y + h]) }
    else if (typeof it[1] === 'number' && typeof it[2] === 'number') pts.push([it[1], it[2]])
  }
  const pr = pts.map((q) => project(q, c).at)
  const xs = pr.map((q) => q[0]), ys = pr.map((q) => q[1])
  // room for the figures' height above their feet
  const x0 = Math.min(...xs) - 8, x1 = Math.max(...xs) + 8, y0 = Math.min(...ys) - 22, y1 = Math.max(...ys) + 6
  const z = Math.max(1, Math.min(2.4, view[1] / (x1 - x0), (110 * CROP) / (y1 - y0)))
  return { z, q: [((x0 + x1) / 2 - view[0]) / view[1], (y0 + y1) / 2 / 110] }
}

const SKIN = '#E7B48C', HAIR = '#2B1D14'

/** A running figure, feet at (0, 0), about 15 units tall at k = 1. phase: stride, 0 = standing. */
function figure(p: Player, at: Pt, k: number, phase: number, face: number, key: string, lean: number): ReactNode {
  const c = TEAM[p.t]
  const coach = p.t === 'c'
  const shirt = coach ? '#1E2A24' : c.fill
  const edge = coach ? '#0E1612' : c.stroke
  const shorts = coach ? '#1E2A24' : p.t === 'w' ? '#1F3B8F' : '#F4F4F4'
  const socks = coach ? '#1E2A24' : c.fill
  const sw = Math.sin(phase) * 0.62
  const leg = (a: number, back: boolean) => {
    const hx = 0, hy = -6.2
    const kx = hx + Math.sin(a) * 3.1, ky = hy + Math.cos(a) * 3.1
    // the knee bends on the back stroke
    const fa = a + (back ? -0.5 : 0.15)
    const fx = kx + Math.sin(fa) * 3.1, fy = ky + Math.cos(fa) * 3.1
    return (
      <g>
        <path d={`M${hx} ${hy}L${kx.toFixed(2)} ${ky.toFixed(2)}`} stroke={SKIN} strokeWidth={1.6} strokeLinecap="round" />
        <path d={`M${kx.toFixed(2)} ${ky.toFixed(2)}L${fx.toFixed(2)} ${fy.toFixed(2)}`} stroke={socks} strokeWidth={1.45} strokeLinecap="round" />
        <path d={`M${fx.toFixed(2)} ${fy.toFixed(2)}l1.1 0.1`} stroke="#151515" strokeWidth={1.1} strokeLinecap="round" />
      </g>
    )
  }
  const arm = (a: number) => {
    const sx = 0, sy = -10.6
    const ex = sx + Math.sin(a) * 2.4, ey = sy + Math.cos(a) * 2.4
    const hx = ex + Math.sin(a + 0.9) * 2.1, hy = ey + Math.cos(a + 0.9) * 2.1
    return <path d={`M${sx} ${sy}L${ex.toFixed(2)} ${ey.toFixed(2)}L${hx.toFixed(2)} ${hy.toFixed(2)}`} stroke={SKIN} strokeWidth={1.15} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  }
  return (
    <g key={key} transform={`translate(${at[0].toFixed(2)} ${at[1].toFixed(2)}) scale(${(k * 0.82).toFixed(3)})`}>
      <ellipse rx={3.2} ry={1.05} fill="rgba(0,0,0,.28)" />
      <g transform={`scale(${face} 1) rotate(${lean.toFixed(1)})`}>
        {leg(-sw, sw > 0)}
        {arm(sw * 1.1)}
        <path d="M-2.3 -11.6h4.6l0.3 5.7h-5.2z" fill={shirt} stroke={edge} strokeWidth={0.35} strokeLinejoin="round" />
        <path d="M-2.4 -6.4h4.8l0.3 1.9h-2.3l-0.3 -0.7l-0.3 0.7h-2.4z" fill={shorts} />
        {leg(sw, sw <= 0)}
        {arm(-sw * 1.1)}
        <circle cx={0.2} cy={-13.4} r={1.75} fill={SKIN} />
        <path d="M-1.6 -13.8a1.75 1.75 0 0 1 3.4 -0.5q-1.4 -0.6 -3.4 0.5z" fill={HAIR} />
      </g>
      {p.l && (
        <g transform="translate(0 -19.6)">
          <circle r={3.3} fill={coach ? '#1E2A24' : c.fill} stroke={coach ? '#fff' : c.stroke} strokeWidth={0.5} />
          <text y={1.45} fontSize={4.1} fontWeight={800} fill={coach ? '#fff' : c.text} textAnchor="middle">{p.l}</text>
        </g>
      )}
    </g>
  )
}

function ball3d(at: Pt, k: number, key: string): ReactNode {
  return (
    <g key={key} transform={`translate(${at[0].toFixed(2)} ${at[1].toFixed(2)}) scale(${(k * 0.8).toFixed(3)})`}>
      <ellipse cy={0.2} rx={1.5} ry={0.5} fill="rgba(0,0,0,.3)" />
      <circle cy={-1.2} r={1.25} fill="#fff" stroke="#222" strokeWidth={0.25} />
      <circle cy={-1.2} r={0.45} fill="#222" />
    </g>
  )
}

export function Pitch3D({ scene, t, step, stepOpacity = 1, arrows, maxHeight }: { scene: BookScene; t: number; step?: number; stepOpacity?: number; arrows?: boolean; maxHeight?: number }) {
  const id = 'p3' + useId().replace(/:/g, '')
  const view = viewOf(scene)
  const c: Pt = [view[0] + view[1] / 2, 55]
  const f = frameAt(scene, t)
  // a moment earlier: who is running, and which way
  const g = frameAt(scene, Math.max(0, t - 0.03))
  const prev = new Map(g.players.map((x) => [x.p.id, x.at]))
  const ball = f.balls[0]
  const people = f.players.map(({ p, at }) => {
    const b = prev.get(p.id) ?? at
    const dx = at[0] - b[0], dy = at[1] - b[1]
    const moving = Math.hypot(dx, dy) > 0.02
    const face = moving && Math.abs(dx) > 0.004 ? Math.sign(dx) : ball && Math.abs(ball[0] - at[0]) > 1 ? Math.sign(ball[0] - at[0]) : 1
    const phase = moving ? t * 13 + p.id.length : 0
    const pr = project(at, c)
    return { p, pr, face, phase, lean: moving ? 6 : 0 }
  }).sort((a, b) => a.pr.at[1] - b.pr.at[1])
  const balls = f.balls.map((b) => project(b, c))
  const zoom = useMemo(() => closeUp(scene, view, c), [scene, view[0], view[1]])
  const zt = `scale(${zoom.z.toFixed(3)}) translate(${((0.5 / zoom.z - zoom.q[0]) * 100).toFixed(2)}%, ${((0.5 / zoom.z - zoom.q[1]) * 100).toFixed(2)}%)`
  const tilt = `perspective(calc(${(P / view[1]).toFixed(4)} * 100cqw)) scale(${S}) rotateX(${TILT}deg)`
  return (
    <div className="p3d" style={{ aspectRatio: `${view[1]} / ${110 * CROP}`, maxWidth: maxHeight ? (maxHeight * view[1]) / (110 * CROP) : undefined }}>
      <div className="p3d-box" style={{ aspectRatio: `${view[1]} / 110` }}>
       <div className="p3d-zoom" style={{ transform: zt }}>
        {/* grass that runs on past the drawing, so the tilted pitch has no visible edge */}
        <div className="p3d-grass" style={{ transform: tilt, backgroundSize: `${(2 * 10.67 * 100) / view[1]}% 100%` }} />
        <div className="p3d-ground" style={{ transform: tilt }}>
          <Frame id={id} view={view}>
            {scene.field.map((it, i) => fieldItem(it, i, id + 'net', scene.fs?.[i]))}
            {arrows && step !== undefined && step < scene.steps - 1 && stepOpacity > 0 && <MarkPaths scene={scene} ms={marks(scene, step, step + 1)} id={id} opacity={stepOpacity} />}
          </Frame>
        </div>
        <svg className="p3d-top" viewBox={`${view[0]} 0 ${view[1]} 110`} aria-hidden="true">
          {people.map(({ p, pr, face, phase, lean }) => figure(p, pr.at, pr.k * (scene.ps ?? 1), phase, face, 'f' + p.id, lean * face))}
          {balls.map((b, i) => ball3d(b.at, b.k * (scene.bs ?? 1), 'b' + i))}
        </svg>
       </div>
      </div>
    </div>
  )
}
