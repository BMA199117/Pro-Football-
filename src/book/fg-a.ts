import type { BookScene, Item, More, Player, Pt, Step, Team } from './scene'

/**
 * The FA «The Future Game», drills for 8–11 year olds (Uzbek edition «8–12 yoshli futbolchilar uchun
 * mashg'ulotlar to'plami» made by the Pro Football channel). Ids fg-<page of the Uzbek edition>.
 * Drawn after the book's diagrams (same pitch, same places, same moves); every step has its own caption.
 * Pages 2–13.
 */
export const P = (id: string, t: Team, p: Step[], l?: string): Player => ({ id, t, p, l })
/** a player who keeps his own ball the whole time */
export const B = (id: string, t: Team, p: Step[], l?: string): Player => ({ id, t, p, l, ball: true })
export const K = { key: 'fifa' as const, speed: 1.25 }
export type N = Record<number, [string, string]>
export const all = (n: N) => Object.keys(n).map(Number)
export const T = (x: number, y: number, s: string): Item => ['text', x, y, s]

// ---------- 2. Dribbling 1: two players chase each other round a 5×5 square ----------
const N2: N = {
  0: ["Ikkalasi qarama-qarshi burchakdan boshlaydi va to'pni kvadrat chizig'i bo'ylab soat mili bo'yicha olib yuradi.", 'Оба стартуют из противоположных углов и ведут мяч вдоль линии квадрата по часовой стрелке.'],
  1: ["Burchakka yaqinlashganda mayda tegishlar, burilgach kuchliroq tegib tezlashadi.", 'У угла мелкие касания, после поворота более сильное касание и ускорение.'],
  2: ["Har kim sherigini quvib yetishga harakat qiladi, masofa qisqarmayapti.", 'Каждый пытается догнать партнёра, расстояние пока не сокращается.'],
  3: ["Qizil orqaga burilib yo'nalishni o'zgartiradi (bu uning ikki imkoniyatidan biri) va ko'kka qarshi yuradi.", 'Красный разворачивается назад (одна из двух его возможностей) и идёт навстречу синему.'],
  4: ["Qizil ko'kka yetib oldi. Ikkalasi yana qarama-qarshi burchaklarga qaytadi.", 'Красный догнал синего. Оба возвращаются в противоположные углы.'],
  5: ["Yangi raund soat miliga teskari: kim burilish imkonini to'g'ri paytda ishlatsa, o'sha yutadi.", 'Новый раунд против часовой стрелки: выигрывает тот, кто вовремя использует разворот.'],
}
const fg2: BookScene = {
  ...K, steps: 5, notes: N2, noteOnly: all(N2),
  field: [['area', 65, 20, 70, 70, 'c'], T(100, 55, '5×5 m')],
  players: [
    { ...B('b', 'b', [[68, 13], [118, 13], [[141, 18], [142, 48]], [142, 82], [[138, 97], [108, 97]]], '1'), drawTo: 2 },
    { ...B('r', 'r', [[132, 97], [82, 97], [[59, 92], [58, 62]], [58, 30], [[58, 56], [62, 88], [94, 97]]], '1'), drawTo: 2 },
  ],
}
const more2: More = {
  n: 2,
  p: {
    b: [[[86, 104], [60, 97]], [[100, 97], [136, 97]]],
    r: [[[120, 104], [140, 13]], [[100, 13], [64, 13]]],
  },
}

// ---------- 3. Dribbling 2: chase round a triangle course with a cone slalom ----------
const N3: N = {
  0: ["Ko'k fishkalar orasidan slalom bilan o'tadi, qizil diagonal bo'ylab yuqoridagi fishkaga boradi.", 'Синий проходит фишки слаломом, красный ведёт по диагонали к верхней фишке.'],
  1: ["Ko'k slalomni tugatadi, qizil yuqoridagi fishkani aylanib, chap tomonga tushadi.", 'Синий заканчивает слалом, красный обводит верхнюю фишку и спускается по левой стороне.'],
  2: ["Ikkalasi bir-birini quvlaydi: ko'k diagonalga chiqdi, qizil slalom boshiga keldi.", 'Оба преследуют друг друга: синий вышел на диагональ, красный подошёл к началу слалома.'],
  3: ["Qizil yo'nalishni o'zgartirib orqaga buriladi va ko'kka qarshi chiqib, unga yetib oladi.", 'Красный меняет направление, разворачивается и, выйдя навстречу синему, догоняет его.'],
  4: ["Yangi raund: yana bir aylanish, har biri yo'nalishni ikki martagacha o'zgartira oladi.", 'Новый раунд: ещё круг, каждый может сменить направление до двух раз.'],
  5: ["Burchakda mayda tegishlar, to'g'ri chiziqda kuchliroq tegib tezlashish.", 'В углу мелкие касания, на прямой более сильное касание и ускорение.'],
}
const cones3: Item = ['cones', 'y', [80, 78, 92, 78, 104, 78, 116, 78, 128, 78, 86, 32]]
const fg3: BookScene = {
  ...K, steps: 5, notes: N3, noteOnly: all(N3),
  field: [['area', 65, 20, 70, 70], cones3, T(100, 14, '5 m')],
  players: [
    B('b', 'b', [[70, 70], [[80, 86], [86, 72], [92, 86], [98, 72], [104, 86]], [[110, 72], [116, 86], [124, 72], [130, 84]], [[124, 62], [110, 48]], [[100, 40], [94, 34]]], '1'),
    B('r', 'r', [[134, 70], [[126, 58], [110, 44]], [[94, 30], [86, 22], [76, 32]], [[72, 50], [72, 70]], [[72, 54], [84, 38]]], '1'),
  ],
}
const more3: More = {
  n: 2,
  p: {
    b: [[[84, 28], [74, 40]], [[72, 60], [76, 76]]],
    r: [[[80, 50], [74, 66]], [[80, 86], [92, 72], [104, 86]]],
  },
}

