import type { BookScene, Item, Player, Pt, Team } from './scene'
import { RFS69_A } from './rfs69a'

/**
 * RFS "Programme for players aged 6–9" – stage «Ball + Goal + Opponent» (8 years):
 * 1×1 games, dribbling with feints, winning the ball, shooting.
 * Drawn from the book's organisation text (field size, start positions, movement).
 */
const P = (id: string, t: Team, p: (Pt | Pt[])[], l?: string): Player => ({ id, t, p, l })
const Q = (id: string, t: Team, at: Pt): Player => ({ id, t, p: [at], quiet: true })
/** 12–15 × 8–10 m field with 1 m zones on both end lines */
const LINE_FIELD: Item[] = [['area', 56, 30, 88, 50, 'c'], ['zone', 56, 30, 5, 50], ['zone', 139, 30, 5, 50]]
const QUEUES: Player[] = [Q('r2', 'r', [48, 46]), Q('r3', 'r', [48, 58]), Q('w2', 'w', [152, 46]), Q('w3', 'w', [152, 58])]

// FIFA 11+ running block – pairs jog along two lines of 6 cones, with hip rotations at each cone pair, and jog back
const fifa11: BookScene = {
  steps: 4, speed: 1.4,
  notes: {
    0: ["Birinchi juftlik o'z konuslar qatori bo'ylab yugura boshlaydi", 'Первая пара начинает бег вдоль своей линии конусов'],
    1: ["Juftlik konuslar orasida mashqni bajarib yuguradi. Ular ikkinchi konusdan o'tgach, keyingi juftlik boshlaydi", 'Пара выполняет упражнение вдоль конусов. Когда она прошла второй конус, стартует следующая пара'],
    2: ["Oxirgi konusda burilib, chetdan yengil yugurib boshlang'ich joyga qaytadi", 'У последнего конуса разворачиваются и лёгким бегом возвращаются по краю на старт'],
    3: ["Ikkinchi juftlik oxirgi konusgacha yuguradi, birinchi juftlik boshlang'ich joyga turadi", 'Вторая пара добегает до последнего конуса, первая встаёт на старт'],
    4: ["Ikkinchi juftlik qaytadi, birinchi juftlik mashqni ikkinchi marta bajaradi", 'Вторая пара возвращается, первая выполняет упражнение второй раз'],
  },
  noteOnly: [0, 1, 2, 3, 4],
  field: [['cones', 'o', [40, 44, 64, 44, 88, 44, 112, 44, 136, 44, 160, 44, 40, 66, 64, 66, 88, 66, 112, 66, 136, 66, 160, 66]]],
  players: [
    P('a', 'r', [[32, 40], [[52, 40], [64, 40]], [[100, 40], [160, 40]], [[172, 30], [100, 24], [30, 28]]]),
    P('b', 'w', [[32, 70], [[52, 70], [64, 70]], [[100, 70], [160, 70]], [[172, 80], [100, 86], [30, 82]]]),
    { ...P('c', 'r', [[22, 40], [22, 40], [40, 40], [[64, 40], [100, 40]]]), quiet: true },
    { ...P('d', 'w', [[22, 70], [22, 70], [40, 70], [[64, 70], [100, 70]]]), quiet: true },
  ],
}

