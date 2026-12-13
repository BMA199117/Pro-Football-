import type { BookScene, Item, Player, Pt, Team } from './scene'

/**
 * FIFA coaching manual, part 8.2 "Physical preparation – training content".
 * Uses the manual's line key (key: 'fifa'): run = dashed, dribble = wavy, ball = solid.
 * Half-pitch diagrams are turned so that the goal is on the right.
 */
const FULL: Item = ['pitch', 'full']
const HALF: Item = ['pitch', 'right']
const GOAL_R: Item = ['goal', 196, 55, 'l', 14]
const P = (id: string, t: Team, p: (Pt | Pt[])[], l?: string): Player => ({ id, t, p, l })
const fifa = (s: Omit<BookScene, 'key'>): BookScene => ({ ...s, key: 'fifa' })

// 1.1 Mixed endurance circuit – zone A: running around the pitch at changing pace; B: passing in pairs; C: dribbling
const circuit = fifa({
  steps: 3, speed: 1.6,
  field: [FULL, ['cones', 'r', [40, 9, 52, 13, 64, 9, 76, 13, 150, 9, 168, 96, 30, 96]], ['flag', 130, 98], ['flag', 140, 98], ['flag', 150, 98], ['flag', 160, 98],
    ['line', 34, 18, 34, 92, true], ['line', 98, 18, 98, 92, true], ['line', 166, 18, 166, 92, true]],
  players: [
    P('a1', 'b', [[22, 10], [[40, 12], [52, 10], [64, 12], [80, 10]], [[110, 10], [140, 10]]]),
    P('a2', 'b', [[178, 10], [[186, 30], [186, 60]], [[186, 80], [178, 98]]]),
    P('a3', 'b', [[178, 98], [[150, 100], [140, 96], [130, 100]], [[100, 99], [60, 99]]]),
    P('a4', 'b', [[20, 98], [[14, 80], [14, 60]], [[14, 40], [20, 14]]]),
    P('y1', 'y', [[50, 30], [50, 30], [58, 36]]), P('y2', 'y', [[74, 50], [80, 46], [80, 46]]),
    P('y3', 'y', [[46, 78], [52, 72], [52, 72]]), P('y4', 'y', [[84, 82], [84, 82], [90, 76]]),
    { id: 'o1', t: 'o', ball: true, p: [[120, 30], [[130, 36], [140, 34]], [[150, 40], [154, 50]]] },
    { id: 'o2', t: 'o', ball: true, p: [[150, 70], [[140, 64], [130, 66]], [[120, 60], [112, 64]]] },
    { id: 'o3', t: 'o', ball: true, p: [[112, 46], [[120, 54], [128, 52]], [[136, 58], [146, 60]]] },
  ],
  balls: [['y1', 'y2', 'y1'], ['y3', 'y4', 'y3']],
})

// 1.2 Running with the ball – blue run with the ball one way and pass to yellow running the other way
const loop = fifa({
  steps: 4, speed: 1.3,
  notes: { 0: ["Uchrashganda bir teginishda pas almashadi (yoki qo'ldan tashlab, zarba yoki bosh bilan qaytarish).", "При встрече обмениваются пасом в одно касание (или набрасывание рукой с ударом с лёта или головой)."] },
  field: [FULL, ['cones', 'r', [36, 22, 164, 22, 36, 88, 164, 88]]],
  players: [
    { id: 'b1', t: 'b', p: [[40, 16], [80, 16], [120, 16], [160, 16]] },
    { id: 'b2', t: 'b', p: [[170, 30], [170, 54], [170, 78], [160, 94]] },
    { id: 'b3', t: 'b', p: [[150, 94], [110, 94], [70, 94], [40, 94]] },
    { id: 'b4', t: 'b', p: [[28, 80], [28, 56], [28, 34], [40, 16]] },
    { id: 'y1', t: 'y', p: [[130, 28], [100, 28], [66, 28], [48, 32]] },
    { id: 'y2', t: 'y', p: [[48, 40], [48, 60], [52, 80], [76, 82]] },
    { id: 'y3', t: 'y', p: [[70, 82], [104, 82], [140, 82], [154, 74]] },
    { id: 'y4', t: 'y', p: [[154, 70], [154, 50], [150, 32], [126, 28]] },
  ],
  balls: [['b1', 'b1', 'y1', 'y1'], ['b2', 'b2', 'b2', 'y3'], ['b3', 'b3', 'y2', 'y2'], ['b4', 'b4', 'b4', 'y4']],
})

// 1.3 Combined technical/tactical (fartlek) – each team keeps the ball in its half, max. 3 touches
const halves = fifa({
  steps: 5, speed: 1.1,
  field: [FULL, ['cones', 'r', [20, 12, 180, 12, 20, 98, 180, 98]], ['ball', 106, 5], ['ball', 110, 5]],
  players: [
    P('co', 'c', [[100, 5]], 'T'),
    P('b1', 'b', [[50, 30]]), P('b2', 'b', [[78, 22], [80, 26]]), P('b3', 'b', [[40, 54]]), P('b4', 'b', [[66, 48], [70, 44]]), P('b5', 'b', [[88, 60]]), P('b6', 'b', [[50, 78], [56, 74]]), P('b7', 'b', [[76, 80]]),
    P('y1', 'y', [[124, 28]]), P('y2', 'y', [[150, 30], [146, 34]]), P('y3', 'y', [[130, 52]]), P('y4', 'y', [[160, 56], [156, 60]]), P('y5', 'y', [[124, 76]]), P('y6', 'y', [[150, 82]]), P('y7', 'y', [[176, 72]]),
  ],
  balls: [['b6', 'b4', 'b2', 'b1', 'b3'], ['y5', 'y3', 'y2', 'y4', 'y6']],
})