// ---------- 4. Dribbling 3: four with a ball cross the square past a tagger ----------
const N4: N = {
  0: ["Ko'k 1 qo'shni (o'ng) tomonga yo'l oladi, ko'k 3 qarama-qarshi tomonga. Qizil quvlovchi ko'k 1 ga yuguradi.", 'Синий 1 идёт на соседнюю (правую) сторону, синий 3 на противоположную. Красный водящий бежит к синему 1.'],
  1: ["Ko'k 1 o'ng tomonga yetdi: 1 ball. Quvlovchi endi kvadratni kesib o'tayotgan ko'k 3 ni quvadi.", 'Синий 1 добрался до правой стороны: 1 очко. Водящий переключается на синего 3, пересекающего квадрат.'],
  2: ["Ko'k 3 keskin burilib quvlovchidan qochadi va chap tomonga yetadi: qarama-qarshi tomon, 2 ball.", 'Синий 3 резко поворачивает, уходит от водящего и выходит на левую сторону: противоположная сторона, 2 очка.'],
  3: ["Quvlovchi bir tomonda qolganda ko'k 4 yuguradi va yuqoriga o'tadi (2 ball). Ko'k 2 ga tegib olindi.", 'Пока водящий на одной стороне, синий 4 бежит и проходит наверх (2 очка). Синего 2 осалили.'],
  4: ["O'yin davom etadi: ko'k 1 pastga o'tmoqchi, quvlovchi yo'lini kesadi.", 'Игра продолжается: синий 1 идёт вниз, водящий перекрывает путь.'],
  5: ["Uch marta tegib olingan o'yinchi markazga o'tib, o'zi quvlovchi bo'ladi.", 'Игрок, которого осалили трижды, уходит в центр и сам становится водящим.'],
}
const fg4: BookScene = {
  ...K, steps: 5, notes: N4, noteOnly: all(N4),
  field: [['area', 62, 18, 76, 76, 'cy'], T(126, 104, '5 m')],
  players: [
    B('b1', 'b', [[110, 11], [126, 28], [146, 42], [146, 44], [146, 46]], '1'),
    B('b2', 'b', [[55, 46], [55, 46], [55, 44], [[66, 40], [76, 36]], [72, 34]], '2'),
    B('b3', 'b', [[145, 72], [120, 70], [[100, 66], [84, 72]], [55, 70], [55, 72]], '3'),
    B('b4', 'b', [[92, 101], [92, 101], [96, 88], [[100, 60], [104, 11]], [104, 11]], '4'),
    P('r', 'r', [[100, 56], [116, 42], [[110, 56], [96, 64]], [[82, 58], [80, 48]], [80, 44]]),
  ],
}
const more4: More = {
  n: 2,
  p: {
    b1: [[[132, 56], [120, 76]], [118, 101]],
    r: [[110, 70], [114, 86]],
    b2: [[64, 34], [55, 40]],
  },
}

