import type { BookScene, More } from './scene'
import { P, K, T, all, type N } from './fg-a'

/** The FA «The Future Game» 8–11, pages 14–25 of the Uzbek edition (see fg-a.ts). */

// ---------- 14. Keeping the ball: 4 outside v 2 inside, split the defenders ----------
const N14: N = {
  0: ["To'rt ko'k tomonlarda, ikki qizil ichkarida. Chapdagi ko'k ikki qizil orasidan o'ngdagi sherigiga yoruvchi pas beradi.", 'Четверо синих по сторонам, двое красных внутри. Левый синий отдаёт правому партнёру разрезающий пас между двумя красными.'],
  1: ["Qizillar to'p tomonga suriladi. O'ngdagi ko'k yuqoridagi sherigiga uzatadi.", 'Красные смещаются к мячу. Правый синий отдаёт верхнему партнёру.'],
  2: ["Qizillar orasida yana yo'lak ochildi: yuqoridagi ko'k pastdagisiga diagonal pas beradi.", 'Между красными снова открылся коридор: верхний синий отдаёт нижнему по диагонали.'],
  3: ["Pastdagi ko'k chapdagisiga beradi. Hamma paslar yerdan, kerakli kuch bilan.", 'Нижний синий отдаёт левому. Все передачи низом и с нужной силой.'],
  4: ["Ko'klar tomon bo'ylab siljib pas burchagini ochadi, aldamchi harakat bilan pas yo'nalishini yashiradi.", 'Синие смещаются вдоль стороны, открывая угол для паса, и прячут направление передачи обманным движением.'],
  5: ["Yana himoyachilar orasidan o'tgan pas. To'p oluvchi juftlikni tez-tez almashtiring.", 'Снова передача между защитниками. Пару отбирающих меняйте почаще.'],
}
const fg14: BookScene = {
  ...K, steps: 5, notes: N14, noteOnly: all(N14),
  field: [['area', 55, 12, 90, 88], T(100, 106, '10 m')],
  players: [
    P('bt', 'b', [[104, 5], [104, 5], [110, 5], [104, 5], [96, 5]], '1'),
    P('br', 'b', [[152, 46], [152, 50], [152, 44], [152, 40], [152, 46]], '2'),
    P('bb', 'b', [[80, 106], [80, 106], [86, 106], [82, 106], [90, 106]], '3'),
    P('bl', 'b', [[48, 72], [48, 72], [48, 66], [48, 62], [48, 58]], '4'),
    P('r1', 'r', [[113, 46], [124, 50], [118, 34], [108, 46], [96, 56]]),
    P('r2', 'r', [[84, 80], [100, 70], [110, 54], [96, 74], [80, 70]]),
  ],
  balls: [['bl', 'br', 'bt', 'bb', 'bl']],
}
const more14: More = {
  n: 2,
  p: { bt: [[100, 5], [104, 5]], br: [[152, 54], [152, 56]], r1: [[84, 44], [110, 40]], r2: [[72, 60], [96, 52]] },
  b: [['bt', 'br']],
}

// ---------- 15. 1v1 defending: 2v1 in one half, the defender's partner waits in the other ----------
const N15: N = {
  0: ["Pastki yarimda 2×1. Ko'k 1 to'p bilan himoyachiga boradi, ko'k 2 uning orqasiga yuguradi.", 'В нижней половине 2×1. Синий 1 с мячом идёт на защитника, синий 2 бежит ему за спину.'],
  1: ["Himoyachi ko'k 1 ga yaqinlashdi: ko'k 1 yugurish yo'liga pas beradi.", 'Защитник подошёл к синему 1: синий 1 отдаёт пас на ход.'],
  2: ["Ko'k 2 to'pni oxirgi chiziqda to'xtatadi: gol.", 'Синий 2 останавливает мяч на линии: гол.'],
  3: ["Yangi hujum. Ko'klar yana boshlaydi.", 'Новая атака. Синие начинают снова.'],
  4: ["Bu safar himoyachi pas yo'lini yopib, to'pni kesib oladi.", 'На этот раз защитник закрывает линию паса и перехватывает мяч.'],
  5: ["Himoyachi to'pni shunchaki chiqarib yubormaydi: qarama-qarshi yarimdagi sherigiga aniq pas beradi.", 'Защитник не просто выбивает мяч: он точно отдаёт партнёру в другой половине.'],
  6: ["Sherigi burilib qabul qiladi va to'pni qarama-qarshi oxirgi chiziqqa olib boradi.", 'Партнёр принимает с разворотом и доводит мяч до противоположной линии.'],
}
const fg15: BookScene = {
  ...K, steps: 4, notes: N15, noteOnly: all(N15),
  field: [['area', 79, 3, 42, 104], ['line', 79, 55, 121, 55, true], T(68, 55, '15 m'), T(100, 109, '6 m')],
  players: [
    P('r2', 'r', [[100, 28], [100, 30], [100, 32], [100, 32]], '2'),
    P('r1', 'r', [[100, 94], [95, 88], [106, 95], [108, 98]], '1'),
    P('b1', 'b', [[90, 70], [92, 82], [90, 84], [92, 82]], '1'),
    P('b2', 'b', [[112, 74], [114, 86], [114, 98], [114, 103]], '2'),
  ],
  balls: [['b1', 'b1', 'b2', 'b2']],
}
const more15: More = {
  n: 4,
  p: {
    b1: [[92, 70], [94, 76], [98, 70], [100, 62]],
    b2: [[110, 74], [112, 80], [106, 72], [104, 64]],
    r1: [[100, 94], [104, 82], [100, 80], [100, 84]],
    r2: [[100, 28], [100, 30], [100, 36], [[104, 24], [100, 6]]],
  },
  b: [[], ['b1', 'r1', 'r2', 'r2']],
}

