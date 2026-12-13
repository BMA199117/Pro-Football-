import type { BookScene, Item, Player, Pt, Team } from './scene'

/**
 * "100 игр малыми составами" (D. Wright, Russian adaptation A. Gorokhov, 2021):
 * finishing, defending and game-situation games, pages 114–154.
 * Red v blue, left GK yellow, right GK purple; pass = solid line, run = dashed line.
 */
const P = (id: string, t: Team, p: (Pt | Pt[])[], l?: string): Player => ({ id, t, p, l })
const Q = (id: string, t: Team, at: Pt, l?: string): Player => ({ id, t, p: [at], l, quiet: true })

const GL: Item = ['goal', 4, 55, 'r', 12]
const GR: Item = ['goal', 196, 55, 'l', 12]
const FULL: Item[] = [['pitch', 'full'], GL, GR]
const gkL = (p: (Pt | Pt[])[] = [[9, 55]]) => P('gl', 'y', p)
const gkR = (p: (Pt | Pt[])[] = [[191, 55]]) => P('gr', 'k', p)

// p114 Winner stays on: 3 teams, the team that scores stays and restarts from its GK; the waiting team comes on and presses
const winnerStays: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Birinchi gol urgan jamoa qoladi, yutqazgan chiqadi, kutayotgan jamoa kiradi.", "Команда, забившая первой, остаётся, проигравшая выходит, ожидающая входит."] },
  field: FULL,
  players: [
    P('gl', 'k', [[9, 55], [9, 55], [8, 54], [9, 55], [9, 55]]), gkR(),
    P('r1', 'r', [[100, 30], [100, 30], [98, 32], [100, 36], [104, 40]]),
    P('r2', 'r', [[64, 40], [[60, 36], [52, 40]], [50, 44], [60, 50], [70, 56]]),
    P('r3', 'r', [[96, 70], [94, 70], [90, 66], [96, 70], [100, 74]]),
    P('r4', 'r', [[130, 52], [126, 52], [122, 52], [126, 56], [132, 60]]),
    { ...P('y1', 'y', [[46, 30], [48, 34], [44, 40], [44, 30], [60, 8]]), quiet: true },
    { ...P('y2', 'y', [[44, 66], [46, 62], [40, 56], [44, 60], [80, 8]]), quiet: true },
    { ...P('y3', 'y', [[80, 48], [74, 46], [66, 48], [70, 40], [100, 8]]), quiet: true },
    { ...P('y4', 'y', [[86, 86], [82, 84], [78, 80], [86, 70], [120, 8]]), quiet: true },
    P('b1', 'b', [[60, 2], [60, 2], [60, 2], [[56, 14], [50, 30]], [44, 44]]),
    P('b2', 'b', [[80, 2], [80, 2], [80, 2], [[78, 18], [74, 40]], [66, 56]]),
    P('b3', 'b', [[100, 2], [100, 2], [100, 2], [[100, 18], [96, 34]], [96, 40]]),
    P('b4', 'b', [[120, 2], [120, 2], [120, 2], [[124, 20], [124, 40]], [126, 56]]),
  ],
  balls: [['r1', 'r2', [4, 52, 1], 'gl', 'r2']],
}

// p116 Bomber: 2×2 in the penalty area with neutral players on its edges; first to 2 goals wins
const bomber: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Birinchi bo'lib 2 gol urgan jamoa g'olib bo'ladi, keyin jamoalar almashadi.", "Побеждает первая забившая 2 гола, затем смена."] },
  field: [['pitch', 'right'], GR],
  players: [
    gkR([[191, 55], [191, 55], [190, 50], [190, 48], [190, 48]]),
    P('r1', 'r', [[166, 46], [166, 46], [172, 42], [[178, 46], [182, 48]], [182, 48]]),
    P('r2', 'r', [[164, 66], [168, 62], [168, 62], [166, 64], [166, 64]]),
    P('b1', 'b', [[172, 52], [170, 56], [174, 48], [180, 52], [180, 52]]),
    P('b2', 'b', [[158, 58], [162, 60], [162, 60], [164, 60], [164, 60]]),
    P('n1', 'o', [[168, 22]]), P('n2', 'o', [[168, 88]]),
    P('n3', 'y', [[150, 40]]), P('n4', 'y', [[150, 72]]),
  ],
  balls: [['n4', 'r2', 'n1', 'r1', [196, 50, 1]]],
}