// 1.4 6v6 + neutral GK (fartlek) – four small flag goals, one big goal in the middle; the third team runs around
const sixes = fifa({
  steps: 5, speed: 1.2,
  notes: {
    0: ["2 jamoa 6×6 o'ynaydi: kichik darvozaga gol pas bilan yoki to'pni olib o'tib uriladi, markaziy darvozaga esa o'z yarmidan zarba bilan.", "Две команды играют 6×6: в малые ворота забивают пасом или проводят мяч, в центральные бьют со своей половины."],
    3: ["Ko'k 1 to'pni bayroqchalar orasidan olib o'tadi: kichik darvozaga gol. To'q sariq jamoa maydon atrofida yugurishda davom etadi.", "Синий 1 проводит мяч между флажками: гол в малые ворота. Оранжевая команда продолжает бег вокруг поля."],
  },
  noteOnly: [3],
  field: [FULL, ['line', 30, 20, 170, 20, true], ['line', 30, 90, 170, 90, true], ['flag', 30, 30], ['flag', 30, 44], ['flag', 30, 66], ['flag', 30, 80], ['flag', 170, 30], ['flag', 170, 44], ['flag', 170, 66], ['flag', 170, 80], ['flag', 100, 48], ['flag', 100, 62]],
  players: [
    P('g', 'r', [[100, 55]]),
    P('b1', 'b', [[80, 52], [80, 52], [76, 56]]), P('b2', 'b', [[66, 30]]), P('b3', 'b', [[52, 72], [52, 72], [[46, 70], [40, 74]], [24, 74]]), P('b4', 'b', [[120, 44]]), P('b5', 'b', [[140, 70]]),
    P('y1', 'y', [[90, 40]]), P('y2', 'y', [[66, 60], [62, 64], [56, 68]]), P('y3', 'y', [[118, 64]]), P('y4', 'y', [[150, 40]]), P('y5', 'y', [[44, 44]]),
    P('o1', 'o', [[10, 10], [60, 6], [110, 6], [150, 6]]), P('o2', 'o', [[10, 18], [8, 50], [8, 80], [20, 104]]), P('o3', 'o', [[190, 100], [140, 104], [90, 104], [50, 104]]), P('o4', 'o', [[190, 92], [192, 60], [192, 30], [180, 8]]),
  ],
  balls: [['b1', 'b1', 'b3', 'b3', [24, 74]]],
})

// 2.1 Technical intervals – A–B, C–D short one-twos, then diagonal passes to F and E, who dribble on
const intervals = fifa({
  steps: 5, speed: 1.15,
  field: [FULL, ['cones', 'r', [150, 20, 136, 34, 34, 22, 34, 84, 128, 68]]],
  players: [
    P('A', 'b', [[156, 82], [156, 82], [156, 82], [[110, 70], [52, 84]], [50, 84]], 'A'),
    P('B', 'b', [[128, 74], [128, 74], [128, 74], [128, 74], [150, 82]], 'B'),
    P('C', 'b', [[156, 26], [156, 26], [156, 26], [[110, 40], [52, 24]], [50, 24]], 'C'),
    P('D', 'b', [[128, 36], [128, 36], [128, 36], [128, 36], [150, 28]], 'D'),
    P('E', 'b', [[40, 84], [40, 84], [40, 84], [40, 84], [[80, 98], [120, 92]]], 'E'),
    P('F', 'b', [[40, 24], [40, 24], [40, 24], [40, 24], [[80, 10], [120, 16]]], 'F'),
  ],
  balls: [['A', 'B', 'A', 'F', 'F'], ['C', 'D', 'C', 'E', 'E']],
})

// 2.2 Intermittent running and jumping – hurdle jumps, slalom, lateral jumps, sprint; jog back; passing in pairs
const jumps = fifa({
  steps: 5, speed: 1.2,
  field: [FULL, ['hurdle', 34, 16, true], ['hurdle', 40, 16, true], ['hurdle', 46, 16, true], ['hurdle', 52, 16, true], ['hurdle', 58, 16, true], ['hurdle', 64, 16, true],
    ['pole', 72, 12], ['pole', 80, 20], ['pole', 88, 12], ['pole', 96, 20], ['hurdle', 50, 34], ['hurdle', 58, 40], ['hurdle', 66, 46], ['hurdle', 74, 52], ['hurdle', 82, 58], ['cone', 30, 26, 'r']],
  players: [
    P('a', 'b', [[20, 16], [[40, 16], [66, 16]], [[76, 16], [84, 16], [92, 16], [100, 24]], [[80, 40], [58, 40], [70, 50], [86, 60]], [112, 60]]),
    P('b', 'b', [[14, 16], [14, 16], [[34, 16], [60, 16]], [[76, 16], [92, 16], [98, 24]]]),
    P('c', 'b', [[60, 98], [[48, 98], [30, 92]], [22, 70]]),
    P('y1', 'y', [[130, 40]]), P('y2', 'y', [[130, 72]]), P('y3', 'y', [[148, 40]]), P('y4', 'y', [[148, 72]]), P('y5', 'y', [[166, 40]]), P('y6', 'y', [[166, 72]]),
  ],
  balls: [['y1', 'y2', 'y1', 'y2', 'y1'], ['y4', 'y3', 'y4', 'y3', 'y4'], ['y5', 'y6', 'y5', 'y6', 'y5']],
})

