import type { BookScene, Item } from './scene'

/** EPYSA "Under 12 – Ten week plan": drills that are new for U12. Goals at the top/bottom as in the book. */

// W1 · 7v7 – one big goal (with GK) against three small cone goals
const sevenThree: BookScene = {
  steps: 5, speed: 1.15,
  notes: { 0: ["Qizillar katta darvozaga, oqlar 3 ta kichik darvozaga pas bilan gol uradi; raqibni aldab urilgan gol ko'proq ochko", "Одни атакуют большие ворота, другие три малых (гол пасом); гол после обыгрыша дороже"] },
  field: [['line', 12, 6, 188, 6], ['line', 12, 6, 12, 104], ['line', 188, 6, 188, 104], ['goal', 100, 6, 'd', 24], ['line', 72, 6, 72, 24], ['line', 128, 6, 128, 24], ['line', 72, 24, 128, 24],
    ['cones', 'y', [26, 104, 36, 104, 95, 104, 105, 104, 164, 104, 174, 104]]],
  players: [
    { id: 'k', t: 'k', p: [[100, 12], [100, 12], [104, 12], [94, 12]] },
    { id: 'r1', t: 'r', p: [[42, 54], [62, 42], [72, 36]] },
    { id: 'r2', t: 'r', p: [[96, 46], [96, 46], [100, 40]] },
    { id: 'r3', t: 'r', p: [[78, 66], [78, 66], [86, 60]] },
    { id: 'r4', t: 'r', p: [[152, 76], [152, 76], [[162, 62], [154, 46]], [140, 30]] },
    { id: 'r5', t: 'r', p: [[112, 94], [106, 92]] },
    { id: 'r6', t: 'r', p: [[30, 80]] }, { id: 'r7', t: 'r', p: [[130, 60]] },
    { id: 'w1', t: 'w', p: [[52, 52], [62, 48]] }, { id: 'w2', t: 'w', p: [[114, 44], [114, 46]] },
    { id: 'w3', t: 'w', p: [[64, 72], [70, 72]] }, { id: 'w4', t: 'w', p: [[138, 66], [142, 60], [146, 52]] },
    { id: 'w5', t: 'w', p: [[90, 82], [94, 78]] }, { id: 'w6', t: 'w', p: [[160, 30]] }, { id: 'w7', t: 'w', p: [[44, 26]] },
  ],
  balls: [['r5', 'r5', 'r4', 'r4', [96, 7, 1]]],
}

// W2 · Zone changes – three zones; on the call, dribble into a new zone with a move
const zones: Item[] = [['area', 24, 6, 152, 98, 'co'], ['line', 24, 30, 176, 30], ['line', 24, 80, 176, 80], ['cones', 'y', [24, 30, 62, 30, 100, 30, 138, 30, 176, 30, 24, 80, 62, 80, 100, 80, 138, 80, 176, 80]]]
const zoneChanges: BookScene = {
  steps: 3, speed: 1.4,
  notes: { 0: ["Maydon uch zonaga bo'lingan. Murabbiy buyrug'i bilan o'yinchilar fint bajarib yangi zonaga kiradi", "Поле разделено на три зоны. По команде тренера игроки с финтом переходят в новую зону"] },
  field: zones,
  players: [
    { id: 'a', t: 'w', ball: true, p: [[70, 14], [[78, 22], [84, 26]], [[90, 36], [96, 44]]] },
    { id: 'b', t: 'w', ball: true, p: [[140, 14], [[132, 22], [126, 28]], [[118, 36], [112, 42]]] },
    { id: 'c', t: 'r', ball: true, p: [[96, 50], [[100, 40], [94, 34]], [[90, 26], [92, 18]]] },
    { id: 'd', t: 'w', ball: true, p: [[48, 56], [[44, 46], [50, 38]], [[54, 30], [52, 20]]] },
    { id: 'e', t: 'r', ball: true, p: [[150, 60], [[144, 52], [140, 44]], [[136, 36], [130, 22]]] },
    { id: 'f', t: 'r', ball: true, p: [[40, 96], [[52, 92], [60, 86]], [[66, 80], [72, 70]]] },
    { id: 'g', t: 'w', ball: true, p: [[128, 92], [[132, 86], [130, 82]], [[128, 74], [134, 66]]] },
  ],
}

