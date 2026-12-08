import type { BookScene, More, Pt, Step } from './scene'
import { keepBall } from './more-util'
import { S, settle, settleMore } from './ftc-util'

/**
 * FIFA Training Centre, Grassroots 8–12 sessions. FIFA gives the organisation in words only,
 * so the drawings follow the written organisation; sizes are our suggestion. Ids: ftc<number>-<part>.
 */
const pairs = (xs: [number, number][], gap = 4): number[] => xs.flatMap(([x, y]) => [x, y - gap, x, y + gap])

// ---------- #51 Training technique ----------
// 1 — groups of three dribble through a corridor (inside and outside of the foot), weave and change direction,
// then come back round the outside; the next three wait at the start.
const CORR: BookScene['field'] = [['cones', 'y', [50, 38, 70, 38, 90, 38, 110, 38, 130, 38, 150, 38, 50, 72, 70, 72, 90, 72, 110, 72, 130, 72, 150, 72]]]
const g51a: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["Uch o'yinchi yo'lak bo'ylab oyoq ichi va tashqi tomoni bilan olib yuradi", 'Трое ведут мяч по коридору внутренней и внешней стороной стопы'],
    2: ["Yo'nalishni keskin o'zgartiring", 'Резко смените направление'],
    4: ["Tashqaridan qaytishda boshqa usulda olib yuring", 'Обратно по внешней стороне ведите мяч другим способом'],
  },
  field: CORR,
  players: [
    { id: 'a1', t: 'r', ball: true, p: [[40, 48], [[60, 46], [76, 52], [90, 46]], [[104, 52], [118, 44]], [[134, 50], [156, 48]], [[164, 36], [140, 26], [112, 24]]] },
    { id: 'a2', t: 'r', ball: true, p: [[40, 55], [[58, 58], [74, 54], [88, 58]], [[100, 54], [116, 58]], [[134, 56], [158, 56]], [[166, 40], [150, 20], [126, 18]]] },
    { id: 'a3', t: 'r', ball: true, p: [[40, 62], [[60, 64], [76, 60], [92, 65]], [[106, 62], [120, 66]], [[136, 64], [156, 64]], [[160, 76], [140, 86], [102, 86]]] },
    { id: 'r4', t: 'b', ball: true, p: [[18, 44], [18, 44], [18, 44], [40, 48]] },
    { id: 'r5', t: 'b', ball: true, p: [[18, 55], [18, 55], [18, 55], [40, 55]] },
    { id: 'r6', t: 'b', ball: true, p: [[18, 66], [18, 66], [18, 66], [40, 62]] },
  ],
}
// continuation: the next three do the same, the first three walk back to the start
const m51a: More = {
  n: 4,
  p: {
    r4: g51a.players[0].p.slice(1), r5: g51a.players[1].p.slice(1), r6: g51a.players[2].p.slice(1),
    a1: [[84, 26], [[56, 30], [30, 36]], [18, 44]], a2: [[96, 18], [[66, 22], [36, 30]], [18, 55]], a3: [[74, 86], [[52, 82], [30, 74]], [18, 66]],
  },
}

// 2 — four areas, a different way of moving the ball in each; groups rotate after a few minutes.
const A4: BookScene['field'] = [['area', 20, 10, 75, 42, ''], ['area', 105, 10, 75, 42, ''], ['area', 20, 58, 75, 42, ''], ['area', 105, 58, 75, 42, ''],
  ['text', 24, 16, '1'], ['text', 109, 16, '2'], ['text', 24, 64, '3'], ['text', 109, 64, '4']]
const g51b: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["1: oyoq ichi bilan pas. 2: olib yurib pas. 3: bir teginishda. 4: havodan uzatish", '1: пас внутренней стороной. 2: ведение и пас. 3: в одно касание. 4: передача верхом'],
    4: ["Bir necha daqiqadan keyin guruhlar keyingi maydonchaga o'tadi", 'Через несколько минут группы переходят на следующую площадку'],
  },
  field: A4,
  players: [
    { id: 'r1', t: 'r', p: [[34, 24], [30, 34], [30, 34], [36, 26], [36, 26]] },
    { id: 'r2', t: 'r', p: [[80, 22], [80, 22], [76, 32], [76, 32], [82, 24]] },
    { id: 'r3', t: 'r', p: [[56, 44], [56, 44], [56, 44], [50, 40], [50, 40]] },
    { id: 'b1', t: 'b', p: [[120, 22], [136, 30], [136, 30], [124, 26], [124, 26]] },
    { id: 'b2', t: 'b', p: [[166, 22], [166, 22], [166, 24], [156, 40], [156, 40]] },
    { id: 'b3', t: 'b', p: [[124, 44], [124, 44], [126, 44], [126, 44], [124, 44]] },
    { id: 'y1', t: 'y', p: [[34, 72], [38, 82], [38, 82], [34, 72], [34, 72]] },
    { id: 'y2', t: 'y', p: [[80, 70], [80, 70], [74, 80], [74, 80], [80, 70]] },
    { id: 'y3', t: 'y', p: [[56, 92], [56, 92], [56, 92], [62, 88], [62, 88]] },
    { id: 'w1', t: 'w', p: [[122, 72], [122, 72], [126, 80], [126, 80], [122, 74]] },
    { id: 'w2', t: 'w', p: [[164, 70], [164, 70], [164, 70], [160, 82], [160, 82]] },
    { id: 'w3', t: 'w', p: [[142, 94], [142, 94], [142, 94], [142, 94], [140, 92]] },
  ],
  balls: [['r1', 'r2', 'r3', 'r1', 'r2'], ['b1', 'b1', 'b2', 'b2', 'b3'], ['y1', 'y2', 'y3', 'y1', 'y2'], ['w1', 'w1', 'w2', 'w2', 'w3']],
}