// 1×1 take the line – attacker facing: both start on the end lines; beat the defender with a feint and stop the ball in the zone
const face: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil A to'p bilan oq D tomonga yuradi, D o'z chizig'idan unga qarshi chiqadi", 'Красный A с мячом идёт на белого D, D выходит ему навстречу со своей линии'],
    1: ["A finta qiladi va himoyachini aldab o'tadi", 'A делает финт и обыгрывает защитника'],
    2: ["A to'pni D ning chiziq zonasida to'xtatdi: gol. D to'pni olsa, A ning chizig'iga hujum qilardi", 'A остановил мяч в зоне на линии D: гол. Если бы D отобрал мяч, он атаковал бы линию A'],
    3: ["A va D joy almashib navbatga turadi. Keyingi juftlik chiqadi", 'A и D меняются сторонами и встают в очередь. Выходит следующая пара'],
    4: ["Qizil to'p bilan hujum qiladi, oq qarshi chiqadi", 'Красный атакует с мячом, белый выходит навстречу'],
    5: ["Qizil finta bilan oqni aldab o'tadi", 'Красный финтом обыгрывает белого'],
    6: ["Qizil chiziq zonasini egalladi: gol", 'Красный взял зону на линии: гол'],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: LINE_FIELD,
  players: [
    P('a', 'r', [[62, 55], [[76, 54], [90, 55]], [[98, 48], [100, 46], [112, 68]], [[126, 70], [141, 66]]], 'A'),
    P('d', 'w', [[136, 55], [112, 54], [106, 50], [116, 64]], 'D'),
    ...QUEUES,
  ],
  balls: [['a', 'a', 'a', 'a']],
}

// 1×1 take the line – attacker side-on: starts on the side line in the middle and dribbles across with the foot away from the defender
const side: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil A yon chiziqdan to'p bilan maydon bo'ylab yuradi, to'pni himoyachidan uzoqroq oyog'ida olib boradi. Oq D o'z chizig'idan chiqadi", 'Красный A ведёт мяч поперёк поля от боковой линии дальней от защитника ногой. Белый D выходит со своей линии'],
    1: ["Maydon o'rtasida yakkama-yakka: A finta qiladi", 'В центре поля единоборство: A делает финт'],
    2: ["A himoyachini aldab o'tib, uning chiziq zonasini egalladi: gol", 'A обыграл защитника и взял зону на его линии: гол'],
    3: ["A va D joy almashadi. Keyingi qizil yon chiziqdan to'p bilan chiqadi", 'A и D меняются местами. Следующий красный выходит с мячом от боковой линии'],
    4: ["Oq himoyachi o'z chizig'idan qarshi chiqadi", 'Белый защитник выходит со своей линии'],
    5: ["Qizil finta bilan o'tadi", 'Красный проходит финтом'],
    6: ["Qizil chiziq zonasini egalladi: gol", 'Красный взял зону на линии: гол'],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: LINE_FIELD,
  players: [
    P('a', 'r', [[100, 84], [[100, 72], [102, 62]], [[98, 54], [104, 50], [116, 42]], [[130, 40], [141, 42]]], 'A'),
    P('d', 'w', [[136, 55], [118, 58], [108, 54], [122, 50]], 'D'),
    Q('r2', 'r', [92, 90]), Q('r3', 'r', [108, 90]), Q('w2', 'w', [152, 46]), Q('w3', 'w', [152, 58]),
  ],
  balls: [['a', 'a', 'a', 'a']],
}

// 1×1 take the line – attacker with back to the defender: both start in the middle; turn with a feint and go
const back: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["A va D maydon o'rtasida. Qizil A himoyachiga orqa bilan turib to'pni olib boradi", 'A и D в центре поля. Красный A стоит спиной к защитнику и ведёт мяч'],
    1: ["A finta bilan buriladi va D yonidan o'tib ketadi", 'A финтом разворачивается и уходит от D'],
    2: ["A D ning chiziq zonasini egalladi: gol", 'A взял зону на линии D: гол'],
    3: ["Juftlik almashadi: keyingi qizil o'rtada orqa bilan turadi, oq uning orqasida", 'Смена пары: следующий красный в центре спиной, белый за ним'],
    4: ["Qizil finta bilan buriladi", 'Красный финтом разворачивается'],
    5: ["Qizil himoyachidan uzoqlashadi", 'Красный уходит от защитника'],
    6: ["Qizil chiziq zonasini egalladi: gol", 'Красный взял зону на линии: гол'],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: LINE_FIELD,
  players: [
    P('a', 'r', [[96, 55], [[92, 58], [94, 62]], [[104, 70], [116, 70]], [[130, 66], [141, 62]]], 'A'),
    P('d', 'w', [[106, 55], [104, 58], [108, 62], [118, 62]], 'D'),
    ...QUEUES,
  ],
  balls: [['a', 'a', 'a', 'a']],
}