// W2 · 4v4 in three zones – enter the last zone only by dribbling; one defender may follow (1v1)
const fourZones: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["Chetki zonaga faqat to'p bilan kiriladi, orqasidan bitta himoyachi kiradi va 1×1 bo'ladi. Gol to'pni darvoza orqali olib o'tib uriladi", "В крайнюю зону входят только с мячом, за ним — один защитник, там 1×1. Гол — провести мяч через ворота"] },
  field: [...zones.slice(1), ['area', 24, 6, 152, 98], ['pole', 84, 6], ['pole', 116, 6], ['pole', 84, 104], ['pole', 116, 104]],
  players: [
    { id: 'r1', t: 'r', p: [[60, 94], [60, 94], [62, 90]] },
    { id: 'r2', t: 'r', p: [[148, 70], [148, 70], [146, 60], [[140, 40], [130, 22]], [110, 8]] },
    { id: 'r3', t: 'r', p: [[150, 42], [150, 42], [152, 38]] },
    { id: 'r4', t: 'r', p: [[54, 34], [58, 36]] },
    { id: 'w1', t: 'w', p: [[70, 36], [70, 36], [74, 36]] },
    { id: 'w2', t: 'w', p: [[100, 26], [100, 26], [110, 30], [120, 26], [114, 16]] },
    { id: 'w3', t: 'w', p: [[90, 52], [94, 56]] },
    { id: 'w4', t: 'w', p: [[120, 50], [124, 54], [134, 56]] },
  ],
  balls: [['r1', 'r1', 'r2', 'r2', 'r2']],
}

// W2 · 5v5 in three zones to goals – shots allowed from the middle zone
const fiveZones: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["Chetki zonaga faqat dribling bilan kiriladi, orqasidan bitta himoyachi kiradi. O'rta zonadan ham zarba berish mumkin", "В крайнюю зону входят только ведением, за ним — один защитник. Бить можно и из средней зоны"] },
  field: [...zones.slice(1), ['area', 24, 6, 152, 98], ['goal', 100, 6, 'd', 20], ['goal', 100, 104, 'u', 20]],
  players: [
    { id: 'k', t: 'k', p: [[100, 12], [100, 12], [100, 12], [106, 12]] },
    { id: 'k2', t: 'k', p: [[100, 98]] },
    { id: 'r1', t: 'r', p: [[60, 94], [60, 94], [62, 90]] },
    { id: 'r2', t: 'r', p: [[148, 70], [148, 70], [146, 60], [[142, 44], [138, 30]]] },
    { id: 'r3', t: 'r', p: [[150, 42], [152, 38]] },
    { id: 'r4', t: 'r', p: [[54, 34], [58, 36]] },
    { id: 'w1', t: 'w', p: [[70, 36], [74, 36]] },
    { id: 'w2', t: 'w', p: [[100, 26], [100, 26], [112, 32], [126, 30]] },
    { id: 'w3', t: 'w', p: [[90, 52], [94, 56]] },
    { id: 'w4', t: 'w', p: [[120, 50], [124, 54], [134, 56]] },
  ],
  balls: [['r1', 'r1', 'r2', 'r2', [108, 7, 1]]],
}

// W3 · H.O.R.S.E. – serve in the air into the partner's 5×5 box; control it in two touches
const box5 = (x: number, y: number, c: 'y' | 'b'): Item => ['cones', c, [x, y, x + 14, y, x, y + 14, x + 14, y + 14]]
const horse: BookScene = {
  steps: 4, speed: 1.3,
  notes: { 0: ["To'p havodan sherikning qutisiga oshiriladi; u qutining ichida 2 teginishda nazoratga oladi. Xato bo'lsa — harf (H.O.R.S.E.)", "Мяч навесом в «коробку» партнёра; он должен взять мяч в коробке за 2 касания. Ошибка — буква (H.O.R.S.E.)"] },
  field: [['area', 24, 6, 152, 98], box5(30, 10, 'y'), box5(30, 84, 'y'), box5(156, 10, 'b'), box5(156, 84, 'b')],
  players: [
    { id: 'a', t: 'r', p: [[37, 17], [37, 17], [37, 17], [36, 18]] },
    { id: 'b', t: 'w', p: [[37, 91], [37, 91], [38, 92], [38, 92]] },
    { id: 'c', t: 'r', p: [[163, 17], [163, 17], [163, 17]] },
    { id: 'd', t: 'w', p: [[163, 91], [163, 91], [164, 92]] },
  ],
  balls: [['a', [38, 94, 2], 'b', [36, 20, 2]], ['c', 'c', [164, 95, 2], 'd']],
}