// 3 — 3v3 with no goals: a team scores by hitting a cone at the opponents' end. Encourage 1v1 dribbling.
const g51c: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["3×3: darvoza yo'q, raqib tomonidagi konusni urib tushirgan jamoa ochko oladi", '3×3: ворот нет, очко получает команда, сбившая фишку на стороне соперника'],
    2: ["1×1 da raqibni aldab o'ting", 'В 1×1 обыграйте соперника'],
  },
  field: [['area', 50, 20, 100, 70, 'co'], ['cone', 54, 42, 'r'], ['cone', 54, 68, 'r'], ['cone', 146, 42, 'b'], ['cone', 146, 68, 'b']],
  players: [
    { id: 'r1', t: 'r', p: [[80, 55], [84, 55], [96, 52], [106, 54], [110, 56]] },
    { id: 'r2', t: 'r', p: [[96, 34], [104, 32], [[114, 30], [126, 38]], [130, 42], [132, 46]] },
    { id: 'r3', t: 'r', p: [[100, 78], [106, 80], [120, 76], [132, 70], [134, 70]] },
    { id: 'w1', t: 'w', p: [[118, 50], [116, 50], [118, 52], [124, 58], [126, 60]] },
    { id: 'w2', t: 'w', p: [[124, 32], [118, 32], [116, 34], [124, 40], [128, 44]] },
    { id: 'w3', t: 'w', p: [[126, 74], [128, 72], [130, 76], [134, 78], [138, 76]] },
  ],
  balls: [['r1', 'r2', 'r2', 'r3', [145, 67, 1]]],
}
// continuation: white restart and attack the cones at the other end
const m51c: More = {
  n: 4,
  p: {
    w1: [[124, 56], [[112, 54], [98, 50]], [92, 52], [86, 54]],
    w2: [[122, 40], [108, 36], [[90, 34], [72, 38]], [66, 40]],
    w3: [[134, 74], [120, 74], [104, 72], [90, 68]],
    r1: [[112, 58], [104, 56], [98, 44], [80, 48]],
    r2: [[128, 48], [118, 46], [104, 42], [84, 36]],
    r3: [[130, 66], [120, 64], [106, 60], [94, 60]],
  },
  b: [['w1', 'w1', 'w2', [55, 43, 1]]],
}

// ---------- #54 Making the right decisions ----------
// 1 — everyone dribbles; on the coach's word they leave the ball and race to another one.
// Each round the coach takes one ball away, so one player is left without.
const g54a: BookScene = {
  ...S, steps: 4, noteOnly: [1],
  notes: {
    0: ["Hamma o'z to'pi bilan boshni ko'tarib olib yuradi", 'Все ведут свой мяч с поднятой головой'],
    1: ["Murabbiy: «Almashtir!» Hamma to'pini qoldirib, boshqa to'pga yuguradi. Murabbiy bitta to'pni olib qo'yadi", 'Тренер: «Меняй!» Все оставляют мяч и бегут к другому. Тренер убирает один мяч'],
    2: ["Har kim bo'sh to'pga oyog'ini qo'yadi. To'psiz qolgan 4 chiqadi va murabbiyga yordam beradi", 'Каждый ставит ногу на свободный мяч. Оставшийся без мяча 4 выходит и помогает тренеру'],
  },
  field: [['area', 40, 10, 120, 90, 'co']],
  players: [
    { id: 'co', t: 'c', l: 'T', p: [[100, 104], [100, 104], [104, 100], [112, 100]] },
    { id: 'p1', t: 'r', l: '1', p: [[52, 44], [60, 30], [78, 27], [98, 26]] },
    { id: 'p2', t: 'r', l: '2', p: [[110, 40], [100, 24], [120, 28], [138, 34]] },
    { id: 'p3', t: 'r', l: '3', p: [[128, 50], [140, 32], [140, 56], [136, 78]] },
    { id: 'p4', t: 'r', l: '4', p: [[118, 72], [138, 80], [118, 84], [100, 82]] },
    { id: 'p5', t: 'r', l: '5', p: [[82, 70], [96, 86], [80, 82], [64, 80]] },
    { id: 'p6', t: 'r', l: '6', p: [[68, 58], [62, 78], [60, 54], [60, 32]] },
  ],
  balls: [['p1', 'p1', [60, 30], 'p6'], ['p2', 'p2', [100, 24], 'p1'], ['p3', 'p3', [140, 32], 'p2'], ['p4', 'p4', [138, 80], 'p3'],
    ['p5', 'p5', [96, 86], [114, 104]], ['p6', 'p6', [62, 78], 'p5']],
}
const m54a: More = {
  n: 2,
  p: {
    p6: [[74, 40], [62, 56]], p1: [[114, 36], [104, 50]], p2: [[146, 48], [140, 64]], p3: [[124, 84], [116, 68]], p5: [[74, 88], [86, 76]],
    p4: [[104, 94], [118, 96]],
  },
  b: [['p6', 'p6'], ['p1', 'p1'], ['p2', 'p2'], ['p3', 'p3'], [[114, 104], [114, 104]], ['p5', 'p5']],
}

