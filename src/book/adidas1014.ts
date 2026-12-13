import type { BookScene, Item, Player, Pt, Team } from './scene'

/**
 * adidas / RFS / DFB "Programme for players aged 10–14": a selection of the block exercises
 * (10–11, 12, 13 and 14 years). The text edition has no pictures, so each scene is drawn
 * from the book's organisation text: field size, start positions, step-by-step movement.
 */
const P = (id: string, t: Team, p: (Pt | Pt[])[], l?: string): Player => ({ id, t, p, l })
const Q = (id: string, t: Team, at: Pt, l?: string): Player => ({ id, t, p: [at], l, quiet: true })
const HALF: Item = ['pitch', 'right']
const GOAL_R: Item = ['goal', 196, 55, 'l', 14]
const GK_R = (p: Pt[] = [[191, 55]]): Player => P('k', 'k', p)
/** 20 × 40 m field (x 40–160, y 25–85) */
const F2040: Item = ['area', 40, 25, 120, 60, 'c']

/** waypoints of a slalom through poles on a row (x0 … x1, every dx) */
const slalom = (x0: number, x1: number, dx: number, y: number, back = false): Pt[] => {
  const pts: Pt[] = []
  const n = Math.round((x1 - x0) / dx)
  for (let i = 0; i <= n; i++) {
    const x = x0 + i * dx
    pts.push([x, y + (i % 2 ? 5 : -5)])
  }
  return back ? pts.reverse() : pts
}
const poles = (x0: number, x1: number, dx: number, y: number): Item[] => {
  const out: Item[] = []
  for (let x = x0; x <= x1 + 0.1; x += dx) out.push(['pole', x, y])
  return out
}

// ---------- 10–11 years ----------

// Dribbling through poles in threes – A dribbles the slalom and gives to B, B dribbles back and gives to C
const polesThrees: BookScene = {
  steps: 5, speed: 1.3,
  notes: {
    0: ["Har qatorda uch o'yinchi. A stoykalarni «ilon»simon aylanib to'p olib o'tadi", "На каждом ряду трое. A обводит стойки «змейкой»"],
    1: ["A to'pni narigi chetdagi B ga beradi", "A отдаёт мяч B на другом конце"],
    2: ["B stoykalarni teskari yo'nalishda aylanib o'tadi", "B обводит стойки в обратную сторону"],
    3: ["B to'pni C ga beradi", "B отдаёт мяч C"],
    4: ["C ham stoykalarni aylanib o'tadi; boshqa qatorlarda ham shunday", "C тоже обводит стойки; на других рядах так же"],
    5: ["C to'pni A ga beradi", "C отдаёт мяч A"],
    6: ["A stoykalarni aylanib qaytadi. Murabbiy olib yurish usulini aytadi: ichki, tashqi tomon yoki oyoq yuzining tashqi qismi", "A обводит стойки обратно. Тренер называет способ ведения: внутренней, внешней стороной или внешней частью подъёма"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: [...poles(62, 137, 15, 55), ...poles(62, 137, 15, 25), ...poles(62, 137, 15, 85)],
  players: [
    P('a', 'r', [[46, 55], [...slalom(62, 137, 15, 55), [150, 55]], [150, 55], [154, 60], [154, 60]], 'A'),
    P('b', 'w', [[162, 55], [162, 55], [162, 55], [...slalom(62, 137, 15, 55, true), [48, 55]], [48, 55]], 'B'),
    P('c', 'y', [[38, 55], [38, 55], [40, 55], [40, 55], [40, 55]], 'C'),
    Q('a2', 'r', [46, 25]), Q('b2', 'w', [162, 25]), Q('c2', 'y', [38, 25]),
    Q('a3', 'r', [46, 85]), Q('b3', 'w', [162, 85]), Q('c3', 'y', [38, 85]),
  ],
  balls: [['a', 'a', 'b', 'b', 'c']],
}

// «Take the line» 4×4 – a diamond against a diamond; a goal counts only when a player dribbles over the end line
const line44: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["Qoida: gol uchun to'pni raqib chet chizig'idan olib o'tish kerak; to'pni chiziqqa urib yuborish mumkin emas", "Правило: гол — провести мяч за лицевую линию соперника; пробить мяч за линию нельзя"] },
  field: [['area', 26, 22, 148, 66, 'c'], ['zone', 170, 22, 4, 66], ['zone', 26, 22, 4, 66]],
  players: [
    P('r1', 'r', [[50, 55], [62, 55], [70, 56], [76, 58], [80, 58]]),
    P('r2', 'r', [[78, 34], [86, 32], [[98, 30], [110, 32]], [118, 34], [122, 36]]),
    P('r3', 'r', [[78, 76], [88, 78], [100, 80], [[124, 82], [140, 76]], [[160, 72], [172, 70]]]),
    P('r4', 'r', [[106, 55], [112, 52], [124, 48], [130, 46], [134, 46]]),
    P('w1', 'w', [[156, 55], [152, 56], [150, 56], [150, 64], [152, 68]]),
    P('w2', 'w', [[132, 40], [130, 40], [124, 38], [128, 44], [132, 46]]),
    P('w3', 'w', [[132, 70], [130, 70], [132, 72], [140, 74], [156, 72]]),
    P('w4', 'w', [[114, 55], [110, 52], [114, 46], [118, 50], [122, 56]]),
  ],
  balls: [['r1', 'r2', 'r2', 'r3', 'r3']],
}

