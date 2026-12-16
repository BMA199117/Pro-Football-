import type { BookScene, Item, More, Player, Pt, Team } from './scene'

/**
 * "Ebook Rondos" (Jesús Alfaro, Alonbalon, 2020): 40 rondos, ids rd-<number in the book>.
 * Drawn after the book's diagrams: the team in possession red, the players who win the ball yellow, jokers blue.
 * Retold in our own words; every step has its own caption (notes), so the rule of each rondo is read while it plays.
 */
const P = (id: string, t: Team, p: (Pt | Pt[])[], l?: string): Player => ({ id, t, p, l })
const K = { key: 'fifa' as const, speed: 1.15 }
type N = Record<number, [string, string]>
const all = (n: N) => Object.keys(n).map(Number)

// ---------- 1. Rondo 5v2: four on the sides, one inside, two touches ----------
const SQ1: Item = ['area', 60, 15, 80, 80, 'c']
const N1: N = {
  0: ["5×2 rondo, har kim ko'pi bilan 2 teginish. Qizil 1 qizil 2 ga uzatadi, ikki sariq birga bosadi.", 'Рондо 5×2, не больше 2 касаний. Красный 1 отдаёт красному 2, двое жёлтых прессингуют вместе.'],
  1: ["Qizil 2 ichkaridagi qizil 5 ga uzatadi: u ikki sariq orasida ochilgan.", 'Красный 2 играет на красного 5 внутри: тот открылся между двумя жёлтыми.'],
  2: ["Qizil 5 bir teginishda qizil 4 ga uzatadi, o'yin boshqa tomonga o'tadi.", 'Красный 5 в одно касание отдаёт красному 4, игра переходит на другую сторону.'],
  3: ["Qizil 4 qizil 3 ga uzatadi, sariqlar yana to'p tomonga suriladi.", 'Красный 4 отдаёт красному 3, жёлтые снова смещаются к мячу.'],
  4: ["Qizil 3 qizil 2 ga uzatmoqchi, lekin sariq B pas yo'lini yopib to'pni kesib oladi.", 'Красный 3 пасует красному 2, но жёлтый B закрывает линию и перехватывает мяч.'],
  5: ["Kesib olish 1 ochko. Sariq B to'pni qizil 1 ga qaytaradi, shu juftlik o'rtada qoladi.", 'Перехват — 1 очко. Жёлтый B возвращает мяч красному 1, эта пара остаётся в центре.'],
  6: ["O'yin davom etadi: qizil 1 qizil 4 ga uzatadi. Seriya oxirida kesib olishlar sanaladi.", 'Игра продолжается: красный 1 отдаёт красному 4. В конце серии считают перехваты.'],
}
const rondo52: BookScene = {
  ...K, steps: 4, notes: N1, noteOnly: all(N1),
  field: [SQ1],
  players: [
    P('r1', 'r', [[100, 17]], '1'), P('r2', 'r', [[138, 55]], '2'), P('r3', 'r', [[100, 93]], '3'), P('r4', 'r', [[62, 55]], '4'),
    P('r5', 'r', [[102, 54], [98, 58], [94, 52], [96, 56]], '5'),
    { ...P('ya', 'y', [[90, 46], [106, 38], [104, 50], [84, 50]], 'A'), drawTo: 1 },
    { ...P('yb', 'y', [[112, 68], [120, 58], [112, 62], [96, 66]], 'B'), drawTo: 1 },
  ],
  balls: [['r1', 'r2', 'r5', 'r4']],
}
const more52: More = {
  n: 4,
  p: {
    ya: [[80, 66], [92, 72], [96, 60], [84, 48]],
    yb: [[96, 78], [118, 76], [112, 70], [100, 56]],
    r5: [[100, 60], [104, 56], [102, 50], [104, 58]],
  },
  b: [['r3', 'yb', 'r1', 'r4']],
}