// ---------- 16. Attack, passing and dribbling 2: 2v1 then 2v1 again in the next square ----------
const N16: N = {
  0: ["Birinchi kvadratda 2×1. Ko'k 1 ko'k 2 ga uzatadi va oldinga yuguradi.", 'В первом квадрате 2×1. Синий 1 отдаёт синему 2 и бежит вперёд.'],
  1: ["Himoyachi ko'k 2 ga chiqdi: ko'k 2 «devor» qilib to'pni ko'k 1 ga qaytaradi.", 'Защитник вышел на синего 2: синий 2 играет «стенку» и возвращает мяч синему 1.'],
  2: ["Ko'k 1 o'rta chiziqdan o'tadi. Birinchi himoyachi o'z kvadratidan chiqa olmaydi, ikkinchi himoyachi chiqib keladi.", 'Синий 1 проходит среднюю линию. Первый защитник не может выйти из своего квадрата, навстречу выходит второй.'],
  3: ["Ko'k 1 himoyachini o'ziga tortib, ko'k 2 ga pas beradi.", 'Синий 1 притягивает защитника и отдаёт синему 2.'],
  4: ["Ko'k 2 to'pni oxirgi chiziqqa olib borib to'xtatadi: gol.", 'Синий 2 доводит мяч до линии и останавливает: гол.'],
  5: ["Keyingi hujum: ko'k 1 yangi to'p bilan himoyachiga boradi.", 'Следующая атака: синий 1 с новым мячом идёт на защитника.'],
  6: ["Qizil 1 to'pni tortib oladi, qizil 2 yordamga oldinga yuguradi.", 'Красный 1 отбирает мяч, красный 2 бежит вперёд на помощь.'],
  7: ["Qizil 1 qizil 2 ga pas beradi: tez qarshi hujum.", 'Красный 1 отдаёт красному 2: быстрая контратака.'],
  8: ["Qizil 2 to'pni ko'klarning oxirgi chizig'iga olib boradi. Endi qizillar 2×1 da hujum qiladi.", 'Красный 2 доводит мяч до линии синих. Теперь красные атакуют 2×1.'],
}
const fg16: BookScene = {
  ...K, steps: 6, notes: N16, noteOnly: all(N16),
  field: [['area', 75, 5, 50, 100, 'my'], ['line', 75, 55, 125, 55, true], T(64, 55, '20 m'), T(100, 109, '10 m')],
  players: [
    P('r1', 'r', [[97, 59], [106, 66], [100, 62], [96, 60], [96, 60], [98, 60]], '1'),
    P('r2', 'r', [[100, 9], [100, 9], [100, 12], [96, 24], [104, 22], [108, 14]], '2'),
    P('b1', 'b', [[87, 90], [86, 70], [86, 64], [88, 42], [86, 34], [86, 30]], '1'),
    P('b2', 'b', [[112, 82], [112, 78], [114, 58], [116, 40], [114, 26], [116, 7]], '2'),
  ],
  balls: [['b1', 'b2', 'b1', 'b1', 'b2', 'b2']],
}
const more16: More = {
  n: 4,
  p: {
    b1: [[88, 88], [94, 70], [92, 66], [96, 84]],
    b2: [[112, 82], [112, 74], [108, 70], [110, 90]],
    r1: [[100, 59], [96, 64], [96, 66], [98, 80]],
    r2: [[100, 9], [104, 40], [106, 74], [[108, 90], [108, 104]]],
  },
  b: [[], ['b1', 'r1', 'r2', 'r2']],
}

// ---------- 17. Attack, passing and dribbling 3: 3v1 to goal, two defenders recover from the 5 m zone ----------
const N17: N = {
  0: ["Murabbiy ko'k 1 ga pas beradi. Uning birinchi teginishi bilan 5 metrli zonadagi ikki qizil himoyaga qaytadi.", 'Тренер отдаёт синему 1. С его первым касанием двое красных из 5-метровой зоны бегут назад.'],
  1: ["Ko'k 1 tez olib yuradi, sheriklar oldinga yuguradi. Oldingi himoyachi hujumni ushlab, asta chekinadi.", 'Синий 1 быстро ведёт, партнёры бегут вперёд. Передний защитник сдерживает атаку и понемногу отступает.'],
  2: ["Qaytayotgan himoyachilar yetib kelmasidan ko'k 1 o'ngdagi ko'k 3 ga uzatadi.", 'Пока возвращающиеся не успели, синий 1 отдаёт правому синему 3.'],
  3: ["Ko'k 3 darvozaga zarba beradi, darvozabon qaytaradi.", 'Синий 3 бьёт по воротам, вратарь отражает.'],
  4: ["Darvozabon to'pni himoyachiga beradi: qizillar qarshi hujumga o'tadi.", 'Вратарь отдаёт мяч защитнику: красные переходят в контратаку.'],
  5: ["Qizil 3 oldinga ochilgan qizil 1 ga uzatadi.", 'Красный 3 отдаёт открывшемуся впереди красному 1.'],
  6: ["Qizil 1 to'pni 5 metrli zona chizig'idan olib o'tadi. Endi rollar almashadi.", 'Красный 1 проводит мяч через линию 5-метровой зоны. Теперь роли меняются.'],
}
const fg17: BookScene = {
  ...K, steps: 5, notes: N17, noteOnly: all(N17),
  field: [['area', 70, 5, 60, 100], ['line', 70, 25, 130, 25, true], ['goal', 100, 105, 'u', 20], T(140, 15, '5 m'), T(140, 60, '25 m'), T(142, 100, '15 m')],
  players: [
    P('m', 'c', [[62, 60]], 'M'),
    P('gk', 'k', [[100, 99], [100, 99], [102, 99], [106, 99], [106, 99]]),
    P('r1', 'r', [[90, 12], [90, 18], [92, 34], [94, 50], [96, 58]], '1'),
    P('r2', 'r', [[110, 12], [110, 18], [110, 36], [112, 52], [114, 62]], '2'),
    P('r3', 'r', [[102, 68], [100, 70], [96, 72], [110, 76], [112, 80]], '3'),
    P('b1', 'b', [[78, 34], [80, 44], [90, 60], [92, 62], [92, 66]], '1'),
    P('b2', 'b', [[100, 34], [100, 40], [104, 54], [104, 62], [102, 66]], '2'),
    P('b3', 'b', [[122, 34], [122, 42], [122, 64], [124, 76], [124, 80]], '3'),
  ],
  balls: [['m', 'b1', 'b1', 'b3', 'gk']],
}
const more17: More = {
  n: 3,
  p: {
    gk: [[104, 98], [100, 98], [100, 98]],
    r3: [[114, 84], [116, 76], [118, 66]],
    r1: [[94, 56], [92, 40], [[90, 30], [88, 18]]],
    r2: [[118, 60], [122, 46], [120, 30]],
    b1: [[92, 70], [92, 56], [90, 34]], b2: [[102, 72], [104, 60], [100, 44]], b3: [[122, 84], [120, 74], [118, 56]],
  },
  b: [['r3', 'r1', 'r1']],
}