// p119 Turn and burn: after a goal the scorer gets a second ball from the coach and must dribble at the other goal (no passing)
const turnAndBurn: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol urilishi bilan murabbiy golchi hujumchiga yangi to'p beradi: u burilib, qarama-qarshi darvozaga yolg'iz olib boradi va pas bera olmaydi.", "Сразу после гола тренер даёт забившему новый мяч: он разворачивается и в одиночку идёт к противоположным воротам, передавать нельзя."] },
  field: [...FULL],
  players: [
    gkL(), gkR(),
    P('co', 'c', [[8, 100]], 'T'),
    P('a', 'r', [[124, 22], [124, 22], [122, 24], [120, 26], [118, 28]]),
    P('s', 'r', [[56, 66], [[48, 64], [40, 62]], [40, 62], [44, 74], [[70, 80], [100, 80]]]),
    P('r3', 'r', [[150, 50], [150, 50], [148, 50], [148, 52], [146, 54]]),
    P('r4', 'r', [[150, 86], [150, 86], [148, 86], [150, 86], [150, 86]]),
    P('b1', 'b', [[60, 46], [52, 52], [48, 56], [54, 66], [76, 70]]),
    P('b2', 'b', [[90, 70], [80, 68], [74, 66], [80, 72], [96, 74]]),
    P('b3', 'b', [[126, 46], [126, 46], [124, 50], [116, 64], [110, 72]]),
    P('b4', 'b', [[150, 70], [150, 70], [148, 72], [140, 76], [128, 80]]),
  ],
  balls: [['a', 's', [4, 58, 1], 0, 0], [0, 0, 0, 's', 's']],
}

// p120 Long-range shooting: a goal from the own half counts three
const longRange: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Odatiy gol 1 ochko, o'z yarmidan urilgan gol esa 3 ochko.", "Обычный гол — 1 очко, гол со своей половины — 3."] },
  field: [...FULL],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[160, 84], [164, 88], [162, 86], [160, 84]]),
    P('r2', 'r', [[132, 50], [[128, 54], [124, 56]], [122, 56], [122, 56]]),
    P('r3', 'r', [[80, 30], [80, 30], [76, 32], [72, 34]]),
    P('r4', 'r', [[70, 76], [70, 76], [66, 74], [62, 72]]),
    P('b1', 'b', [[90, 50], [94, 52], [96, 54], [96, 54]]),
    P('b2', 'b', [[60, 42], [60, 42], [58, 46], [56, 50]]),
    P('b3', 'b', [[50, 66], [50, 66], [48, 64], [46, 62]]),
    P('b4', 'b', [[110, 24], [114, 30], [116, 36], [116, 40]]),
  ],
  balls: [['gr', 'r1', 'r2', [4, 51, 1]]],
}