// ---------- 2. Moving rondo: 4v1 in four squares, one square has no defender ----------
const CEN: Record<string, Pt> = { a: [58, 29], b: [142, 29], c: [58, 81], d: [142, 81] }
const HALF = 15
const sq = (c: Pt): Item => ['area', c[0] - HALF, c[1] - HALF, HALF * 2, HALF * 2]
const side = (c: Pt, i: number): Pt => [[c[0], c[1] - HALF + 1], [c[0] + HALF - 1, c[1]], [c[0], c[1] + HALF - 1], [c[0] - HALF + 1, c[1]]][i] as Pt
/** four passers of one square: top, right, bottom, left */
const four = (k: string, labels?: string[]): Player[] => [0, 1, 2, 3].map((i) => P(k + i, 'r', [side(CEN[k], i)], labels?.[i]))
const N2: N = {
  0: ["To'rtta kvadratda 4×1, bir teginishda. O'ng pastdagi kvadratda to'p oluvchi yo'q. Qizil 1 qizil 2 ga uzatadi.", 'В четырёх квадратах 4×1, в одно касание. В правом нижнем квадрате отбирающего нет. Красный 1 отдаёт красному 2.'],
  1: ["Qizil 2 qizil 4 ga uzatmoqchi, sariq A pasni kesib oladi.", 'Красный 2 пасует красному 4, жёлтый A перехватывает передачу.'],
  2: ["To'pni yo'qotgan qizil 2 darhol bo'sh kvadratga yuguradi. Sariq A uning joyini egallaydi.", 'Потерявший мяч красный 2 сразу бежит в свободный квадрат. Жёлтый A занимает его место.'],
  3: ["Qizil 2 yangi kvadratda to'p oluvchi bo'ladi. Chap yuqoridagi kvadrat endi to'p oluvchisiz o'ynaydi.", 'Красный 2 становится отбирающим в новом квадрате. Левый верхний квадрат теперь играет без отбирающего.'],
  4: ["O'ng yuqoridagi kvadratda sariq B pasni kesib oladi.", 'В правом верхнем квадрате жёлтый B перехватывает передачу.'],
  5: ["To'pni yo'qotgan qizil 9 bo'sh qolgan chap yuqoridagi kvadratga yuguradi. Ikki kishi bir kvadratga kelsa, birinchi yetgani qoladi.", 'Потерявший мяч красный 9 бежит в свободный левый верхний квадрат. Если прибежали двое, остаётся первый.'],
  6: ["Hamma kvadratlarda o'yin to'xtamaydi: to'pni yo'qotgan har safar bo'sh kvadratni qidiradi.", 'Игра во всех квадратах не останавливается: потерявший мяч каждый раз ищет свободный квадрат.'],
}
const A = CEN.a, B = CEN.b, C = CEN.c, D = CEN.d
const off = (c: Pt, dx: number, dy: number): Pt => [c[0] + dx, c[1] + dy]
const mobile41: BookScene = {
  ...K, steps: 4, notes: N2, noteOnly: all(N2),
  field: [sq(A), sq(B), sq(C), sq(D)],
  players: [
    P('a0', 'r', [side(A, 0)], '1'),
    // red 2 loses the ball and runs to the free square
    P('a1', 'r', [side(A, 1), side(A, 1), side(A, 1), [[92, 52], off(D, -4, -2)]], '2'),
    P('a2', 'r', [side(A, 2)], '3'), P('a3', 'r', [side(A, 3)], '4'),
    { ...P('ya', 'y', [off(A, -2, 2), off(A, 5, -3), off(A, 6, 1), side(A, 1)], 'A'), drawTo: 0 },
    ...four('b'), { ...P('yb', 'y', [off(B, 2, 2), off(B, 4, -4), off(B, 5, 3), off(B, 1, 5)], 'B'), drawTo: 0 },
    ...four('c'), { ...P('yc', 'y', [off(C, -2, -2), off(C, -4, -4), off(C, 3, -5), off(C, 5, 2)], 'C'), drawTo: 0 },
    ...four('d'),
  ],
  balls: [
    ['a0', 'a1', 'ya', 'ya'],
    ['b0', 'b1', 'b1', 'b2'],
    ['c3', 'c3', 'c0', 'c0'],
    ['d2', 'd3', 'd3', 'd0'],
  ],
}
const moreMobile: More = {
  n: 4,
  p: {
    a1: [off(D, 4, 3), off(D, -4, -4), off(D, 3, -5), off(D, 5, 2)],
    // the red who lost it in the top right square runs to the top left one; yellow B takes his place
    b3: [side(B, 3), side(B, 3), [[100, 40], off(A, 4, 2)], off(A, -4, -3)],
    yb: [off(B, -4, 4), off(B, -6, -3), side(B, 3), side(B, 3)],
    yc: [off(C, 4, 4), off(C, -4, 3), off(C, -3, -5), off(C, 4, -3)],
  },
  b: [
    ['a2', 'a3', 'a0', 'a2'],
    ['b3', 'yb', 'yb', 'b0'],
    ['c1', 'c2', 'c3', 'c0'],
    ['d1', 'd2', 'd3', 'd0'],
  ],
}

