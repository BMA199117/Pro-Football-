import type { BookScene, More, Pt, Step } from './scene'
import { replay } from './more-util'
import { S, settle, settleMore } from './ftc-util'
import { FTC_812, MORE_FTC_812 } from './ftc812'

/**
 * FIFA Training Centre sessions (fifatrainingcentre.com), free for every coach.
 * The site gives the organisation in words only (no sizes), so these drawings follow the
 * written organisation; the text in the app is our own short retelling, not FIFA's wording.
 * Ids: ftc<session number>-<part>.
 */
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


// ---------- FIFA video session: a good first touch (warm-up in the centre circle) ----------
// Organisation from the video: centre circle, one team inside, the other on the circle line; coach outside.
const C = 100, M = 55
/** a point on a ring round the centre spot (deg: 0 = right, 90 = up) */
const ring = (deg: number, r = 47): Pt => [Math.round(C + r * Math.cos((deg * Math.PI) / 180)), Math.round(M - r * Math.sin((deg * Math.PI) / 180))]
const CIRC: BookScene['field'] = [['line', 100, 4, 100, 106], ['circle', C, M, 42]]

// 1 — everyone dribbles inside the circle, head up; the coach calls a body part ("Knee!"):
// stop the ball with it, then dribble on. Later two or three parts in a row.
const gft1: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["Hamma doira ichida to'p olib yuradi, bosh ko'tarilgan", 'Все ведут мяч в круге, голова поднята'],
    2: ["Murabbiy: «Tizza!» To'pni to'xtatib, tizza bilan tegasiz", 'Тренер: «Колено!» Остановите мяч и коснитесь его коленом'],
    3: ["Keyin yana olib yurishda davom etasiz", 'Затем продолжаете ведение'],
  },
  field: CIRC,
  players: [
    { id: 'co', t: 'c', l: 'T', p: [ring(330, 54)] },
    { id: 'a1', t: 'o', ball: true, p: [[80, 40], [[86, 34], [96, 32]], [104, 34], [104, 34], [[110, 38], [116, 46]]] },
    { id: 'a2', t: 'o', ball: true, p: [[118, 62], [[122, 54], [124, 46]], [120, 40], [120, 40], [[114, 36], [106, 28]]] },
    { id: 'a3', t: 'o', ball: true, p: [[94, 78], [[86, 80], [78, 76]], [72, 70], [72, 70], [[70, 62], [74, 54]]] },
    { id: 'a4', t: 'o', ball: true, p: [[70, 56], [[68, 64], [74, 70]], [82, 66], [82, 66], [[90, 62], [96, 56]]] },
    { id: 'b1', t: 'b', ball: true, p: [[108, 48], [[100, 52], [92, 50]], [88, 44], [88, 44], [[86, 36], [90, 28]]] },
    { id: 'b2', t: 'b', ball: true, p: [[128, 76], [[120, 82], [110, 84]], [104, 80], [104, 80], [[100, 74], [104, 66]]] },
    { id: 'b3', t: 'b', ball: true, p: [[90, 24], [[80, 26], [72, 34]], [70, 42], [70, 42], [[72, 48], [80, 50]]] },
    { id: 'b4', t: 'b', ball: true, p: [[112, 92], [[118, 88], [128, 82]], [134, 74], [134, 74], [[136, 66], [132, 58]]] },
  ],
}
const mft1: More = {
  n: 2,
  p: {
    a1: [[126, 62], [118, 76]], a2: [[116, 24], [128, 32]], a3: [[70, 68], [80, 80]], a4: [[100, 44], [110, 40]],
    b1: [[80, 34], [70, 44]], b2: [[96, 78], [88, 86]], b3: [[88, 62], [98, 68]], b4: [[136, 46], [138, 38]],
  },
}