// p123 Top corner!: hoops in the top corners of the goal – a goal there counts several
const topCorner: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Halqaga tekkan gol bir necha ochko beradi yoki darhol g'alaba keltiradi.", "Гол в «девятку» стоит несколько очков или сразу победу."] },
  field: [...FULL, ['hoop', 6, 50], ['hoop', 6, 60], ['hoop', 194, 50], ['hoop', 194, 60]],
  players: [
    gkL([[9, 55], [9, 55], [9, 56], [9, 57]]), gkR(),
    P('r1', 'r', [[40, 22], [40, 22], [42, 24], [44, 26]]),
    P('r2', 'r', [[80, 50], [[76, 54], [70, 56]], [70, 56], [70, 56]]),
    P('r3', 'r', [[116, 24], [116, 24], [114, 26], [110, 30]]),
    P('r4', 'r', [[120, 60], [120, 60], [116, 60], [112, 60]]),
    P('b1', 'b', [[34, 34], [36, 30], [38, 30], [40, 32]]),
    P('b2', 'b', [[60, 46], [62, 50], [62, 52], [62, 54]]),
    P('b3', 'b', [[74, 70], [72, 66], [70, 64], [68, 62]]),
    P('b4', 'b', [[110, 44], [110, 44], [108, 46], [104, 48]]),
  ],
  balls: [['r1', 'r1', 'r2', [5, 50, 1]]],
}

// p125 3–2–1 finishing: a goal by striker 1 counts three, by 2 – two, by 3 – one
const threeTwoOneFinish: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["1-hujumchining goli 3, 2-hujumchiniki 2, 3-hujumchiniki 1 ochko.", "Гол нападающего №1 — 3 очка, №2 — 2, №3 — 1."] },
  field: [...FULL],
  players: [
    gkL(), gkR(),
    P('r4', 'r', [[160, 24], [162, 22], [160, 24], [158, 26]]),
    P('r1', 'r', [[76, 34], [[70, 38], [64, 42]], [62, 44], [62, 44]], '1'),
    P('r2', 'r', [[96, 52], [92, 52], [86, 54], [80, 56]], '2'),
    P('r3', 'r', [[52, 76], [52, 76], [50, 72], [48, 70]], '3'),
    P('b1', 'b', [[80, 22], [80, 26], [76, 32], [72, 36]]),
    P('b2', 'b', [[58, 56], [58, 56], [56, 54], [54, 52]]),
    P('b3', 'b', [[110, 44], [108, 46], [104, 50], [100, 52]]),
    P('b4', 'b', [[110, 78], [110, 78], [106, 76], [100, 72]]),
  ],
  balls: [['gr', 'r4', 'r1', [4, 52, 1]]],
}

// p126 Out to the flank: blues (5) keep the ball in a diamond, reds (4) press, win it and counter down the flank
const outToFlank: BookScene = {
  steps: 5, speed: 1.25, key: 'fifa',
  notes: { 0: ["Qizillar bosadi yoki o'yinni yo'naltiradi, to'pni olgach esa qanot orqali tez qarshi hujum qiladi.", "Красные прессингуют или направляют игру, а после отбора быстро контратакуют через фланг."] },
  field: [['pitch', 'right'], GR, ['zone', 40, 4, 70, 48]],
  players: [
    gkR(),
    P('cb', 'b', [[52, 34], [52, 34], [54, 34], [58, 36], [62, 38]], 'CB'),
    P('fb', 'b', [[74, 12], [76, 12], [80, 14], [80, 18], [84, 22]], 'FB'),
    P('cm', 'b', [[88, 34], [88, 34], [86, 36], [84, 40], [86, 44]], 'CM'),
    P('cf', 'b', [[100, 46], [100, 46], [98, 46], [96, 50], [98, 56]], 'CF'),
    P('cb2', 'b', [[60, 50], [60, 50], [60, 50], [64, 54], [70, 60]], 'CB'),
    P('r1', 'r', [[64, 26], [70, 20], [78, 16], [82, 18], [86, 22]]),
    P('r2', 'r', [[80, 28], [80, 24], [84, 20], [[92, 14], [104, 10]], [[130, 10], [150, 18]]]),
    P('r3', 'r', [[76, 42], [78, 40], [80, 36], [84, 34], [100, 40]]),
    P('r4', 'r', [[96, 30], [94, 28], [92, 26], [104, 30], [130, 40]]),
  ],
  balls: [['cb', 'fb', 'r1', 'r2', 'r2']],
}