// 2.3 Intermittent running and technique – sprint between 4 stations; 6v2 in the middle as recovery
const stations = fifa({
  steps: 4, speed: 1.2,
  field: [FULL, ['zone', 30, 12, 26, 22], ['zone', 144, 12, 26, 22], ['zone', 30, 76, 26, 22], ['zone', 144, 76, 26, 22], ['zone', 84, 40, 32, 30], ['text', 24, 20, '1'], ['text', 178, 20, '4'], ['text', 24, 86, '2'], ['text', 178, 86, '3']],
  players: [
    P('s1a', 'b', [[36, 18], [36, 18], [[60, 20], [146, 18]]]), P('s1b', 'b', [[48, 28], [48, 28], [[60, 30], [156, 28]]]),
    P('s4a', 'b', [[150, 18], [150, 18], [[156, 50], [150, 80]]]), P('s4b', 'b', [[162, 30], [162, 30], [[166, 50], [162, 90]]]),
    P('s2a', 'b', [[38, 82]]), P('s2b', 'b', [[50, 92]]),
    P('s3a', 'b', [[150, 82]]), P('s3b', 'b', [[162, 92]]),
    P('y1', 'y', [[90, 44]]), P('y2', 'y', [[100, 42]]), P('y3', 'y', [[110, 46]]), P('y4', 'y', [[110, 64]]), P('y5', 'y', [[100, 68]]), P('y6', 'y', [[90, 64]]),
    P('o1', 'o', [[98, 54], [104, 52], [100, 58]]), P('o2', 'o', [[104, 60], [98, 60], [96, 52]]),
  ],
  balls: [['s1a', 's1b', 's1a', 's1a'], ['s2a', 's2b', 's2a', 's2b'], ['y1', 'y3', 'y5', 'y2']],
})

// 2.4 Positional play + intermittent sprints – pass at medium pace, on the signal sprint to the cones and back
const posSprint = fifa({
  steps: 4, speed: 1.25,
  field: [FULL, ['cones', 'r', [126, 12, 148, 12, 170, 12, 126, 98, 148, 98, 170, 98]]],
  players: [
    P('g', 'r', [[14, 50]]), P('g2', 'r', [[14, 60]]),
    P('d1', 'b', [[42, 18], [42, 18], [[90, 16], [146, 14]], [44, 18]]),
    P('m1', 'b', [[60, 36], [60, 36]]),
    P('m2', 'b', [[60, 74], [60, 74], [[100, 90], [168, 96]], [62, 76]]),
    P('f1', 'b', [[84, 52], [84, 52], [[110, 30], [126, 14]], [86, 50]]),
    P('d2', 'b', [[42, 92], [42, 92], [42, 92], [44, 92]]),
    P('m3', 'b', [[70, 56], [74, 56]]),
  ],
  balls: [['m1', 'm3', 'd2', 'm1']],
})

// 3.1 Endurance game 8v9 – score by dribbling through the small flag goals on the flanks; sprints behind the zone
const flankGoals = fifa({
  steps: 5, speed: 1.15,
  notes: { 0: ["Gol to'pni darvoza orqali olib o'tib uriladi.", "Гол засчитывается, если провести мяч через ворота."] },
  field: [FULL, ['flag', 60, 12], ['flag', 60, 22], ['flag', 60, 88], ['flag', 60, 98], ['flag', 130, 12], ['flag', 130, 22], ['flag', 130, 88], ['flag', 130, 98], ['cone', 160, 30, 'r'], ['cone', 160, 60, 'r'], ['cone', 160, 90, 'r']],
  players: [
    P('b1', 'b', [[106, 20], [106, 20], [100, 24]]), P('b2', 'b', [[96, 40], [96, 40], [90, 50]]), P('b3', 'b', [[90, 64], [90, 64], [86, 70], [[78, 84], [66, 92]], [50, 94]]), P('b4', 'b', [[110, 70]]), P('b5', 'b', [[78, 36]]),
    P('y1', 'y', [[80, 22]]), P('y2', 'y', [[74, 50], [74, 54], [76, 64]]), P('y3', 'y', [[104, 54]]), P('y4', 'y', [[80, 80], [76, 84], [70, 90]]), P('y5', 'y', [[118, 42]]),
    P('s1', 'y', [[170, 96], [170, 70], [170, 40], [170, 70], [170, 96]]), P('s2', 'b', [[180, 96], [180, 62], [180, 30], [180, 62], [180, 96]]),
  ],
  balls: [['b1', 'b2', 'b3', 'b3', 'b3']],
})