// ---------- 18. Individual and combination play: 2v1 in one half, 1v1 in the other, goals at both ends ----------
const N18: N = {
  0: ["Mashq yarimlar orasidagi pas bilan boshlanadi: 1×1 dagi ko'k 3 to'pni chap yarimdagi ko'k 1 ga beradi.", 'Упражнение начинается с паса между половинами: синий 3 из 1×1 отдаёт синему 1 в левую половину.'],
  1: ["Chap yarimda 2×1: ko'k 1 to'p bilan himoyachiga boradi, ko'k 2 kenglikda ochiladi.", 'В левой половине 2×1: синий 1 с мячом идёт на защитника, синий 2 открывается в ширину.'],
  2: ["Himoyachi ko'k 1 ga chiqdi: ko'k 1 o'z vaqtida ko'k 2 ga pas beradi.", 'Защитник вышел на синего 1: синий 1 вовремя отдаёт синему 2.'],
  3: ["Ko'k 2 darvozaga zarba beradi.", 'Синий 2 бьёт по воротам.'],
  4: ["Gol urildi: murabbiy keyingi to'pni o'ng yarimdagi ko'k 3 ga beradi, ko'k 1 son ustunligi uchun o'ng yarimga o'tadi.", 'Гол: тренер даёт следующий мяч синему 3 в правой половине, синий 1 переходит туда для численного перевеса.'],
  5: ["1×1: ko'k 3 to'pni tana bilan to'sib, burilish bilan himoyachidan qutuladi.", '1×1: синий 3 закрывает мяч корпусом и уходит от защитника разворотом.'],
  6: ["Ko'k 3 zarba beradi. To'pni yo'qotgan hujumchilar uni darhol qaytarib olishga harakat qiladi.", 'Синий 3 бьёт. Потерявшие мяч атакующие сразу пытаются вернуть его.'],
}
const fg18: BookScene = {
  ...K, steps: 5, notes: N18, noteOnly: all(N18),
  field: [['area', 20, 15, 160, 80], ['line', 100, 15, 100, 95, true], ['goal', 20, 55, 'r', 16], ['goal', 180, 55, 'l', 16],
    ['ball', 98, 104], ['ball', 103, 104], ['ball', 108, 104], T(100, 10, '20 m'), T(10, 30, '10 m')],
  players: [
    P('m', 'c', [[88, 104]], 'M'),
    P('gl', 'k', [[25, 55], [25, 55], [25, 56], [26, 60], [26, 62]]),
    P('gr', 'k', [[175, 55]]),
    P('r1', 'r', [[44, 54], [46, 50], [42, 44], [40, 58], [38, 62]]),
    P('r2', 'r', [[141, 26], [132, 46], [130, 48], [128, 50], [128, 50]]),
    P('b1', 'b', [[56, 39], [60, 36], [48, 40], [44, 38], [46, 36]], '1'),
    P('b2', 'b', [[57, 70], [56, 72], [42, 72], [38, 70], [34, 66]], '2'),
    P('b3', 'b', [[125, 54], [122, 56], [124, 58], [124, 58], [124, 58]], '3'),
  ],
  balls: [['b3', 'b1', 'b1', 'b2', [20, 60, 1]]],
}
const more18: More = {
  n: 3,
  p: {
    b3: [[128, 60], [[138, 66], [150, 60]], [154, 56]],
    r2: [[132, 52], [140, 56], [146, 54]],
    b1: [[78, 40], [110, 36], [122, 34]],
    gr: [[175, 55], [174, 54], [174, 52]],
    b2: [[40, 66], [50, 66], [56, 68]],
  },
  b: [[], ['b3', 'b3', [180, 50, 1]]],
}