// 1×1 into 2 small goals (1–2 m wide) – the defender steps out to the middle for the duel; if they win the ball they score in the attacker's goal
const small: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil A to'p bilan hujumga chiqadi, oq D maydon o'rtasiga chiqib qarshi turadi", 'Красный A с мячом идёт в атаку, белый D выходит в центр навстречу'],
    1: ["A finta bilan D ni aldab o'tadi", 'A финтом обыгрывает D'],
    2: ["A kichik darvozaga gol uradi. D to'pni olsa, A ning darvozasiga hujum qilardi", 'A забивает в малые ворота. Если бы D отобрал мяч, он атаковал бы ворота A'],
    3: ["O'yinchilar qarama-qarshi tomonga o'tadi. Keyingi qizil to'p bilan chiqadi", 'Игроки переходят на противоположную сторону. Следующий красный выходит с мячом'],
    4: ["Oq himoyachi qarshi chiqadi", 'Белый защитник выходит навстречу'],
    5: ["Qizil finta bilan o'tadi", 'Красный проходит финтом'],
    6: ["Qizil darvozaga yaqinlashadi", 'Красный подходит к воротам'],
    7: ["Kichik darvozaga gol", 'Гол в малые ворота'],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6, 7],
  field: [['area', 56, 30, 88, 50, 'c'], ['mini', 56, 55, 'r', 9], ['mini', 144, 55, 'l', 9]],
  players: [
    P('a', 'r', [[62, 55], [[76, 56], [90, 54]], [[98, 46], [110, 40]], [122, 46]], 'A'),
    P('d', 'w', [[138, 55], [112, 55], [106, 50], [116, 52]], 'D'),
    Q('r2', 'r', [48, 44]), Q('w2', 'w', [152, 44]), Q('w3', 'w', [152, 66]),
  ],
  balls: [['a', 'a', 'a', [144, 55, 1]]],
}

// 1×1 with different tasks – the attacker tries to take the zone on the defender's line; here the defender wins the ball and scores in the attacker's small goal
const tasks: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil A oq D ning chiziq zonasiga hujum qiladi, D qarshi chiqadi", 'Красный A атакует зону на линии белого D, D выходит навстречу'],
    1: ["D to'pni olib qo'yadi", 'D отбирает мяч'],
    2: ["D A ning kichik darvozasiga gol uradi", 'D забивает в малые ворота A'],
    3: ["Endi rollar almashadi: D yangi to'p bilan hujumchi, A himoyachi", 'Теперь роли меняются: D с новым мячом атакует, A защищается'],
    4: ["A qarshi chiqadi, D finta qiladi", 'A выходит навстречу, D делает финт'],
    5: ["D himoyachini aldab o'tadi", 'D обыгрывает защитника'],
    6: ["D chiziq zonasini egalladi: gol", 'D взял зону на линии: гол'],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: [['area', 60, 30, 80, 50, 'c'], ['mini', 60, 55, 'r', 9], ['zone', 135, 30, 5, 50]],
  players: [
    P('a', 'r', [[66, 55], [[80, 54], [92, 56]], [[104, 64], [108, 66]], [108, 66]], 'A'),
    P('d', 'w', [[132, 55], [114, 56], [108, 64], [[96, 62], [84, 58]]], 'D'),
    Q('r2', 'r', [52, 44]), Q('w2', 'w', [148, 48]), Q('w3', 'w', [148, 62]),
  ],
  balls: [['a', 'a', 'd', [60, 55, 1]]],
}