// 2 — three teams, small gates all over the area; each team collects ten passes through gates.
const GATES: Pt[] = [[65, 30], [100, 22], [135, 30], [65, 80], [100, 88], [135, 80], [100, 55]]
const g54b: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["Uch jamoa: har biri darvozachalar orqali 10 ta pas yig'adi", 'Три команды: каждая набирает 10 передач через воротца'],
    1: ["Pas faqat darvozacha orasidan o'tsa hisoblanadi", 'Пас засчитывается, только если мяч прошёл через воротца'],
  },
  field: [['area', 30, 8, 140, 94, 'co'], ['cones', 'y', pairs(GATES)]],
  players: [
    { id: 'r1', t: 'r', p: [[52, 30], [52, 30], [58, 40], [56, 46], [54, 48]] },
    { id: 'r2', t: 'r', p: [[80, 40], [78, 32], [[84, 42], [88, 52]], [88, 52], [86, 46]] },
    { id: 'r3', t: 'r', p: [[118, 62], [114, 60], [113, 58], [112, 56], [[120, 48], [124, 40]]] },
    { id: 'r4', t: 'r', p: [[48, 64], [50, 62], [58, 64], [68, 66], [72, 66]] },
    { id: 'b1', t: 'b', p: [[122, 80], [122, 80], [122, 78], [118, 72], [116, 70]] },
    { id: 'b2', t: 'b', p: [[152, 84], [150, 82], [148, 80], [[140, 90], [114, 92]], [112, 92]] },
    { id: 'b3', t: 'b', p: [[82, 98], [84, 96], [86, 94], [88, 90], [88, 88]] },
    { id: 'b4', t: 'b', p: [[150, 62], [152, 64], [156, 68], [154, 72], [150, 70]] },
    { id: 'y1', t: 'y', p: [[88, 20], [88, 20], [88, 20], [92, 16], [94, 14]] },
    { id: 'y2', t: 'y', p: [[116, 14], [114, 16], [112, 20], [[118, 26], [122, 30]], [122, 30]] },
    { id: 'y3', t: 'y', p: [[156, 44], [152, 40], [150, 36], [148, 32], [148, 30]] },
    { id: 'y4', t: 'y', p: [[40, 90], [44, 86], [48, 82], [50, 78], [50, 76]] },
  ],
  balls: [['r1', 'r2', 'r2', 'r3', 'r3'], ['b1', 'b1', 'b2', 'b2', 'b3'], ['y1', 'y1', 'y2', 'y2', 'y3']],
}

// 3 — 4v4 in a square, the third team stands in the corners as targets; points for passes to a corner player.
const g54c: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["4×4, burchaklarda tayanch o'yinchilar. Burchakka har bir aniq pas 1 ochko", '4×4, в углах опорные игроки. Каждый точный пас в угол приносит 1 очко'],
    3: ["Tayanch o'yinchi to'pni ochilgan sherikka qaytaradi", 'Опорный игрок возвращает мяч открывшемуся партнёру'],
  },
  field: [['area', 50, 10, 100, 90, '']],
  players: [
    { id: 't1', t: 'y', p: [[54, 14], [54, 14], [54, 14], [56, 16], [56, 16]] },
    { id: 't2', t: 'y', p: [[146, 14], [146, 14], [144, 16], [144, 16]] },
    { id: 't3', t: 'y', p: [[146, 96]] },
    { id: 't4', t: 'y', p: [[54, 96]] },
    { id: 'r1', t: 'r', p: [[90, 60], [94, 62], [98, 66], [96, 70], [94, 72]] },
    { id: 'r2', t: 'r', p: [[120, 36], [126, 30], [130, 28], [126, 34], [122, 40]] },
    { id: 'r3', t: 'r', p: [[78, 34], [82, 30], [92, 26], [100, 24], [96, 26]] },
    { id: 'r4', t: 'r', p: [[118, 78], [122, 74], [128, 68], [126, 60], [120, 56]] },
    { id: 'b1', t: 'b', p: [[100, 48], [110, 42], [118, 38], [110, 32], [104, 32]] },
    { id: 'b2', t: 'b', p: [[110, 64], [104, 58], [106, 52], [100, 44], [90, 40]] },
    { id: 'b3', t: 'b', p: [[86, 78], [88, 70], [92, 68], [88, 60], [80, 52]] },
    { id: 'b4', t: 'b', p: [[134, 52], [134, 44], [138, 36], [134, 26], [124, 24]] },
  ],
  balls: [['r1', 'r2', 't2', 'r3', 't1']],
}