// Accelerations in pairs after the ball – the coach plays the ball forward, both sprint, the first to it attacks the goal
const pairSprint: BookScene = {
  steps: 5, speed: 1.1,
  notes: {
    0: ["Juftlik start chizig'ida, murabbiy yonida. Murabbiy to'pni oldinga uzatadi, ikkalasi maksimal tezlikda yuguradi", "Пара на старте рядом с тренером. Тренер отдаёт мяч вперёд, оба бегут на максимальной скорости"],
    1: ["Qizil A to'pga birinchi yetdi, oq B himoyaga o'tadi", "Красный A первым у мяча, белый B переходит в оборону"],
    2: ["A darvozaga hujum qiladi, B quvib yetishga urinadi", "A атакует ворота, B пытается догнать"],
    3: ["A darvozaga zarba beradi", "A бьёт по воротам"],
    4: ["Juftlik start chizig'iga qaytadi, keyingi juftlik tayyorlanadi", "Пара возвращается на старт, готовится следующая"],
    5: ["Murabbiy to'pni oldinga uzatadi, ikkinchi juftlik yuguradi", "Тренер отдаёт мяч вперёд, бежит вторая пара"],
    6: ["Bu safar oq to'pga birinchi yetdi", "На этот раз первым у мяча белый"],
    7: ["Oq darvozaga hujum qiladi", "Белый атакует ворота"],
    8: ["Oq zarba beradi. Seriyada 5 takror", "Белый бьёт. В серии 5 повторений"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  field: [['goal', 176, 55, 'l', 16], ['cones', 'o', [52, 40, 52, 70]]],
  players: [
    P('co', 'c', [[40, 55]], 'T'),
    P('a', 'r', [[52, 46], [98, 50], [112, 53], [140, 52], [146, 52]], 'A'),
    P('b', 'w', [[52, 64], [96, 60], [108, 59], [134, 58], [140, 56]], 'B'),
    P('k', 'k', [[171, 55], [171, 55], [170, 55], [168, 54], [170, 50]]),
    Q('a2', 'r', [44, 40]), Q('b2', 'w', [44, 70]),
  ],
  balls: [['co', [104, 55], 'a', 'a', [176, 49, 1]]],
}

// Square 3×1 – 10 × 10 m; three players keep the ball on the sides, the middle player tries to intercept
const square31: BookScene = {
  steps: 4, speed: 1.15,
  notes: { 0: ["Uch o'yinchi kvadrat tomonlarida to'pni saqlaydi, o'rtadagi bitta o'yinchi to'pni olishga urinadi", "Трое по сторонам квадрата держат мяч, один в центре пытается отобрать"] },
  field: [['area', 70, 25, 60, 60, 'c']],
  players: [
    P('a1', 'r', [[70, 55], [70, 58], [86, 85], [100, 85]]),
    P('a2', 'r', [[96, 25], [104, 25], [104, 25], [110, 25]]),
    P('a3', 'r', [[130, 52], [130, 46], [130, 46], [130, 50]]),
    P('d', 'w', [[100, 56], [102, 44], [114, 50], [108, 62]]),
  ],
  balls: [['a1', 'a2', 'a3', 'a1']],
}

// Square 3×2 – two squares; the pair in the middle intercepts and passes to its own player in the next square
const square32: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Har kvadratda uchtasi ikkitaga qarshi to'pni saqlaydi. Himoyachilar to'pni olsa, qo'shni kvadratdagi sheriklariga uzatadi", "В каждом квадрате трое против двоих держат мяч. Отобрав мяч, защитники отдают его своим в соседний квадрат"] },
  field: [['area', 22, 25, 62, 60, 'c'], ['area', 116, 25, 62, 60, 'c']],
  players: [
    P('r1', 'r', [[22, 44], [22, 50], [22, 50], [22, 50]]),
    P('r2', 'r', [[52, 25], [58, 25], [58, 25], [58, 25]]),
    P('r3', 'r', [[84, 60], [84, 56], [84, 56], [84, 56]]),
    P('w1', 'w', [[46, 52], [52, 38], [62, 46], [60, 48]]),
    P('w2', 'w', [[58, 64], [62, 56], [[66, 54], [62, 52]], [60, 54]]),
    P('w3', 'w', [[116, 46], [116, 46], [116, 50], [116, 52]]),
    P('w4', 'w', [[148, 85], [148, 85], [144, 85], [144, 85]]),
    P('w5', 'w', [[178, 52], [178, 52], [178, 56], [178, 56]]),
    P('r4', 'r', [[142, 58], [142, 58], [134, 54], [128, 52]]),
    P('r5', 'r', [[152, 46], [152, 46], [146, 50], [142, 54]]),
  ],
  balls: [['r1', 'r2', 'w2', 'w3']],
}

// 2×2 on a 20 × 40 m field with goals 2 × 3 m
const twoTwo2040: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Cheklovsiz 2×2, bir o'yin 60 soniya", "2×2 без ограничений, игра 60 секунд"] },
  field: [F2040, ['goal', 40, 55, 'r', 10], ['goal', 160, 55, 'l', 10]],
  players: [
    P('r1', 'r', [[70, 44], [[84, 42], [98, 44]], [104, 46], [108, 48]]),
    P('r2', 'r', [[78, 70], [94, 72], [[110, 72], [126, 66]], [132, 64]]),
    P('w1', 'w', [[128, 48], [118, 48], [114, 50], [116, 52]]),
    P('w2', 'w', [[124, 68], [118, 66], [124, 64], [136, 60]]),
  ],
  balls: [['r1', 'r1', 'r2', [160, 57, 1]]],
}