// p129 Beat your opponent: 3v3 with three goals – reds defend one and attack two; the scoring trio stays on
const beatOpponent: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol urgan uchlik qoladi, raqibning keyingi uchligi kiradi.", "Забившая тройка остаётся, входит следующая тройка соперника."] },
  field: [['area', 30, 18, 140, 74, 'c'], ['line', 100, 18, 100, 92], ['goal', 30, 36, 'r', 10], ['goal', 30, 74, 'r', 10], ['goal', 170, 55, 'l', 10]],
  players: [
    P('g1', 'y', [[34, 36]]), P('g2', 'y', [[34, 74]]), P('g3', 'k', [[166, 55]]),
    P('r1', 'r', [[140, 78], [140, 78], [138, 76], [136, 74]]),
    P('r2', 'r', [[100, 40], [100, 40], [96, 44], [92, 48]]),
    P('r3', 'r', [[100, 70], [[90, 74], [80, 76]], [[70, 82], [58, 80]], [52, 78]]),
    P('b1', 'b', [[78, 40], [78, 42], [76, 46], [74, 48]]),
    P('b2', 'b', [[96, 58], [90, 66], [80, 72], [70, 72]]),
    P('b3', 'b', [[60, 74], [64, 74], [64, 72], [60, 70]]),
    Q('w1', 'b', [20, 52]), Q('w2', 'b', [20, 58]), Q('w3', 'b', [24, 55]),
    Q('w4', 'r', [178, 80]), Q('w5', 'r', [182, 86]), Q('w6', 'r', [178, 92]),
  ],
  balls: [['r1', 'r3', 'r3', [30, 76, 1]]],
}

// p131 2×2 steering the play (waves): defender 1 presses and steers, defender 2 covers and blocks the line to goal
const steer22: BookScene = {
  steps: 4, speed: 1.25, key: 'fifa',
  notes: { 0: ["Har qizil himoyachi o'z zonasida turadi, shuning uchun 2×1 holatlari paydo bo'ladi: to'pga yaqin himoyachi bosadi, sherigi uni sug'urta qiladi.", "Каждый красный защитник держит свою зону, поэтому возникают ситуации 2×1: ближний к мячу прессингует, партнёр страхует."] },
  field: [['area', 40, 24, 120, 62, 'c'], ['line', 100, 24, 100, 86, true], ['mini', 40, 55, 'r', 10], ['mini', 160, 55, 'l', 10]],
  players: [
    P('a1', 'b', [[150, 34], [150, 34], [148, 36], [144, 38]]),
    P('a2', 'b', [[148, 72], [146, 74], [[140, 80], [128, 82]], [118, 80]]),
    P('d1', 'r', [[124, 52], [130, 60], [[132, 68], [130, 74]], [124, 78]], '1'),
    P('d2', 'r', [[74, 52], [72, 54], [70, 58], [66, 60]], '2'),
    Q('o1', 'o', [166, 40]), Q('o2', 'o', [166, 70]),
  ],
  balls: [['a1', 'a2', 'a2', 'a2']],
}

// p132 Guard the square: 30 × 30 m with an 8 × 8 m inner square; score by passing through it, defenders protect it
const guardSquare: BookScene = {
  steps: 4, speed: 1.25, key: 'fifa',
  notes: { 0: ["To'p egasi bo'lgan jamoa ichki kvadrat orqali yoruvchi pas berishi yoki u yerda to'p qabul qilishi kerak; himoyadagi jamoa to'pni olib, nishon darvozaga uradi.", "Команда с мячом должна сыграть проникающим пасом через внутренний квадрат или принять мяч в нём; обороняющиеся отбирают и забивают в целевые ворота."] },
  field: [['area', 46, 6, 108, 98, 'c'], ['zone', 86, 40, 28, 30], ['mini', 46, 10, 'l', 8], ['mini', 154, 10, 'r', 8], ['mini', 46, 100, 'l', 8], ['mini', 154, 100, 'r', 8]],
  players: [
    P('b1', 'b', [[60, 90], [60, 90], [62, 88], [62, 88]]),
    P('b2', 'b', [[60, 22], [60, 22], [60, 24], [60, 26]]),
    P('b3', 'b', [[140, 22], [140, 22], [[146, 16], [150, 12]], [150, 12]]),
    P('b4', 'b', [[140, 88], [136, 86], [136, 84], [134, 82]]),
    P('r1', 'r', [[76, 36], [74, 40], [76, 46], [78, 48]]),
    P('r2', 'r', [[124, 34], [122, 36], [118, 36], [124, 26]]),
    P('r3', 'r', [[100, 54], [96, 60], [92, 62], [94, 60]]),
    P('r4', 'r', [[104, 80], [100, 84], [96, 82], [104, 76]]),
  ],
  balls: [['b4', 'b1', 'b3', [154, 10, 1]]],
}