// continuation: the corner player plays back in, the team switches to the other side and finds another corner
const m54c: More = {
  n: 3,
  p: {
    r1: [[70, 40], [72, 46], [76, 52]], r4: [[124, 64], [120, 74], [126, 80]], r2: [[128, 46], [132, 56], [134, 64]], r3: [[90, 30], [86, 40], [90, 48]],
    b1: [[96, 36], [100, 48], [110, 62]], b2: [[82, 42], [90, 54], [104, 68]], b3: [[78, 50], [80, 58], [92, 64]], b4: [[120, 30], [124, 40], [126, 50]],
  },
  b: [['r1', 'r4', 't3']],
}

// ---------- #60 From building possession to goal-scoring ----------
// 1 — volleyball by hand: two teams in their end zones, a free zone in the middle; throw into a space
// the other team can't reach, catch it (2 points direct, 1 point after a bounce).
const g60a: BookScene = {
  ...S, steps: 5, noteOnly: [0, 2, 5],
  notes: {
    0: ["O'rtadagi zona bo'sh. Qizil o'yinchi to'pni raqib zonasidagi bo'sh joyga havodan tashlaydi", 'Средняя зона свободна. Красный игрок бросает мяч верхом в свободное место в зоне соперника'],
    1: ["Ko'k o'yinchi to'pni yerga tushirmay ilib oladi: 2 ochko", 'Синий игрок ловит мяч без отскока: 2 очка'],
    2: ["Ko'k o'yinchi to'pni qizillar zonasidagi bo'sh joyga tashlaydi", 'Синий игрок бросает мяч в свободное место в зоне красных'],
    3: ["Bir sakrashdan keyin ilib olinsa, 1 ochko", 'Поймали после одного отскока: 1 очко'],
    5: ["Qizil o'yinchi to'pni ko'klar zonasidagi bo'sh joyga tashlaydi", 'Красный игрок бросает мяч в свободное место в зоне синих'],
  },
  field: [['area', 30, 20, 140, 70, 'co'], ['line', 90, 20, 90, 90, true], ['line', 110, 20, 110, 90, true]],
  players: [
    { id: 'r1', t: 'r', p: [[72, 55]] },
    { id: 'r2', t: 'r', p: [[50, 34]] },
    { id: 'r3', t: 'r', p: [[48, 72]] },
    { id: 'r4', t: 'r', p: [[72, 84], [72, 84], [70, 82], [64, 78], [60, 75]] },
    { id: 'r5', t: 'r', p: [[76, 32]] },
    { id: 'r6', t: 'r', p: [[38, 54]] },
    { id: 'b1', t: 'b', p: [[128, 55]] },
    { id: 'b2', t: 'b', p: [[150, 32], [143, 38], [141, 40], [141, 40]] },
    { id: 'b3', t: 'b', p: [[150, 76]] },
    { id: 'b4', t: 'b', p: [[128, 82]] },
    { id: 'b5', t: 'b', p: [[124, 30]] },
    { id: 'b6', t: 'b', p: [[160, 56]] },
  ],
  balls: [['r1', [140, 40, 2], 'b2', [61, 75, 2], 'r4']],
}
const m60a: More = {
  n: 3,
  p: { r4: [[64, 72], [66, 70]], b3: [[150, 76], [[148, 70], [146, 66]], [146, 66]], b6: [[156, 60], [154, 62]] },
  b: [['r4', [146, 66, 2], 'b3']],
}

// 2 — 6v6 possession: ten passes in a row win a point, then the ball goes to the other team.
const g60b: BookScene = {
  ...S, steps: 5,
  notes: { 0: ["Jamoa 10 ta ketma-ket pas qilsa, 1 ochko oladi", 'Команда, сделавшая 10 передач подряд, получает 1 очко'] },
  field: [['area', 40, 10, 120, 90, 'co']],
  players: [
    { id: 'r1', t: 'r', p: [[60, 30], [62, 32], [64, 40], [66, 46], [66, 50]] },
    { id: 'r2', t: 'r', p: [[100, 20], [104, 22], [106, 22], [104, 24], [102, 26]] },
    { id: 'r3', t: 'r', p: [[142, 32], [142, 32], [144, 36], [140, 40], [136, 44]] },
    { id: 'r4', t: 'r', p: [[146, 80], [146, 80], [146, 80], [144, 78], [140, 74]] },
    { id: 'r5', t: 'r', p: [[100, 92], [98, 90], [96, 88], [100, 88], [100, 88]] },
    { id: 'r6', t: 'r', p: [[58, 82], [60, 80], [64, 76], [66, 72], [68, 68]] },
    { id: 'b1', t: 'b', p: [[82, 40], [88, 32], [96, 30], [100, 34], [98, 40]] },
    { id: 'b2', t: 'b', p: [[118, 40], [118, 34], [126, 34], [130, 44], [130, 58]] },
    { id: 'b3', t: 'b', p: [[100, 56], [100, 52], [108, 48], [114, 54], [112, 64]] },
    { id: 'b4', t: 'b', p: [[80, 72], [82, 70], [86, 66], [92, 70], [94, 78]] },
    { id: 'b5', t: 'b', p: [[122, 70], [124, 68], [128, 64], [134, 68], [126, 80]] },
    { id: 'b6', t: 'b', p: [[96, 42], [94, 46], [88, 48], [84, 52], [82, 56]] },
  ],
  balls: [['r1', 'r2', 'r3', 'r4', 'r5']],
}