// Overlap – C dribbles, passes to D and runs round behind him; D dribbles to the pole and gives to C, who shoots
const overlap: BookScene = {
  steps: 6, speed: 1.15,
  notes: { 0: ["C to'pni D ga beradi va uning orqasidan aylanib o'tadi; D oldinga chiqqan C ga pas beradi, C darvozaga uradi", "C отдаёт D и забегает за него; D отдаёт вперёд C, тот бьёт по воротам"] },
  field: [HALF, GOAL_R, ['pole', 128, 52]],
  players: [
    P('c', 'r', [[56, 70], [80, 68], [88, 64], [[100, 54], [112, 40]], [146, 32], [148, 34]], 'C'),
    P('d', 'w', [[56, 46], [80, 46], [86, 46], [118, 48], [124, 48], [126, 48]], 'D'),
    GK_R([[191, 55], [191, 55], [191, 55], [190, 52], [189, 48], [190, 44]]),
    Q('a', 'r', [40, 82], 'A'), Q('b', 'w', [40, 92], 'B'),
  ],
  balls: [['c', 'c', 'd', 'd', 'c', [196, 46, 1]]],
}

// Passing between lines – two outside fours pass low across the middle; the middle four shift to block and attack the goals
const betweenLines: BookScene = {
  steps: 4, speed: 1.25,
  notes: { 0: ["Chetdagi to'rtliklar to'pni o'rtadagi to'rtlik orqali bir-biriga o'tkazadi; o'rtadagilar to'pni olsa, darvozaga uradi", "Крайние четвёрки передают мяч через среднюю; средние, отобрав мяч, бьют по воротам"] },
  field: [['area', 40, 25, 120, 60, 'c'], ['mini', 32, 55, 'r', 9], ['mini', 168, 55, 'l', 9]],
  players: [
    P('l1', 'r', [[40, 32], [40, 34], [40, 34], [40, 34]]),
    P('l2', 'r', [[40, 48], [40, 50], [40, 50], [40, 50]]),
    P('l3', 'r', [[40, 64], [40, 70], [40, 70], [40, 70]]),
    P('l4', 'r', [[40, 80], [40, 82], [40, 82], [40, 82]]),
    P('r1', 'r', [[160, 32], [160, 28], [160, 28], [160, 32]]),
    P('r2', 'r', [[160, 48], [160, 48], [160, 50], [160, 50]]),
    P('r3', 'r', [[160, 64], [160, 64], [160, 64], [160, 64]]),
    P('r4', 'r', [[160, 80], [160, 80], [160, 80], [160, 80]]),
    P('m1', 'w', [[100, 34], [100, 38], [100, 40], [100, 34]]),
    P('m2', 'w', [[100, 48], [96, 60], [100, 52], [102, 46]]),
    P('m3', 'w', [[100, 62], [86, 70], [94, 66], [102, 60]]),
    P('m4', 'w', [[100, 76], [100, 82], [100, 78], [102, 72]]),
  ],
  balls: [['l2', 'l3', 'r1', 'r2']],
}

// Passing in pairs through cone gates – find a free gate, pass through it to the partner, find the next gate
const gatesPairs: BookScene = {
  steps: 5, speed: 1.2,
  field: [['area', 30, 20, 140, 70], ['cones', 'y', [70, 37, 70, 45, 100, 66, 100, 74, 132, 36, 132, 44, 112, 46, 112, 54, 56, 68, 56, 76, 150, 66, 150, 74]]],
  players: [
    P('a', 'r', [[58, 41], [58, 41], [[80, 54], [94, 70]], [96, 70], [[120, 56], [126, 40]]], 'A'),
    P('b', 'r', [[84, 41], [84, 41], [94, 52], [108, 70], [140, 40]], 'B'),
    Q('c', 'w', [46, 72], 'C'), Q('d', 'w', [68, 72], 'D'), Q('e', 'y', [140, 70]), Q('f', 'y', [160, 70]),
  ],
  balls: [['a', 'b', 'b', 'a', 'a']],
}

// 4×4 into four small goals on a 20 × 40 m field
const fourGoals44: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Jamoalar romb shaklida, raqibning ikki kichik darvozasidan istalganiga uradi", "Команды ромбом, бьют в любые из двух малых ворот соперника"] },
  field: [F2040, ['mini', 40, 37, 'r', 8], ['mini', 40, 73, 'r', 8], ['mini', 160, 37, 'l', 8], ['mini', 160, 73, 'l', 8]],
  players: [
    P('r1', 'r', [[56, 55], [62, 55], [66, 56], [70, 56]]),
    P('r2', 'r', [[80, 36], [88, 32], [[98, 32], [108, 36]], [114, 38]]),
    P('r3', 'r', [[80, 74], [92, 78], [102, 78], [[116, 78], [130, 74]]]),
    P('r4', 'r', [[104, 55], [110, 50], [120, 50], [124, 52]]),
    P('w1', 'w', [[148, 55], [146, 52], [146, 46], [146, 50]]),
    P('w2', 'w', [[128, 40], [126, 38], [122, 38], [124, 44]]),
    P('w3', 'w', [[128, 70], [126, 70], [124, 68], [134, 66]]),
    P('w4', 'w', [[114, 55], [108, 50], [110, 46], [118, 56]]),
  ],
  balls: [['r1', 'r2', 'r3', [160, 75, 1]]],
}