// ---------- 3. Rondo 2x2x2: two pairs keep the ball, the third pair wins it ----------
const N3: N = {
  0: ["Uch juftlik: qizillar va ko'klar to'pni ushlaydi, sariqlar o'rtada. Har kim 2–3 teginish. Qizil 1 ko'k 2 ga uzatadi.", 'Три пары: красные и синие держат мяч, жёлтые в центре. По 2–3 касания. Красный 1 отдаёт синему 2.'],
  1: ["Ko'k 2 qizil 2 ga uzatadi, sariqlar to'p tomonga birga suriladi.", 'Синий 2 отдаёт красному 2, жёлтые вместе смещаются к мячу.'],
  2: ["Qizil 2 ko'k 1 ga uzatadi.", 'Красный 2 отдаёт синему 1.'],
  3: ["Ko'k 1 ikki sariq orasidan qizil 1 ga yoruvchi pas beradi.", 'Синий 1 отдаёт красному 1 разрезающую передачу между двумя жёлтыми.'],
  4: ["Qizil 1 ko'k 2 ga uzatmoqchi, sariq B pasni kesib oladi: sariqlarga 1 ochko.", 'Красный 1 пасует синему 2, жёлтый B перехватывает: жёлтым 1 очко.'],
  5: ["Sariqlar butun seriya davomida o'rtada qoladi va kesib olishlarni sanaydi. To'p qizil 2 ga qaytariladi.", 'Жёлтые остаются в центре всю серию и считают перехваты. Мяч возвращают красному 2.'],
  6: ["Seriya tugadi: ko'klar o'rtaga kiradi, sariqlar ularning joyiga chiqadi. Eng ko'p kesib olgan juftlik g'olib.", 'Серия закончилась: синие идут в центр, жёлтые встают на их места. Побеждает пара с наибольшим числом перехватов.'],
}
const pairs222: BookScene = {
  ...K, steps: 4, notes: N3, noteOnly: all(N3),
  field: [SQ1],
  players: [
    P('r1', 'r', [[100, 17]], '1'), P('r2', 'r', [[100, 93]], '2'),
    P('b1', 'b', [[62, 55]], '1'), P('b2', 'b', [[138, 55]], '2'),
    { ...P('ya', 'y', [[92, 44], [108, 40], [112, 60], [94, 66]], 'A'), drawTo: 1 },
    { ...P('yb', 'y', [[104, 64], [120, 52], [110, 74], [84, 62]], 'B'), drawTo: 1 },
  ],
  balls: [['r1', 'b2', 'r2', 'b1']],
}
const more222: More = {
  n: 4,
  p: {
    ya: [[82, 48], [92, 36], [104, 50], [62, 55]],
    yb: [[84, 62], [108, 34], [106, 62], [138, 55]],
    b1: [[62, 55], [62, 55], [62, 55], [90, 50]],
    b2: [[138, 55], [138, 55], [138, 55], [110, 60]],
  },
  b: [['r1', 'yb', 'r2', 'r2']],
}

