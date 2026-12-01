import type { BookScene, More, Pt, Step } from './scene'

/**
 * FIFA Training Centre sessions (fifatrainingcentre.com), free for every coach.
 * The site gives the organisation in words only (no sizes), so these drawings follow the
 * written organisation; the text in the app is our own short retelling, not FIFA's wording.
 * Ids: ftc<session number>-<part>.
 */
const S = { speed: 1.25 }

// #94 Give and go, part 1 — warm-up: numbered group of 6 throws the ball by hand in order 1→2→…→6;
// after the throw the player runs round a cone into a new space. A dropped ball resets the count.
const SQ_CONES: BookScene['field'] = [['area', 40, 10, 120, 90, 'co'], ['cone', 75, 40, 'y'], ['cone', 125, 40, 'y'], ['cone', 75, 75, 'y'], ['cone', 125, 75, 'y']]

const g94a: BookScene = {
  ...S, steps: 6,
  notes: { 0: ["To'p qo'lda tartib bilan uzatiladi: 1 → 2 → 3 → 4 → 5 → 6", 'Мяч передают руками по порядку: 1 → 2 → 3 → 4 → 5 → 6'] },
  field: SQ_CONES,
  players: [
    { id: 'p1', t: 'b', l: '1', p: [[56, 24], [56, 24], [[66, 30], [82, 34], [84, 46], [70, 50]]] },
    { id: 'p2', t: 'b', l: '2', p: [[144, 26], [140, 28], [140, 28], [[130, 30], [116, 34], [118, 48], [134, 50]]] },
    { id: 'p3', t: 'b', l: '3', p: [[146, 90], [146, 90], [142, 86], [142, 86], [[132, 82], [126, 66], [114, 70], [110, 84]]] },
    { id: 'p4', t: 'b', l: '4', p: [[96, 94], [96, 94], [96, 94], [94, 90], [94, 90], [[86, 86], [68, 84], [64, 70], [56, 62]]] },
    { id: 'p5', t: 'b', l: '5', p: [[50, 72], [50, 72], [50, 72], [50, 72], [54, 72]] },
    { id: 'p6', t: 'b', l: '6', p: [[100, 56], [100, 56], [100, 56], [100, 56], [100, 56], [100, 58]] },
  ],
  balls: [['p1', 'p2', 'p3', 'p4', 'p5', 'p6']],
}
// continuation: 6 throws back to 1 (now in a new place) and the chain goes on; 5 and 6 run round cones
const m94a: More = {
  n: 3,
  p: {
    p5: [[[60, 66], [70, 66], [80, 74], [72, 84]]],
    p1: [[70, 50], [70, 50]],
    p6: [[100, 56], [[108, 50], [124, 46], [128, 34], [112, 28]]],
    p2: [[134, 50], [134, 50], [130, 54]],
  },
  b: [['p1', 'p2', 'p3']],
}

// #94 Give and go, part 2 — the same chain with the feet; the ball must stay inside the square.
// Pass, then move into a new space round a cone. Continuation shows the harder version: one blocker from another team.
const g94b: BookScene = {
  ...S, steps: 6,
  notes: {
    0: ["Endi pas oyoq bilan, yana tartib bo'yicha. To'p kvadratdan chiqmasligi kerak", 'Теперь пас ногой, снова по порядку. Мяч не должен покинуть квадрат'],
    5: ["Murakkablashtirish: boshqa guruhdan bitta to'suvchi qo'shiladi", 'Усложнение: добавляется один блокирующий из другой группы'],
  },
  field: SQ_CONES,
  players: [
    { id: 'p1', t: 'r', l: '1', p: [[58, 56], [58, 56], [[64, 46], [74, 32], [86, 38], [92, 26]]] },
    { id: 'p2', t: 'r', l: '2', p: [[100, 18], [104, 20], [104, 20], [[112, 28], [126, 32], [130, 46], [146, 50]]] },
    { id: 'p3', t: 'r', l: '3', p: [[148, 62], [148, 62], [144, 64], [144, 64], [[136, 70], [122, 68], [118, 82], [130, 92]]] },
    { id: 'p4', t: 'r', l: '4', p: [[110, 92], [110, 92], [110, 92], [106, 90], [106, 90], [[96, 84], [82, 82], [70, 86], [60, 92]]] },
    { id: 'p5', t: 'r', l: '5', p: [[66, 92], [66, 92], [66, 92], [66, 92], [70, 88]] },
    { id: 'p6', t: 'r', l: '6', p: [[100, 56], [100, 56], [100, 56], [100, 56], [100, 56], [98, 60]] },
    { id: 'x', t: 'w', p: [[30, 56]], quiet: true },
  ],
  balls: [['p1', 'p2', 'p3', 'p4', 'p5', 'p6']],
}
const m94b: More = {
  n: 4,
  p: {
    x: [[[40, 56], [70, 56]], [80, 46], [104, 40], [118, 52]],
    p5: [[[76, 82], [88, 74], [80, 66], [64, 70]], [64, 70]],
    p6: [[98, 60], [[108, 66], [124, 70], [126, 80], [138, 78]]],
    p1: [[92, 26], [92, 26], [[100, 24], [112, 20]]],
    p2: [[146, 50], [146, 50], [146, 50], [140, 48]],
  },
  // 6 → 1 goes round the blocker, 1 → 2, then 2 → 3
  b: [['p1', 'p1', 'p2', 'p3']],
}