// 3 — 7v7 on a mini-pitch, 3v3 in each half; when a team takes the ball into the attacking half
// one of its defenders may join in, making it 4v3. After each attack it is 3v3 in each half again.
const g60c: BookScene = {
  ...S, steps: 6,
  notes: {
    0: ["Har yarim maydonda 3×3", 'В каждой половине 3×3'],
    2: ["To'p hujum yarmiga o'tdi: bitta himoyachi qo'shilib, 4×3 bo'ladi", 'Мяч перешёл в половину атаки: подключается один защитник, получается 4×3'],
    5: ["Hujumdan keyin yana har yarimda 3×3", 'После атаки снова 3×3 в каждой половине'],
  },
  field: [['area', 30, 10, 140, 90, ''], ['line', 100, 10, 100, 100], ['goal', 30, 55, 'r', 20], ['goal', 170, 55, 'l', 20]],
  players: [
    { id: 'gl', t: 'k', p: [[34, 55]] },
    { id: 'gr', t: 'k', p: [[166, 55], [166, 55], [166, 54], [165, 50], [165, 52], [166, 54]] },
    { id: 'rd1', t: 'r', p: [[60, 32], [66, 32], [72, 34], [76, 36], [78, 38]] },
    { id: 'rd2', t: 'r', p: [[56, 55], [[70, 55], [88, 55]], [[98, 54], [108, 52]], [114, 54], [120, 58], [122, 60]] },
    { id: 'rd3', t: 'r', p: [[60, 78], [66, 78], [70, 76], [74, 74], [76, 72]] },
    { id: 'ra1', t: 'r', p: [[124, 30], [128, 30], [132, 30], [138, 34], [142, 36], [144, 36]] },
    { id: 'ra2', t: 'r', p: [[130, 55], [134, 58], [138, 62], [144, 62], [150, 58], [152, 56]] },
    { id: 'ra3', t: 'r', p: [[124, 80], [128, 80], [134, 80], [140, 80], [146, 80], [150, 82]] },
    { id: 'bd1', t: 'b', p: [[150, 34], [150, 34], [148, 36], [146, 40], [148, 42], [150, 44]] },
    { id: 'bd2', t: 'b', p: [[152, 55], [146, 55], [140, 54], [134, 54], [140, 54], [142, 62]] },
    { id: 'bd3', t: 'b', p: [[150, 76], [150, 76], [150, 74], [152, 72], [154, 70], [158, 68]] },
    { id: 'ba1', t: 'b', p: [[82, 34], [84, 38], [88, 42], [90, 44]] },
    { id: 'ba2', t: 'b', p: [[84, 66], [86, 62], [90, 60], [92, 60]] },
    { id: 'ba3', t: 'b', p: [[84, 84], [84, 82], [86, 80]] },
  ],
  balls: [['rd2', 'rd2', 'rd2', 'ra1', 'ra2', [167, 50, 1]]],
}
// continuation: the keeper restarts, the extra attacker goes back to his own half, blue build up
const m60c: More = {
  n: 3,
  p: {
    rd2: [[112, 56], [[102, 56], [86, 56]], [72, 56]],
    gr: [[164, 54], [164, 54], [166, 55]],
    bd2: [[150, 50], [140, 48], [[126, 46], [106, 44]]],
    ra1: [[138, 38], [132, 40], [124, 40]], ra2: [[146, 60], [138, 60], [128, 58]], ra3: [[142, 74], [134, 74], [126, 74]],
    bd1: [[150, 40], [146, 36], [140, 32]], bd3: [[152, 70], [146, 74], [140, 78]],
  },
  b: [['gr', 'bd2', 'bd2']],
}