// ---------- 5. Dribbling and passing: a passing pair moves among dribblers ----------
const N5: N = {
  0: ["Hamma to'p bilan erkin olib yuradi. Qizil 1 qizil 2 ga dribling qilayotganlar orasidan yerdan pas beradi.", 'Все свободно ведут мяч. Красный 1 отдаёт красному 2 низом между ведущими мяч игроками.'],
  1: ["Qizil 2 ochiq joyga chiqib qabul qiladi va to'pni tana bilan to'sib, keyingi pas yo'lini qidiradi.", 'Красный 2 выходит в свободное место, принимает и, закрывая мяч корпусом, ищет следующую линию паса.'],
  2: ["Qizil 2 ikki ko'k orasidan qizil 1 ga qaytaradi: pas ustidan emas, orasidan o'tadi.", 'Красный 2 возвращает красному 1 между двумя синими: передача идёт не над, а между игроками.'],
  3: ["Qizil 1 boshini ko'tarib bo'sh joyni ko'radi va pas kuchini masofaga moslaydi.", 'Красный 1 поднимает голову, видит свободное место и подбирает силу паса под расстояние.'],
  4: ["Paslar davom etadi, dribling qilayotganlar to'pga tegib ketmasligi kerak.", 'Передачи продолжаются, мяч не должен задеть ведущих мяч игроков.'],
  5: ["Qiyinlashtirish: maydonni kichraytiring yoki yana bir juftlik qo'shing.", 'Усложнение: уменьшите площадку или добавьте ещё одну пару.'],
}
const fg5: BookScene = {
  ...K, steps: 5, notes: N5, noteOnly: all(N5),
  field: [['area', 50, 5, 100, 100], T(100, 108, '20 m')],
  players: [
    B('d1', 'b', [[64, 20], [74, 16], [86, 20], [92, 30], [84, 38]]),
    B('d2', 'b', [[102, 18], [110, 28], [118, 22], [128, 18], [136, 26]]),
    B('d3', 'b', [[136, 30], [140, 44], [132, 50], [140, 60], [134, 70]]),
    B('d4', 'b', [[70, 54], [62, 44], [64, 32], [72, 26], [64, 20]]),
    B('d5', 'b', [[126, 64], [118, 74], [128, 84], [118, 92], [106, 86]]),
    B('d6', 'b', [[92, 84], [80, 90], [68, 82], [62, 70], [70, 60]]),
    B('d7', 'b', [[134, 94], [140, 82], [128, 72], [120, 62], [126, 50]]),
    B('d8', 'b', [[62, 92], [74, 98], [90, 94], [98, 84], [90, 74]]),
    P('r1', 'r', [[84, 48], [84, 54], [76, 72], [88, 76], [94, 72]], '1'),
    P('r2', 'r', [[118, 46], [122, 40], [124, 46], [128, 58], [120, 30]], '2'),
  ],
  balls: [['r1', 'r2', 'r1', 'r1', 'r2']],
}
const more5: More = {
  n: 2,
  p: {
    d1: [[76, 46], [86, 40]], d2: [[142, 18], [134, 36]], d3: [[142, 80], [134, 90]], d4: [[58, 26], [66, 38]],
    d5: [[96, 92], [84, 96]], d6: [[64, 54], [74, 44]], d7: [[118, 44], [104, 34]], d8: [[80, 66], [72, 78]],
    r1: [[110, 58], [112, 78]], r2: [[96, 24], [90, 54]],
  },
  b: [['r1', 'r2']],
}

// ---------- 6. Ball mastery: four groups of four, a task in a corner square, then on to the next square ----------
const SQ6: Record<string, Pt> = { tl: [70, 25], tr: [130, 25], br: [130, 85], bl: [70, 85] }
const NEXT6: Record<string, string> = { tl: 'tr', tr: 'br', br: 'bl', bl: 'tl' }
const OFF6: Pt[] = [[-10, -10], [10, -10], [-10, 10], [10, 10]]
const TRICK6: Pt[] = [[-13, -6], [6, -13], [-6, 13], [13, 6]]
const at6 = (c: Pt, o: Pt): Pt => [c[0] + o[0], c[1] + o[1]]
const mid6 = (a: Pt, b: Pt, o: Pt): Pt => [(a[0] + b[0]) / 2 + o[0] * 0.6, (a[1] + b[1]) / 2 + o[1] * 0.6]
const group6 = (sq: string, t: Team): Player[] => OFF6.map((o, i) => {
  const c = SQ6[sq], n = SQ6[NEXT6[sq]]
  return B(sq + i, t, [at6(c, o), at6(c, TRICK6[i]), at6(c, o), mid6(c, n, o), at6(n, o)])
})
const N6: N = {
  0: ["Har guruh o'z kvadratida vazifani bajaradi: masalan, 4 marta «qaychi» finti.", 'Каждая группа выполняет задание в своём квадрате: например, 4 финта «ножницы».'],
  1: ["Keyin oyoq ichki tomoni bilan 4 ta burilish. Hamma to'pni yaqin olib yuradi.", 'Затем 4 поворота внутренней стороной стопы. Все держат мяч близко.'],
  2: ["Tayinlangan o'yinchi vazifani tugatib signal beradi: hamma guruh soat mili bo'yicha keyingi kvadratga yo'l oladi.", 'Назначенный игрок закончил задание и подаёт сигнал: все группы идут в следующий квадрат по часовой стрелке.'],
  3: ["Qaysi guruh yangi kvadratga birinchi yetib keldi? Musobaqa shu.", 'Какая группа первой пришла в новый квадрат? В этом соревнование.'],
  4: ["Yangi vazifa: tashqi tomon bilan 4 ta burilish.", 'Новое задание: 4 поворота внешней стороной стопы.'],
  5: ["Signal bilan guruhlar yana keyingi burchakka o'tadi. Yo'nalishni murabbiy o'zgartirib turadi.", 'По сигналу группы снова переходят в следующий угол. Направление тренер меняет.'],
  6: ["Qiyinlashtirish: kvadratlar orasiga himoyachi qo'ying, u o'tayotganlarga tegib olishga harakat qiladi.", 'Усложнение: поставьте между квадратами защитника, он пытается осалить проходящих.'],
}
const fg6: BookScene = {
  ...K, steps: 5, notes: N6, noteOnly: all(N6),
  field: [['area', 50, 5, 100, 100, 'cy'], ['area', 50, 5, 40, 40], ['area', 110, 5, 40, 40], ['area', 50, 65, 40, 40], ['area', 110, 65, 40, 40], T(100, 108, '20 m')],
  players: [...group6('tl', 'r'), ...group6('tr', 'b'), ...group6('br', 'r'), ...group6('bl', 'b')],
}
const more6: More = {
  n: 3,
  p: Object.fromEntries(Object.keys(SQ6).flatMap((sq) => OFF6.map((o, i) => {
    const c = SQ6[NEXT6[sq]], n = SQ6[NEXT6[NEXT6[sq]]]
    return [sq + i, [at6(c, TRICK6[(i + 1) % 4]), at6(c, o), mid6(c, n, o)]]
  }))),
}