// 3.2 7v7 possession in three numbered zones – GKs play only with their feet and stay behind the zone
const threeZones = fifa({
  steps: 5, speed: 1.1,
  notes: { 0: ["7×7 va faqat oyoq bilan o'ynaydigan 2 darvozabon (zona ortida).", "7×7 и 2 вратаря, играющих только ногами (за зоной)."] },
  field: [FULL, ['line', 40, 4, 40, 106, true], ['line', 80, 4, 80, 106, true], ['line', 120, 4, 120, 106, true], ['text', 60, 14, '3'], ['text', 100, 14, '2'], ['text', 140, 14, '1'], ['ball', 172, 60], ['ball', 176, 54], ['ball', 168, 66]],
  players: [
    P('co', 'c', [[170, 55]], 'T'), P('g1', 'r', [[26, 55]]), P('g2', 'r', [[96, 40]]),
    P('b1', 'b', [[54, 30]]), P('b2', 'b', [[70, 46], [70, 46], [72, 42]]), P('b3', 'b', [[50, 60]]), P('b4', 'b', [[66, 76], [66, 76], [64, 80]]), P('b5', 'b', [[52, 92]]),
    P('y1', 'y', [[62, 22]]), P('y2', 'y', [[60, 40], [62, 44]]), P('y3', 'y', [[72, 62], [68, 66]]), P('y4', 'y', [[56, 82]]), P('y5', 'y', [[46, 46]]),
  ],
  balls: [['b5', 'b4', 'b2', 'b1', 'b3']],
})

// 3.3 5v5 (aerobic power) – a goal counts only when all attackers are over the half-way line
const fiveHalf = fifa({
  steps: 5, speed: 1.15,
  notes: { 0: ["Gol hujumchi jamoaning hammasi o'rta chiziqdan o'tganda hisoblanadi; raqibdan kimdir o'z yarmida qolib ketsa, gol ikki baravar.", "Гол засчитывается, если вся атакующая команда пересекла среднюю линию; если кто-то из соперников остался в чужой половине, гол двойной."] },
  field: [['area', 30, 10, 140, 90], ['line', 100, 10, 100, 100, true], ['goal', 30, 55, 'r', 16], ['goal', 170, 55, 'l', 16], ['ball', 92, 106], ['ball', 98, 106]],
  players: [
    P('co', 'c', [[106, 106]], 'T'), P('g1', 'r', [[36, 55]]), P('g2', 'r', [[164, 55], [164, 55], [164, 55], [164, 55], [164, 62]]),
    P('b1', 'b', [[56, 70], [56, 70], [62, 70]]), P('b2', 'b', [[80, 60], [96, 58], [112, 50], [130, 46]]), P('b3', 'b', [[84, 30], [104, 30], [118, 34], [140, 40], [150, 46]]), P('b4', 'b', [[70, 42], [90, 44], [104, 44]]), P('b5', 'b', [[60, 92], [80, 90], [102, 86]]),
    P('y1', 'y', [[120, 40], [118, 44]]), P('y2', 'y', [[124, 66], [122, 62], [130, 56]]), P('y3', 'y', [[146, 34], [142, 38]]), P('y4', 'y', [[110, 80]]), P('y5', 'y', [[148, 70], [146, 66]]),
  ],
  balls: [['b1', 'b2', 'b3', 'b3', [168, 50, 1]]],
})

// 3.4 4v4 (maximal aerobic power) – GK restarts quickly with one touch; extra players at the sides
const fourMax = fifa({
  steps: 4, speed: 1.15,
  notes: { 0: ["To'p chiqqanda to'pli jamoaning darvozaboni uni darhol bir teginishda o'yinga kiritadi.", "Когда мяч выходит, вратарь команды с мячом сразу вводит его в одно касание."] },
  field: [['area', 40, 16, 120, 78], ['goal', 40, 55, 'r', 14], ['goal', 160, 55, 'l', 14], ['ball', 34, 30], ['ball', 34, 80], ['ball', 166, 30], ['ball', 166, 80]],
  players: [
    P('g1', 'r', [[46, 55]]), P('g2', 'r', [[154, 55], [154, 55], [154, 55], [154, 60]]),
    P('b1', 'b', [[80, 66], [80, 66], [86, 64]]), P('b2', 'b', [[96, 40], [104, 36], [120, 40], [130, 46]]), P('b3', 'b', [[116, 70]]), P('b4', 'b', [[70, 36]]),
    P('y1', 'y', [[100, 56], [96, 60]]), P('y2', 'y', [[128, 40], [128, 44]]), P('y3', 'y', [[124, 62]]), P('y4', 'y', [[86, 78]]),
    P('e1', 'b', [[28, 26]]), P('e2', 'y', [[28, 84]]), P('e3', 'b', [[172, 26]]), P('e4', 'y', [[172, 84]]),
  ],
  balls: [['b1', 'b2', 'b2', [158, 50, 1]]],
})

// 4.1 Coordination running circuit through cones 1–10, hoops for footwork, then acceleration
const C10: Pt[] = [[44, 82], [44, 34], [70, 34], [70, 82], [124, 82], [124, 34], [150, 34], [150, 82], [172, 16], [36, 16]]
const coordRun = fifa({
  steps: 5, speed: 1.3,
  field: [FULL, ...C10.map(([x, y]): Item => ['cone', x, y, 'r']), ...C10.map(([x, y], i): Item => ['text', x + (i === 8 ? 6 : -5), y + (y > 50 ? 9 : -4), String(i + 1)]),
    ['hoop', 76, 12], ['hoop', 84, 12], ['hoop', 92, 12], ['hoop', 116, 12], ['hoop', 124, 12], ['hoop', 132, 12]],
  players: [
    P('a', 'b', [[44, 94], [[44, 60], [44, 34], [70, 34]], [[70, 60], [70, 82], [124, 82]], [[124, 34], [150, 34], [150, 82]], [[170, 60], [172, 16], [120, 14]], [[60, 14], [36, 16], [24, 60]]]),
    { ...P('b', 'b', [[36, 98], [44, 94], [[44, 60], [44, 34], [70, 34]], [[70, 60], [70, 82], [124, 82]], [[124, 34], [150, 34], [150, 82]]]), quiet: true },
    { ...P('c', 'b', [[28, 98], [36, 98], [44, 94], [[44, 60], [44, 34], [70, 34]], [[70, 60], [70, 82], [124, 82]]]), quiet: true },
    P('d', 'b', [[20, 98]]),
  ],
})