// p133 Defending game (blocks of four): each four tries to pass through the other block to its strikers in the end zone
const blocksOfFour: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["To'rtlik raqib bloki orqali o'z hujumchilariga yoruvchi pas berishga, raqib to'rtligi esa uni to'sishga va to'pni olib qo'yishga harakat qiladi.", "Четвёрка пытается проникающим пасом через блок соперника найти своих нападающих, четвёрка соперника блокирует и перехватывает."] },
  field: [['area', 20, 8, 160, 94, 'c'], ['line', 60, 8, 60, 102, true], ['line', 100, 8, 100, 102, true], ['line', 140, 8, 140, 102, true],
    ['mini', 20, 34, 'r', 9], ['mini', 20, 76, 'r', 9], ['mini', 180, 34, 'l', 9], ['mini', 180, 76, 'l', 9]],
  players: [
    P('ba1', 'b', [[40, 34]]), P('ba2', 'b', [[42, 76]]),
    P('rd1', 'r', [[78, 22], [78, 22], [76, 24], [78, 24], [80, 24]]),
    P('rd2', 'r', [[80, 44], [76, 40], [72, 36], [74, 40], [78, 44]]),
    P('rd3', 'r', [[76, 66], [76, 62], [76, 58], [76, 60], [78, 64]]),
    P('rd4', 'r', [[82, 88], [80, 84], [80, 80], [80, 82], [82, 86]]),
    P('bd1', 'b', [[118, 20], [118, 20], [116, 22], [120, 28], [124, 30]]),
    P('bd2', 'b', [[120, 42], [118, 40], [118, 42], [116, 44], [118, 44]]),
    P('bd3', 'b', [[126, 70], [126, 70], [124, 66], [122, 60], [124, 60]]),
    P('bd4', 'b', [[120, 92], [120, 92], [120, 90], [118, 84], [120, 82]]),
    P('ra1', 'r', [[160, 30], [160, 30], [160, 30], [162, 26], [164, 28]]),
    P('ra2', 'r', [[164, 72], [164, 72], [164, 70], [162, 68], [162, 66]]),
  ],
  balls: [['bd2', 'bd2', 'rd2', 'ra1', [180, 34, 1]]],
}

// p137 Defending outnumbered: 3 reds against 6 blues – steer play to less dangerous areas, decide who goes to the ball
const outnumbered: BookScene = {
  steps: 4, speed: 1.25, key: 'fifa',
  notes: { 0: ["Himoyachilar o'yinni kam xavfli zonalarga yo'naltiradi va kim, qachon duelga chiqishini kelishadi.", "Защитники направляют игру в менее опасные зоны и договариваются, кто и когда идёт в единоборство."] },
  field: FULL,
  players: [
    gkL(), gkR([[191, 55], [191, 55], [190, 50], [189, 44]]),
    P('b1', 'b', [[130, 92], [130, 92], [128, 90], [126, 88]]),
    P('b2', 'b', [[136, 58], [[140, 52], [144, 48]], [144, 48], [144, 50]]),
    P('b3', 'b', [[150, 18], [154, 16], [[160, 18], [164, 26]], [166, 28]]),
    P('b4', 'b', [[160, 62], [160, 64], [164, 66], [166, 68]]),
    P('b5', 'b', [[120, 30], [120, 30], [124, 32], [128, 34]]),
    P('b6', 'b', [[170, 98], [170, 98], [172, 94], [174, 90]]),
    P('r1', 'r', [[164, 48], [158, 52], [156, 48], [160, 38]]),
    P('r2', 'r', [[176, 60], [176, 58], [174, 56], [174, 52]]),
    P('r3', 'r', [[150, 72], [144, 66], [150, 62], [158, 62]]),
  ],
  balls: [['b1', 'b2', 'b3', [196, 50, 1]]],
}