// Shooting complex – A dribbles round the cone with the far foot, plays a one-two with B and shoots; then joins the line
const shootCombo: BookScene = {
  steps: 5, speed: 1.15,
  notes: { 0: ["A konusni aylanib o'tadi, B bilan «devor» o'ynaydi va darvozaga uradi, so'ng navbatga turadi", "A обводит фишку, играет «стенку» с B и бьёт по воротам, потом встаёт в очередь"] },
  field: [HALF, GOAL_R, ['cone', 100, 64, 'o']],
  players: [
    P('a', 'r', [[56, 60], [[80, 56], [96, 56], [104, 62]], [[112, 66], [122, 64]], [132, 60], [136, 58]], 'A'),
    P('b', 'w', [[128, 86], [128, 86], [128, 84], [128, 84], [128, 84]], 'B'),
    GK_R([[191, 55], [191, 55], [190, 56], [189, 56], [190, 51]]),
    Q('c', 'r', [46, 60], 'C'), Q('d', 'r', [38, 60], 'D'), Q('e', 'r', [30, 60], 'E'),
  ],
  balls: [['a', 'a', 'b', 'a', [196, 51, 1]]],
}

// 1×1 into two big goals – 25–30 × 15–20 m, goals 2 × 5 m; series of 5 games of 45 s
const oneOneGoals: BookScene = {
  steps: 5, speed: 1.15,
  notes: { 0: ["1×1, to'p o'yinga olib yurish orqali kiritiladi; bir o'yin 45 soniya", "1×1, мяч вводится ведением; игра 45 секунд"] },
  field: [['area', 56, 28, 88, 54, 'c'], ['goal', 56, 55, 'r', 16], ['goal', 144, 55, 'l', 16]],
  players: [
    P('a', 'r', [[62, 55], [86, 52], [[96, 50], [102, 62]], [116, 66], [120, 64]], 'A'),
    P('d', 'w', [[132, 55], [112, 54], [104, 56], [110, 62], [116, 60]], 'D'),
  ],
  balls: [['a', 'a', 'a', 'a', [144, 59, 1]]],
}

// Heading – standing, in a jump and on the run: one partner throws, the other heads back; swap after 10–14
const heading: BookScene = {
  steps: 4, speed: 1.25,
  notes: { 0: ["Juftlikda: biri qo'lda tashlaydi, ikkinchisi peshona bilan qaytaradi. Avval joyda, keyin sakrab, keyin yugurib kelib", "В парах: один набрасывает руками, другой возвращает лбом. Сначала на месте, потом в прыжке, потом с разбега"] },
  field: [['line', 40, 55, 160, 55, true]],
  players: [
    P('t1', 'w', [[60, 32]], 'T'),
    P('h1', 'r', [[100, 32], [100, 32], [100, 32], [100, 32]], 'H'),
    P('t2', 'w', [[150, 80]], 'T'),
    P('h2', 'r', [[56, 80], [80, 80], [[96, 80], [110, 78]], [112, 80]], 'H'),
  ],
  balls: [['t1', [99, 32, 2], 't1', 't1'], ['t2', 't2', [111, 79, 2], 't2']],
}

// ---------- 12 years ----------

// Lofted pass in pairs – B dribbles through the poles and lofts the ball to A, who controls it and shoots
const loftPairs: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["B stoykalarni aylanib olib yuradi, A oldinga yuguradi; B yuqoridan uzatadi, A qabul qilib darvozaga uradi", "B обводит стойки, A убегает вперёд; B отдаёт верхом, A принимает и бьёт"] },
  field: [HALF, GOAL_R, ...poles(64, 94, 10, 76)],
  players: [
    P('b', 'w', [[50, 76], [...slalom(64, 94, 10, 76), [104, 74]], [108, 72], [110, 70], [110, 70]], 'B'),
    P('a', 'r', [[52, 40], [92, 40], [[116, 42], [132, 46]], [138, 48], [140, 48]], 'A'),
    GK_R([[191, 55], [191, 55], [190, 54], [189, 52], [190, 50]]),
    Q('b2', 'w', [40, 76]), Q('a2', 'r', [40, 40]),
  ],
  balls: [['b', 'b', [132, 46, 2], 'a', [196, 50, 1]]],
}

// Goalkeeper's lofted pass – A shoots, the keeper saves and lofts the ball into the marked zone; A controls and shoots again
const keeperLoft: BookScene = {
  steps: 6, speed: 1.15,
  notes: { 0: ["A 20 m dan darvozaga uradi, darvozabon himoya qilib to'pni yuqoridan zonaga qaytaradi; A qabul qilib qayta uradi", "A бьёт с 20 м, вратарь отбивает и отдаёт верхом в зону; A принимает и бьёт снова"] },
  field: [HALF, GOAL_R, ['zone', 116, 42, 22, 26]],
  players: [
    P('a', 'r', [[110, 56], [110, 56], [116, 56], [126, 54], [128, 54], [130, 54]], 'A'),
    P('k', 'k', [[191, 55], [190, 52], [189, 52], [190, 55], [190, 56], [189, 58]], 'B'),
    Q('c', 'r', [90, 56], 'C'), Q('c2', 'r', [82, 56]), Q('c3', 'r', [74, 56]),
  ],
  balls: [['a', [189, 52, 1], 'k', [127, 55, 2], 'a', [196, 59, 1]]],
}