// 2 — dribble, then swap balls: two players dribble towards each other, call names, take the other's ball and go on
const gft2: BookScene = {
  ...S, steps: 4,
  notes: {
    1: ["Bir-biringizga qarab olib borasiz va ismni aytasiz", 'Ведёте мяч навстречу друг другу и называете имя'],
    2: ["To'plarni almashtirasiz: sherigingizning to'pini olib, davom etasiz", 'Меняетесь мячами: забираете мяч партнёра и ведёте дальше'],
  },
  field: CIRC,
  players: [
    { id: 'co', t: 'c', l: 'T', p: [ring(330, 54)] },
    { id: 'a1', t: 'o', p: [[72, 44], [86, 46], [90, 48], [[96, 56], [100, 66]]] },
    { id: 'b1', t: 'b', p: [[116, 54], [100, 52], [96, 50], [[90, 42], [86, 32]]] },
    { id: 'a2', t: 'o', p: [[96, 88], [104, 80], [106, 76], [[112, 70], [122, 66]]] },
    { id: 'b2', t: 'b', p: [[124, 66], [114, 70], [110, 72], [[102, 80], [94, 84]]] },
    { id: 'a3', t: 'o', p: [[106, 22], [[98, 24], [90, 28]], [84, 34], [80, 42]] },
    { id: 'b3', t: 'b', p: [[136, 46], [[132, 38], [124, 32]], [116, 30], [110, 30]] },
  ],
  balls: [
    ['a1', 'a1', [91, 49], 'b1'], ['b1', 'b1', [95, 50], 'a1'],
    ['a2', 'a2', [107, 75], 'b2'], ['b2', 'b2', [109, 73], 'a2'],
    ['a3', 'a3', 'a3', 'a3'], ['b3', 'b3', 'b3', 'b3'],
  ],
}

// 3 — orange inside with a ball, blue on the circle line: pass out, get it back (one-two),
// control it with an open body and dribble on to another outside player. 30 s, then swap roles.
const OUT = [90, 135, 180, 225, 270, 315, 0, 45]
const outers = OUT.map((d, i) => ({ id: 'w' + (i + 1), t: 'b' as const, p: [ring(d)] as Step[] }))
const gft3: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["To'q sariqlar doira ichida, ko'klar chiziqda turadi", 'Оранжевые в круге, синие стоят на линии'],
    1: ["Bo'sh sherikni topib, bir-ikki (devor pas) o'ynaysiz", 'Находите свободного партнёра и играете в стенку'],
    3: ["To'pni ochiq tana bilan qabul qilib, keyingi sherikni qidirasiz", 'Принимаете мяч открытым корпусом и ищете следующего партнёра'],
  },
  field: CIRC,
  players: [
    { id: 'co', t: 'c', l: 'T', p: [ring(20, 58)] },
    ...outers.map((o) => {
      if (o.id === 'w3') return { ...o, p: [ring(180), ring(180), [54, 55], [54, 55]] as Step[] } // receives on the left
      if (o.id === 'w7') return { ...o, p: [ring(0), ring(0), [146, 55], [146, 55]] as Step[] } // receives on the right
      return o
    }),
    { id: 'o1', t: 'o', p: [[82, 48], [72, 52], [70, 54], [68, 50], [[74, 44], [86, 40]]] },
    { id: 'o2', t: 'o', p: [[118, 62], [128, 58], [130, 56], [132, 60], [[126, 66], [114, 70]]] },
    { id: 'o3', t: 'o', p: [[96, 76], [[90, 82], [86, 86]]], quiet: true },
    { id: 'o4', t: 'o', p: [[104, 30], [[108, 24], [112, 22]]], quiet: true },
  ],
  balls: [['o1', 'o1', 'w3', 'o1', 'o1'], ['o2', 'o2', 'w7', 'o2', 'o2']],
}
const mft3: More = {
  n: 4,
  p: {
    o1: [[94, 30], [96, 26], [94, 24], [[100, 34], [104, 46]]],
    w1: [ring(90), ring(90), [100, 9], [100, 9]],
    o2: [[106, 80], [104, 84], [104, 86], [[98, 78], [92, 66]]],
    w5: [ring(270), ring(270), [100, 101], [100, 101]],
    o3: [[80, 78], [74, 74], [[80, 66], [86, 60]]],
    o4: [[120, 30], [126, 36], [[120, 44], [114, 48]]],
  },
  b: [['o1', 'w1', 'o1', 'o1'], ['o2', 'w5', 'o2', 'o2']],
}