// ---------- 19. Playing out with support: 3v2 in one half, 1v1 in the other ----------
const N19: N = {
  0: ["Chap yarimda 3 qizil 2 ko'kka qarshi. Qizil 2 qizil 1 ga uzatadi: 1-pas.", 'В левой половине 3 красных против 2 синих. Красный 2 отдаёт красному 1: 1-й пас.'],
  1: ["Qizil 1 pastdagi qizil 3 ga beradi: 2-pas.", 'Красный 1 отдаёт нижнему красному 3: 2-й пас.'],
  2: ["Qizil 3 yana qizil 1 ga qaytaradi: 3-pas, qizillar ball oladi.", 'Красный 3 возвращает красному 1: 3-й пас, красные получают очко.'],
  3: ["Qizil 1 to'p bilan ikkinchi yarimga o'tadi, qizil 3 pastdan yuguradi. Bitta ko'k ham orqaga o'tib 3×2 bo'ladi.", 'Красный 1 с мячом переходит во вторую половину, красный 3 бежит низом. Один синий тоже переходит, получается 3×2.'],
  4: ["Qizil 1 o'ng yarimdagi qizil 4 ga uzatadi.", 'Красный 1 отдаёт красному 4 в правой половине.'],
  5: ["Qizil 4 bo'sh yugurib kelgan qizil 3 ga beradi.", 'Красный 4 отдаёт свободно набежавшему красному 3.'],
  6: ["Qizil 3 kichik darvozaga gol uradi.", 'Красный 3 забивает в маленькие ворота.'],
  7: ["Keyingi hujumda ko'k 3 to'pni tortib oladi, qo'shimcha ko'k 4 o'yinga kirib sonni tenglashtiradi.", 'В следующей атаке синий 3 отбирает мяч, дополнительный синий 4 входит в игру и уравнивает численность.'],
  8: ["Ko'k 3 tez oldinga ko'k 4 ga pas beradi: qarshi hujum.", 'Синий 3 быстро отдаёт вперёд синему 4: контратака.'],
  9: ["Ko'k 4 to'pni olib boradi, qizillar orqaga yuguradi.", 'Синий 4 ведёт мяч, красные бегут назад.'],
  10: ["Ko'k 4 chap tomondagi kichik darvozaga gol uradi.", 'Синий 4 забивает в маленькие ворота слева.'],
}
const fg19: BookScene = {
  ...K, steps: 8, notes: N19, noteOnly: all(N19),
  field: [['area', 25, 10, 150, 95], ['line', 100, 10, 100, 105, true], ['mini', 25, 24, 'r'], ['mini', 25, 92, 'r'], ['mini', 175, 24, 'l'], ['mini', 175, 92, 'l'], T(100, 109, '30 m'), T(14, 58, '20 m')],
  players: [
    P('r1', 'r', [[55, 29], [62, 28], [64, 26], [62, 30], [[90, 26], [114, 30]], [116, 32], [120, 40], [124, 44]], '1'),
    P('r2', 'r', [[43, 56], [46, 54], [50, 54], [52, 52], [60, 50], [70, 50], [76, 52], [80, 54]], '2'),
    P('r3', 'r', [[54, 84], [56, 84], [58, 82], [60, 80], [[80, 98], [112, 92]], [118, 90], [128, 88], [130, 86]], '3'),
    P('r4', 'r', [[135, 73], [136, 72], [138, 70], [138, 68], [140, 64], [138, 66], [140, 70], [142, 72]], '4'),
    P('b1', 'b', [[77, 41], [68, 34], [70, 38], [66, 34], [104, 38], [112, 44], [120, 54], [126, 60]], '1'),
    P('b2', 'b', [[79, 76], [72, 66], [64, 74], [64, 66], [70, 70], [74, 72], [78, 74], [80, 76]], '2'),
    P('b3', 'b', [[142, 59], [140, 60], [140, 60], [140, 58], [134, 54], [140, 62], [132, 74], [138, 82]], '3'),
    P('b4', 'b', [[157, 4]], '4'),
  ],
  balls: [['r2', 'r1', 'r3', 'r1', 'r1', 'r4', 'r3', [176, 90, 1]]],
}
const more19: More = {
  n: 4,
  p: {
    b3: [[132, 70], [128, 66], [124, 64], [120, 62]],
    b4: [[146, 22], [124, 24], [[96, 22], [70, 24]], [60, 26]],
    r3: [[126, 84], [116, 80], [100, 70], [86, 60]],
    r4: [[124, 82], [118, 72], [108, 56], [94, 40]],
    r1: [[124, 46], [116, 40], [100, 34], [80, 34]],
    b1: [[124, 62], [118, 56], [104, 50], [90, 48]],
  },
  b: [[], ['b3', 'b4', 'b4', [24, 25, 1]]],
}

// ---------- 20. Forward passes and receiving: 2v1 in each lane, defenders start in the central channel ----------
const N20: N = {
  0: ["Ikki yo'lakda bir vaqtda: tashqi ko'k ichki sherigiga oldinga pas beradi. Himoyachilar markaziy yo'lakdan yo'lakka kiradi.", 'В двух коридорах одновременно: внешний синий отдаёт вперёд внутреннему партнёру. Защитники входят в коридор из центрального.'],
  1: ["Ichki ko'k yarim yonlama qabul qilib, to'p bilan oldinga buriladi. Pas bergan sherigi yo'lak ichiga yuguradi: 2×1.", 'Внутренний синий принимает вполоборота и разворачивается с мячом вперёд. Отдавший пас партнёр забегает в коридор: 2×1.'],
  2: ["Himoyachi to'pga chiqdi: ichki ko'k chetdan yugurayotgan sherigiga beradi.", 'Защитник вышел к мячу: внутренний синий отдаёт партнёру, бегущему с краю.'],
  3: ["Sherik to'pni yo'lak oxiridan olib o'tadi: bitta to'p o'tdi. 6 ta to'pni iloji boricha tez o'tkazish kerak.", 'Партнёр проводит мяч через конец коридора: один мяч проведён. 6 мячей нужно провести как можно быстрее.'],
  4: ["O'yinchilar joy almashadi, himoyachi markaziy yo'lakka qaytadi. Yangi to'p.", 'Игроки меняются местами, защитник возвращается в центральный коридор. Новый мяч.'],
  5: ["Yangi tashqi o'yinchi oldinga pas beradi, himoyachi yana yo'lakka kiradi.", 'Новый внешний игрок отдаёт вперёд, защитник снова входит в коридор.'],
  6: ["Ichki o'yinchi burilib, himoyachini dribling bilan o'ynab o'tishga harakat qiladi.", 'Внутренний игрок разворачивается и пытается обыграть защитника дриблингом.'],
}
const fg20: BookScene = {
  ...K, steps: 5, notes: N20, noteOnly: all(N20),
  field: [['area', 37, 10, 126, 90], ['line', 91, 10, 91, 100, true], ['line', 109, 10, 109, 100, true], ['cones', 'y', [91, 10, 91, 40, 91, 70, 91, 100, 109, 10, 109, 40, 109, 70, 109, 100]],
    ['mark', 30, 30, 30, 80, 'daw1'], ['mark', 170, 80, 170, 30, 'daw1'],
    ['ball', 60, 4], ['ball', 66, 4], ['ball', 72, 4], ['ball', 128, 106], ['ball', 134, 106], ['ball', 140, 106],
    T(64, 106, '6 m'), T(100, 106, '2 m'), T(136, 4, '6 m')],
  players: [
    P('aL', 'b', [[50, 4], [52, 16], [46, 40], [46, 70], [[46, 90], [48, 104]]], 'A'),
    P('bL', 'b', [[70, 36], [64, 30], [66, 52], [64, 60], [66, 64]], 'B'),
    P('dL', 'r', [[100, 34], [82, 40], [72, 58], [64, 66], [60, 72]]),
    P('aR', 'b', [[150, 106], [148, 94], [154, 70], [154, 40], [[154, 20], [152, 6]]], 'A'),
    P('bR', 'b', [[130, 74], [136, 80], [134, 58], [136, 50], [134, 46]], 'B'),
    P('dR', 'r', [[100, 76], [118, 70], [128, 52], [136, 44], [140, 38]]),
  ],
  balls: [['aL', 'bL', 'bL', 'aL', 'aL'], ['aR', 'bR', 'bR', 'aR', 'aR']],
}
const more20: More = {
  n: 3,
  p: {
    bL: [[56, 4], [54, 14], [50, 40]], aL: [[70, 38], [64, 30], [[66, 46], [78, 66]]], dL: [[100, 34], [82, 40], [74, 56]],
    bR: [[144, 106], [146, 96], [150, 70]], aR: [[130, 72], [136, 80], [[134, 64], [122, 44]]], dR: [[100, 76], [118, 70], [126, 54]],
  },
  b: [[], [], ['bL', 'aL', 'aL'], ['bR', 'aR', 'aR']],
}