// Two squares 4×2 with a lofted pass – the pair inside wins the ball and lofts it to their own player in the other square
const squares42: BookScene = {
  steps: 4, speed: 1.25,
  notes: { 0: ["Har kvadratda to'rttasi ikkitaga qarshi. Himoyachilar to'pni olsa, boshqa kvadratdagi sheriklariga havodan uzatadi", "В каждом квадрате четверо против двоих. Отобрав мяч, защитники отдают его верхом своим в другой квадрат"] },
  field: [['area', 20, 32, 46, 46, 'c'], ['area', 134, 32, 46, 46, 'c']],
  players: [
    P('r1', 'r', [[20, 50], [20, 54], [20, 54], [20, 54]]),
    P('r2', 'r', [[42, 32], [46, 32], [46, 32], [46, 32]]),
    P('r3', 'r', [[66, 58], [66, 52], [66, 52], [66, 52]]),
    P('r4', 'r', [[40, 78], [40, 78], [40, 78], [40, 78]]),
    P('w1', 'w', [[40, 52], [46, 42], [56, 50], [54, 50]]),
    P('w2', 'w', [[48, 62], [50, 54], [[60, 54], [58, 52]], [56, 56]]),
    P('w3', 'w', [[134, 52], [134, 52], [134, 54], [134, 56]]),
    P('w4', 'w', [[158, 32], [158, 32], [158, 32], [158, 32]]),
    P('w5', 'w', [[180, 56], [180, 56], [180, 56], [180, 56]]),
    P('w6', 'w', [[156, 78], [156, 78], [156, 78], [156, 78]]),
    P('r5', 'r', [[150, 52], [150, 52], [146, 54], [142, 54]]),
    P('r6', 'r', [[164, 60], [164, 60], [158, 58], [150, 58]]),
  ],
  balls: [['r1', 'r2', 'w2', [134, 55, 2]]],
}

// 4×4 in a diamond with the task «lofted passes» – 20 × 40 m, goals 2 × 5 m
const loft44: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["Maqsad: gol urish va iloji boricha ko'p yuqori pas berish", "Цель: забить и сделать как можно больше передач верхом"] },
  field: [F2040, ['goal', 40, 55, 'r', 14], ['goal', 160, 55, 'l', 14]],
  players: [
    P('r1', 'r', [[56, 55], [62, 55], [66, 56], [70, 56], [72, 56]]),
    P('r2', 'r', [[80, 32], [88, 30], [92, 30], [96, 32], [98, 34]]),
    P('r3', 'r', [[80, 78], [86, 80], [94, 80], [100, 80], [104, 78]]),
    P('r4', 'r', [[106, 55], [112, 62], [[126, 70], [134, 72]], [138, 68], [140, 64]]),
    P('w1', 'w', [[150, 55], [148, 55], [148, 58], [148, 62], [150, 60]]),
    P('w2', 'w', [[130, 46], [126, 44], [122, 40], [126, 46], [130, 52]]),
    P('w3', 'w', [[130, 64], [126, 62], [128, 66], [134, 70], [138, 66]]),
    P('w4', 'w', [[116, 55], [110, 50], [104, 40], [110, 50], [114, 56]]),
  ],
  balls: [['r1', 'r2', [134, 72, 2], 'r4', [160, 57, 1]]],
}

// Wall pass round a pole – A passes to B, runs past the pole, takes the return pass in stride, dribbles and shoots
const wallPole: BookScene = {
  steps: 5, speed: 1.15,
  notes: { 0: ["A to'pni B ga beradi va stoyka yonidan yuguradi; B to'pni A ning yugurish yo'liga qaytaradi, A darvozaga uradi", "A отдаёт B и бежит мимо стойки; B возвращает мяч на ход A, тот бьёт"] },
  field: [HALF, GOAL_R, ['pole', 120, 56]],
  players: [
    P('a', 'r', [[80, 60], [100, 62], [[116, 68], [132, 64]], [152, 58], [154, 57]], 'A'),
    P('b', 'w', [[120, 40], [120, 40], [120, 42], [122, 42], [122, 42]], 'B'),
    GK_R([[191, 55], [191, 55], [191, 56], [189, 57], [190, 52]]),
    Q('a2', 'r', [66, 60]), Q('a3', 'r', [58, 60]),
  ],
  balls: [['a', 'b', 'a', 'a', [196, 52, 1]]],
}

// 4×4 with zones – the team in possession crosses the half-way line freely; of the team without the ball only two defenders cross it
const zones44: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["To'pli jamoa o'rta chiziqni erkin kesib o'tadi, to'psiz jamoadan faqat ikki himoyachi o'tadi: hujum son ustunligida", "Команда с мячом свободно пересекает среднюю линию, из обороняющейся — только двое: атака в большинстве"] },
  field: [F2040, ['line', 100, 25, 100, 85, true], ['goal', 40, 55, 'r', 14], ['goal', 160, 55, 'l', 14]],
  players: [
    P('r1', 'r', [[60, 55], [74, 55], [84, 56], [90, 56]]),
    P('r2', 'r', [[84, 36], [96, 34], [[108, 34], [118, 38]], [124, 40]]),
    P('r3', 'r', [[84, 74], [98, 78], [112, 78], [[126, 76], [138, 70]]]),
    P('r4', 'r', [[110, 55], [118, 50], [130, 50], [134, 54]]),
    P('w1', 'w', [[146, 50], [140, 48], [138, 46], [140, 52]]),
    P('w2', 'w', [[146, 64], [140, 64], [138, 66], [144, 66]]),
    P('w3', 'w', [[64, 34], [68, 36], [72, 38], [74, 40]]),
    P('w4', 'w', [[64, 76], [68, 74], [72, 72], [74, 70]]),
  ],
  balls: [['r1', 'r2', 'r3', [160, 58, 1]]],
}