// ---------- 7. Dribbling and turns: 1v1 across an imaginary line, reach zone A or B ----------
const N7: N = {
  0: ["Ko'k to'p bilan, qizil to'psiz; ular orasida xayoliy chiziq. Ko'k chapga fint qiladi, qizil ham chapga suriladi.", 'Синий с мячом, красный без мяча; между ними воображаемая линия. Синий делает финт влево, красный тоже смещается влево.'],
  1: ["Ko'k keskin o'ngga burilib tezlashadi. Qizil chiziqni kesib o'ta olmaydi, faqat yonma-yon yuguradi.", 'Синий резко поворачивает вправо и ускоряется. Красный не может пересечь линию, бежит только рядом.'],
  2: ["Ko'k to'pni qizildan oldin B zonasiga olib kirdi: 1 ball.", 'Синий завёл мяч в зону B раньше красного: 1 очко.'],
  3: ["Yangi urinish: ko'k o'rtaga qaytadi, qizil uning qarshisida turadi.", 'Новая попытка: синий возвращается в середину, красный стоит напротив.'],
  4: ["Endi ko'k o'ngga fint qiladi, qizil unga ishonib o'ngga ketadi.", 'Теперь синий делает финт вправо, красный верит и уходит вправо.'],
  5: ["Ko'k yo'nalish va sur'atni o'zgartirib A zonasiga kiradi.", 'Синий меняет направление и темп и заходит в зону A.'],
}
const fg7: BookScene = {
  ...K, steps: 4, notes: N7, noteOnly: all(N7),
  field: [['area', 62, 26, 76, 76], ['line', 62, 64, 138, 64, true],
    ['cones', 'y', [66, 58, 76, 58, 66, 70, 76, 70, 124, 58, 134, 58, 124, 70, 134, 70, 88, 10, 112, 10, 88, 26, 112, 26]],
    T(71, 64, 'A'), T(129, 64, 'B'), T(100, 18, 'C'), T(100, 108, '10 m')],
  players: [
    P('r', 'r', [[100, 56], [88, 56], [104, 56], [118, 56]], '1'),
    B('b', 'b', [[100, 73], [88, 73], [[96, 76], [110, 74]], [128, 68]], '1'),
  ],
}
const more7: More = {
  n: 3,
  p: { b: [[100, 73], [112, 73], [[104, 76], [72, 68]]], r: [[100, 56], [112, 56], [86, 56]] },
}

// ---------- 8. Dribbling 4: three groups of three, pass in, dribble through the defended square, pass out ----------
const N8: N = {
  0: ["Har guruhda A kvadratlar orasidagi B ga pas beradi. Ko'k va qizil guruhlar bir vaqtda boshlaydi.", 'В каждой группе A отдаёт B, стоящему между квадратами. Синие и красные начинают одновременно.'],
  1: ["B to'pni ichki kvadrat orqali olib o'tadi, sariq himoyachilar to'pni tortib olishga harakat qiladi.", 'B проводит мяч через внутренний квадрат, жёлтые защитники пытаются отобрать мяч.'],
  2: ["B kvadrat tashqarisidagi C ga pas beradi va maydondan chiqadi. A ichkariga kirib keyingi pasga tayyorlanadi.", 'B отдаёт C за пределами квадрата и уходит с поля. A заходит внутрь и готовится к следующему пасу.'],
  3: ["C to'pni A ga beradi: endi A mashqni davom ettiradi.", 'C отдаёт мяч A: теперь упражнение продолжает A.'],
  4: ["Sariq guruh ham boshlaydi: A B ga pas beradi.", 'Начинает и жёлтая группа: A отдаёт B.'],
  5: ["B himoyachilar orasidan o'tadi. Tana holati va tezlikni o'zgartirish yordam beradi.", 'B проходит между защитниками. Помогают положение тела и смена скорости.'],
  6: ["B C ga pas berib chiqadi. Himoyachilarni muntazam almashtirib turing.", 'B отдаёт C и уходит. Защитников регулярно меняйте.'],
}
const fg8: BookScene = {
  ...K, steps: 5, notes: N8, noteOnly: all(N8),
  field: [['area', 60, 15, 80, 80], ['area', 87, 42, 26, 26], T(100, 106, '25 m'), T(100, 74, '8 m')],
  players: [
    P('bA', 'b', [[82, 7], [82, 7], [78, 14], [74, 26], [76, 38]], 'A'),
    P('bB', 'b', [[70, 32], [74, 38], [[92, 52], [106, 62], [118, 72]], [[126, 90], [132, 103]], [132, 103]], 'B'),
    P('bC', 'b', [[148, 64], [148, 64], [148, 66], [148, 70], [146, 62]], 'C'),
    P('rA', 'r', [[118, 7], [118, 7], [122, 14], [126, 24], [124, 32]], 'A'),
    P('rB', 'r', [[130, 34], [126, 38], [[110, 48], [96, 62], [82, 74]], [[72, 88], [56, 100]], [56, 100]], 'B'),
    P('rC', 'r', [[100, 103], [100, 103], [100, 103], [104, 102], [106, 101]], 'C'),
    P('oA', 'o', [[52, 56]], 'A'),
    P('oB', 'o', [[72, 82]], 'B'),
    P('oC', 'o', [[148, 8]], 'C'),
    P('y1', 'y', [[94, 52], [96, 50], [98, 58], [94, 54], [94, 52]]),
    P('y2', 'y', [[107, 58], [104, 54], [100, 52], [106, 56], [108, 58]]),
  ],
  balls: [['bA', 'bB', 'bB', 'bC', 'bA'], ['rA', 'rB', 'rB', 'rC', 'rA'], ['oA', 'oA', 'oA', 'oA', 'oA']],
}
const more8: More = {
  n: 3,
  p: {
    oB: [[76, 74], [[92, 62], [106, 50], [118, 36]], [[128, 24], [158, 30]]],
    oA: [[56, 56], [64, 58], [70, 72]],
    oC: [[148, 8], [148, 10], [150, 16]],
    y1: [[96, 60], [104, 52], [98, 52]],
    y2: [[100, 62], [108, 48], [106, 56]],
    bA: [[78, 30], [80, 26], [76, 22]],
    rA: [[124, 30], [120, 24], [122, 20]],
  },
  b: [['bA', 'bA', 'bA'], ['rA', 'rA', 'rA'], ['oB', 'oB', 'oC']],
}