// ---------- 21. Receiving and turning: thirds 2v1 / 2v3 / 2v1, reds switch play through the middle ----------
const N21: N = {
  0: ["Murabbiy to'pni chap qismdagi qizilga beradi. Har kim o'z qismida qoladi.", 'Тренер отдаёт мяч красному в левой части. Каждый остаётся в своей части.'],
  1: ["Qizil o'rta qismdagi sherigiga uzatadi.", 'Красный отдаёт партнёру в средней части.'],
  2: ["O'rtadagi qizil burilib qabul qiladi va to'pni o'ng qismga o'tkazadi.", 'Средний красный принимает с разворотом и переводит мяч в правую часть.'],
  3: ["O'ngdan to'p yana o'rta qism orqali orqaga qaytadi.", 'Справа мяч снова возвращается назад через среднюю часть.'],
  4: ["O'rtadagi qizil chap qismdagi sherigiga beradi: to'p ikki marta qismlardan o'tdi.", 'Средний красный отдаёт партнёру в левой части: мяч дважды прошёл через части.'],
  5: ["Chapdagi qizil darvozaga zarba beradi, darvozabon qaytaradi.", 'Левый красный бьёт по воротам, вратарь отражает.'],
  6: ["Darvozabon to'pni ko'kka beradi: ko'klar qarama-qarshi darvozaga hujum qiladi.", 'Вратарь отдаёт мяч синему: синие атакуют противоположные ворота.'],
  7: ["Ko'k o'rtadagi sherigiga uzatadi, u burilib oldinga o'ynaydi.", 'Синий отдаёт партнёру в середине, тот разворачивается и играет вперёд.'],
  8: ["To'p o'ng qismdagi ko'kka yetdi.", 'Мяч дошёл до синего в правой части.'],
  9: ["Ko'k o'ng darvozaga zarba beradi.", 'Синий бьёт по правым воротам.'],
}
const fg21: BookScene = {
  ...K, steps: 7, notes: N21, noteOnly: all(N21),
  field: [['area', 25, 5, 150, 97], ['line', 75, 5, 75, 102, true], ['line', 125, 5, 125, 102, true], ['goal', 9, 55, 'r', 16], ['goal', 191, 55, 'l', 16],
    ['ball', 98, 107], ['ball', 103, 107], ['ball', 108, 107], T(100, 1, '30 m'), T(18, 22, '20 m')],
  players: [
    P('m', 'c', [[90, 107]], 'M'),
    P('gl', 'k', [[14, 55], [14, 55], [14, 55], [14, 54], [14, 50], [14, 40], [14, 38]]),
    P('gr', 'k', [[186, 55]]),
    P('rL1', 'r', [[49, 34], [49, 34], [50, 30], [52, 30], [54, 32], [56, 36], [58, 38]]),
    P('rL2', 'r', [[46, 74], [48, 72], [50, 74], [52, 76], [52, 76], [50, 74], [50, 74]]),
    P('bL', 'b', [[60, 56], [56, 64], [56, 60], [54, 54], [52, 48], [50, 44], [46, 44]]),
    P('rM1', 'r', [[95, 45], [95, 45], [98, 42], [100, 40], [96, 36], [94, 38], [94, 38]]),
    P('rM2', 'r', [[93, 72], [92, 70], [96, 72], [98, 70], [98, 70], [96, 70], [96, 70]]),
    P('bM1', 'b', [[109, 34], [108, 40], [108, 44], [104, 50], [104, 46], [100, 48], [98, 50]]),
    P('bM2', 'b', [[105, 59], [104, 64], [104, 62], [108, 56], [108, 54], [104, 56], [104, 58]]),
    P('bM3', 'b', [[109, 82], [106, 80], [108, 78], [112, 76], [112, 74], [110, 74], [110, 74]]),
    P('rR1', 'r', [[157, 34], [157, 34], [154, 30], [150, 30], [154, 32], [156, 34], [156, 34]]),
    P('rR2', 'r', [[149, 79], [149, 79], [150, 78], [152, 78], [152, 78], [152, 78], [152, 78]]),
    P('bR', 'b', [[140, 56], [140, 56], [142, 50], [146, 40], [144, 46], [142, 50], [142, 52]]),
  ],
  balls: [['m', 'rL2', 'rM2', 'rR1', 'rM1', 'rL1', 'gl']],
}
const more21: More = {
  n: 4,
  p: {
    bL: [[54, 52], [56, 56], [58, 58], [58, 58]], gl: [[14, 44], [14, 50], [14, 54], [14, 55]],
    bM2: [[104, 62], [106, 58], [108, 56], [110, 56]], bM3: [[112, 72], [114, 70], [116, 68], [116, 66]],
    bR: [[146, 56], [150, 60], [156, 58], [160, 56]],
    rM2: [[96, 66], [100, 62], [104, 62], [108, 64]], rR2: [[150, 72], [152, 66], [156, 64], [162, 62]],
    rL1: [[58, 42], [60, 46], [60, 50], [60, 52]],
  },
  b: [['bL', 'bM2', 'bR', [191, 58, 1]]],
}