// ---------- 4. Rondo 6v2: eight side sections, six players, two always free ----------
// the square's sides are split in two by cones: 8 sections, the passer sprints into a free one after every pass
const S4: Record<string, Pt> = { tl: [80, 17], tr: [120, 17], rt: [138, 36], rb: [138, 74], br: [120, 93], bl: [80, 93], lb: [62, 74], lt: [62, 36] }
const CONES4: Item = ['cones', 'w', [60, 15, 100, 15, 140, 15, 140, 55, 140, 95, 100, 95, 60, 95, 60, 55]]
const N4: N = {
  0: ["Kvadrat tomonlari konuslar bilan 8 bo'lakka bo'lingan, 6 qizil turadi, 2 bo'lak doim bo'sh. Qizil 1 qizil 2 ga uzatadi.", 'Стороны квадрата разделены конусами на 8 участков, красных 6, два участка всегда свободны. Красный 1 отдаёт красному 2.'],
  1: ["Qoida: pas bergan o'yinchi darhol bo'sh bo'lakka tez yuguradi. Qizil 1 o'ng tomondagi bo'sh joyni egallaydi.", 'Правило: отдавший пас сразу на максимальной скорости занимает свободный участок. Красный 1 занимает свободное место справа.'],
  2: ["Qizil 2 qizil 5 ga uzatadi va o'zi bo'shagan yuqori bo'lakka yuguradi.", 'Красный 2 отдаёт красному 5 и сам бежит на освободившийся верхний участок.'],
  3: ["Qizil 5 qizil 6 ga uzatadi va pastdagi bo'sh bo'lakka o'tadi. Iloji bo'lsa, kvadrat tashqarisidan yuguriladi.", 'Красный 5 отдаёт красному 6 и переходит на свободный нижний участок. По возможности бегут снаружи квадрата.'],
  4: ["Qizil 6 qizil 3 ga uzatadi va bo'sh joyga yuguradi. Sariqlar pas yo'llarini yopishga harakat qiladi.", 'Красный 6 отдаёт красному 3 и бежит на свободное место. Жёлтые стараются закрыть линии передач.'],
  5: ["Qizil 3 qizil 1 ga uzatadi va joyini almashtiradi. To'xtash yo'q: har teginishdan keyin yangi joy.", 'Красный 3 отдаёт красному 1 и меняет место. Без пауз: после каждого касания новое место.'],
  6: ["Qizil 1 qizil 4 ga uzatadi va yana bo'sh bo'lakka yuguradi. Har kim ko'pi bilan 2 teginish.", 'Красный 1 отдаёт красному 4 и снова бежит на свободный участок. Не больше 2 касаний.'],
}
const occupy62: BookScene = {
  ...K, steps: 5, notes: N4, noteOnly: all(N4),
  field: [SQ1, CONES4],
  players: [
    // free at the start: rt, bl
    P('r1', 'r', [S4.tl, S4.tl, [[104, 9], [146, 22], S4.rt], S4.rt, S4.rt], '1'),
    P('r2', 'r', [S4.lt, S4.lt, S4.lt, [[54, 22], S4.tl], S4.tl], '2'),
    P('r3', 'r', [S4.tr], '3'),
    P('r4', 'r', [S4.lb], '4'),
    P('r5', 'r', [S4.rb, S4.rb, S4.rb, S4.rb, [[146, 90], [104, 101], S4.bl]], '5'),
    P('r6', 'r', [S4.br], '6'),
    { ...P('ya', 'y', [[98, 42], [84, 36], [96, 44], [110, 56], [112, 70]], 'A'), drawTo: 1 },
    { ...P('yb', 'y', [[106, 66], [92, 50], [104, 60], [118, 70], [108, 80]], 'B'), drawTo: 1 },
  ],
  balls: [['r1', 'r2', 'r2', 'r5', 'r6']],
}
const moreOccupy: More = {
  n: 3,
  p: {
    // free now: lt, rb → r6 to rb; then br, lt → r3 to lt; then tr, br → r1 to br
    r6: [[[132, 96], S4.rb], S4.rb, S4.rb],
    r3: [S4.tr, [[104, 9], [54, 22], S4.lt], S4.lt],
    r1: [S4.rt, S4.rt, [[146, 60], [132, 96], S4.br]],
    ya: [[112, 40], [116, 44], [84, 60]],
    yb: [[116, 54], [124, 36], [92, 72]],
  },
  b: [['r3', 'r1', 'r4']],
}