// 1 + GK × 1, defender facing – 25–30 × 15 m; attacker dribbles at speed from the line, the defender steps out from 16 m to block or win the ball
const gkFace: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Murabbiy signalidan so'ng qizil A kichik darvozalar chizig'idan to'p bilan tez yuradi, oq D 16 metrdan oldinga chiqadi", "По сигналу тренера красный A с мячом на скорости идёт от линии малых ворот, белый D выдвигается с 16 м"],
    1: ["D zarbani to'sishga yoki to'pni olishga urinadi, A finta bilan o'tadi", "D пытается заблокировать удар или отобрать мяч, A проходит финтом"],
    2: ["A darvozaga zarba beradi", "A бьёт по воротам"],
    3: ["Rollar almashadi. Navbatdagi qizil to'p bilan chiqadi, D yana o'z joyiga qaytadi", "Смена ролей. Следующий красный выходит с мячом, D возвращается на место"],
    4: ["Qizil darvozaga tez yuradi, D qarshi chiqadi", "Красный на скорости идёт к воротам, D выдвигается"],
    5: ["Qizil finta bilan D yonidan o'tadi", "Красный финтом обходит D"],
    6: ["Qizil darvozaga yaqinlashadi", "Красный подходит к воротам"],
    7: ["Zarba. D yoki darvozabon to'pni olsa, kichik darvozalarga hujum qiladi", "Удар. Если D или вратарь забирают мяч, они атакуют малые ворота"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6, 7],
  field: [['area', 30, 22, 140, 66], ['mini', 30, 40, 'r', 9], ['mini', 30, 72, 'r', 9], ['goal', 170, 55, 'l', 22]],
  players: [
    P('a', 'r', [[36, 55], [[56, 56], [78, 54]], [[96, 50], [110, 40]], [124, 40]], 'A'),
    P('d', 'w', [[96, 56], [98, 54], [102, 48], [118, 46]], 'D'),
    P('k', 'k', [[166, 55], [166, 55], [164, 50], [166, 47]]),
    Q('r2', 'r', [22, 50]), Q('r3', 'r', [22, 60]),
  ],
  balls: [['a', 'a', 'a', [170, 46, 1]]],
}

// 1 + GK × 1, defender from the side – pairs in 2 columns 20–25 m out; the attacker dribbles at full speed, the defender chases from 3–5 m
const gkSide: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Signal bilan qizil A darvozaga eng yuqori tezlikda to'p olib boradi, oq D 3–5 metr orqadan quvadi", "По сигналу красный A на максимальной скорости ведёт мяч к воротам, белый D догоняет с 3–5 м"],
    1: ["D yetib olib zarbani to'sishga urinadi", "D догоняет и пытается заблокировать удар"],
    2: ["A darvozaga zarba beradi", "A бьёт по воротам"],
    3: ["A va D rollarni almashib qatorga qaytadi. Keyingi juftlik chiqadi", "A и D меняются ролями и возвращаются в колонны. Выходит следующая пара"],
    4: ["Qizil tezlikda yuradi, oq orqadan quvadi", "Красный идёт на скорости, белый догоняет"],
    5: ["Oq yetib oldi, lekin qizil zarbaga ulguradi", "Белый догнал, но красный успевает ударить"],
    6: ["Darvozaga zarba", "Удар по воротам"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: [['area', 30, 22, 140, 66], ['mini', 30, 40, 'r', 9], ['mini', 30, 72, 'r', 9], ['goal', 170, 55, 'l', 22]],
  players: [
    P('a', 'r', [[66, 48], [[90, 50], [110, 50]], [[126, 50], [136, 52]], [140, 52]], 'A'),
    P('d', 'w', [[62, 64], [[84, 64], [104, 62]], [[120, 60], [130, 58]], [138, 58]], 'D'),
    P('k', 'k', [[166, 55], [166, 55], [162, 54], [165, 62]]),
    Q('r2', 'r', [56, 44]), Q('r3', 'r', [48, 44]), Q('w2', 'w', [54, 68]), Q('w3', 'w', [46, 68]),
  ],
  balls: [['a', 'a', 'a', [170, 64, 1]]],
}