// 4 — two passes: one-two, the outside player moves to one side (hand signal), second pass there and back, then run on
const gft4: BookScene = {
  ...S, steps: 7,
  notes: {
    0: ["Endi har safar ikkita pas", 'Теперь каждый раз две передачи'],
    3: ["Chiziqdagi o'yinchi yon tomonga ochiladi va qo'li bilan qayerga pas kerakligini ko'rsatadi", 'Игрок на линии смещается в сторону и рукой показывает, куда дать пас'],
    6: ["Ikkinchi qaytarma pasni qabul qilib, keyingi sherikka olib borasiz", 'Принимаете вторую скидку и ведёте мяч к следующему партнёру'],
  },
  field: CIRC,
  players: [
    { id: 'co', t: 'c', l: 'T', p: [ring(20, 58)] },
    ...outers.map((o) => (o.id === 'w3'
      ? { ...o, p: [ring(180), ring(180), ring(180), [[52, 46], ring(150)], ring(150), ring(150), ring(150)] as Step[] }
      : o)),
    { id: 'o1', t: 'o', p: [[84, 58], [70, 58], [68, 58], [68, 56], [68, 50], [70, 44], [[80, 40], [92, 36]]] },
    { id: 'o2', t: 'o', p: [[118, 46]] },
    { id: 'o3', t: 'o', p: [[100, 78]] },
    { id: 'o4', t: 'o', p: [[112, 64]] },
  ],
  balls: [['o1', 'o1', 'w3', 'o1', 'w3', 'o1', 'o1']],
}

// 5 — Part 1, control and shoot: 30×20 m, goals with keepers at both ends, two cones 5 m apart in the middle.
// Blue starts at the right cone, orange at the left; each curves round the other cone, takes a pass from the side,
// controls with the first touch and shoots with the second. The passer takes the cone.
const A30: BookScene['field'] = [['area', 40, 10, 120, 80, 'c'], ['goal', 40, 50, 'r', 22], ['goal', 160, 50, 'l', 22], ['cone', 90, 50, 'y'], ['cone', 110, 50, 'y']]
const gft5: BookScene = {
  ...S, steps: 4,
  notes: {
    1: ["Markazdagi o'yinchi ikkinchi konusni aylanib, pasga qarab harakatlanadi", 'Центральный игрок огибает вторую фишку и движется навстречу пасу'],
    2: ["Birinchi teginish bilan to'pni darvoza tomonga yo'naltiradi", 'Первым касанием направляет мяч в сторону ворот'],
    3: ["Ikkinchi teginishda zarba", 'Вторым касанием удар'],
  },
  field: A30,
  players: [
    { id: 'gl', t: 'k', p: [[44, 50], [44, 50], [44, 50], [44, 52]] },
    { id: 'gr', t: 'k', p: [[156, 50], [156, 50], [156, 50], [156, 48]] },
    { id: 'bc', t: 'b', p: [[110, 54], [[100, 60], [90, 60], [84, 54]], [78, 52], [78, 52]] },
    { id: 'oc', t: 'o', p: [[90, 46], [[100, 40], [110, 40], [116, 46]], [122, 48], [122, 48]] },
    { id: 'bl1', t: 'b', p: [[66, 96], [66, 96], [66, 96], [[86, 80], [108, 56]]] },
    { id: 'bl2', t: 'b', p: [[60, 100]], quiet: true },
    { id: 'ol1', t: 'o', p: [[134, 4], [134, 4], [134, 4], [[114, 20], [92, 44]]] },
    { id: 'ol2', t: 'o', p: [[140, 0]], quiet: true },
    { id: 'co', t: 'c', l: 'T', p: [[100, 100]] },
  ],
  balls: [['bl1', 'bl1', 'bc', [41, 46, 1]], ['ol1', 'ol1', 'oc', [159, 54, 1]]],
}

// 6 — Part 2, passing into 2v2: two mini-goals 10 m behind one big goal, a cone in each near corner.
// From behind the mini-goal a pass to the corner player, who controls and passes into the mini-goal; the passer sprints in.
// The coach plays to the pair that scored in the mini-goal first: 2v2 to the far goal.
const A2: BookScene['field'] = [['area', 55, 20, 90, 70, ''], ['goal', 55, 55, 'r', 20], ['goal', 145, 55, 'l', 20],
  ['mini', 26, 32, 'r'], ['mini', 26, 78, 'r'], ['cone', 55, 20, 'b'], ['cone', 55, 90, 'o']]