// ---------- 9. Dribble or pass: 7v7 in 40×40, score by passing to T in a zone or dribbling into a zone ----------
const C9: Record<string, Pt> = { c1: [87.5, 40], c2: [129, 58], c3: [72.5, 83] }
const N9: N = {
  0: ["Darvozabon o'yinni boshlaydi va to'pni ko'k jamoaga beradi.", 'Вратарь начинает игру и отдаёт мяч синим.'],
  1: ["Ko'k nishon zonasidagi T ga pas beradi: 1 ball. T pasni olish uchun zonadan biroz chiqdi.", 'Синий отдаёт T в зоне-мишени: 1 очко. T чуть вышел из зоны навстречу.'],
  2: ["T to'pni o'sha jamoaga qaytaradi: ochilgan ko'k o'yinchiga.", 'T возвращает мяч той же команде: открывшемуся синему.'],
  3: ["Ko'k bo'sh qolgan nishon zonasini ko'radi va to'pni olib kiradi: yana 1 ball.", 'Синий видит свободную зону-мишень и заводит туда мяч: ещё 1 очко.'],
  4: ["O'yin davom etadi: ko'k chapdagi sherigiga uzatadi, qizillar bosadi.", 'Игра продолжается: синий отдаёт партнёру слева, красные прессингуют.'],
  5: ["Ikkinchi T zonadan chiqib ochiladi va pasni oladi. 10 ball = 1 gol.", 'Второй T выходит из зоны, открывается и получает пас. 10 очков = 1 гол.'],
}
const fg9: BookScene = {
  ...K, steps: 5, notes: N9, noteOnly: all(N9),
  field: [['area', 50, 5, 100, 100], ['circle', C9.c1[0], C9.c1[1], 8], ['circle', C9.c2[0], C9.c2[1], 8], ['circle', C9.c3[0], C9.c3[1], 8], T(100, 108, '40 m')],
  players: [
    P('gk', 'k', [[159, 50], [159, 46], [158, 44], [158, 46], [158, 48]]),
    P('t1', 'y', [C9.c1], 'T'),
    P('t2', 'y', [C9.c2, [133, 55], [131, 58], [129, 58], [129, 58]], 'T'),
    P('b1', 'b', [[108, 16], [110, 18], [114, 26], [112, 30], [104, 32]]),
    P('b2', 'b', [[146, 14], [144, 16], [146, 20], [144, 24], [140, 24]]),
    P('b3', 'b', [[70, 28], [72, 26], [74, 30], [72, 34], [64, 40]]),
    P('b4', 'b', [[143, 34], [140, 37], [140, 42], [136, 46], [134, 44]]),
    P('b5', 'b', [[61, 74], [62, 72], [62, 68], [60, 64], [62, 66]]),
    P('b6', 'b', [[102, 74], [102, 74], [97, 77], [96, 78], [[86, 80], [76, 84]]]),
    P('b7', 'b', [[113, 96], [113, 95], [110, 92], [104, 94], [100, 94]]),
    P('r1', 'r', [[66, 14], [68, 16], [70, 18], [72, 20], [70, 24]]),
    P('r2', 'r', [[128, 20], [134, 26], [132, 32], [128, 34], [124, 30]]),
    P('r3', 'r', [[101, 52], [108, 52], [114, 56], [108, 64], [98, 66]]),
    P('r4', 'r', [[119, 80], [118, 76], [116, 72], [108, 80], [96, 82]]),
    P('r5', 'r', [[145, 96], [142, 90], [140, 82], [132, 80], [124, 84]]),
    P('r6', 'r', [[62, 99], [64, 97], [66, 95], [70, 98], [72, 100]]),
    P('r7', 'r', [[95, 26], [98, 28], [100, 32], [96, 38], [90, 30]]),
  ],
  balls: [['gk', 'b4', 't2', 'b6', 'b6']],
}
const more9: More = {
  n: 2,
  p: {
    b6: [[76, 78], [78, 74]], b5: [[60, 60], [62, 56]], t1: [[82, 48], [86, 42]],
    r6: [[68, 92], [66, 82]], r4: [[86, 80], [82, 76]], r3: [[90, 58], [84, 54]], r1: [[72, 30], [74, 36]],
  },
  b: [['b5', 't1']],
}