// 4.2 Speed preparation – four lanes of cones 10 m apart, pairs race: skips, diagonals, turns, flat sprints
const lanes = fifa({
  steps: 3, speed: 1.2,
  field: [FULL, ['line', 30, 4, 30, 106, true], ['line', 65, 4, 65, 106, true], ['line', 100, 4, 100, 106, true], ['line', 135, 4, 135, 106, true], ['line', 170, 4, 170, 106, true],
    ['cones', 'r', [40, 30, 55, 30, 40, 52, 55, 52, 40, 74, 55, 74, 40, 96, 55, 96, 75, 30, 90, 30, 75, 52, 90, 52, 75, 74, 90, 74, 75, 96, 90, 96, 110, 30, 125, 30, 110, 52, 125, 52, 110, 74, 125, 74, 110, 96, 125, 96, 145, 30, 160, 30, 145, 52, 160, 52, 145, 74, 160, 74, 145, 96, 160, 96]],
    ['text', 47, 8, '1'], ['text', 82, 8, '2'], ['text', 117, 8, '3'], ['text', 152, 8, '4']],
  players: [
    P('a1', 'b', [[40, 16], [40, 52], [40, 96]]), P('a2', 'y', [[55, 16], [55, 52], [55, 96]]),
    P('b1', 'b', [[75, 16], [[75, 30], [90, 52]], [[75, 74], [90, 96]]]), P('b2', 'y', [[90, 16], [[90, 30], [75, 52]], [[90, 74], [75, 96]]]),
    P('c1', 'b', [[110, 16], [[110, 30], [125, 30], [125, 52]], [[110, 52], [110, 74], [125, 96]]]), P('c2', 'y', [[125, 16], [[125, 30], [110, 30], [110, 52]], [[125, 52], [125, 74], [110, 96]]]),
    P('d1', 'b', [[145, 16], [145, 60], [145, 100]]), P('d2', 'y', [[160, 16], [160, 60], [160, 100]]),
  ],
})

// 4.3 Pursuit route – the first player weaves through at least five 2 m gates to the finish, the second tries to tag him
const pursuit = fifa({
  steps: 4, speed: 1.2,
  field: [FULL, ['zone', 40, 18, 120, 74, 'rgba(255,255,255,.06)'], ['cones', 'r', [60, 30, 60, 40, 84, 70, 84, 80, 100, 26, 100, 36, 120, 60, 128, 66, 140, 26, 146, 34, 150, 76, 156, 82]], ['flag', 182, 48], ['flag', 182, 60]],
  players: [
    P('b', 'b', [[30, 50], [[50, 40], [60, 35], [72, 60]], [[84, 75], [94, 52], [100, 31]], [[112, 46], [124, 63], [140, 50]], [[146, 30], [160, 50], [184, 54]]]),
    P('y', 'y', [[22, 56], [[44, 46], [58, 38], [70, 58]], [[82, 72], [92, 54], [98, 36]], [[110, 48], [122, 62], [136, 52]], [[144, 36], [158, 52], [178, 56]]]),
    P('b2', 'b', [[22, 40]]), P('b3', 'b', [[14, 40]]), P('y2', 'y', [[14, 56]]), P('y3', 'y', [[6, 56]]),
  ],
})

// 4.4 Speed with the ball – A side-steps, sprints, plays B's ball, controls C's pass and runs at full speed to F
const speedBall = fifa({
  steps: 6, speed: 1.15,
  field: [FULL, ['cones', 'r', [56, 40, 62, 46, 100, 18, 140, 40]]],
  players: [
    P('A', 'b', [[44, 42], [[56, 48], [64, 42]], [100, 30], [128, 40], [134, 42], [[150, 46], [172, 44]]], 'A'),
    P('B', 'b', [[100, 12], [100, 12], [100, 12], [[90, 10], [80, 10]]], 'B'),
    P('C', 'b', [[146, 38], [146, 38], [146, 38], [146, 38], [[130, 30], [110, 18]]], 'C'),
    P('F', 'b', [[178, 42]], 'F'), P('D', 'b', [[34, 42], [34, 42], [34, 42], [34, 42], [44, 46]], 'D'), P('E', 'b', [[100, 70]], 'E'),
  ],
  balls: [['B', 'B', 'A', 'C', 'A', 'A']],
})

// 5.1 Speed exercise with a finish – A runs with the ball into the box to score or square to B; a defender chases
const speedFinish = fifa({
  steps: 5, speed: 1.15,
  notes: { 0: ["A 10 m yugurib ikkinchi konusgacha to'pni olib boradi va jarima maydonida gol uradi yoki birga yugurgan B ga uzatadi.", "A пробегает 10 м до второй фишки с мячом и в штрафной бьёт по воротам или отдаёт стартовавшему одновременно B."] },
  field: [HALF, GOAL_R, ['cones', 'r', [64, 34, 64, 76, 90, 40, 90, 70]]],
  players: [
    P('g', 'r', [[190, 55], [190, 55], [190, 55], [190, 60]]),
    P('A', 'b', [[40, 30], [[64, 30], [90, 40]], [[120, 50], [150, 52]], [162, 54]], 'A'),
    P('B', 'b', [[40, 80], [[64, 80], [90, 70]], [[130, 70], [160, 66]], [168, 64]], 'B'),
    P('d', 'y', [[40, 55], [80, 55], [130, 58], [156, 58]]),
    P('q1', 'b', [[28, 30]]), P('q2', 'b', [[28, 80]]), P('q3', 'y', [[28, 55]]),
  ],
  balls: [['A', 'A', 'A', 'B', [196, 62]]],
})