const gft6: BookScene = {
  ...S, steps: 7,
  notes: {
    1: ["Burchakdagi o'yinchi pasni birinchi teginishda yo'naltiradi", 'Игрок у угловой фишки направляет мяч первым касанием'],
    2: ["Ikkinchi teginishda kichik darvozaga pas, pas bergan sherik maydonga yuguradi", 'Вторым касанием пас в мини-ворота, партнёр вбегает на поле'],
    3: ["Murabbiy birinchi bo'lgan juftlikka to'p beradi: 2×2 uzoq darvozaga", 'Тренер отдаёт мяч паре, которая успела первой: 2×2 на дальние ворота'],
  },
  field: A2,
  players: [
    { id: 'gl', t: 'k', p: [[59, 55]] },
    { id: 'gr', t: 'k', p: [[141, 55], [141, 55], [141, 55], [141, 55], [141, 52], [140, 56], [140, 58]] },
    { id: 'co', t: 'c', l: 'T', p: [[34, 55]] },
    { id: 'bq', t: 'b', p: [[14, 30], [14, 30], [[30, 24], [48, 26]], [66, 28], [82, 32], [98, 36], [110, 40]] },
    { id: 'bk', t: 'b', p: [[58, 24], [56, 26], [56, 26], [64, 40], [[72, 44], [82, 48]], [92, 50], [100, 52]] },
    { id: 'oq', t: 'o', p: [[14, 80], [14, 80], [[30, 86], [46, 84]], [58, 66], [84, 40], [100, 44], [108, 46]] },
    { id: 'ok', t: 'o', p: [[58, 86], [56, 84], [56, 84], [66, 74], [80, 64], [90, 58], [98, 58]] },
    { id: 'bq2', t: 'b', p: [[8, 26]], quiet: true },
    { id: 'oq2', t: 'o', p: [[8, 84]], quiet: true },
  ],
  balls: [['bq', 'bk', [27, 34], 0], ['oq', 'ok', [27, 76], 0], [0, 0, 'co', 'bk', 'bk', 'bq', [144, 50, 1]]],
}

// 7 — Part 3, small-sided game: players beside their own goal; the coach calls two numbers (blues, then oranges),
// those players run in, and the coach passes to the team with fewer players.
const A3: BookScene['field'] = [['area', 50, 20, 100, 70, ''], ['goal', 50, 55, 'r', 20], ['goal', 150, 55, 'l', 20]]
const gft7: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["Murabbiy ikki son aytadi, masalan «2, 3!»: 2 ta ko'k va 3 ta to'q sariq kiradi", 'Тренер называет два числа, например «2, 3!»: входят 2 синих и 3 оранжевых'],
    1: ["To'p kam sonli jamoaga beriladi", 'Мяч получает команда, где игроков меньше'],
  },
  field: A3,
  players: [
    { id: 'gl', t: 'k', p: [[54, 55]] },
    { id: 'gr', t: 'k', p: [[146, 55], [146, 55], [146, 55], [146, 52], [146, 58]] },
    { id: 'co', t: 'c', l: 'T', p: [[100, 96]] },
    { id: 'b1', t: 'b', p: [[44, 36], [[60, 44], [76, 54]], [[86, 56], [96, 54]], [104, 52], [104, 52]] },
    { id: 'b2', t: 'b', p: [[44, 74], [[60, 76], [80, 76]], [98, 74], [[108, 70], [120, 62]], [122, 60]] },
    { id: 'b3', t: 'b', p: [[44, 28]], quiet: true },
    { id: 'b4', t: 'b', p: [[44, 82]], quiet: true },
    { id: 'o1', t: 'o', p: [[156, 36], [130, 46], [116, 50], [110, 54], [114, 58]] },
    { id: 'o2', t: 'o', p: [[156, 74], [134, 70], [130, 72], [128, 72], [126, 68]] },
    { id: 'o3', t: 'o', p: [[156, 28], [128, 32], [120, 38], [118, 42], [124, 48]] },
    { id: 'o4', t: 'o', p: [[156, 82]], quiet: true },
  ],
  balls: [['co', 'b1', 'b1', 'b2', [149, 59, 1]]],
}