// ---------- 10. Passing: 5v1 in the inner square, two targets outside ----------
const N10: N = {
  0: ["Ichki kvadratda 5×1. Ko'k 2 ko'k 4 ga uzatadi, qizil himoyachi to'p tomonga suriladi.", 'Во внутреннем квадрате 5×1. Синий 2 отдаёт синему 4, красный защитник смещается к мячу.'],
  1: ["Ko'k 4 pastdagi T ga aniq pas beradi: nishonga yetdi.", 'Синий 4 точно отдаёт нижнему T: пас дошёл до мишени.'],
  2: ["T to'pni qaytaradi. Endi to'pni kvadrat orqali qarama-qarshi T ga o'tkazish kerak.", 'T возвращает мяч. Теперь мяч надо провести через квадрат к противоположному T.'],
  3: ["Ko'k 5 burilib qabul qiladi va ochilgan ko'k 3 ga uzatadi.", 'Синий 5 принимает с разворотом и отдаёт открывшемуся синему 3.'],
  4: ["Ko'k 3 himoyachi yonidan yuqoridagi T ga pas beradi: vazifa bajarildi.", 'Синий 3 мимо защитника отдаёт верхнему T: задача выполнена.'],
  5: ["Yuqoridagi T to'pni qaytaradi va o'yin boshqa tomonga davom etadi.", 'Верхний T возвращает мяч, игра продолжается в другую сторону.'],
  6: ["Bosim kuchli bo'lsa, to'pni tashqi xavfsiz zonaga chiqarish mumkin.", 'При сильном давлении мяч можно вынести во внешнюю безопасную зону.'],
}
const fg10: BookScene = {
  ...K, steps: 6, notes: N10, noteOnly: all(N10),
  field: [['area', 50, 5, 100, 100], ['area', 60, 15, 80, 80, 'cy'], T(100, 108, '15 m'), T(146, 20, '12 m')],
  players: [
    P('tt', 'y', [[100, 10]], 'T'),
    P('tb', 'y', [[100, 100]], 'T'),
    P('b1', 'b', [[116, 28], [108, 30], [104, 32], [108, 28], [112, 30], [116, 34]], '1'),
    P('b2', 'b', [[87, 33], [84, 30], [80, 36], [84, 40], [86, 40], [88, 34]], '2'),
    P('b3', 'b', [[123, 57], [124, 56], [126, 58], [128, 60], [126, 52], [124, 50]], '3'),
    P('b4', 'b', [[84, 64], [80, 72], [78, 74], [80, 70], [84, 64], [86, 62]], '4'),
    P('b5', 'b', [[115, 77], [117, 79], [120, 84], [118, 84], [116, 80], [114, 74]], '5'),
    P('r', 'r', [[103, 52], [94, 60], [96, 70], [106, 72], [112, 62], [110, 54]]),
  ],
  balls: [['b2', 'b4', 'tb', 'b5', 'b3', 'tt']],
}
const more10: More = {
  n: 2,
  p: { b1: [[108, 26], [104, 30]], b2: [[84, 36], [80, 40]], r: [[106, 34], [94, 38]] },
  b: [['b1', 'b2']],
}