// p140 Man-marking: fixed pairs; if you beat your direct opponent and score, he leaves the game for 60 seconds
const manMarking: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["O'z raqibini yengib gol ursa, raqib 60 soniyaga o'yindan chiqadi.", "Если игрок обыграл своего оппонента и забил, тот выбывает на 60 секунд."] },
  field: FULL,
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[168, 18], [160, 14], [[146, 18], [130, 24]], [124, 28]]),
    P('m1', 'b', [[162, 14], [164, 18], [150, 24], [140, 30]]),
    P('r2', 'r', [[130, 52], [130, 52], [128, 52], [[116, 54], [104, 56]]]),
    P('m2', 'b', [[124, 54], [124, 54], [122, 54], [112, 58]]),
    P('r3', 'r', [[66, 46], [66, 46], [64, 48], [62, 50]]),
    P('m3', 'b', [[60, 46], [60, 46], [58, 48], [56, 50]]),
    P('r4', 'r', [[74, 66], [74, 66], [72, 66], [70, 66]]),
    P('m4', 'b', [[68, 62], [68, 62], [66, 62], [64, 64]]),
    P('r5', 'r', [[166, 92], [166, 92], [162, 90], [158, 88]]),
    P('m5', 'b', [[160, 90], [160, 90], [156, 88], [152, 86]]),
  ],
  balls: [['gr', 'r1', 'r1', 'r2']],
}

// p141 High press = goal counts two: winning the ball in the opponent's half and scoring counts double
const highPressTwo: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Jamoa to'pni raqib yarmida olib qo'yib gol ursa, gol 2 ochko hisoblanadi.", "Если команда отобрала мяч на половине соперника и забила, гол стоит два."] },
  field: [...FULL, ['cones', 'o', [100, 4, 100, 30, 100, 55, 100, 80, 100, 106]]],
  players: [
    gkL(), gkR(),
    P('b1', 'b', [[36, 55], [40, 56], [44, 58], [40, 56]]),
    P('b2', 'b', [[30, 24], [30, 24], [32, 26], [30, 30]]),
    P('b3', 'b', [[40, 88], [40, 88], [42, 86], [38, 80]]),
    P('b4', 'b', [[76, 40], [76, 40], [72, 44], [60, 40]]),
    P('r1', 'r', [[72, 56], [[60, 56], [50, 56]], [48, 56], [46, 56]]),
    P('r2', 'r', [[66, 26], [[56, 26], [44, 26]], [[40, 26], [34, 32]], [30, 36]]),
    P('r3', 'r', [[80, 90], [[66, 88], [52, 86]], [46, 84], [42, 80]]),
    P('r4', 'r', [[120, 50], [110, 52], [96, 54], [90, 56]]),
  ],
  balls: [['b1', 'b1', 'r1', 'r2']],
}