// W3 · 5v5 targets – 4v4 inside, each team's target player on the end line; aerial pass behind the defence
const targets: BookScene = {
  notes: { 1: ["Nishon o'yinchi havodan kelgan to'pni nazoratga oladi", 'Игрок-мишень принимает мяч, пришедший верхом'], 2: ["To'pni 1–2 teginishda nazoratga oldi — ochko; to'p nishon o'yinchidan yana o'yinga qaytadi", 'Взял под контроль в 1–2 касания — очко; мяч от игрока-мишени снова в игре'] },
  steps: 4, speed: 1.25,
  field: [['area', 24, 10, 152, 90, 'co']],
  players: [
    { id: 't', t: 'w', p: [[100, 104], [100, 104], [96, 104], [96, 104]] },
    { id: 't2', t: 'r', p: [[100, 5]] },
    { id: 'w1', t: 'w', p: [[134, 20], [134, 20]] },
    { id: 'w2', t: 'w', p: [[44, 26]] }, { id: 'w3', t: 'w', p: [[88, 50]] }, { id: 'w4', t: 'w', p: [[160, 36]] },
    { id: 'r1', t: 'r', p: [[146, 30], [140, 26]] }, { id: 'r2', t: 'r', p: [[56, 44]] }, { id: 'r3', t: 'r', p: [[74, 62], [82, 70]] }, { id: 'r4', t: 'r', p: [[138, 62], [128, 70]] },
  ],
  balls: [['w1', [96, 100, 2], 't', 'w3']],
}

// W3 · 6v6 to goal – points for aerial service and goals
const sixAerial: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Oddiy gol 1 ochko, havodan uzatmadan keyingi gol 2, oshirma paslar bilan qurilgan hujumdan gol 4 ochko", "Обычный гол — 1 очко, после навеса — 2, после атаки с передачами верхом — 4"] },
  field: [['line', 16, 104, 184, 104], ['line', 16, 6, 16, 104], ['line', 184, 6, 184, 104], ['goal', 100, 104, 'u', 24], ['line', 72, 104, 72, 86], ['line', 128, 104, 128, 86], ['line', 72, 86, 128, 86]],
  players: [
    { id: 'k', t: 'k', p: [[100, 98], [100, 98], [104, 98], [112, 98]] },
    { id: 'r1', t: 'r', p: [[40, 52], [40, 52]] },
    { id: 'r2', t: 'r', p: [[134, 62], [[140, 70], [140, 80]], [138, 84]] },
    { id: 'r3', t: 'r', p: [[56, 22]] }, { id: 'r4', t: 'r', p: [[100, 30]] }, { id: 'r5', t: 'r', p: [[156, 24]] }, { id: 'r6', t: 'r', p: [[96, 52]] },
    { id: 'w1', t: 'w', p: [[44, 66], [48, 62]] }, { id: 'w2', t: 'w', p: [[118, 70], [126, 78], [130, 82]] },
    { id: 'w3', t: 'w', p: [[62, 30]] }, { id: 'w4', t: 'w', p: [[108, 38]] }, { id: 'w5', t: 'w', p: [[84, 66]] }, { id: 'w6', t: 'w', p: [[150, 44]] },
  ],
  balls: [['r1', [138, 84, 2], 'r2', [114, 103, 1]]],
}