// ---------- 11. Receiving and passing: 4v2 in each half, pass to the far target ----------
const N11: N = {
  0: ["Har yarimda 4×2. Chapda ko'k hujumchilar, o'ngda qizillar to'pni o'z yarmida saqlaydi.", 'В каждой половине 4×2. Слева синие атакующие, справа красные держат мяч в своей половине.'],
  1: ["Imkon ochildi: ko'k uzoq tomondagi T ga, qizil esa chapdagi T ga himoyani yoruvchi yerdan pas beradi.", 'Появилась возможность: синий отдаёт дальнему T, красный левому T низом, разрезая оборону.'],
  2: ["T lar to'pni o'z hujumchilariga qaytaradi, mashq to'xtamaydi.", 'T возвращают мяч своим атакующим, упражнение не останавливается.'],
  3: ["Hujumchilar yana to'pni saqlaydi: yaqin yordam (4×2) va kenglik.", 'Атакующие снова держат мяч: близкая поддержка (4×2) и ширина.'],
  4: ["Himoyachilar pas yo'lini yopishga harakat qiladi, hujumchilar sabr bilan keyingi imkonni kutadi.", 'Защитники закрывают линии передач, атакующие терпеливо ждут следующего момента.'],
}
const fg11: BookScene = {
  ...K, steps: 4, notes: N11, noteOnly: all(N11),
  field: [['area', 20, 15, 160, 80], ['line', 100, 15, 100, 95, true], T(100, 104, '20 m')],
  players: [
    P('tl', 'y', [[13, 55]], 'T'),
    P('tr', 'y', [[187, 55]], 'T'),
    P('bl1', 'b', [[53, 37], [56, 34], [60, 32], [58, 34]]),
    P('bl2', 'b', [[88, 48], [88, 42], [86, 40], [82, 44]]),
    P('bl3', 'b', [[47, 76], [44, 72], [48, 70], [52, 72]]),
    P('bl4', 'b', [[80, 79], [82, 80], [80, 82], [76, 80]]),
    P('rd1', 'r', [[72, 52], [80, 46], [76, 54], [72, 66]]),
    P('rd2', 'r', [[62, 62], [66, 54], [64, 60], [66, 70]]),
    P('ra1', 'r', [[114, 35], [116, 32], [118, 30], [122, 34]]),
    P('ra2', 'r', [[137, 40], [140, 36], [142, 36], [144, 40]]),
    P('ra3', 'r', [[153, 74], [156, 72], [152, 70], [150, 72]]),
    P('ra4', 'r', [[116, 82], [114, 84], [116, 80], [118, 82]]),
    P('bd1', 'b', [[131, 59], [124, 70], [126, 56], [122, 42]]),
    P('bd2', 'b', [[144, 67], [136, 76], [134, 62], [132, 46]]),
  ],
  balls: [['bl1', 'bl2', 'tr', 'bl4'], ['ra3', 'ra4', 'tl', 'ra1']],
}
const more11: More = {
  n: 2,
  p: {
    bl4: [[74, 82], [72, 84]], bl3: [[50, 66], [52, 62]], bl1: [[58, 36], [62, 40]], bl2: [[84, 50], [88, 54]],
    rd1: [[70, 72], [62, 64]], rd2: [[62, 76], [58, 68]],
    ra1: [[122, 34], [124, 32]], ra2: [[146, 42], [148, 46]], ra4: [[120, 78], [122, 74]],
    bd1: [[128, 38], [140, 44]], bd2: [[134, 48], [136, 58]],
  },
  b: [['bl4', 'bl3'], ['ra1', 'ra2']],
}

// ---------- 12. Receiving, passing and finding space: 2v2 inside, four targets on the sides ----------
const N12: N = {
  0: ["Ko'k 2 himoyachidan qutulib bo'sh kichik kvadratga chiqadi va yuqoridagi T dan pas oladi.", 'Синий 2 уходит от защитника в свободный малый квадрат и получает пас от верхнего T.'],
  1: ["Qizil shu kvadratga ulgurmadi: 1 ball. Ko'k 2 to'pni chapdagi T ga beradi. Ko'k 1 o'ng yuqoriga burilib chiqadi.", 'Красный не успел в этот квадрат: 1 очко. Синий 2 отдаёт мяч левому T. Синий 1 с разворотом уходит вправо вверх.'],
  2: ["O'ngdagi T ko'k 1 ga pas beradi. Qizil 1 orqada qoldi, kvadrat bo'sh: yana 1 ball.", 'Правый T отдаёт синему 1. Красный 1 отстал, квадрат свободен: ещё 1 очко.'],
  3: ["Ko'k 1 to'pni bo'sh turgan yuqoridagi T ga uzatadi.", 'Синий 1 отдаёт мяч свободному верхнему T.'],
  4: ["Ko'k 2 pastki o'ng kvadratga keskin chiqadi, himoyachi ortda qoladi.", 'Синий 2 резко уходит в правый нижний квадрат, защитник отстаёт.'],
  5: ["Pastdagi T ko'k 2 ga beradi, u o'ngdagi T ga uzatadi. 5 ball to'plangach, rollar almashadi.", 'Нижний T отдаёт синему 2, тот отдаёт правому T. После 5 очков роли меняются.'],
}
const fg12: BookScene = {
  ...K, steps: 5, notes: N12, noteOnly: all(N12),
  field: [['area', 50, 5, 100, 100], ['line', 100, 5, 100, 105, true], ['line', 50, 55, 150, 55, true], ['cones', 'y', [100, 5, 100, 105, 50, 55, 150, 55]], T(100, 109, '20 m')],
  players: [
    P('tt', 'y', [[100, 11]], 'T'),
    P('tb', 'y', [[100, 99]], 'T'),
    P('tl', 'y', [[56, 55]], 'T'),
    P('tr', 'y', [[144, 55]], 'T'),
    P('b1', 'b', [[110, 42], [112, 44], [[118, 34], [128, 30]], [128, 30], [124, 34]], '1'),
    P('b2', 'b', [[90, 46], [78, 30], [76, 32], [80, 44], [80, 50]], '2'),
    P('r1', 'r', [[110, 60], [112, 56], [108, 50], [106, 62], [110, 66]], '1'),
    P('r2', 'r', [[90, 64], [86, 42], [84, 44], [86, 54], [88, 60]], '2'),
  ],
  balls: [['tt', 'b2', 'tl', 'tl', 'tl'], ['tr', 'tr', 'tr', 'b1', 'tt'], ['tb', 'tb', 'tb', 'tb', 'tb']],
}
const more12: More = {
  n: 2,
  p: { b2: [[[94, 70], [124, 80]], [122, 78]], r2: [[94, 66], [104, 68]], b1: [[118, 36], [112, 40]] },
  b: [[], [], ['b2', 'tr']],
}