// p145 Counter-pressing 4×2 → 4×6: reds keep a 4×2 rondo in the centre zone; when blues win it, reds counter-press at once
const counterPress: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Qizillar 4×2 rondo o'ynaydi, ko'k ikkilik to'pni olishga harakat qiladi. Ko'klar to'pni olsa, uni chetdagi sheriklariga uzatadi.", "Красные играют рондо 4×2, синяя пара отбирает. Отобрав мяч, синие отдают его своим партнёрам на краях."] },
  field: [...FULL, ['zone', 78, 34, 44, 42]],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[100, 36], [100, 36], [98, 38], [[86, 30], [72, 24]], [62, 22]]),
    P('r2', 'r', [[80, 55], [80, 55], [80, 55], [[74, 48], [66, 40]], [60, 34]]),
    P('r3', 'r', [[120, 55], [120, 55], [118, 56], [110, 50], [100, 46]]),
    P('r4', 'r', [[100, 74], [100, 74], [98, 72], [90, 64], [82, 58]]),
    P('i1', 'b', [[96, 50], [98, 54], [104, 62], [104, 62], [104, 62]]),
    P('i2', 'b', [[104, 60], [104, 60], [100, 64], [100, 64], [100, 64]]),
    P('o1', 'b', [[46, 20], [46, 20], [44, 22], [40, 24], [40, 24]]),
    P('o2', 'b', [[160, 20], [160, 20], [158, 22], [156, 24], [154, 24]]),
    P('o3', 'b', [[50, 92], [50, 92], [50, 92], [50, 90], [50, 90]]),
    P('o4', 'b', [[150, 90], [150, 90], [150, 90], [150, 88], [150, 88]]),
  ],
  balls: [['r1', 'r2', 'r4', 'i2', 'o1']],
}

// p147 Penalty under pressure: the game starts with a penalty – how do both teams handle the score afterwards?
const penaltyPressure: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["O'yin penaltidan boshlanadi. Zarba beruvchi bosimni his qiladi; bir jamoa oldinga chiqadi yoki hisob tenglashadi.", "Игра начинается с пенальти. Бьющий чувствует давление; одна команда выходит вперёд или счёт остаётся равным."] },
  field: FULL,
  players: [
    gkL([[9, 55], [9, 55], [8, 50], [9, 55]]), gkR(),
    P('s', 'r', [[26, 58], [20, 56], [20, 56], [40, 60]]),
    P('r2', 'r', [[40, 40], [40, 40], [40, 40], [70, 34]]),
    P('r3', 'r', [[40, 70], [40, 70], [40, 70], [80, 70]]),
    P('r4', 'r', [[128, 55], [128, 55], [128, 55], [120, 50]]),
    P('b1', 'b', [[44, 46], [44, 46], [44, 46], [36, 46]]),
    P('b2', 'b', [[44, 64], [44, 64], [44, 64], [34, 66]]),
    P('b3', 'b', [[44, 34], [44, 34], [44, 34], [60, 30]]),
    P('b4', 'b', [[44, 76], [44, 76], [44, 76], [62, 84]]),
  ],
  balls: [[[16, 55], 's', [4, 50, 1], 'gl']],
}

// p150 Ten balls: each team has 5 balls by its goal and starts every attack from its GK; balls in the net show the score
const tenBalls: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["5 urinishdan keyin ko'p gol urgan jamoa g'olib.", "После 5 попыток побеждает команда, забившая больше."] },
  field: [...FULL, ['ball', 2, 30], ['ball', 2, 35], ['ball', 2, 40], ['ball', 198, 70], ['ball', 198, 75], ['ball', 198, 80], ['ball', 198, 85]],
  players: [
    gkL(), gkR(),
    P('b1', 'b', [[164, 22], [[162, 18], [160, 16]], [158, 18], [154, 22]]),
    P('b2', 'b', [[136, 54], [136, 54], [[130, 56], [124, 58]], [120, 60]]),
    P('b3', 'b', [[96, 34], [96, 34], [92, 36], [84, 40]]),
    P('b4', 'b', [[60, 60], [60, 60], [56, 60], [50, 58]]),
    P('r1', 'r', [[150, 28], [152, 24], [148, 28], [144, 30]]),
    P('r2', 'r', [[150, 72], [150, 72], [140, 66], [132, 64]]),
    P('r3', 'r', [[90, 46], [90, 46], [96, 50], [104, 54]]),
    P('r4', 'r', [[64, 78], [64, 78], [62, 74], [58, 70]]),
  ],
  balls: [['gr', 'b1', 'b2', 'b4']],
}