// #94 Give and go, part 3 — 5v5; two gates in the wide areas. A goal counts only after the team
// has played the ball through a gate (dribbled through it or passed to a team-mate through it).
const g94c: BookScene = {
  ...S, steps: 5,
  notes: { 0: ["Gol faqat to'p qanotdagi darvozachalardan biri orqali o'tgandan keyin hisoblanadi", 'Гол засчитывается, только если мяч прошёл через одни из фланговых воротец'] },
  field: [['area', 30, 8, 140, 94, 'co'], ['goal', 100, 8, 'd', 16], ['goal', 100, 102, 'u', 16],
    ['cones', 'y', [36, 55, 52, 55, 148, 55, 164, 55]]],
  players: [
    { id: 'r1', t: 'r', p: [[100, 92], [100, 90], [102, 84], [104, 78]] },
    { id: 'r2', t: 'r', p: [[154, 74], [156, 72], [[157, 62], [156, 48], [152, 40]], [150, 38], [148, 36]] },
    { id: 'r3', t: 'r', p: [[56, 72], [56, 64], [60, 54], [66, 46], [72, 40]] },
    { id: 'r4', t: 'r', p: [[106, 46], [110, 40], [116, 32], [118, 26], [116, 24]] },
    { id: 'r5', t: 'r', p: [[80, 52], [82, 44], [86, 36], [90, 30]] },
    { id: 'w1', t: 'w', p: [[100, 18], [104, 18], [110, 20], [112, 18], [106, 14]] },
    { id: 'w2', t: 'w', p: [[134, 44], [140, 52], [146, 46], [140, 36], [132, 30]] },
    { id: 'w3', t: 'w', p: [[68, 36], [72, 36], [76, 42], [84, 44]] },
    { id: 'w4', t: 'w', p: [[118, 62], [126, 64], [132, 58], [134, 50]] },
    { id: 'w5', t: 'w', p: [[92, 74], [98, 80], [102, 76], [104, 70]] },
  ],
  balls: [['r1', 'r2', 'r2', 'r4', [100, 9, 1]]],
}
// continuation: white restart from their end, go through the left gate and score at the other goal
const m94c: More = {
  n: 5,
  p: {
    w1: [[100, 14], [96, 18], [92, 24]],
    w3: [[70, 40], [52, 38], [[45, 48], [44, 62], [48, 70]], [54, 74], [58, 72]],
    w5: [[104, 64], [96, 70], [86, 76], [80, 82], [80, 86]],
    w2: [[124, 38], [120, 50], [120, 62], [118, 74], [114, 80]],
    w4: [[130, 56], [126, 66], [122, 76], [118, 86]],
    r1: [[104, 80], [100, 86], [96, 90], [94, 92]],
    r3: [[70, 44], [60, 50], [56, 60], [64, 70], [66, 82]],
    r2: [[140, 40], [130, 50], [124, 62], [128, 76], [112, 84]],
    r4: [[110, 34], [100, 44], [92, 56], [88, 68], [90, 80]],
    r5: [[88, 34], [80, 46], [74, 58], [70, 70], [74, 80]],
  },
  b: [[0], ['w1', 'w3', 'w3', 'w5', [100, 101, 1]]],
}

/** A run with waypoints ends where it stops: add that point, so the run is not repeated in the next steps. */
const stop = (st: Step[]): Step[] => { const l = st[st.length - 1]; return Array.isArray(l[0]) ? [...st, (l as Pt[])[(l as Pt[]).length - 1]] : st }
const settle = (sc: BookScene): BookScene => ({ ...sc, players: sc.players.map((p) => ({ ...p, p: stop(p.p) })) })
const settleMore = (m: More): More => ({ ...m, p: Object.fromEntries(Object.entries(m.p).map(([k, v]) => [k, stop(v)])) })

export const FTC: Record<string, BookScene> = { 'ftc94-1': settle(g94a), 'ftc94-2': settle(g94b), 'ftc94-3': settle(g94c) }
export const MORE_FTC: Record<string, More> = { 'ftc94-1': settleMore(m94a), 'ftc94-2': settleMore(m94b), 'ftc94-3': settleMore(m94c) }