// 3 + GK × 3 + GK – 4×4 with the keeper as the fourth player, restarts from the keeper; the keeper never leaves
const gk33: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["Darvozabon to'rtinchi o'yinchi, o'yin darvozabondan boshlanadi", "Вратарь — четвёртый игрок, игра начинается от вратаря"] },
  field: [F2040, ['goal', 40, 55, 'r', 14], ['goal', 160, 55, 'l', 14]],
  players: [
    P('rk', 'k', [[44, 55], [46, 55], [46, 55], [45, 55], [45, 55]]),
    P('r1', 'r', [[66, 36], [74, 30], [84, 32], [90, 36], [94, 38]]),
    P('r2', 'r', [[66, 74], [76, 78], [[92, 76], [106, 66]], [114, 62], [118, 62]]),
    P('r3', 'r', [[100, 55], [110, 48], [120, 44], [[132, 44], [140, 50]], [144, 52]]),
    P('wk', 'k', [[156, 55], [156, 55], [155, 54], [154, 52], [155, 56]]),
    P('w1', 'w', [[132, 42], [128, 40], [126, 42], [130, 46], [136, 50]]),
    P('w2', 'w', [[132, 68], [126, 70], [120, 66], [122, 62], [128, 60]]),
    P('w3', 'w', [[112, 55], [104, 50], [104, 54], [112, 56], [120, 56]]),
  ],
  balls: [['rk', 'r1', 'r2', 'r3', [160, 57, 1]]],
}

// ---------- 13 years ----------

// Working in threes – A dribbles, B and C run level; A passes to B, C accelerates and B plays him through behind the flag line
const threes: BookScene = {
  steps: 5, speed: 1.15,
  notes: { 0: ["Uchlik darvoza tomon boradi: A B ga beradi, C tezlanadi, B C ning yugurish yo'liga pas beradi, C uradi", "Тройка идёт к воротам: A отдаёт B, C ускоряется, B отдаёт на ход C, C бьёт"] },
  field: [HALF, GOAL_R, ['pole', 126, 42], ['pole', 126, 68], ['flag', 146, 26], ['flag', 146, 84], ['line', 146, 26, 146, 84, true]],
  players: [
    P('a', 'r', [[60, 55], [92, 55], [96, 55], [104, 54], [106, 54]], 'A'),
    P('b', 'r', [[60, 36], [92, 36], [100, 38], [106, 40], [108, 42]], 'B'),
    P('c', 'r', [[60, 74], [92, 74], [102, 74], [[124, 76], [146, 64]], [158, 60]], 'C'),
    GK_R([[191, 55], [191, 55], [191, 56], [188, 58], [189, 60]]),
  ],
  balls: [['a', 'a', 'b', 'c', [196, 52, 1]]],
}

// 3 + GK × 3 + GK with two neutrals – the size of two penalty areas; the neutrals play for the team in possession
const neutrals33: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["Ikki neytral to'pga egalik qilayotgan jamoa uchun o'ynaydi", "Двое нейтральных играют за команду с мячом"] },
  field: [['area', 40, 20, 120, 70, 'c'], ['goal', 40, 55, 'r', 18], ['goal', 160, 55, 'l', 18]],
  players: [
    P('rk', 'k', [[44, 55], [46, 55], [46, 55], [45, 55], [45, 55]]),
    P('r1', 'r', [[70, 34], [80, 30], [90, 34], [96, 36], [100, 38]]),
    P('r2', 'r', [[70, 76], [82, 80], [96, 78], [[114, 72], [128, 66]], [134, 62]]),
    P('r3', 'r', [[112, 46], [118, 42], [124, 40], [132, 46], [136, 50]]),
    P('n1', 'y', [[100, 60], [100, 64], [104, 66], [108, 64], [110, 62]], 'N'),
    P('n2', 'y', [[100, 32], [96, 30], [98, 28], [100, 30], [102, 32]], 'N'),
    P('wk', 'k', [[156, 55], [156, 55], [155, 56], [154, 58], [155, 57]]),
    P('w1', 'w', [[136, 42], [132, 40], [130, 44], [134, 46], [138, 50]]),
    P('w2', 'w', [[136, 68], [128, 70], [122, 68], [126, 66], [134, 64]]),
    P('w3', 'w', [[118, 60], [110, 58], [112, 62], [118, 60], [124, 58]]),
  ],
  balls: [['rk', 'r1', 'n1', 'r2', [160, 58, 1]]],
}