// continuations for the drills that had none
// 2 — two more pairs swap balls; the others dribble on
const mft2: More = {
  n: 4,
  p: {
    a3: [[83, 52], [84, 60], [[92, 72], [98, 80]], [108, 86]],
    b2: [[92, 76], [90, 68], [[82, 58], [74, 50]], [68, 42]],
    a1: [[104, 58], [106, 52], [[114, 50], [126, 56]], [134, 50]],
    b3: [[110, 38], [110, 44], [[100, 46], [92, 40]], [84, 34]],
    b1: [[94, 24], [102, 20], [112, 20], [114, 18]],
    a2: [[130, 62], [134, 54], [132, 44], [126, 38]],
  },
  b: [
    ['b1', 'b1', 'b1', 'b1'],
    ['a1', [107, 50], 'b3', 'b3'],
    ['b2', [88, 66], 'a3', 'a3'],
    ['a2', 'a2', 'a2', 'a2'],
    ['a3', [86, 62], 'b2', 'b2'],
    ['b3', [109, 46], 'a1', 'a1'],
  ],
}
// 4 — the same two passes with the next outside player
const mft4: More = {
  n: 6,
  p: {
    o1: [[96, 26], [96, 26], [98, 27], [102, 28], [106, 30], [[104, 40], [90, 50]]],
    w1: [ring(90), ring(90), [[108, 8], ring(70)], ring(70), ring(70), ring(70)],
  },
  b: [['o1', 'w1', 'o1', 'w1', 'o1', 'o1']],
}
// 6 — the keeper rolls the ball out and the oranges attack the other goal 2v2
const mft6: More = {
  n: 5,
  p: {
    gr: [[141, 52], [140, 54], [141, 55], [141, 55], [141, 55]],
    gl: [[59, 55], [59, 55], [59, 55], [60, 52], [59, 58]],
    oq: [[124, 38], [[110, 34], [98, 34]], [86, 38], [76, 44], [72, 46]],
    ok: [[122, 74], [118, 72], [[106, 74], [94, 70]], [84, 66], [82, 64]],
    bk: [[108, 52], [104, 48], [94, 48], [86, 46], [82, 48]],
    bq: [[116, 58], [112, 64], [100, 70], [90, 66], [86, 62]],
  },
  b: [[], [], ['gr', 'ok', 'ok', 'oq', [56, 60, 1]]],
}
// 7 — the keeper starts the next attack: three oranges against two blues towards the other goal
const mft7: More = {
  n: 5,
  p: {
    gr: [[146, 56], [146, 55], [146, 55], [146, 55], [146, 55]],
    gl: [[54, 55], [54, 55], [54, 55], [54, 55], [55, 58]],
    o3: [[132, 40], [128, 38], [[118, 36], [106, 36]], [96, 36], [92, 38]],
    o1: [[118, 62], [112, 72], [100, 70], [88, 68], [80, 66]],
    o2: [[130, 76], [124, 82], [112, 82], [96, 80], [90, 78]],
    b1: [[96, 50], [92, 46], [98, 40], [90, 44], [86, 48]],
    b2: [[112, 58], [108, 52], [96, 58], [90, 62], [84, 62]],
  },
  b: [['gr', 'o3', 'o3', 'o1', [51, 58, 1]]],
}

export const FTC_FT: Record<string, BookScene> = { 'ftcft-1': settle(gft1), 'ftcft-2': settle(gft2), 'ftcft-3': settle(gft3), 'ftcft-4': settle(gft4), 'ftcft-5': settle(gft5), 'ftcft-6': settle(gft6), 'ftcft-7': settle(gft7) }
// the passers have taken the cones: the next two from the lines play the same move
const mft5: More = replay(gft5, { bc: 'bl1', oc: 'ol1', bl1: 'bl2', ol1: 'ol2' }, {}, { bc: [[66, 84], [56, 102]], oc: [[134, 18], [146, 2]] })
export const MORE_FTC_FT: Record<string, More> = {
  'ftcft-1': settleMore(mft1, gft1), 'ftcft-2': settleMore(mft2, gft2), 'ftcft-3': settleMore(mft3, gft3), 'ftcft-4': settleMore(mft4, gft4),
  'ftcft-5': settleMore(mft5, gft5), 'ftcft-6': settleMore(mft6, gft6), 'ftcft-7': settleMore(mft7, gft7),
}

export const FTC: Record<string, BookScene> = { ...FTC_FT, ...FTC_812, 'ftc94-1': settle(g94a), 'ftc94-2': settle(g94b), 'ftc94-3': settle(g94c) }
export const MORE_FTC: Record<string, More> = { ...MORE_FTC_FT, ...MORE_FTC_812, 'ftc94-1': settleMore(m94a, g94a), 'ftc94-2': settleMore(m94b, g94b), 'ftc94-3': settleMore(m94c, g94c) }