// W4 · Team carnival shooting – knock over the tall cone; partner B collects misses and returns to A
const carnival: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Har yo'lakda A konusni yiqitishga zarba beradi: o'rtadagi konusga tegdi, chetdagilar o'tib ketdi", "В каждом коридоре A бьёт по фишке: в середине попал, по краям мяч пролетел мимо"],
    1: ["Narigi chetdagi B o'tib ketgan to'pni oladi", "B на другом конце забирает пролетевший мяч"],
    2: ["B to'pni A ga qaytaradi", "B возвращает мяч A"],
    3: ["Endi pastdagi A lar zarba beradi", "Теперь бьют нижние A"],
    4: ["B lar o'tib ketgan to'pni olib qaytaradi", "B забирают пролетевшие мячи и возвращают"],
    5: ["Konusni yiqitgan o'yinchi ochko oladi. 3 ochkodan keyin rollar va raqib almashadi", "Сбивший фишку получает очко. После 3 очков меняются роли и соперник"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5],
  field: [['line', 16, 10, 184, 10], ['line', 16, 100, 184, 100], ['cone', 46, 55, 'o'], ['cone', 100, 55, 'o'], ['cone', 154, 55, 'o'], ['line', 73, 10, 73, 100, true], ['line', 127, 10, 127, 100, true]],
  players: [
    { id: 'a1', t: 'w', l: 'A', p: [[40, 16]] }, { id: 'b1', t: 'r', l: 'B', p: [[52, 16], [52, 16], [52, 16]] },
    { id: 'a2', t: 'r', l: 'A', p: [[34, 94]] }, { id: 'b2', t: 'r', l: 'B', p: [[56, 94], [56, 94], [52, 90], [50, 92]] },
    { id: 'a3', t: 'w', l: 'A', p: [[96, 16]] }, { id: 'a4', t: 'w', l: 'A', p: [[94, 94]] }, { id: 'b4', t: 'w', l: 'B', p: [[108, 94]] },
    { id: 'a5', t: 'r', l: 'A', p: [[150, 16]] }, { id: 'b5', t: 'w', l: 'B', p: [[160, 94], [160, 94], [166, 90], [164, 92]] }, { id: 'a6', t: 'w', l: 'A', p: [[148, 94]] },
  ],
  balls: [['a1', [44, 92], 'b2', 'a2'], ['a3', [100, 53, 1], [100, 53]], ['a5', [164, 96], 'b5', 'a6']],
}

// W4 · 5v5 – three cone goals (middle one a different colour) against one big goal
const threeOneBig: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Bir tomonda 3 ta konus darvozacha, narigi tomonda katta darvoza. Gol zarba bilan", "С одной стороны трое воротец из фишек, с другой — большие ворота. Гол ударом"] },
  field: [['area', 24, 6, 152, 98, 'co'], ['cones', 'y', [30, 6, 42, 6, 158, 6, 170, 6]], ['cones', 'b', [94, 6, 106, 6]], ['goal', 100, 104, 'u', 22]],
  players: [
    { id: 'k', t: 'k', p: [[100, 98], [100, 98], [100, 98], [108, 98]] },
    { id: 'r1', t: 'r', p: [[144, 30], [144, 30], [144, 30]] },
    { id: 'r2', t: 'r', p: [[40, 60], [[44, 56], [50, 60]], [54, 64]] },
    { id: 'r3', t: 'r', p: [[64, 18]] }, { id: 'r4', t: 'r', p: [[150, 20]] }, { id: 'r5', t: 'r', p: [[146, 62]] },
    { id: 'w1', t: 'w', p: [[128, 22]] }, { id: 'w2', t: 'w', p: [[52, 24]] }, { id: 'w3', t: 'w', p: [[106, 50], [98, 56], [90, 64]] },
    { id: 'w4', t: 'w', p: [[46, 74], [50, 70]] }, { id: 'w5', t: 'w', p: [[132, 74]] },
  ],
  balls: [['r1', 'r2', 'r2', [112, 103, 1]]],
}