// ---------- #61 Technical activation and small-sided games ----------
// 1 — race in pairs: player 1 dribbles and passes to the attacker, who turns and shoots.
// First goal of the round: 2 points, the other team's goal: 1 point.
const g61a: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["Murabbiy «Bor!» deydi: ikki jamoa bir vaqtda boshlaydi", 'Тренер говорит «Пошёл!»: обе команды стартуют одновременно'],
    2: ["Hujumchi to'pni qabul qilib, darvoza tomonga burilib oladi", 'Нападающий принимает мяч и разворачивается к воротам'],
    4: ["Birinchi gol urgan jamoaga 2 ochko, ikkinchisiga 1 ochko", 'Первой забившей команде 2 очка, второй 1 очко'],
  },
  field: [['area', 30, 14, 140, 82, ''], ['goal', 170, 55, 'l', 20]],
  players: [
    { id: 'co', t: 'c', l: 'T', p: [[100, 102]] },
    { id: 'gr', t: 'k', p: [[166, 55], [166, 55], [166, 55], [166, 50], [166, 58]] },
    { id: 'r1', t: 'r', p: [[60, 38], [[72, 38], [88, 40]], [90, 40], [96, 42], [100, 44]] },
    { id: 'ra', t: 'r', p: [[132, 40], [130, 40], [128, 41], [[136, 44], [144, 46]], [146, 48]] },
    { id: 'r2', t: 'r', p: [[48, 38]] },
    { id: 'r3', t: 'r', p: [[38, 38]] },
    { id: 'b1', t: 'b', p: [[60, 72], [[72, 72], [88, 70]], [90, 70], [96, 68], [100, 66]] },
    { id: 'ba', t: 'b', p: [[132, 70], [130, 70], [128, 69], [[136, 66], [144, 64]], [146, 62]] },
    { id: 'b2', t: 'b', p: [[48, 72]] },
    { id: 'b3', t: 'b', p: [[38, 72]] },
  ],
  balls: [['r1', 'r1', 'ra', 'ra', [168, 49, 1]], ['b1', 'b1', 'ba', 'ba', [168, 61, 1]]],
}
// continuation: everyone moves up one place: the passer becomes the attacker, the attacker joins the back of the line
const m61a: More = {
  n: 5,
  p: {
    r2: [[60, 38], [[72, 38], [88, 40]], [90, 40], [96, 42], [100, 44]],
    r1: [[132, 40], [130, 40], [128, 41], [[136, 44], [144, 46]], [146, 48]],
    r3: [[48, 38]], ra: [[116, 26], [[84, 24], [56, 28]], [38, 38]],
    b2: [[60, 72], [[72, 72], [88, 70]], [90, 70], [96, 68], [100, 66]],
    b1: [[132, 70], [130, 70], [128, 69], [[136, 66], [144, 64]], [146, 62]],
    b3: [[48, 72]], ba: [[116, 84], [[84, 86], [56, 82]], [38, 72]],
    gr: [[166, 55], [166, 55], [166, 55], [166, 60], [166, 52]],
  },
  b: [[], [], ['r2', 'r2', 'r1', 'r1', [168, 61, 1]], ['b2', 'b2', 'b1', 'b1', [168, 49, 1]]],
}

// 2 — 5v5 with three target zones: a point for passing or dribbling the ball into a free zone.
const g61b: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["To'pni bo'sh nishon zonasiga pas bilan yoki olib yurib kiritsangiz, 1 ochko", 'Очко за мяч, заведённый в свободную целевую зону пасом или ведением'],
    2: ["Himoyachi zonani tashlab ketdi: bo'sh zonaga pas beriladi", 'Защитник покинул зону: пас в свободную зону'],
  },
  field: [['area', 30, 8, 140, 94, 'co'], ['zone', 44, 70, 24, 22], ['zone', 90, 14, 24, 22], ['zone', 140, 64, 24, 22]],
  players: [
    { id: 'r1', t: 'r', p: [[84, 62], [96, 64], [98, 62], [96, 58], [94, 56]] },
    { id: 'r2', t: 'r', p: [[118, 42], [122, 44], [124, 46], [120, 48], [116, 50]] },
    { id: 'r3', t: 'r', p: [[132, 88], [136, 86], [138, 82], [134, 80], [130, 78]] },
    { id: 'r4', t: 'r', p: [[62, 44], [62, 48], [[60, 58], [58, 66]], [56, 78], [56, 82]] },
    { id: 'r5', t: 'r', p: [[100, 88], [104, 90], [102, 88], [98, 86], [96, 84]] },
    { id: 'b1', t: 'b', p: [[104, 52], [104, 56], [106, 64], [102, 70], [96, 74]] },
    { id: 'b2', t: 'b', p: [[134, 58], [130, 58], [128, 56], [126, 54], [124, 54]] },
    { id: 'b3', t: 'b', p: [[152, 76], [150, 76], [150, 76], [150, 74]] },
    { id: 'b4', t: 'b', p: [[102, 30], [102, 30], [102, 32], [100, 34], [98, 36]] },
    { id: 'b5', t: 'b', p: [[62, 76], [[70, 72], [84, 68]], [88, 74], [84, 76], [78, 78]] },
  ],
  balls: [['r1', 'r1', 'r5', 'r4', 'r4']],
}