// 5.2 Speed in a game situation – A passes into B at the box edge, B lays it back, A runs on and crosses to C; a defender blocks
const speedCross = fifa({
  steps: 6, speed: 1.15,
  notes: { 0: ["A B ga yerdan uzatadi, B qaytaradi, A yugurib kelib C ga oshirma beradi; himoyachi oshirmaga xalaqit beradi.", "A пасует B по земле, B возвращает, A с хода навешивает на C; защитник мешает навесу."] },
  field: [HALF, GOAL_R],
  players: [
    P('g', 'r', [[190, 55], [190, 55], [190, 55], [190, 55], [186, 50]]),
    P('A', 'b', [[110, 92], [110, 92], [[130, 92], [150, 90]], [166, 86]], 'A'),
    P('B', 'b', [[146, 74], [146, 74], [144, 76]], 'B'),
    P('C', 'b', [[120, 44], [120, 44], [134, 46], [150, 50], [172, 52]], 'C'),
    P('d', 'y', [[130, 64], [130, 64], [146, 80], [160, 82]]),
    P('q', 'b', [[100, 96]]), P('q2', 'y', [[90, 30]]),
  ],
  balls: [['A', 'B', 'A', 'A', [178, 54], [196, 52, 1]]],
})

// 5.3 Speed with shots – two goals, the first two players pass sideways and sprint to finish at the opposite goal
const speedShots = fifa({
  steps: 5, speed: 1.15,
  field: [['line', 30, 10, 170, 10], ['line', 30, 100, 170, 100], ['goal', 30, 55, 'r', 18], ['goal', 170, 55, 'l', 18], ['line', 80, 10, 80, 100, true], ['line', 120, 10, 120, 100, true], ['cones', 'r', [80, 30, 120, 30, 80, 80, 120, 80]]],
  players: [
    P('g1', 'r', [[36, 55]]), P('g2', 'r', [[164, 55], [164, 55], [164, 55], [164, 48]]),
    P('A', 'b', [[80, 92], [80, 92], [[104, 74], [130, 60]], [140, 58]], 'A'),
    P('B', 'b', [[120, 92], [120, 92], [[132, 82], [146, 66]]], 'B'),
    P('A2', 'y', [[120, 18], [120, 18], [[96, 30], [70, 44]]], 'A'),
    P('B2', 'y', [[80, 18], [80, 18], [[70, 28], [56, 46]], [52, 50]], 'B'),
    P('q1', 'b', [[130, 102]]), P('q2', 'b', [[140, 102]]), P('q3', 'y', [[70, 8]]), P('q4', 'y', [[60, 8]]),
  ],
  balls: [['A', 'B', 'B', [146, 66], [170, 50, 1]], ['A2', 'B2', 'A2', 'A2', [30, 60, 1]]],
})

// 5.4 Game + counter-attack – 5v5 to two small goals each; on the signal the team in possession has 10 s for the big goal
const counter = fifa({
  steps: 5, speed: 1.15,
  notes: { 0: ["5×5 da raqibning ikki kichik darvozasiga o'ynaladi (1 ochko); ishorada to'pli jamoa 10 soniyada katta darvozaga hujum qiladi (3 ochko).", "5×5 на двое малых ворот соперника (1 очко); по сигналу команда с мячом за 10 секунд атакует большие ворота (3 очка)."] },
  field: [FULL, ['line', 120, 4, 120, 106, true], ['flag', 30, 22], ['flag', 30, 34], ['flag', 30, 76], ['flag', 30, 88], ['flag', 110, 22], ['flag', 110, 34], ['flag', 110, 76], ['flag', 110, 88], ['ball', 64, 100], ['ball', 70, 100]],
  players: [
    P('g', 'r', [[190, 55], [190, 55], [190, 55], [190, 50]]), P('g2', 'r', [[176, 66]]),
    P('b1', 'b', [[60, 46], [60, 46], [80, 44], [[110, 46], [150, 50]], [164, 52]]), P('b2', 'b', [[80, 74], [80, 74]]), P('b3', 'b', [[96, 52], [96, 52], [120, 56], [150, 62]]),
    P('y1', 'y', [[70, 34]]), P('y2', 'y', [[88, 62], [92, 66]]), P('y3', 'y', [[50, 70]]),
    P('o1', 'o', [[14, 30]]), P('o2', 'o', [[14, 42]]), P('o3', 'o', [[14, 56]]), P('o4', 'o', [[14, 70]]),
    P('co', 'c', [[76, 100]], 'T'),
  ],
  balls: [['b2', 'b2', 'b1', 'b1', [196, 58, 1]]],
})