// W5 · Technique shooting – pairs either side of a tall cone take turns to knock it over
const techShoot: BookScene = {
  steps: 4, speed: 1.25,
  notes: {
    0: ["Har juftlikda bitta to'p, konus o'rtada. Yuqoridagilar konusga zarba beradi: o'rtadagisi tegdi, chetdagilar o'tib ketdi", "В каждой паре один мяч, фишка посередине. Верхние бьют: в середине попал, по краям мимо"],
    1: ["O'tib ketgan to'pni narigi tomondagi sherik oladi", "Пролетевший мяч забирает партнёр с другой стороны"],
    2: ["Endi pastdagi sherik konusga zarba beradi", "Теперь бьёт нижний партнёр"],
    3: ["Sheriklar to'pni olib, o'z joyiga qaytadi", "Партнёры забирают мяч и возвращаются на место"],
    4: ["Yana zarbaga tayyorlanadi", "Снова готовятся к удару"],
    5: ["Zarba: konusni yiqitgan ochko oladi. 5 ochkogacha, so'ng sherik almashadi", "Удар: сбивший фишку получает очко. До 5 очков, потом смена партнёра"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5],
  field: [['line', 16, 10, 184, 10], ['line', 16, 100, 184, 100], ['cone', 50, 55, 'o'], ['cone', 100, 55, 'o'], ['cone', 150, 55, 'o']],
  players: [
    { id: 'a1', t: 'w', p: [[44, 16]] }, { id: 'b1', t: 'r', p: [[50, 94], [50, 94], [48, 92]] },
    { id: 'a2', t: 'r', p: [[100, 16]] }, { id: 'b2', t: 'w', p: [[100, 94]] },
    { id: 'a3', t: 'w', p: [[150, 16]] }, { id: 'b3', t: 'w', p: [[156, 94], [156, 94], [158, 92]] },
  ],
  balls: [['a1', [48, 90], 'b1', [50, 58, 1]], ['a2', [100, 52, 1], [100, 52]], ['a3', [158, 90], 'b3', [150, 58, 1]]],
}

// W5 · 3v3 to four goals – goals from behind the 9 m line count 3
const threePoint: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Darvozadan 9 m da chiziq: chiziq ortidan urilgan gol 3 ochko, ichidan 1 ochko", "Линия в 9 м от ворот: гол из-за линии — 3 очка, изнутри — 1"] },
  field: [['area', 24, 6, 152, 98], ['goal', 40, 6, 'd', 16], ['goal', 160, 6, 'd', 16], ['goal', 40, 104, 'u', 16], ['goal', 160, 104, 'u', 16], ['line', 24, 34, 176, 34, true], ['line', 24, 76, 176, 76, true], ['cones', 'y', [24, 34, 100, 34, 176, 34, 24, 76, 100, 76, 176, 76]]],
  players: [
    { id: 'r1', t: 'r', p: [[150, 72], [150, 72], [150, 72]] },
    { id: 'r2', t: 'r', p: [[56, 52], [56, 52], [52, 48]] },
    { id: 'r3', t: 'r', p: [[70, 96]] },
    { id: 'w1', t: 'w', p: [[84, 44], [80, 44], [72, 42]] },
    { id: 'w2', t: 'w', p: [[130, 30]] },
    { id: 'w3', t: 'w', p: [[156, 64], [154, 66]] },
  ],
  balls: [['r1', 'r2', 'r2', [42, 7, 1]]],
}

// W5 · 4v4 to two big goals – 3 points from behind the line
const fourThree: BookScene = {
  steps: 5, speed: 1.2,
  notes: { 0: ["Darvozadan 9 m da chiziq: chiziq ortidan urilgan gol 3 ochko, ichidan 1 ochko", "Линия в 9 м от ворот: гол из-за линии — 3 очка, изнутри — 1"] },
  field: [['area', 24, 6, 152, 98], ['goal', 100, 6, 'd', 22], ['goal', 100, 104, 'u', 22], ['line', 24, 30, 176, 30, true], ['line', 24, 80, 176, 80, true], ['cones', 'y', [24, 30, 176, 30, 24, 80, 176, 80]]],
  players: [
    { id: 'k', t: 'k', p: [[100, 98], [100, 98], [100, 98], [92, 98]] },
    { id: 'k2', t: 'k', p: [[100, 12]] },
    { id: 'r1', t: 'r', p: [[60, 14], [60, 14], [62, 18]] },
    { id: 'r2', t: 'r', p: [[150, 22], [150, 22], [[148, 34], [140, 44]], [144, 52]] },
    { id: 'r3', t: 'r', p: [[156, 66], [156, 66], [156, 66], [154, 60]] },
    { id: 'r4', t: 'r', p: [[40, 58]] },
    { id: 'w1', t: 'w', p: [[74, 26], [78, 26]] },
    { id: 'w2', t: 'w', p: [[56, 48]] },
    { id: 'w3', t: 'w', p: [[90, 74], [[106, 66], [124, 56]], [128, 60]] },
    { id: 'w4', t: 'w', p: [[112, 44], [118, 44], [126, 42]] },
  ],
  balls: [['r1', 'r2', 'r2', 'r3', [92, 103, 1]]],
}