// 3 — 5v5, four mini goals on the touchlines; a team may score in any of them, so look for the free goal.
const g61c: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["To'rtta kichik darvozaning istalganiga gol urish mumkin", 'Забивать можно в любые из четырёх мини-ворот'],
    1: ["Raqiblar bir tomonda to'plangan: o'yinni bo'sh tomonga o'tkazing", 'Соперники скучились с одной стороны: переведите игру на свободную'],
  },
  field: [['area', 30, 8, 140, 94, ''], ['mini', 70, 8, 'd'], ['mini', 130, 8, 'd'], ['mini', 70, 102, 'u'], ['mini', 130, 102, 'u']],
  players: [
    { id: 'r1', t: 'r', p: [[72, 60], [74, 58], [76, 58], [80, 62], [82, 64]] },
    { id: 'r2', t: 'r', p: [[100, 46], [102, 44], [104, 44], [108, 50], [110, 54]] },
    { id: 'r3', t: 'r', p: [[130, 58], [134, 60], [136, 62], [[136, 74], [132, 86]], [130, 90]] },
    { id: 'r4', t: 'r', p: [[60, 84], [64, 84], [70, 84], [80, 84], [90, 84]] },
    { id: 'r5', t: 'r', p: [[150, 82], [150, 82], [152, 84], [150, 88], [146, 90]] },
    { id: 'b1', t: 'b', p: [[72, 24], [72, 26], [76, 28], [80, 30], [84, 32]] },
    { id: 'b2', t: 'b', p: [[86, 42], [94, 46], [98, 48], [104, 54], [106, 60]] },
    { id: 'b3', t: 'b', p: [[84, 70], [80, 66], [82, 66], [90, 68], [96, 72]] },
    { id: 'b4', t: 'b', p: [[112, 62], [116, 60], [124, 64], [[128, 72], [126, 80]], [124, 86]] },
    { id: 'b5', t: 'b', p: [[120, 30], [124, 36], [130, 44], [134, 54], [138, 64]] },
  ],
  balls: [['r1', 'r2', 'r3', 'r3', [130, 100, 1]]],
}
// continuation: the team that conceded restarts and attacks a free goal at the top
const m61c: More = {
  n: 4,
  p: {
    b4: [[124, 88], [[118, 78], [108, 68]], [104, 64], [100, 62]],
    b1: [[86, 32], [88, 30], [80, 24], [78, 22]],
    r3: [[128, 86], [120, 76], [112, 68], [104, 56]],
    r1: [[84, 60], [84, 52], [84, 40], [82, 32]],
    r2: [[110, 52], [104, 46], [96, 40], [92, 32]],
    r4: [[92, 82], [96, 76], [96, 70], [94, 64]],
    r5: [[144, 88], [138, 82], [130, 76], [124, 70]],
    b2: [[104, 58], [100, 54], [96, 48], [94, 42]],
    b3: [[96, 72], [92, 76], [88, 72], [86, 66]],
    b5: [[138, 64], [132, 58], [124, 52], [116, 48]],
  },
  b: [['b4', 'b4', 'b1', [70, 10, 1]]],
}

// ---------- #87 Find the gap ----------
// 1 — number relay: four teams in lines, every player has a number; the coach calls a number and
// those players run round their own team and back. First back wins a point for the team.
const COLS: [number, 'r' | 'b' | 'y' | 'w'][] = [[46, 'r'], [82, 'b'], [118, 'y'], [154, 'w']]
const relay = (x: number, n: number): Step[] => {
  if (n === 3) return [[x, 60], [[x + 10, 60], [x + 10, 32]], [[x, 24], [x - 10, 32], [x - 10, 78]], [[x, 86], [x + 10, 78], [x + 10, 64]], [x, 60]]
  return [[x, 30 + n * 10]]
}
const g87a: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["Murabbiy raqamni aytadi: «3!»", 'Тренер называет номер: «3!»'],
    1: ["Har jamoaning 3-raqami o'z jamoasini aylanib yuguradi", 'Номер 3 каждой команды обегает свою команду'],
    4: ["Birinchi qaytgan o'yinchi jamoasiga 1 ochko", 'Команде первого вернувшегося 1 очко'],
  },
  field: [],
  players: [
    { id: 'co', t: 'c', l: 'T', p: [[100, 100]] },
    ...COLS.flatMap(([x, t]) => [1, 2, 3, 4].map((n) => ({ id: `${t}${n}`, t, l: String(n), p: relay(x, n) }))),
  ],
}
const m87a: More = {
  n: 4,
  p: Object.fromEntries(COLS.map(([x, t]) => [`${t}1`, [[[x + 10, 40], [x + 10, 78]], [[x, 86], [x - 10, 78], [x - 10, 32]], [[x, 24], [x + 10, 32], [x + 6, 38]], [x, 40]] as Step[]])),
}