// 6.1 Special intervals – 4v2 one-touch in three squares; on the signal six players run out and back
const lactic = fifa({
  steps: 4, speed: 1.2,
  field: [FULL, ['zone', 50, 10, 26, 22], ['zone', 106, 42, 26, 24], ['zone', 50, 78, 26, 22], ['text', 44, 22, 'B'], ['text', 100, 56, 'A'], ['text', 44, 90, 'C'],
    ['cones', 'r', [146, 12, 176, 12, 142, 50, 152, 50, 162, 50, 176, 96]]],
  players: [
    P('b1', 'b', [[56, 14]]), P('b2', 'y', [[70, 14]]), P('b3', 'b', [[56, 28]]), P('b4', 'y', [[70, 28]]), P('b5', 'b', [[63, 21], [66, 18]]),
    P('a1', 'y', [[110, 46], [142, 50], [112, 48], [152, 52]]), P('a2', 'y', [[128, 46]]), P('a3', 'b', [[118, 54]]), P('a4', 'y', [[110, 62], [112, 60]]), P('a5', 'b', [[128, 62], [162, 54], [130, 60], [176, 54]]),
    P('c1', 'b', [[56, 82]]), P('c2', 'y', [[70, 84]]), P('c3', 'b', [[62, 94], [118, 96], [176, 96], [118, 96]]),
  ],
  balls: [['b1', 'b4', 'b3', 'b2'], ['a2', 'a3', 'a4', 'a2'], ['c1', 'c2', 'c1', 'c2']],
})

// 6.2 Scoring exercise – slalom, then finish the pass from C 2–3 times in a row
const slalomShot = fifa({
  steps: 5, speed: 1.15,
  notes: { 0: ["A lar burchak tomonga yugurib slalom qiladi va C dan kelgan to'pni 2–3 marta ketma-ket uradi.", "Игроки A бегут к углу штрафной, проходят слалом и 2–3 раза подряд бьют после паса C."] },
  field: [HALF, GOAL_R, ['cones', 'r', [130, 22, 120, 30, 130, 38, 130, 72, 120, 80, 130, 88]]],
  players: [
    P('g', 'r', [[190, 55], [190, 55], [190, 55], [190, 48]]),
    P('A1', 'b', [[110, 14], [[124, 22], [118, 32], [132, 40]], [158, 46], [162, 46]], 'A'),
    P('A2', 'b', [[110, 96], [[124, 88], [118, 78], [132, 70]], [158, 64], [162, 64]], 'A'),
    P('C1', 'b', [[178, 26]], 'C'), P('C2', 'b', [[178, 84]], 'C'),
    P('B1', 'b', [[100, 14]], 'B'), P('B2', 'b', [[100, 96]], 'B'),
  ],
  balls: [['C1', 'C1', 'A1', [196, 50, 1]], ['C2', 'C2', 'C2', 'A2', [196, 60, 1]]],
})

// 6.3 1v1 – the attacker from the centre tries to score against the defender; wall passes with B and C allowed
const oneVOne = fifa({
  steps: 5, speed: 1.15,
  notes: { 0: ["Hujumchi markazdan himoyachiga qarshi 1×1 da gol urishga harakat qiladi, chetdagi B va C bilan devor o'ynashi mumkin.", "Нападающий из центра играет 1×1 против защитника, может сыграть в стенку с B и C по бокам."] },
  field: [HALF, GOAL_R, ['ball', 60, 46], ['ball', 60, 52], ['ball', 60, 58], ['ball', 60, 64]],
  players: [
    P('g', 'r', [[190, 55], [190, 55], [190, 55], [190, 62]]),
    P('A', 'b', [[66, 55], [[90, 55], [110, 52]], [126, 50], [[140, 60], [152, 64]]], 'A'),
    P('D', 'y', [[150, 55], [140, 55], [134, 52], [146, 60]], 'A'),
    P('B', 'b', [[110, 22]], 'B'), P('C', 'b', [[110, 88]], 'C'),
    P('Cy', 'y', [[194, 30]], 'C'), P('By', 'y', [[194, 80]], 'B'),
  ],
  balls: [['A', 'A', 'A', 'A', [196, 64, 1]]],
})

// 6.4 2v2 with extra players (one touch) – two big goals, 25×20 m
const twoV2Plus = fifa({
  steps: 6, speed: 1.1,
  notes: { 0: ["2×2, chetdagi qo'shimcha o'yinchilar bir teginishda o'ynaydi; iloji boricha tez gol uriladi.", "2×2, дополнительные игроки по краям играют в одно касание; забивать нужно как можно быстрее."] },
  field: [['area', 50, 22, 100, 66], ['goal', 50, 55, 'r', 14], ['goal', 150, 55, 'l', 14], ['ball', 44, 30], ['ball', 156, 80]],
  players: [
    P('g1', 'r', [[56, 55]]), P('g2', 'r', [[144, 55], [144, 55], [144, 55], [144, 55], [144, 62]]),
    P('b1', 'b', [[84, 64], [84, 64], [92, 60], [104, 52]]), P('b2', 'b', [[112, 40], [116, 44], [122, 50], [126, 54]]),
    P('y1', 'y', [[96, 48], [98, 50]]), P('y2', 'y', [[118, 64], [116, 60]]),
    P('e1', 'b', [[150, 26]]), P('e2', 'b', [[50, 86]]), P('e3', 'y', [[50, 26]]), P('e4', 'y', [[150, 86]]),
  ],
  balls: [['b1', 'b1', 'e1', 'b2', 'b2', [150, 60, 1]]],
})