// ---------- 13. Attack, dribbling and passing 1: 3v1+GK at either end, four corner goals ----------
const N13: N = {
  0: ["Uch hujumchi xavfsiz zonada. Ko'k 2 ko'k 1 ga beradi, u pastki yakunlash zonasiga kiradi.", 'Трое атакующих в безопасной зоне. Синий 2 отдаёт синему 1, тот заходит в нижнюю зону завершения.'],
  1: ["Ko'k 1 to'p bilan himoyachini o'ziga tortadi, ko'k 3 kenglikdan foydalanib o'ngga yuguradi.", 'Синий 1 с мячом притягивает защитника, синий 3 использует ширину и бежит вправо.'],
  2: ["Himoyachi ko'k 1 ga yopishdi: ko'k 1 bo'sh qolgan ko'k 3 ga uzatadi.", 'Защитник прилип к синему 1: синий 1 отдаёт свободному синему 3.'],
  3: ["Ko'k 3 o'ng burchakdagi kichik darvozaga gol uradi.", 'Синий 3 забивает в маленькие ворота в правом углу.'],
  4: ["Darvozabon to'pni olib, pastki himoyachiga beradi. Hujumchilar xavfsiz zonaga qaytadi.", 'Вратарь забирает мяч и отдаёт нижнему защитнику. Атакующие возвращаются в безопасную зону.'],
  5: ["Himoyachi to'pni qarama-qarshi yarimdagi himoyachiga o'tkazadi.", 'Защитник переводит мяч защитнику в противоположной половине.'],
  6: ["Yuqoridagi himoyachi burilib, kichik darvozaga gol urishga harakat qiladi.", 'Верхний защитник разворачивается и пытается забить в маленькие ворота.'],
}
const fg13: BookScene = {
  ...K, steps: 5, notes: N13, noteOnly: all(N13),
  field: [['area', 67, 5, 66, 100], ['line', 67, 45, 133, 45, true], ['line', 67, 65, 133, 65, true],
    ['mini', 78, 5, 'd'], ['mini', 122, 5, 'd'], ['mini', 78, 105, 'u'], ['mini', 122, 105, 'u'], T(143, 55, '3 m'), T(55, 55, '15 m')],
  players: [
    P('kt', 'k', [[100, 12]]),
    P('kb', 'k', [[100, 98], [98, 98], [92, 98], [108, 99], [116, 100]]),
    P('rt', 'r', [[100, 30], [100, 32], [98, 34], [100, 34], [100, 34]]),
    P('rb', 'r', [[100, 80], [94, 76], [84, 82], [100, 86], [108, 88]]),
    P('b1', 'b', [[82, 55], [80, 68], [76, 82], [78, 82], [80, 80]], '1'),
    P('b2', 'b', [[100, 55], [100, 58], [98, 64], [100, 66], [100, 66]], '2'),
    P('b3', 'b', [[118, 55], [118, 60], [122, 80], [120, 82], [120, 90]], '3'),
  ],
  balls: [['b2', 'b1', 'b1', 'b3', [122, 106, 1]]],
}
const more13: More = {
  n: 3,
  p: {
    b1: [[84, 56], [84, 56], [84, 54]], b2: [[100, 54], [100, 54], [100, 54]], b3: [[116, 58], [116, 58], [116, 56]],
    kb: [[116, 99], [100, 98], [100, 98]], rb: [[106, 86], [102, 84], [100, 84]],
    rt: [[100, 30], [98, 36], [90, 20]], kt: [[100, 12], [100, 12], [88, 10]],
  },
  b: [['kb', 'rb', 'rt', [79, 4, 1]]],
}

export const FG_A: Record<string, BookScene> = {
  'fg-2': fg2, 'fg-3': fg3, 'fg-4': fg4, 'fg-5': fg5, 'fg-6': fg6, 'fg-7': fg7,
  'fg-8': fg8, 'fg-9': fg9, 'fg-10': fg10, 'fg-11': fg11, 'fg-12': fg12, 'fg-13': fg13,
}
export const MORE_FG_A: Record<string, More> = {
  'fg-2': more2, 'fg-3': more3, 'fg-4': more4, 'fg-5': more5, 'fg-6': more6, 'fg-7': more7,
  'fg-8': more8, 'fg-9': more9, 'fg-10': more10, 'fg-11': more11, 'fg-12': more12, 'fg-13': more13,
}