// ---------- 22. Playing through the thirds: 5v5 plus a neutral, 2v1 / 2v2+N / 1v2 ----------
const N22: N = {
  0: ["Darvozabon to'pni orqa qismdagi qizilga beradi.", 'Вратарь отдаёт мяч красному в задней части.'],
  1: ["Qizil to'p bilan o'rta qismga o'tadi: neytral bilan birga 4×2. Ko'k o'z qismidan chiqa olmaydi.", 'Красный с мячом переходит в среднюю часть: вместе с нейтральным 4×2. Синий не может выйти из своей части.'],
  2: ["Qizil neytral o'yinchiga tez pas beradi.", 'Красный быстро отдаёт нейтральному игроку.'],
  3: ["Neytral bo'sh qolgan qizilga beradi, u oldinga qaraydi.", 'Нейтральный отдаёт свободному красному, тот смотрит вперёд.'],
  4: ["To'p oxirgi qismga o'tadi. O'rtadagi qizil ham u yerga kirib 2×2 yaratadi.", 'Мяч переходит в последнюю часть. Средний красный тоже заходит туда, создавая 2×2.'],
  5: ["Oxirgi qismdagi qizil yugurib kelgan sherigiga uzatadi.", 'Красный в последней части отдаёт набежавшему партнёру.'],
  6: ["Gol urishga harakat: zarba.", 'Попытка забить: удар.'],
  7: ["Endi ko'klar o'z darvozabonidan boshlaydi: rollar almashdi.", 'Теперь синие начинают от своего вратаря: роли поменялись.'],
  8: ["Ko'k to'p bilan o'rta qismga o'tadi.", 'Синий с мячом переходит в среднюю часть.'],
  9: ["Ko'k neytral o'yinchiga uzatib, son ustunligidan foydalanadi.", 'Синий отдаёт нейтральному и использует численный перевес.'],
}
const fg22: BookScene = {
  ...K, steps: 8, notes: N22, noteOnly: all(N22),
  field: [['area', 25, 5, 150, 100], ['line', 75, 5, 75, 105, true], ['line', 125, 5, 125, 105, true], ['cones', 'y', [75, 5, 75, 105, 125, 5, 125, 105]],
    ['goal', 25, 55, 'r', 16], ['goal', 175, 55, 'l', 16], ['ball', 14, 30], ['ball', 14, 40], ['ball', 186, 70], ['ball', 186, 80], T(100, 109, '30 m'), T(14, 58, '20 m')],
  players: [
    P('gl', 'k', [[30, 55]]),
    P('gr', 'k', [[170, 55], [170, 55], [170, 55], [170, 55], [170, 55], [170, 58], [172, 62], [170, 56]]),
    P('n', 'y', [[98, 52], [98, 52], [96, 46], [98, 44], [102, 46], [104, 48], [104, 50], [104, 52]], 'N'),
    P('rL1', 'r', [[51, 17], [52, 20], [54, 22], [56, 24], [58, 26], [58, 28], [58, 28], [58, 28]]),
    P('rL2', 'r', [[51, 76], [54, 72], [80, 70], [84, 72], [88, 74], [92, 76], [94, 76], [94, 76]]),
    P('bL', 'b', [[63, 53], [60, 60], [62, 46], [62, 40], [60, 34], [58, 34], [58, 34], [58, 34]]),
    P('rM1', 'r', [[88, 17], [88, 17], [92, 20], [104, 20], [104, 22], [106, 22], [106, 22], [106, 22]]),
    P('rM2', 'r', [[112, 64], [112, 64], [114, 68], [116, 70], [132, 74], [142, 72], [146, 68], [146, 68]]),
    P('bM1', 'b', [[108, 27], [106, 30], [100, 36], [104, 30], [108, 30], [110, 32], [112, 34], [112, 34]]),
    P('bM2', 'b', [[104, 81], [100, 78], [92, 74], [96, 64], [104, 64], [108, 66], [110, 70], [110, 70]]),
    P('bR1', 'b', [[151, 18], [151, 20], [150, 24], [148, 32], [144, 40], [146, 44], [148, 50], [148, 50]]),
    P('rR', 'r', [[134, 50], [134, 50], [134, 48], [134, 46], [136, 44], [138, 46], [140, 48], [140, 48]]),
    P('bR2', 'b', [[143, 77], [143, 77], [142, 74], [140, 70], [140, 66], [152, 62], [156, 64], [154, 66]]),
  ],
  balls: [['gl', 'rL2', 'rL2', 'n', 'rM1', 'rR', 'rM2', [175, 60, 1]]],
}
const more22: More = {
  n: 3,
  p: {
    gr: [[170, 55], [170, 55], [170, 55]],
    bR1: [[150, 26], [[132, 26], [116, 28]], [112, 30]],
    n: [[104, 50], [102, 46], [100, 44]],
    rM1: [[104, 24], [106, 30], [104, 34]], rM2: [[132, 66], [118, 64], [114, 62]], rR: [[138, 40], [134, 34], [130, 32]],
    bM1: [[112, 30], [108, 20], [96, 18]], bM2: [[110, 72], [100, 74], [92, 70]],
  },
  b: [['gr', 'bR1', 'bR1', 'n']],
}