// 7.1 Station 1 – general coordination: jumps over sticks, hops in hoops, slalom with the ball, juggling back
const station1 = fifa({
  steps: 6, speed: 1.3,
  field: [HALF, GOAL_R, ['ladder', 176, 30, 176, 80], ['hoop', 158, 18], ['hoop', 150, 14], ['hoop', 142, 18], ['hoop', 134, 14], ['hoop', 126, 18], ['cones', 'r', [100, 14, 92, 22, 84, 14, 76, 22, 68, 14]], ['ball', 112, 18], ['ball', 116, 22]],
  players: [
    P('a', 'b', [[176, 94], [176, 28], [[158, 18], [140, 18], [118, 20]], [[100, 18], [84, 18], [68, 18]], [[64, 36], [90, 50]], [[120, 70], [168, 94]]]),
    P('b', 'b', [[176, 102]]), P('c', 'b', [[184, 102]]),
  ],
  balls: [[[114, 20], [114, 20], [114, 20], 'a', 'a']],
})

// 7.2 Station 2 – ball control slalom, changing the surface each run, then a firm pass to the partner
const station2 = fifa({
  steps: 3, speed: 1.4,
  field: [HALF, GOAL_R, ['cones', 'r', [60, 34, 76, 34, 92, 34, 108, 34, 124, 34, 60, 76, 74, 76, 88, 76, 102, 76, 116, 76, 130, 76]]],
  players: [
    { id: 'a', t: 'b', p: [[140, 26], [[124, 30], [116, 38], [100, 30], [84, 38], [68, 30]], [56, 34]] },
    { id: 'p', t: 'b', p: [[150, 14], [150, 14], [148, 18]] },
    { id: 'b', t: 'b', p: [[140, 70], [[130, 72], [122, 80], [108, 72], [96, 80], [82, 72]], [[66, 76], [56, 82]]] },
    { id: 'q', t: 'b', p: [[150, 88], [150, 88]] },
    { id: 'a2', t: 'b', p: [[150, 26]] }, { id: 'b2', t: 'b', p: [[150, 70]] },
  ],
  balls: [['a', 'a', 'p'], ['b', 'b', 'q']],
})

// 7.3 Station 3 – A dribbles fast and crosses; B jumps the hurdles and finishes into the zone the coach names; a defender interferes
const station3 = fifa({
  steps: 5, speed: 1.25,
  notes: { 0: ["B bir vaqtda to'siqlardan sakrab o'tib, murabbiy aytgan darvoza zonasiga (A/B/C) aniq uradi.", "B одновременно перепрыгивает барьеры и бьёт точно в зону ворот, названную тренером (A/B/C)."] },
  field: [HALF, GOAL_R, ['cones', 'r', [60, 30, 70, 38, 80, 30, 90, 38, 150, 22]], ['flag', 100, 74], ['flag', 110, 70], ['flag', 120, 74], ['flag', 130, 70], ['flag', 140, 74], ['line', 196, 50, 192, 50], ['line', 196, 60, 192, 60]],
  players: [
    P('A', 'b', [[40, 18], [[70, 14], [110, 16]], [[140, 18], [154, 24]], [156, 26]], 'A'),
    P('B', 'b', [[90, 86], [[100, 76], [120, 74], [140, 74]], [[160, 66], [170, 58]], [176, 56]], 'B'),
    P('D', 'y', [[50, 50], [[60, 34], [80, 34], [92, 42]], [[130, 50], [160, 50]], [166, 52]]),
    P('q1', 'b', [[30, 18]]), P('q2', 'b', [[80, 92]]), P('q3', 'y', [[40, 50]]),
  ],
  balls: [['A', 'A', 'A', [176, 58], [196, 52, 1]]],
})

// 7.4 Station 4 – reaction and finishing: A in the box finishes balls served by 1–5 from all sides
const station4 = fifa({
  steps: 5, speed: 1.1,
  notes: { 0: ["15–20 soniyadan keyin markazdagi o'yinchi almashadi.", "Через 15–20 секунд игрок в центре меняется."] },
  field: [HALF, GOAL_R],
  players: [
    P('g', 'r', [[190, 55], [190, 55], [190, 48], [190, 60], [190, 52]]),
    P('A', 'b', [[160, 55], [162, 50], [166, 60], [160, 52], [164, 58]], 'A'),
    P('s1', 'b', [[150, 24]], '1'), P('s2', 'b', [[194, 20]], '2'), P('s3', 'b', [[194, 90]], '3'), P('s4', 'b', [[150, 86]], '4'), P('s5', 'b', [[120, 55]], '5'),
  ],
  balls: [['s1', 'A', [196, 48, 1], 0, 0], [0, 's5', 'A', [196, 62, 1], 0], [0, 0, 's4', 'A', [196, 52, 1]]],
})

export const FIFA82_SCENES: Record<string, BookScene> = {
  'f82-1': circuit, 'f82-2': loop, 'f82-3': halves, 'f82-4': sixes, 'f82-5': intervals, 'f82-6': jumps, 'f82-7': stations, 'f82-8': posSprint,
  'f82-9': flankGoals, 'f82-10': threeZones, 'f82-11': fiveHalf, 'f82-12': fourMax, 'f82-13': coordRun, 'f82-14': lanes, 'f82-15': pursuit, 'f82-16': speedBall,
  'f82-17': speedFinish, 'f82-18': speedCross, 'f82-19': speedShots, 'f82-20': counter, 'f82-21': lactic, 'f82-22': slalomShot, 'f82-23': oneVOne, 'f82-24': twoV2Plus,
  'f82-25': station1, 'f82-26': station2, 'f82-27': station3, 'f82-28': station4,
}