// p153 2–0 or 0–2?: one team starts 2–0 up – who defends, who chases the game?
const twoNil: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Oddiy 2 darvozali o'yin, lekin bir jamoa 2–0 hisobida boshlaydi.", "Обычная игра на двое ворот, но одна команда начинает при счёте 2–0."] },
  field: [...FULL, ['text', 100, 14, '0 : 2']],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[134, 24], [134, 24], [132, 26], [130, 28]]),
    P('r2', 'r', [[116, 62], [[114, 66], [112, 70]], [100, 70], [92, 68]]),
    P('r3', 'r', [[70, 52], [70, 52], [64, 50], [56, 50]]),
    P('r4', 'r', [[80, 100], [80, 100], [76, 96], [70, 90]]),
    P('b1', 'b', [[44, 44], [44, 44], [42, 46], [40, 48]]),
    P('b2', 'b', [[46, 66], [46, 66], [44, 66], [42, 64]]),
    P('b3', 'b', [[58, 34], [58, 34], [56, 38], [54, 42]]),
    P('b4', 'b', [[60, 76], [62, 76], [64, 74], [62, 70]]),
  ],
  balls: [['r1', 'r2', 'r2', 'r3']],
}

// p154 Constant overload: numbers change all the time – level 1 1×0 (from the GK), level 2 1×2, then 3×2, 4×3 and 4×4
const overload: BookScene = {
  steps: 8, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol yoki to'p yo'qotilgandan keyin o'yin teskari tomonga boradi va har gal yangi o'yinchilar qo'shiladi: 1×2, 3×2, 4×3 va oxirida 4×4.", "После гола или потери игра идёт в обратную сторону и каждый раз добавляются игроки: 1×2, 3×2, 4×3 и в конце 4×4."] },
  field: FULL,
  players: [
    gkL([[9, 55], [9, 55], [9, 55], [8, 52], [9, 55], [9, 55], [9, 55], [9, 55]]), gkR([[191, 55], [191, 55], [191, 55], [191, 55], [191, 55], [191, 55], [191, 55], [190, 50]]),
    P('r1', 'r', [[150, 40], [140, 42], [[96, 44], [44, 50]], [40, 52], [50, 54], [66, 56], [96, 58], [130, 56]], '1'),
    P('b1', 'b', [[40, 2], [40, 2], [40, 2], [40, 2], [[34, 14], [28, 30]], [[50, 34], [90, 40]], [120, 40], [140, 44]]),
    P('b2', 'b', [[60, 108], [60, 108], [60, 108], [60, 108], [[56, 96], [50, 80]], [[70, 76], [100, 72]], [[130, 70], [154, 62]], [160, 58]]),
    Q('w1', 'b', [80, 2]), Q('w2', 'r', [120, 2]), Q('w3', 'r', [140, 108]),
  ],
  balls: [['gr', 'r1', 'r1', [4, 54, 1], 'gl', 'b1', 'b2', [196, 52, 1]]],
}

export const SSG100_B: Record<string, BookScene> = {
  's100-114': winnerStays, 's100-116': bomber, 's100-119': turnAndBurn, 's100-120': longRange, 's100-123': topCorner,
  's100-125': threeTwoOneFinish, 's100-126': outToFlank, 's100-129': beatOpponent, 's100-131': steer22, 's100-132': guardSquare,
  's100-133': blocksOfFour, 's100-137': outnumbered, 's100-140': manMarking, 's100-141': highPressTwo, 's100-145': counterPress,
  's100-147': penaltyPressure, 's100-150': tenBalls, 's100-153': twoNil, 's100-154': overload,
}