// W6 · Attacking warm-up in pairs – overlap, 1-2 (wall pass), one/two-touch passing
const attackPairs: BookScene = {
  steps: 4, speed: 1.25,
  field: [['area', 24, 6, 152, 98, 'co']],
  players: [
    // overlap
    { id: 'o1', t: 'r', p: [[60, 22], [[72, 26], [84, 34]], [88, 36], [90, 38]] },
    { id: 'o2', t: 'r', p: [[76, 14], [76, 14], [[54, 12], [40, 30]], [40, 40]] },
    // 1-2
    { id: 'p1', t: 'r', p: [[146, 34], [146, 34], [[136, 44], [130, 60]], [128, 66]] },
    { id: 'p2', t: 'w', p: [[150, 14], [150, 14]] },
    // 1-2 touch passing
    { id: 'q1', t: 'w', p: [[40, 86]] },
    { id: 'q2', t: 'w', p: [[90, 68], [90, 68], [94, 72]] },
  ],
  balls: [['o1', 'o1', 'o1', 'o2'], ['p1', 'p2', 'p1', 'p1'], ['q1', 'q2', 'q1', 'q2']],
}

// W6 · 2v2 + 1 neutral to one small goal each – pass, dribble or shoot?
const twoPlusOne: BookScene = {
  steps: 6, speed: 1.15,
  notes: { 0: ["2×2 va to'pli jamoa uchun o'ynaydigan neytral. Gol kichik darvozaga pas bilan. Savol: pas, dribling yoki zarba?", "2×2 и нейтральный за команду с мячом. Гол пасом в малые ворота. Вопрос: пас, ведение или удар?"] },
  field: [['area', 24, 6, 152, 98, 'cy'], ['mini', 100, 6, 'd', 14], ['mini', 100, 104, 'u', 14]],
  players: [
    { id: 'r1', t: 'r', p: [[44, 86], [44, 86], [46, 82]] },
    { id: 'n', t: 'b', p: [[96, 46], [96, 46], [96, 46]] },
    { id: 'r2', t: 'r', p: [[124, 82], [124, 82], [[132, 78], [146, 70]], [146, 60], [[140, 40], [124, 22]], [118, 18]] },
    { id: 'w1', t: 'w', p: [[86, 44], [88, 48]] },
    { id: 'w2', t: 'w', p: [[60, 54], [64, 54]] },
  ],
  balls: [['r1', 'n', 'r2', 'r2', 'r2', [100, 8, 1]]],
}

// W8 · Individual defending cone – 1v1 in a narrow lane; knock over the opponent's cone
const coneDuel: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil to'p bilan pastdan chiqib, yuqoridagi konusni urib yiqitmoqchi. Oq himoyachi qarshi chiqadi", "Красный с мячом идёт снизу, чтобы сбить верхнюю фишку. Белый защитник выходит навстречу"],
    1: ["Oq yo'lni to'sadi, qizil finta qiladi", "Белый закрывает путь, красный делает финт"],
    2: ["Qizil o'tishga urinadi, oq yonidan ta'qib qiladi", "Красный пытается пройти, белый преследует сбоку"],
    3: ["Qizil konusga yaqinlashadi", "Красный подходит к фишке"],
    4: ["Qizil konusni yiqitishga urinadi. Oq to'pni olsa, pastdagi konusga hujum qiladi", "Красный пытается сбить фишку. Если белый отберёт мяч, он атакует нижнюю фишку"],
  },
  noteOnly: [0, 1, 2, 3, 4],
  field: [['area', 60, 6, 80, 98], ['pole', 100, 6], ['pole', 100, 104]],
  players: [
    { id: 'a', t: 'r', ball: true, p: [[112, 98], [104, 74], [[96, 60], [90, 48]], [86, 40]] },
    { id: 'd', t: 'w', p: [[96, 12], [100, 44], [92, 52], [88, 46]] },
  ],
}