// ---------- 23. Passing, dribbling and shooting: 2v3 with four small goals ----------
const N23: N = {
  0: ["Murabbiy ko'k 2 ning yugurish yo'liga pas beradi.", 'Тренер отдаёт пас на ход синему 2.'],
  1: ["Ko'k 2 o'ng darvozaga boradi, himoyachilar unga suriladi. Ko'k 1 yuqoriga ochiladi.", 'Синий 2 идёт к правым воротам, защитники смещаются к нему. Синий 1 открывается вверх.'],
  2: ["Ko'k 2 himoyachilarni o'ziga tortib, ko'k 1 ga beradi.", 'Синий 2 притягивает защитников и отдаёт синему 1.'],
  3: ["Ko'k 1 himoyasiz qolgan yuqori darvozaga gol uradi.", 'Синий 1 забивает в оставшиеся без защиты верхние ворота.'],
  4: ["Hamma boshlang'ich joyiga qaytadi, murabbiy yangi to'p beradi.", 'Все возвращаются на места, тренер даёт новый мяч.'],
  5: ["Murabbiy endi ko'k 1 ning yugurish yo'liga uzatadi.", 'Теперь тренер отдаёт пас на ход синему 1.'],
  6: ["Ko'k 1 chap himoyachini o'ziga tortib, o'ngga ochilgan ko'k 2 ga beradi.", 'Синий 1 притягивает левого защитника и отдаёт открывшемуся справа синему 2.'],
  7: ["Ko'k 2 o'ng darvozaga zarba beradi.", 'Синий 2 бьёт в правые ворота.'],
}
const fg23: BookScene = {
  ...K, steps: 5, notes: N23, noteOnly: all(N23),
  field: [['area', 50, 5, 100, 100], ['mini', 100, 5, 'd'], ['mini', 100, 105, 'u'], ['mini', 50, 55, 'r'], ['mini', 150, 55, 'l'],
    ['ball', 166, 104], ['ball', 172, 104], ['ball', 178, 104], T(100, 109, '15 m'), T(40, 30, '15 m')],
  players: [
    P('m', 'c', [[160, 100]], 'M'),
    P('r1', 'r', [[104, 20], [116, 34], [138, 46], [124, 30], [112, 22]], '1'),
    P('r2', 'r', [[66, 57], [70, 56], [74, 54], [80, 50], [82, 46]], '2'),
    P('r3', 'r', [[102, 95], [110, 90], [124, 82], [128, 78], [124, 80]], '3'),
    P('b1', 'b', [[93, 52], [96, 48], [108, 32], [104, 24], [102, 18]], '1'),
    P('b2', 'b', [[120, 57], [134, 72], [134, 66], [136, 64], [134, 64]], '2'),
  ],
  balls: [['m', 'b2', 'b2', 'b1', [100, 4, 1]]],
}
const more23: More = {
  n: 4,
  p: {
    b1: [[93, 52], [80, 72], [84, 70], [86, 66]],
    b2: [[120, 57], [122, 54], [130, 48], [134, 50]],
    r1: [[104, 20], [108, 26], [120, 40], [130, 46]],
    r2: [[66, 57], [72, 66], [80, 68], [86, 62]],
    r3: [[102, 95], [96, 86], [92, 80], [100, 74]],
  },
  b: [[], ['m', 'b1', 'b2', [151, 55, 1]]],
}

// ---------- 24. Shielding and combination play: 1v1 inside, two team-mates of each side outside ----------
const N24: N = {
  0: ["Murabbiy ko'kka pas beradi: ichkarida 1×1, har jamoaning ikki sherigi tashqarida.", 'Тренер отдаёт синему: внутри 1×1, по два партнёра каждой команды снаружи.'],
  1: ["Ko'k to'pni tana bilan to'sib, chap darvoza tomonga olib boradi. Qizil bosim beradi.", 'Синий закрывает мяч корпусом и ведёт к левым воротам. Красный давит.'],
  2: ["Xavfni sezgan ko'k tashqaridagi sherigiga pas beradi va himoyachi orqasiga yuguradi.", 'Почувствовав опасность, синий отдаёт партнёру снаружи и бежит за спину защитнику.'],
  3: ["Tashqi sherik to'pni qaytaradi: yangi pas yo'lagi ochildi.", 'Внешний партнёр возвращает мяч: открылась новая линия паса.'],
  4: ["Ko'k darvozaga zarba beradi: gol uchun 5 ball.", 'Синий бьёт по воротам: за гол 5 очков.'],
  5: ["Darvozabon to'pni qaytardi va qizilga berdi: endi qizil hujum qiladi.", 'Вратарь отразил и отдал красному: теперь атакует красный.'],
  6: ["Qizil to'pni olib o'ng darvoza tomonga yuradi, ko'k himoyaga o'tadi.", 'Красный ведёт мяч к правым воротам, синий переходит в оборону.'],
  7: ["Qizil tashqaridagi sherigi bilan «devor» o'ynaydi.", 'Красный играет «стенку» с партнёром снаружи.'],
  8: ["Sherigi to'pni qaytaradi.", 'Партнёр возвращает мяч.'],
  9: ["Qizil zarba beradi. Har hujumdan keyin o'yinchilar joy almashadi.", 'Красный бьёт. После каждой атаки игроки меняются местами.'],
}
const fg24: BookScene = {
  ...K, steps: 6, notes: N24, noteOnly: all(N24),
  field: [['area', 35, 12, 130, 86], ['line', 100, 12, 100, 98, true], ['goal', 35, 55, 'r', 14], ['goal', 165, 55, 'l', 14],
    ['ball', 114, 105], ['ball', 120, 105], ['ball', 126, 105], T(100, 108, '15 m'), T(176, 30, '10 m')],
  players: [
    P('m', 'c', [[106, 105]], 'M'),
    P('gl', 'k', [[40, 55], [40, 55], [40, 55], [40, 54], [40, 52], [40, 50]]),
    P('gr', 'k', [[160, 55]]),
    P('r', 'r', [[86, 54], [96, 58], [94, 56], [86, 50], [80, 50], [76, 52]]),
    P('b', 'b', [[126, 53], [120, 60], [104, 58], [86, 36], [80, 40], [78, 42]]),
    P('bO1', 'b', [[63, 5], [63, 5], [66, 5], [72, 6], [72, 6], [72, 6]]),
    P('bO2', 'b', [[132, 106], [132, 106], [132, 106], [132, 106], [132, 106], [132, 106]]),
    P('rO1', 'r', [[132, 5]]),
    P('rO2', 'r', [[63, 106]]),
  ],
  balls: [['m', 'b', 'b', 'bO1', 'b', [35, 50, 1]]],
}
const more24: More = {
  n: 5,
  p: {
    gl: [[42, 54], [40, 55], [40, 55], [40, 55], [40, 55]],
    r: [[52, 58], [[76, 62], [104, 60]], [118, 46], [130, 40], [140, 46]],
    b: [[62, 52], [96, 56], [110, 54], [124, 50], [132, 52]],
    rO1: [[132, 5], [132, 5], [128, 6], [128, 6], [128, 6]],
    gr: [[160, 55], [160, 55], [160, 55], [160, 56], [160, 58]],
  },
  b: [['gl', 'r', 'rO1', 'r', [165, 59, 1]]],
}