// 8 + GK × 8 + GK with zones – 70 × 40 m in zones 25 / 20 / 25 m; without the ball at most three players in a zone
const zones88: BookScene = {
  steps: 5, speed: 1.3,
  notes: { 0: ["To'pli jamoa zonalararo erkin, to'psiz jamoadan bir zonada uch kishidan ko'p bo'lmaydi", "Команда с мячом свободна, у обороняющихся не больше трёх в одной зоне"] },
  field: [['area', 20, 12, 160, 86, 'c'], ['line', 77, 12, 77, 98, true], ['line', 123, 12, 123, 98, true], ['goal', 20, 55, 'r', 16], ['goal', 180, 55, 'l', 16]],
  players: [
    P('rk', 'k', [[24, 55], [26, 55], [26, 55], [25, 55], [25, 55]]),
    P('r1', 'r', [[44, 55], [52, 55], [56, 56], [58, 56], [60, 56]]),
    P('r2', 'r', [[58, 28], [62, 24], [66, 26], [68, 28], [70, 30]]),
    P('r3', 'r', [[58, 82], [62, 86], [66, 86], [68, 84], [70, 82]]),
    P('r4', 'r', [[72, 55], [84, 50], [92, 48], [96, 48], [98, 50]]),
    P('r5', 'r', [[96, 30], [104, 26], [[114, 26], [128, 30]], [134, 32], [136, 34]]),
    P('r6', 'r', [[96, 80], [104, 84], [112, 84], [[128, 82], [142, 76]], [146, 72]]),
    P('r7', 'r', [[118, 55], [124, 50], [134, 48], [142, 50], [148, 54]]),
    P('r8', 'r', [[104, 55], [110, 62], [118, 64], [124, 62], [128, 60]]),
    P('wk', 'k', [[176, 55], [176, 55], [175, 54], [174, 54], [175, 58]]),
    P('w1', 'w', [[160, 44], [158, 42], [156, 42], [156, 46], [160, 50]]),
    P('w2', 'w', [[160, 66], [158, 66], [158, 68], [160, 68], [162, 66]]),
    P('w3', 'w', [[146, 55], [142, 52], [140, 50], [146, 52], [154, 56]]),
    Q('w4', 'w', [112, 40]), Q('w5', 'w', [110, 70]), Q('w6', 'w', [96, 64]),
    Q('w7', 'w', [70, 42]), Q('w8', 'w', [70, 68]),
  ],
  balls: [['rk', 'r1', 'r4', 'r6', [180, 57, 1]]],
}

// Reaction relays – the coach shows a bib: red = run round the pole, green = stop on the spot
const reactionRelay: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Murabbiy rangli nimchani ko'taradi: qizilda stoykani aylanib qaytiladi, yashilda joyida to'xtaladi", "Тренер поднимает цветную манишку: на красную — обежать стойку и вернуться, на зелёную — стоп"] },
  field: [['traffic', 160, 55], ['pole', 136, 38], ['pole', 136, 72], ['cones', 'o', [44, 38, 44, 72]]],
  players: [
    P('co', 'c', [[166, 55]], 'T'),
    P('a', 'r', [[40, 38], [100, 38], [[130, 34], [142, 38], [132, 44]], [106, 42]], 'A'),
    P('b', 'w', [[40, 72], [100, 72], [112, 72], [112, 72]], 'B'),
    Q('a2', 'r', [32, 38]), Q('a3', 'r', [24, 38]), Q('b2', 'w', [32, 72]), Q('b3', 'w', [24, 72]),
  ],
}

// ---------- 14 years ----------

// 1×1 – A receives from C and dribbles at goal, B defends; if B wins the ball he scores in the small goal
const oneOne14: BookScene = {
  steps: 5, speed: 1.15,
  notes: { 0: ["A pas olib darvoza tomon olib yuradi, B himoya qiladi; B to'pni olsa, narigi darvozaga uradi", "A получает пас и идёт к воротам, B защищается; отобрав мяч, B атакует другие ворота"] },
  field: [['area', 40, 25, 130, 60, 'c'], ['goal', 170, 55, 'l', 18], ['mini', 40, 55, 'r', 9]],
  players: [
    P('c', 'w', [[52, 30], [52, 30], [52, 30], [52, 30], [52, 30]], 'C'),
    P('a', 'r', [[70, 60], [74, 56], [[98, 52], [112, 50]], [[122, 48], [132, 60]], [140, 62]], 'A'),
    P('b', 'w', [[140, 55], [134, 55], [120, 52], [122, 56], [130, 58]], 'B'),
    P('k', 'k', [[166, 55], [166, 55], [165, 55], [164, 54], [165, 58]]),
    Q('a2', 'r', [56, 74]), Q('b2', 'w', [156, 84]),
  ],
  balls: [['c', 'a', 'a', 'a', [170, 59, 1]]],
}

// Through cross and heading – A dribbles along the side of the box and crosses; B runs into the middle, beats the dummy and heads
const crossHead: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["A yon chiziq bo'ylab olib yuradi, B jarima maydoni markaziga yuguradi; A havodan uzatadi, B manekendan oldin sakrab bosh bilan uradi", "A ведёт вдоль линии штрафной, B бежит в центр; A навешивает, B опережает манекен и бьёт головой"] },
  field: [HALF, GOAL_R, ['pole', 178, 45]],
  players: [
    P('a', 'r', [[134, 14], [[150, 15], [166, 17]], [168, 18], [168, 18]], 'A'),
    P('b', 'r', [[130, 64], [148, 62], [[160, 58], [170, 52]], [172, 52]], 'B'),
    P('k', 'k', [[191, 55], [191, 52], [190, 50], [191, 55]]),
  ],
  balls: [['a', 'a', [171, 51, 2], [196, 56, 1]]],
}