// W8 · 3v3 to four corner goals – first, second and third defender ("fishhook" shape)
const fishhook: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["To'pga eng yaqin himoyachi bosim beradi, keyingisi sug'urtalaydi, eng uzoqdagisi muvozanat saqlaydi. Gol burchakdagi darvozachalar orqali", "Ближний к мячу давит, следующий страхует, дальний держит баланс. Голы через угловые воротца"] },
  field: [['area', 24, 6, 152, 92], ['cones', 'y', [30, 6, 42, 6, 158, 6, 170, 6]], ['cones', 'o', [30, 98, 42, 98, 158, 98, 170, 98]], ['ball', 14, 30], ['ball', 18, 33]],
  players: [
    { id: 'co', t: 'c', l: 'T', p: [[16, 40]] },
    { id: 'w1', t: 'w', p: [[70, 20], [70, 20], [66, 26]] }, { id: 'w2', t: 'w', p: [[118, 18], [118, 18]] }, { id: 'w3', t: 'w', p: [[150, 30], [150, 30]] },
    { id: 'r1', t: 'r', p: [[80, 104], [72, 52], [70, 38], [68, 34]] },
    { id: 'r2', t: 'r', p: [[100, 104], [98, 66], [92, 50], [88, 48]] },
    { id: 'r3', t: 'r', p: [[120, 104], [126, 72], [118, 58], [112, 56]] },
  ],
  balls: [['co', 'w1', 'w1', 'w1']],
}

// W8 · 4v4 to four cone goals – defend as a triangle: pressure, cover, balance
const fourCones4: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Gol darvozacha orqali pas bilan. Himoyada bosim, sug'urta va muvozanat uchburchagi saqlanadi", "Гол пасом через воротца. В защите — треугольник: давление, страховка, баланс"] },
  field: [['area', 24, 6, 152, 98], ['cones', 'y', [30, 6, 42, 6, 158, 6, 170, 6, 30, 104, 42, 104, 158, 104, 170, 104]]],
  players: [
    { id: 'w1', t: 'w', p: [[60, 22], [60, 22]] }, { id: 'w2', t: 'w', p: [[150, 22], [150, 22], [152, 28]] }, { id: 'w3', t: 'w', p: [[34, 56]] }, { id: 'w4', t: 'w', p: [[156, 62]] },
    { id: 'r1', t: 'r', p: [[62, 34], [82, 40], [110, 30], [134, 28]] },
    { id: 'r2', t: 'r', p: [[100, 46], [104, 48], [116, 46], [128, 44]] },
    { id: 'r3', t: 'r', p: [[58, 66], [80, 70], [104, 70], [120, 64]] },
    { id: 'r4', t: 'r', p: [[122, 74], [128, 72], [140, 72], [146, 66]] },
  ],
  balls: [['w1', 'w2', 'w2', 'w2']],
}