// ---------- 25. Developing quick play: 7v7 with three targets and a keeper ----------
const N25: N = {
  0: ["Murabbiy to'pni ko'klarga beradi.", 'Тренер отдаёт мяч синим.'],
  1: ["Ko'k bir tegishda nishon o'yinchi T ga pas beradi: «gol».", 'Синий в одно касание отдаёт игроку-мишени T: «гол».'],
  2: ["T to'pni o'zi olgan jamoaga, ko'klarga qaytaradi.", 'T возвращает мяч той команде, от которой получил, синим.'],
  3: ["Bosim bor: ko'k darvozabonga orqaga uzatadi, u tayanch o'yinchi.", 'Есть давление: синий отдаёт назад вратарю, он опорный игрок.'],
  4: ["Darvozabon uzun pas bilan o'yinni bo'sh tomonga o'tkazadi.", 'Вратарь длинной передачей переводит игру на свободную сторону.'],
  5: ["Ko'k bir tegishda boshqa T ga beradi: yana «gol».", 'Синий в одно касание отдаёт другому T: снова «гол».'],
  6: ["T ko'klarga qaytaradi, lekin qizil pasni kesib oladi.", 'T возвращает синим, но красный перехватывает передачу.'],
  7: ["Qizillar to'pni saqlaydi va kenglikdan foydalanadi.", 'Красные держат мяч и используют ширину.'],
  8: ["Qizil bir tegishda T ga pas beradi: qizillarga «gol».", 'Красный в одно касание отдаёт T: «гол» красных.'],
}
const fg25: BookScene = {
  ...K, steps: 7, notes: N25, noteOnly: all(N25),
  field: [['area', 50, 5, 100, 100], ['line', 100, 5, 100, 105, true], ['goal', 50, 55, 'r', 18], ['ball', 98, 3], ['ball', 104, 3], ['ball', 110, 3], T(100, 109, '40 m'), T(160, 55, '40 m')],
  players: [
    P('m', 'c', [[88, 3]], 'M'),
    P('gk', 'k', [[55, 55], [55, 55], [55, 55], [56, 56], [57, 58], [55, 55], [55, 55]]),
    P('t1', 'y', [[87, 44]], 'T'),
    P('t2', 'y', [[87, 73]], 'T'),
    P('t3', 'y', [[121, 65]], 'T'),
    P('b1', 'b', [[88, 16], [90, 18], [92, 22], [96, 24], [100, 26], [104, 30], [106, 32]]),
    P('b2', 'b', [[69, 22], [72, 28], [72, 30], [74, 28], [78, 26], [80, 28], [82, 30]]),
    P('b3', 'b', [[68, 59], [68, 59], [70, 58], [68, 62], [70, 64], [72, 66], [74, 66]]),
    P('b4', 'b', [[66, 84], [66, 84], [68, 82], [70, 80], [74, 78], [78, 80], [80, 82]]),
    P('b5', 'b', [[110, 56], [110, 56], [108, 54], [112, 52], [116, 50], [120, 46], [122, 46]]),
    P('b6', 'b', [[112, 83], [112, 83], [110, 84], [112, 82], [116, 84], [118, 86], [118, 86]]),
    P('b7', 'b', [[138, 54], [138, 54], [138, 50], [140, 46], [140, 42], [136, 52], [136, 54]]),
    P('r1', 'r', [[108, 20], [104, 22], [100, 24], [98, 26], [104, 28], [108, 32], [110, 34]]),
    P('r2', 'r', [[132, 22], [132, 24], [132, 26], [132, 28], [134, 30], [134, 32], [132, 30]]),
    P('r3', 'r', [[66, 37], [70, 32], [72, 40], [72, 46], [70, 48], [72, 50], [74, 50]]),
    P('r4', 'r', [[89, 58], [88, 58], [80, 56], [76, 58], [80, 58], [86, 58], [92, 58]]),
    P('r5', 'r', [[120, 41], [120, 42], [118, 44], [122, 44], [128, 46], [130, 50], [128, 50]]),
    P('r6', 'r', [[78, 88], [78, 88], [78, 86], [76, 82], [78, 82], [80, 84], [82, 86]]),
    P('r7', 'r', [[137, 88], [137, 88], [136, 86], [134, 82], [134, 76], [130, 72], [130, 72]]),
  ],
  balls: [['m', 'b2', 't1', 'b3', 'gk', 'b7', 't3']],
}
const more25: More = {
  n: 3,
  p: {
    r5: [[118, 54], [122, 46], [126, 40]], r2: [[132, 28], [138, 24], [140, 26]], b5: [[116, 50], [118, 44], [122, 40]],
    b7: [[136, 50], [138, 40], [136, 32]], r7: [[134, 74], [138, 68], [140, 62]],
  },
  b: [['b5', 'r5', 'r2', 't3']],
}

export const FG_B: Record<string, BookScene> = {
  'fg-14': fg14, 'fg-15': fg15, 'fg-16': fg16, 'fg-17': fg17, 'fg-18': fg18, 'fg-19': fg19,
  'fg-20': fg20, 'fg-21': fg21, 'fg-22': fg22, 'fg-23': fg23, 'fg-24': fg24, 'fg-25': fg25,
}
export const MORE_FG_B: Record<string, More> = {
  'fg-14': more14, 'fg-15': more15, 'fg-16': more16, 'fg-17': more17, 'fg-18': more18, 'fg-19': more19,
  'fg-20': more20, 'fg-21': more21, 'fg-22': more22, 'fg-23': more23, 'fg-24': more24, 'fg-25': more25,
}