// ---------- 6. Rondo 4v2 + sprint to the second square on the coach's signal ----------
const L6: Pt = [48, 55], R6: Pt = [152, 55], H6 = 22
const sq6 = (c: Pt): Item => ['area', c[0] - H6, c[1] - H6, H6 * 2, H6 * 2]
const at6 = (c: Pt, i: number): Pt => [[c[0], c[1] - H6 + 1], [c[0] + H6 - 1, c[1]], [c[0], c[1] + H6 - 1], [c[0] - H6 + 1, c[1]]][i] as Pt
const N6: N = {
  0: ["Chap kvadratda 4×2, har kim 2–3 teginish. Qizil 1 qizil 4 ga uzatadi.", 'В левом квадрате 4×2, по 2–3 касания. Красный 1 отдаёт красному 4.'],
  1: ["Qizil 4 qizil 3 ga uzatadi, sariqlar bosadi. To'pni yo'qotgan va unga oxirgi pas bergan o'yinchi o'rtaga kiradi.", 'Красный 4 отдаёт красному 3, жёлтые прессингуют. В центр идут потерявший мяч и тот, кто дал ему последний пас.'],
  2: ["Murabbiy ishora beradi: hamma eng yuqori tezlikda 20 metr naridagi ikkinchi kvadratga yuguradi, qizil 3 to'pni olib boradi.", 'Сигнал тренера: все на максимальной скорости бегут во второй квадрат в 20 метрах, красный 3 ведёт мяч.'],
  3: ["Kvadratga eng oxirgi yetib kelgan ikki o'yinchi o'rtada qoladi. Bu safar sariqlar kechikdi.", 'Двое прибежавших последними остаются в центре. На этот раз опоздали жёлтые.'],
  4: ["O'yin yangi kvadratda darhol davom etadi: qizil 3 qizil 2 ga uzatadi.", 'Игра сразу продолжается в новом квадрате: красный 3 отдаёт красному 2.'],
  5: ["Qizil 2 qizil 1 ga uzatadi, sariqlar pas yo'lini yopadi.", 'Красный 2 отдаёт красному 1, жёлтые закрывают линию передачи.'],
  6: ["Qizil 1 qizil 4 ga uzatadi. Keyingi ishorada hamma yana birinchi kvadratga yuguradi.", 'Красный 1 отдаёт красному 4. По следующему сигналу все снова бегут в первый квадрат.'],
}
const run = (i: number): Pt[] => [[100, 30 + i * 12], at6(R6, i)]
const shift42: BookScene = {
  ...K, steps: 5, notes: N6, noteOnly: all(N6),
  field: [sq6(L6), sq6(R6), ['line', 74, 55, 126, 55, true], ['text', 100, 50, '20 m']],
  players: [
    P('co', 'c', [[62, 92], [62, 92], [62, 92], [100, 96]], 'T'),
    P('r1', 'r', [at6(L6, 0), at6(L6, 0), at6(L6, 0), run(0)], '1'),
    P('r2', 'r', [at6(L6, 1), at6(L6, 1), at6(L6, 1), run(1)], '2'),
    P('r3', 'r', [at6(L6, 2), at6(L6, 2), at6(L6, 2), [[100, 62], at6(R6, 2)]], '3'),
    P('r4', 'r', [at6(L6, 3), at6(L6, 3), at6(L6, 3), [[96, 44], at6(R6, 3)]], '4'),
    P('ya', 'y', [[44, 48], [38, 52], [44, 64], [110, 50], [R6[0] - 4, R6[1] - 4]], 'A'),
    P('yb', 'y', [[54, 60], [46, 60], [52, 68], [104, 66], [R6[0] + 4, R6[1] + 5]], 'B'),
  ],
  balls: [['r1', 'r4', 'r3', 'r3', 'r3']],
}
const moreShift: More = {
  n: 3,
  p: {
    ya: [[R6[0] + 6, R6[1] + 6], [R6[0] + 4, R6[1] - 8], [R6[0] - 8, R6[1] - 4]],
    yb: [[R6[0] + 10, R6[1] - 2], [R6[0] - 2, R6[1] - 10], [R6[0] - 10, R6[1] + 4]],
  },
  b: [['r2', 'r1', 'r4']],
}

export const RONDOS: Record<string, BookScene> = { 'rd-1': rondo52, 'rd-2': mobile41, 'rd-3': pairs222, 'rd-4': occupy62, 'rd-6': shift42 }
export const MORE_RONDOS: Record<string, More> = { 'rd-1': more52, 'rd-2': moreMobile, 'rd-3': more222, 'rd-4': moreOccupy, 'rd-6': moreShift }