// W10 · Shuffle & catch – GKs bounce the ball and catch it low, medium or high on "go"
const shuffle: BookScene = {
  steps: 4, speed: 1.1,
  notes: {
    0: ["Har darvozabonda to'p. «Boshla!» deganda to'pni yerga uradi", "У каждого вратаря мяч. По команде «Старт!» бросает мяч в землю"],
    1: ["To'p sakraganda past nuqtada ushlaydi", "Ловит мяч в нижней точке отскока"],
    2: ["To'p bilan yon qadamda harakatlanadi", "Двигается приставным шагом с мячом"],
    3: ["Yangi joyga o'tadi", "Переходит на новое место"],
    4: ["To'pni yana yerga uradi", "Снова бросает мяч в землю"],
    5: ["Bu safar baland nuqtada ushlaydi", "На этот раз ловит в верхней точке"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5],
  field: [['area', 24, 6, 152, 98, 'co']],
  players: [
    { id: 'k1', t: 'k', p: [[50, 80], [50, 80], [50, 70], [52, 76]] },
    { id: 'k2', t: 'k', p: [[104, 30], [104, 30], [100, 34], [106, 30]] },
    { id: 'k3', t: 'k', p: [[150, 76], [150, 76], [144, 66], [146, 70]] },
  ],
  balls: [['k1', [50, 60], 'k1', 'k1'], ['k2', [96, 24], 'k2', 'k2'], ['k3', [140, 56], 'k3', 'k3']],
}

// W10 · 2v1 + 2v1 with goalkeepers – players stay in their half, score from both zones
const twoV1Gk: BookScene = {
  steps: 4, speed: 1.2,
  notes: { 0: ["Har yarmida 2×1, o'yinchilar o'z zonasidan chiqmaydi. Ikki zonadan ham darvozaga zarba berish mumkin", "В каждой половине 2×1, игроки не выходят из своей зоны. Бить по воротам можно из обеих зон"] },
  field: [['area', 24, 6, 152, 98], ['goal', 100, 104, 'u', 22], ['goal', 100, 6, 'd', 22], ['line', 24, 55, 176, 55, true], ['cones', 'y', [60, 55, 100, 55, 140, 55]]],
  players: [
    { id: 'k', t: 'k', p: [[100, 98], [100, 98], [100, 98], [92, 98]] },
    { id: 'k2', t: 'k', p: [[100, 12]] },
    { id: 'r1', t: 'r', p: [[150, 22], [150, 22]] },
    { id: 'r2', t: 'r', p: [[44, 30], [44, 30], [48, 36], [52, 40]] },
    { id: 'w1', t: 'w', p: [[110, 26], [104, 28]] },
    { id: 'w2', t: 'w', p: [[46, 70]] }, { id: 'w3', t: 'w', p: [[140, 78]] },
    { id: 'r3', t: 'r', p: [[116, 70]] },
  ],
  balls: [['r1', 'r2', 'r2', [94, 103, 1]]],
}

// U12 game · 9v9 – a 1-3-2-3 shape with numbered positions
const nines: BookScene = {
  steps: 5, speed: 1.2,
  field: [['pitch', 'full']],
  players: [
    { id: 'g', t: 'k', l: '1', p: [[10, 55]] },
    { id: 'p2', t: 'r', l: '2', p: [[38, 92], [38, 92], [50, 94]] },
    { id: 'p3', t: 'r', l: '3', p: [[38, 18]] },
    { id: 'p4', t: 'r', l: '4', p: [[32, 55], [36, 58]] },
    { id: 'p6', t: 'r', l: '6', p: [[62, 68], [62, 68], [66, 70]] },
    { id: 'p8', t: 'r', l: '8', p: [[62, 42], [62, 42], [62, 42], [70, 40]] },
    { id: 'p7', t: 'r', l: '7', p: [[96, 92], [96, 92], [96, 92], [[110, 88], [124, 80]], [130, 76]] },
    { id: 'p9', t: 'r', l: '9', p: [[104, 52], [104, 52], [104, 52], [116, 50], [146, 56]] },
    { id: 'p11', t: 'r', l: '11', p: [[96, 18], [96, 18], [110, 20], [124, 26]] },
    ...([[190, 55], [164, 22], [164, 55], [164, 88], [140, 40], [140, 72], [124, 55], [118, 20], [118, 90]] as [number, number][]).map(([x, y], i) => ({ id: 'w' + i, t: (i ? 'w' : 'k') as 'w' | 'k', p: [[x, y]] as [number, number][] })),
  ],
  balls: [['g', 'p4', 'p6', 'p7', 'p9']],
}

export const U12_SCENES: Record<string, BookScene> = {
  'e12-1': sevenThree, 'e12-2': zoneChanges, 'e12-3': fourZones, 'e12-4': fiveZones, 'e12-5': horse, 'e12-6': targets, 'e12-7': sixAerial,
  'e12-8': carnival, 'e12-9': threeOneBig, 'e12-10': techShoot, 'e12-11': threePoint, 'e12-12': fourThree, 'e12-13': attackPairs,
  'e12-14': twoPlusOne, 'e12-15': coneDuel, 'e12-16': fishhook, 'e12-17': fourCones4, 'e12-18': shuffle, 'e12-19': twoV1Gk, 'e12-20': nines,
}