// 1×1 into 2 small goals with 2 zones – nobody may enter the 3 m zone in front of either goal
const small2z: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil A to'p bilan hujum qiladi, oq D qarshi chiqadi. Darvozalar oldidagi 3 metrli zonaga hech kim kirmaydi", "Красный A атакует с мячом, белый D выходит навстречу. В 3-метровую зону перед воротами не заходит никто"],
    1: ["A finta bilan D ni aldab o'tadi", "A финтом обыгрывает D"],
    2: ["A zona tashqarisidan kichik darvozaga zarba beradi", "A бьёт в малые ворота из-за зоны"],
    3: ["Juftlik joy almashadi, keyingi qizil to'p bilan chiqadi", "Пара меняется сторонами, следующий красный выходит с мячом"],
    4: ["Oq qarshi chiqadi", "Белый выходит навстречу"],
    5: ["Qizil finta bilan o'tadi", "Красный проходит финтом"],
    6: ["Qizil zonaga kirmasdan zarbaga tayyorlanadi", "Красный готовит удар, не заходя в зону"],
    7: ["Zona tashqarisidan zarba: gol", "Удар из-за зоны: гол"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6, 7],
  field: [['area', 50, 30, 100, 50, 'c'], ['mini', 50, 55, 'r', 9], ['mini', 150, 55, 'l', 9], ['zone', 50, 30, 14, 50], ['zone', 136, 30, 14, 50]],
  players: [
    P('a', 'r', [[68, 55], [[82, 54], [94, 56]], [[104, 66], [114, 68]], [120, 64]], 'A'),
    P('d', 'w', [[132, 55], [114, 56], [108, 60], [118, 62]], 'D'),
    Q('r2', 'r', [42, 44]), Q('w2', 'w', [158, 44]), Q('w3', 'w', [158, 66]),
  ],
  balls: [['a', 'a', 'a', [150, 56, 1]]],
}

// 1×1 into 4 small goals with 2 zones – two small goals on each end line, 3 m no-go zones in front of them
const small4z: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil A to'p bilan hujum qiladi, oq D qarshi chiqadi. Har tomonda 2 tadan kichik darvoza, oldida 3 metrli zona", "Красный A атакует с мячом, белый D выходит навстречу. С каждой стороны 2 малых ворот, перед ними 3-метровая зона"],
    1: ["A finta bilan D ni aldab o'tadi va bo'sh darvozani tanlaydi", "A финтом обыгрывает D и выбирает свободные ворота"],
    2: ["A zona tashqarisidan zarba beradi", "A бьёт из-за зоны"],
    3: ["Juftlik joy almashadi, keyingi qizil to'p bilan chiqadi", "Пара меняется сторонами, следующий красный выходит с мячом"],
    4: ["Oq qarshi chiqadi, qizil boshqa darvozaga yo'naladi", "Белый выходит навстречу, красный уходит к другим воротам"],
    5: ["Qizil zonaga kirmasdan zarbaga tayyorlanadi", "Красный готовит удар, не заходя в зону"],
    6: ["Pastki darvozaga zarba: gol", "Удар в нижние ворота: гол"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: [['area', 50, 26, 100, 58], ['mini', 50, 38, 'r', 8], ['mini', 50, 72, 'r', 8], ['mini', 150, 38, 'l', 8], ['mini', 150, 72, 'l', 8], ['zone', 50, 26, 14, 58], ['zone', 136, 26, 14, 58]],
  players: [
    P('a', 'r', [[68, 55], [[82, 56], [96, 54]], [[104, 44], [114, 36]], [120, 38]], 'A'),
    P('d', 'w', [[132, 55], [114, 54], [108, 48], [118, 46]], 'D'),
    Q('r2', 'r', [42, 55]), Q('w2', 'w', [158, 55]),
  ],
  balls: [['a', 'a', 'a', [150, 38, 1]]],
}