// 6×6 + GK, attack down the flank – B overlaps on the wing, A plays him in and runs into the box; B beats D and crosses
const flank66: BookScene = {
  steps: 6, speed: 1.2,
  notes: { 0: ["Qanotda B A ning orqasidan aylanib o'tadi va pas oladi, so'ng 1×1 dan keyin havodan uzatadi. Himoya to'pni olsa, 5 soniyada kichik darvozaga uradi", "На фланге B забегает за A и получает пас, после 1×1 навешивает. Отобрав мяч, защита за 5 секунд бьёт в малые ворота"] },
  field: [HALF, GOAL_R, ['line', 4, 24, 196, 24, true], ['line', 4, 86, 196, 86, true], ['mini', 4, 36, 'r', 9], ['mini', 4, 74, 'r', 9]],
  players: [
    P('rd', 'r', [[74, 52], [78, 52], [82, 52], [84, 52], [86, 52], [88, 52]]),
    P('a', 'r', [[104, 36], [108, 34], [112, 34], [[132, 38], [150, 46]], [168, 50], [172, 50]], 'A'),
    P('b', 'r', [[96, 28], [104, 22], [[122, 16], [140, 14]], [[160, 13], [176, 16]], [178, 18], [178, 18]], 'B'),
    P('c', 'r', [[136, 66], [140, 66], [146, 66], [156, 64], [166, 62], [168, 62]], 'C'),
    P('d', 'w', [[150, 26], [150, 24], [154, 20], [170, 22], [172, 24], [172, 24]], 'D'),
    P('w2', 'w', [[160, 46], [160, 46], [162, 48], [170, 50], [176, 52], [178, 52]]),
    P('w3', 'w', [[158, 66], [158, 66], [160, 64], [166, 62], [170, 60], [172, 60]]),
    GK_R([[191, 55], [191, 55], [191, 54], [190, 50], [189, 50], [190, 54]]),
    Q('r5', 'r', [112, 76]), Q('w4', 'w', [128, 52]), Q('w5', 'w', [118, 70]),
  ],
  balls: [['rd', 'a', 'b', 'b', [172, 50, 2], [196, 54, 1]]],
}

// 11×11 with tasks by zones – 1-4-3-3; each line stays in its zone and the ball may not skip a zone
const zones1111: BookScene = {
  steps: 5, speed: 1.35,
  notes: { 0: ["Har chiziq o'z zonasida o'ynaydi, to'p bitta zonani oshib o'tmaydi", "Каждая линия играет в своей зоне, мяч не перелетает через зону"] },
  field: [['pitch', 'full'], ['line', 68, 4, 68, 106, true], ['line', 132, 4, 132, 106, true]],
  players: [
    P('rk', 'k', [[10, 55]]),
    P('rd1', 'r', [[38, 22], [40, 20], [42, 22], [42, 22], [42, 22]]),
    P('rd2', 'r', [[34, 44], [36, 44], [38, 46], [40, 46], [40, 46]]),
    P('rd3', 'r', [[34, 66], [36, 66], [38, 66], [40, 66], [40, 66]]),
    P('rd4', 'r', [[38, 88], [40, 88], [42, 88], [42, 88], [42, 88]]),
    P('rm1', 'r', [[90, 32], [94, 30], [98, 30], [100, 32], [100, 32]]),
    P('rm2', 'r', [[84, 55], [90, 50], [96, 48], [100, 50], [102, 52]]),
    P('rm3', 'r', [[90, 78], [94, 80], [98, 80], [100, 78], [100, 78]]),
    P('rf1', 'r', [[150, 24], [154, 22], [158, 22], [162, 24], [164, 26]]),
    P('rf2', 'r', [[156, 55], [158, 55], [160, 52], [[166, 50], [174, 52]], [178, 54]]),
    P('rf3', 'r', [[150, 86], [154, 88], [158, 86], [164, 82], [168, 78]]),
    P('wk', 'k', [[190, 55], [190, 55], [190, 55], [189, 54], [190, 58]]),
    Q('wd1', 'w', [162, 26]), Q('wd2', 'w', [168, 46]), Q('wd3', 'w', [168, 64]), Q('wd4', 'w', [162, 84]),
    Q('wm1', 'w', [110, 36]), Q('wm2', 'w', [116, 58]), Q('wm3', 'w', [110, 76]),
    Q('wf1', 'w', [50, 30]), Q('wf2', 'w', [56, 55]), Q('wf3', 'w', [50, 80]),
  ],
  balls: [['rk', 'rd2', 'rm2', 'rf2', [196, 57, 1]]],
}

export const ADIDAS1014: Record<string, BookScene> = {
  'a14-1': polesThrees,
  'a14-2': line44,
  'a14-3': pairSprint,
  'a14-4': square31,
  'a14-5': square32,
  'a14-6': twoTwo2040,
  'a14-7': overlap,
  'a14-8': betweenLines,
  'a14-9': gatesPairs,
  'a14-10': fourGoals44,
  'a14-11': shootCombo,
  'a14-12': oneOneGoals,
  'a14-13': heading,
  'a14-14': loftPairs,
  'a14-15': keeperLoft,
  'a14-16': squares42,
  'a14-17': loft44,
  'a14-18': wallPole,
  'a14-19': zones44,
  'a14-20': gk33,
  'a14-21': threes,
  'a14-22': neutrals33,
  'a14-23': zones88,
  'a14-24': reactionRelay,
  'a14-25': oneOne14,
  'a14-26': crossHead,
  'a14-27': flank66,
  'a14-28': zones1111,
}