// 2 — 3v1 round a triangle of cones: each side of the triangle is a goal; the keeper inside
// follows the ball and covers the nearest side. Change the keeper every minute.
const g87b: BookScene = {
  ...S, steps: 5,
  notes: {
    0: ["3×1: to'p uchburchakning istalgan tomonidan o'tsa, gol", '3×1: мяч, прошедший через любую сторону треугольника, это гол'],
    1: ["Darvozabon to'pga qarab eng yaqin tomonni yopadi", 'Вратарь смещается за мячом и закрывает ближнюю сторону'],
    4: ["Darvozabon har daqiqada almashadi", 'Вратарь меняется каждую минуту'],
  },
  field: [['area', 60, 15, 80, 80, 'co'], ['cones', 'r', [100, 37, 116, 64, 84, 64]], ['line', 100, 37, 116, 64, true], ['line', 116, 64, 84, 64, true], ['line', 84, 64, 100, 37, true]],
  players: [
    { id: 'a1', t: 'r', p: [[100, 22], [100, 22], [94, 20], [88, 22], [84, 24]] },
    { id: 'a2', t: 'r', p: [[132, 76], [134, 78], [134, 78], [130, 74], [128, 72]] },
    { id: 'a3', t: 'r', p: [[68, 76], [66, 72], [64, 62], [64, 60], [66, 58]] },
    { id: 'k', t: 'k', p: [[100, 52], [105, 56], [100, 60], [95, 54], [100, 60]] },
  ],
  balls: [['a1', 'a2', 'a3', 'a3', [124, 38, 1]]],
}

// 3 — 6v6, four goals back to back in the middle. Stages: any goal; only the two side-by-side goals
// (switch play); only the diagonal goals (find space). Drawn: red score in their diagonal pair.
const g87c: BookScene = {
  ...S, steps: 6,
  notes: {
    0: ["Markazda to'rtta darvoza orqama-orqa turadi. Bu bosqichda har jamoa faqat o'z diagonalidagi ikki darvozaga gol uradi", 'В центре четверо ворот спина к спине. На этом этапе каждая команда забивает только в свою диагональную пару ворот'],
    2: ["Raqib bir tomonda to'plangan: o'yinni boshqa tomonga o'tkazing", 'Соперник скучился с одной стороны: переведите игру на другую'],
  },
  field: [['area', 30, 8, 140, 94, ''], ['mini', 90, 47, 'u'], ['mini', 110, 47, 'u'], ['mini', 90, 63, 'd'], ['mini', 110, 63, 'd']],
  players: [
    { id: 'r1', t: 'r', p: [[60, 30], [62, 32], [66, 36], [70, 40], [72, 44], [74, 46]] },
    { id: 'r2', t: 'r', p: [[90, 20], [94, 20], [100, 20], [104, 22], [106, 24], [106, 26]] },
    { id: 'r3', t: 'r', p: [[132, 24], [134, 24], [138, 26], [136, 30], [134, 34], [132, 36]] },
    { id: 'r4', t: 'r', p: [[152, 62], [154, 60], [156, 56], [156, 52], [[150, 66], [136, 80]], [132, 84]] },
    { id: 'r5', t: 'r', p: [[130, 90], [130, 90], [128, 90], [122, 90], [116, 88], [112, 86]] },
    { id: 'r6', t: 'r', p: [[68, 86], [70, 84], [74, 82], [80, 80], [86, 80], [90, 80]] },
    { id: 'b1', t: 'b', p: [[76, 34], [82, 30], [88, 28], [90, 30], [92, 32], [92, 34]] },
    { id: 'b2', t: 'b', p: [[98, 36], [100, 32], [106, 30], [114, 30], [120, 34], [122, 40]] },
    { id: 'b3', t: 'b', p: [[118, 36], [120, 34], [126, 32], [132, 38], [140, 50], [138, 62]] },
    { id: 'b4', t: 'b', p: [[126, 70], [128, 68], [132, 64], [140, 58], [138, 72], [130, 76]] },
    { id: 'b5', t: 'b', p: [[90, 74], [92, 72], [96, 72], [100, 74], [106, 76], [110, 78]] },
    { id: 'b6', t: 'b', p: [[140, 46], [142, 40], [146, 36], [150, 42], [152, 48], [150, 56]] },
  ],
  balls: [['r1', 'r2', 'r3', 'r4', 'r4', [111, 67, 1]]],
}

export const FTC_812: Record<string, BookScene> = {
  'ftc51-1': settle(g51a), 'ftc51-2': settle(g51b), 'ftc51-3': settle(g51c),
  'ftc54-1': settle(g54a), 'ftc54-2': settle(g54b), 'ftc54-3': settle(g54c),
  'ftc60-1': settle(g60a), 'ftc60-2': settle(g60b), 'ftc60-3': settle(g60c),
  'ftc61-1': settle(g61a), 'ftc61-2': settle(g61b), 'ftc61-3': settle(g61c),
  'ftc87-1': settle(g87a), 'ftc87-2': settle(g87b), 'ftc87-3': settle(g87c),
}
export const MORE_FTC_812: Record<string, More> = {
  'ftc51-1': settleMore(m51a, g51a), 'ftc51-2': keepBall(settle(g51b), 3, 60), 'ftc51-3': settleMore(m51c, g51c),
  'ftc54-1': settleMore(m54a, g54a), 'ftc54-3': settleMore(m54c, g54c),
  'ftc60-1': settleMore(m60a, g60a), 'ftc60-2': keepBall(settle(g60b), 4), 'ftc60-3': settleMore(m60c, g60c),
  'ftc61-1': settleMore(m61a, g61a), 'ftc61-2': keepBall(settle(g61b), 3), 'ftc61-3': settleMore(m61c, g61c),
  'ftc87-1': settleMore(m87a, g87a),
}