// 1×1 + goalkeeper – 20–25 × 10–12 m; attacker from the small goal, defender in the middle, goalkeeper in a 5×2 m goal
const oneGk: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil A kichik darvozadan to'p bilan tez chiqadi, oq D maydon o'rtasidan qarshi chiqadi", "Красный A с мячом стартует от малых ворот, белый D выдвигается из центра"],
    1: ["A finta bilan D ni aldab o'tadi", "A финтом обыгрывает D"],
    2: ["A darvozabonga zarba beradi", "A бьёт по воротам с вратарём"],
    3: ["Rollar almashadi, keyingi qizil to'p bilan chiqadi", "Смена ролей, следующий красный выходит с мячом"],
    4: ["Oq qarshi chiqadi", "Белый выдвигается навстречу"],
    5: ["Qizil finta bilan o'tadi", "Красный проходит финтом"],
    6: ["Darvozaga zarba", "Удар по воротам"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: [['area', 40, 28, 122, 54], ['mini', 40, 55, 'r', 9], ['goal', 162, 55, 'l', 22]],
  players: [
    P('a', 'r', [[46, 55], [[64, 54], [84, 56]], [[96, 66], [110, 70]], [120, 66]], 'A'),
    P('d', 'w', [[100, 55], [96, 56], [100, 62], [112, 62]], 'D'),
    P('k', 'k', [[158, 55], [158, 55], [156, 60], [158, 64]]),
    Q('r2', 'r', [34, 44]), Q('w2', 'w', [100, 90]),
  ],
  balls: [['a', 'a', 'a', [162, 50, 1]]],
}

// 1×1 + 2 goalkeepers – two 5×2 m goals with keepers; attacker and defender start by their own goals
const twoGk: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Ikkala darvozada darvozabon. Qizil A o'z darvozasidan to'p bilan chiqadi, oq D qarshi yuradi", "В обоих воротах вратари. Красный A выходит с мячом от своих ворот, белый D идёт навстречу"],
    1: ["A finta bilan D ni aldab o'tadi", "A финтом обыгрывает D"],
    2: ["A darvozaga zarba beradi. D to'pni olsa, qarama-qarshi darvozaga hujum qilardi", "A бьёт по воротам. Если бы D отобрал мяч, он атаковал бы другие ворота"],
    3: ["Rollar almashadi, keyingi juftlik chiqadi", "Смена ролей, выходит следующая пара"],
    4: ["Oq qarshi chiqadi", "Белый идёт навстречу"],
    5: ["Qizil finta bilan o'tadi", "Красный проходит финтом"],
    6: ["Darvozaga zarba", "Удар по воротам"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6],
  field: [['area', 34, 28, 132, 54], ['goal', 34, 55, 'r', 22], ['goal', 166, 55, 'l', 22]],
  players: [
    P('k1', 'k', [[38, 55]]),
    P('a', 'r', [[50, 50], [[70, 50], [90, 52]], [[102, 42], [116, 38]], [124, 40]], 'A'),
    P('d', 'w', [[150, 60], [120, 56], [108, 48], [120, 46]], 'D'),
    P('k2', 'k', [[162, 55], [162, 55], [160, 50], [162, 46]]),
    Q('r2', 'r', [44, 40]), Q('w2', 'w', [156, 72]),
  ],
  balls: [['a', 'a', 'a', [166, 62, 1]]],
}

export const RFS69_B: Record<string, BookScene> = {
  'r69-26': fifa11, 'r69-27': face, 'r69-28': side, 'r69-29': back, 'r69-30': small, 'r69-31': tasks,
  'r69-35': gkFace, 'r69-36': gkSide, 'r69-37': small2z, 'r69-38': small4z, 'r69-39': RFS69_A['r69-24'], 'r69-40': oneGk, 'r69-41': twoGk,
}
