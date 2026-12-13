import type { BookScene, Item, Player } from './scene'

/**
 * EPYSA "Under 6 – Six week plan" (G. Stephenson & M. Barr).
 * Each scene redraws the book's diagram from above: the 20×30 yd area,
 * cones, goals, where the players stand and how they move.
 */
const AREA: Item = ['area', 30, 8, 140, 94, 'mr']
const coach = (x = 14, y = 55): Player => ({ id: 'co', t: 'c', p: [[x, y]], l: 'T' })

// Week 1 + 5 · All the surfaces – everyone dribbles freely, coach calls the part of the foot
const surfaces: BookScene = {
  steps: 3, speed: 1.5,
  notes: {
    0: ["Har kimda to'p. Murabbiy «ichki tomoni!» deydi: bolalar to'pni faqat oyoqning ichki tomoni bilan olib yuradi", "У каждого мяч. Тренер говорит «внутренней!»: дети ведут мяч только внутренней стороной стопы"],
    1: ["Murabbiy «tashqi tomoni!» deydi: endi tashqi tomoni bilan olib yuradi", "Тренер говорит «внешней!»: теперь ведут внешней стороной"],
    2: ["«Tagi!»: to'pni oyoq tagi bilan yumalatib yuradi", "«Подошвой!»: катят мяч подошвой"],
    3: ["«Tovoni!» yoki «uchi!»: har safar boshqa qism bilan. Avval sekin, keyin tezroq", "«Пяткой!» или «носком!»: каждый раз другой частью. Сначала медленно, потом быстрее"],
  },
  noteOnly: [0, 1, 2, 3],
  field: [AREA],
  players: [
    coach(),
    { id: 'a', t: 'w', ball: true, p: [[58, 18], [[70, 26], [84, 22]], [[96, 18], [104, 26]]] },
    { id: 'b', t: 'r', ball: true, p: [[150, 18], [[138, 24], [126, 22]], [[116, 20], [110, 28]]] },
    { id: 'c', t: 'r', ball: true, p: [[132, 42], [[144, 36], [156, 36]], [[160, 44], [154, 52]]] },
    { id: 'd', t: 'w', ball: true, p: [[100, 46], [[92, 40], [80, 42]], [[72, 46], [70, 54]]] },
    { id: 'e', t: 'r', ball: true, p: [[44, 62], [[56, 66], [70, 62]], [[80, 66], [88, 74]]] },
    { id: 'f', t: 'r', ball: true, p: [[104, 72], [[112, 64], [124, 60]], [[134, 62], [140, 70]]] },
    { id: 'g', t: 'w', ball: true, p: [[50, 92], [[60, 84], [74, 82]], [[82, 76], [80, 68]]] },
    { id: 'h', t: 'w', ball: true, p: [[158, 92], [[156, 82], [160, 72]], [[164, 64], [158, 58]]] },
  ],
}

// Week 1 · Red light / green light – race to the far end, stop on red
const redLight: BookScene = {
  notes: { 1: ["Qizil chiroq: hamma to'pni oyoq tagi bilan to'xtatadi", 'Красный свет: все останавливают мяч подошвой'], 2: ["Yashil chiroq: yana tez olib boriladi", 'Зелёный свет: снова быстрое ведение'] },
  steps: 4, speed: 1.3,
  field: [AREA, ['traffic', 14, 22]],
  players: [
    coach(14, 40),
    ...([38, 64, 92, 120, 148] as const).map((x, i): Player => ({
      id: 'p' + i, t: i % 2 ? 'r' : 'w', ball: true,
      p: [[x, 98], [x + (i % 2 ? 4 : -3), 70 - i * 3], [x + (i % 2 ? 4 : -3), 70 - i * 3], [x + (i % 2 ? 2 : -1), 22 + (i % 3) * 4]],
    })),
  ],
}

// Week 1 + 4 · Slot machine match-ups – coach plays a ball in and calls numbers
const slot: BookScene = {
  steps: 5, speed: 1.2,
  notes: {
    0: ["Ikki jamoa murabbiyning ikki tomonida qatorda, har bolaning raqami bor. Murabbiy to'pni maydonga tashlab «Bir!» deydi: ikkala 1-raqam yugurib chiqadi", "Две команды в колоннах по обе стороны от тренера, у каждого номер. Тренер вбрасывает мяч и кричит «Один!»: оба первых номера выбегают"],
    1: ["Qizil 1 to'pga birinchi yetib, darvoza tomon olib boradi, oq 1 unga bosim beradi", "Красный 1 первым у мяча и ведёт к воротам, белый 1 давит на него"],
    2: ["Qizil 1 darvozaga yaqinlashadi", "Красный 1 подходит к воротам"],
    3: ["Qizil 1 kichik darvozaga gol uradi", "Красный 1 забивает в малые ворота"],
    4: ["Gol: 1-raqamlar tez qatorga qaytadi, murabbiy yangi to'pni oladi", "Гол: первые номера быстро возвращаются в колонны, тренер берёт новый мяч"],
    5: ["Murabbiy «Ikki!» deb to'pni tashlaydi, 2-raqamlar yugurib chiqadi", "Тренер кричит «Два!» и вбрасывает мяч, выбегают вторые номера"],
    6: ["Qizil 2 to'pga birinchi yetdi, oq 2 unga bosim beradi", "Красный 2 первым у мяча, белый 2 давит на него"],
    7: ["Qizil 2 darvozaga yaqinlashadi", "Красный 2 подходит к воротам"],
    8: ["Gol. Keyin murabbiy ikki-uch raqamni birga aytib, 2×1, 2×2 yoki 3×3 o'ynatadi", "Гол. Потом тренер называет сразу два-три номера: 2×1, 2×2 или 3×3"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  field: [['area', 44, 8, 140, 94], ['goal', 114, 8, 'd', 18], ['goal', 114, 102, 'u', 18], ['cones', 'r', [44, 8, 184, 8, 44, 102, 184, 102]], ['ball', 22, 50], ['ball', 19, 55], ['ball', 24, 58]],
  players: [
    { id: 'co', t: 'c', l: 'T', p: [[38, 52]] },
    { id: 'r1', t: 'r', l: '1', p: [[30, 34], [[50, 28], [76, 40]], [96, 62], [112, 82]] },
    { id: 'r2', t: 'r', l: '2', p: [[22, 26]] },
    { id: 'r3', t: 'r', l: '3', p: [[14, 18]] },
    { id: 'w1', t: 'w', l: '1', p: [[30, 70], [70, 54], [92, 70], [106, 86]] },
    { id: 'w2', t: 'w', l: '2', p: [[22, 78]] },
    { id: 'w3', t: 'w', l: '3', p: [[14, 86]] },
  ],
  balls: [['co', 'r1', 'r1', 'r1', [114, 100, 1]]],
}

// Week 2 · Spell your name / paint the grass – dribble letters and shapes
const spell: BookScene = {
  steps: 3, speed: 1.9,
  notes: {
    0: ["Har kimda to'p: bolalar to'p bilan maydonda o'z ismining harflarini «yozadi»", "У каждого мяч: дети «пишут» мячом буквы своего имени"],
    1: ["Burilishlarda oyoqning turli qismidan foydalanadi", "На поворотах работают разными частями стопы"],
    2: ["Yoki maysani «bo'yaydi»: maydonning har burchagiga borib chiqadi", "Или «красят» траву: заглядывают в каждый угол площадки"],
    3: ["Avval sekin, keyin tezroq", "Сначала медленно, потом быстрее"],
  },
  noteOnly: [0, 1, 2, 3],
  field: [AREA],
  players: [
    coach(),
    // "L"
    { id: 'a', t: 'w', ball: true, p: [[52, 20], [52, 52], [[52, 66], [74, 66]]] },
    // "U"
    { id: 'b', t: 'w', ball: true, p: [[86, 30], [[86, 52], [100, 58]], [[114, 52], [114, 30]]] },
    // "S"
    { id: 'c', t: 'r', ball: true, p: [[150, 22], [[132, 18], [128, 30], [146, 40]], [[160, 50], [150, 62], [132, 58]]] },
    // zig-zag "paint"
    { id: 'd', t: 'r', ball: true, p: [[44, 92], [[56, 80], [66, 92], [78, 80]], [[90, 92], [102, 80], [112, 92]]] },
    { id: 'e', t: 'w', ball: true, p: [[150, 92], [[140, 84], [152, 76]], [[162, 70], [150, 64]]] },
  ],
}

// Week 2 · Kick the coach – pass into the coaches below the knee
const kickCoach: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Har kimda to'p, bolalar olib yuradi. Ikki murabbiy maydonda yuradi", "У каждого мяч, дети ведут. Два тренера ходят по площадке"],
    1: ["Bolalar murabbiyga pas berib, oyog'iga tizzadan pastga tegizadi: har tegish bitta ochko", "Дети пасом попадают тренеру в ноги ниже колена: каждое попадание — очко"],
    2: ["Murabbiylar yangi joyga qochadi", "Тренеры убегают на новое место"],
    3: ["Bolalar to'plarini olib, murabbiylar tomon yo'l oladi", "Дети забирают мячи и идут к тренерам"],
    4: ["Murabbiyga yaqinlashadi", "Подходят ближе к тренеру"],
    5: ["Yana pas: tekkan har to'p ochko. Vaqtga o'ynab, hisob yuritiladi", "Снова пас: каждое попадание — очко. Играем на время и ведём счёт"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5],
  field: [AREA],
  players: [
    { id: 'c1', t: 'c', l: 'T', p: [[128, 30], [128, 30], [128, 30], [160, 24]] },
    { id: 'c2', t: 'c', l: 'T', p: [[72, 70], [72, 70], [72, 70], [44, 90]] },
    { id: 'a', t: 'w', p: [[86, 16], [94, 20]] },
    { id: 'b', t: 'w', p: [[88, 46], [[96, 44], [104, 40]]] },
    { id: 'c', t: 'r', p: [[150, 46], [146, 42]] },
    { id: 'd', t: 'r', p: [[44, 54], [52, 60]] },
    { id: 'e', t: 'r', p: [[130, 70], [[120, 72], [106, 70]]] },
    { id: 'f', t: 'w', p: [[136, 92], [[124, 92], [110, 88]]] },
  ],
  balls: [
    ['a', 'a', [126, 34]],
    ['b', 'b', [124, 33]],
    ['c', 'c', [131, 34]],
    ['d', 'd', [70, 74]],
    ['e', 'e', [76, 72]],
    ['f', 'f', [75, 75]],
  ],
}

// Week 2 · Ball tag – hit another player's ball with a pass
const ballTag: BookScene = {
  steps: 3, speed: 1.3,
  notes: {
    0: ["Har kimda to'p. Oq 1, qizil 2 va qizil 3 o'z to'pi bilan boshqa bolaning to'piga pas berib tegizmoqchi", "У каждого мяч. Белый 1, красные 2 и 3 пасом пытаются попасть своим мячом в чужой мяч"],
    1: ["To'pi nishonga olingan bolalar to'pini olib qochadi", "Те, в чей мяч целятся, уводят его ведением"],
    2: ["Bolalar o'z to'pini olishga yuguradi", "Дети бегут за своими мячами"],
    3: ["Va keyingi o'yinchining to'piga pas beradi. Hammaning to'piga tegmaguncha bitta bolaning to'piga ikki marta tegizib bo'lmaydi", "И пасуют в мяч следующего игрока. В мяч одного игрока нельзя попадать дважды, пока не попал во все"],
  },
  noteOnly: [0, 1, 2, 3],
  field: [AREA],
  players: [
    coach(),
    { id: 'w1', t: 'w', p: [[56, 20], [60, 24]] },
    { id: 'r1', t: 'r', ball: true, p: [[82, 38], [[76, 46], [66, 50]], [[60, 52], [56, 56]]] },
    { id: 'r2', t: 'r', p: [[112, 18], [116, 22]] },
    { id: 'w2', t: 'w', ball: true, p: [[142, 40], [[136, 48], [130, 52]], [[124, 56], [122, 62]]] },
    { id: 'r3', t: 'r', p: [[90, 64], [92, 68]] },
    { id: 'w3', t: 'w', ball: true, p: [[100, 92], [[112, 86], [116, 80]], [[118, 74], [124, 70]]] },
    { id: 'r4', t: 'r', ball: true, p: [[156, 84], [[150, 76], [156, 70]]] },
  ],
  balls: [
    ['w1', [80, 44]],
    ['r2', [138, 46]],
    ['r3', [102, 92]],
  ],
}

// Week 3 · Body part dribble – stop the ball with the body part the coach calls
const bodyPart: BookScene = {
  notes: { 1: ["Murabbiy tana qismini aytadi (masalan, «tizza!»): bolalar to'pni to'xtatib, unga shu qism bilan tegadi", 'Тренер называет часть тела (например, «колено!»): дети останавливают мяч и касаются его этой частью'] },
  steps: 4, speed: 1.3,
  field: [AREA],
  players: [
    coach(),
    ...([[54, 22, 82, 30], [120, 18, 104, 32], [154, 40, 140, 56], [96, 50, 70, 46], [48, 74, 68, 86], [118, 84, 144, 80], [84, 92, 96, 72]] as const).map(([x, y, x2, y2], i): Player => ({
      id: 'p' + i, t: i % 2 ? 'r' : 'w', ball: true,
      p: [[x, y], [(x + x2) / 2, (y + y2) / 2], [(x + x2) / 2, (y + y2) / 2], [x2, y2]],
    })),
  ],
}

// Week 3 · Cone destruction – breakers (pairs, one ball) knock cones, builders stand them up
const coneDestruction: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Qizil juftliklar «buzuvchilar»: bitta to'p bilan konus tomon boradi. Oqlar «quruvchilar», ularda to'p yo'q", "Красные пары — «разрушители»: идут к фишкам с одним мячом. Белые — «строители», без мяча"],
    1: ["Juftlik o'zaro pas oshirib konusga yaqinlashadi", "Пара передачами подходит к фишке"],
    2: ["Pas yoki zarba bilan konusni yiqitadi. Oq quruvchi yiqilgan konusni tiklashga yuguradi", "Пасом или ударом сбивают фишку. Белый строитель бежит её поднять"],
    3: ["Buzuvchilar keyingi konusga yo'l oladi, quruvchilar to'pni urib yuborishga urinadi", "Разрушители идут к следующей фишке, строители пытаются выбить мяч"],
    4: ["Maqsad: hamma konus bir vaqtda yiqilgan bo'lsin", "Цель: чтобы все фишки лежали одновременно"],
  },
  noteOnly: [0, 1, 2, 3, 4],
  field: [AREA, ['cones', 'y', [62, 24, 92, 40, 128, 22, 150, 46, 66, 60, 104, 62, 140, 76, 54, 88, 112, 92]]],
  players: [
    coach(),
    { id: 'a', t: 'r', p: [[78, 22], [[84, 30], [86, 36]]] },
    { id: 'a2', t: 'r', p: [[46, 46], [52, 50], [56, 50]] },
    { id: 'b', t: 'r', p: [[150, 26], [[140, 28], [132, 24]]] },
    { id: 'b2', t: 'r', p: [[118, 40], [120, 36], [124, 32]] },
    { id: 'c', t: 'r', p: [[154, 68], [[150, 58], [152, 52]]] },
    { id: 'c2', t: 'r', p: [[80, 86], [[92, 84], [104, 86]], [106, 88]] },
    { id: 'u1', t: 'w', p: [[108, 50], [108, 50], [102, 58], [104, 62]] },
    { id: 'u2', t: 'w', p: [[110, 28], [110, 28], [114, 30], [124, 26]] },
  ],
  balls: [
    ['a', 'a', 'a2', [64, 58]],
    ['b', 'b', 'b2', [126, 24]],
    ['c', 'c', [150, 48]],
    ['c2', 'c2', [110, 92]],
  ],
}

// Week 3 · Cone maze – race across without touching a cone
const maze: BookScene = {
  steps: 3, speed: 1.6,
  notes: {
    0: ["Hamma bir chiziqda to'p bilan. «Boshla!»: konuslarga tegmasdan narigi tomonga o'tish kerak", "Все с мячом на одной линии. «Старт!»: нужно пройти на другую сторону, не задев фишки"],
    1: ["Bolalar konuslar orasidan ehtiyot bo'lib o'tadi", "Дети аккуратно проходят между фишками"],
    2: ["Narigi chiziqda burilib, orqaga qaytadi", "На другой линии разворачиваются и идут обратно"],
    3: ["Konusga tekkan bola ogohlantirish oladi, uchinchisidan keyin chetda mashq qilib qaytadi", "Задевший фишку получает предупреждение, после третьего выполняет упражнение у края и возвращается"],
  },
  noteOnly: [0, 1, 2, 3],
  field: [AREA, ['cones', 'o', [64, 34, 80, 28, 96, 36, 112, 26, 128, 34, 146, 28, 58, 50, 74, 46, 90, 54, 108, 46, 122, 52, 140, 46, 156, 52, 68, 66, 86, 70, 104, 64, 120, 70, 138, 64, 154, 70]]],
  players: [
    coach(14, 40),
    { id: 'a', t: 'w', ball: true, p: [[48, 98], [[50, 82], [62, 74], [66, 58]], [[66, 42], [72, 30], [72, 16]]] },
    { id: 'b', t: 'r', ball: true, p: [[80, 98], [[78, 84], [78, 70], [82, 60]], [[82, 50], [88, 40], [88, 16]]] },
    { id: 'c', t: 'w', ball: true, p: [[112, 98], [[114, 82], [112, 72], [114, 58]], [[116, 44], [120, 36], [120, 16]]] },
    { id: 'd', t: 'r', ball: true, p: [[150, 98], [[146, 82], [148, 76], [148, 60]], [[148, 48], [137, 38], [137, 16]]] },
  ],
}

// Week 4 · Gates dribble – go through as many gates as you can in a minute
const gates: BookScene = {
  steps: 3, speed: 1.5,
  notes: {
    0: ["Har kimda to'p. Maydonda konus darvozachalar: bir daqiqada nechtasidan o'tishni sanaydi", "У каждого мяч. На поле воротца из фишек: считают, сколько воротец пройдут за минуту"],
    1: ["Darvozachadan o'tgach, keyingisiga yo'l oladi", "Пройдя воротца, идут к следующим"],
    2: ["Bir darvozachadan ketma-ket ikki marta o'tib bo'lmaydi", "Нельзя проходить одни воротца два раза подряд"],
    3: ["Variant: faqat o'ng yoki chap oyoq, ichki tomon yoki oyoq ustki qismi bilan", "Вариант: только правой или левой, внутренней стороной или подъёмом"],
  },
  noteOnly: [0, 1, 2, 3],
  field: [AREA, ['cones', 'y', [58, 30, 64, 24, 96, 24, 104, 24, 140, 20, 140, 28, 76, 52, 84, 56, 122, 48, 122, 56, 152, 50, 158, 56, 52, 72, 52, 80, 100, 82, 108, 82, 140, 80, 146, 74]]],
  players: [
    coach(),
    { id: 'a', t: 'r', ball: true, p: [[46, 42], [[56, 34], [61, 27]], [[70, 20], [100, 24]]] },
    { id: 'b', t: 'w', ball: true, p: [[150, 40], [[146, 30], [140, 24]], [[132, 16], [118, 20]]] },
    { id: 'c', t: 'r', ball: true, p: [[104, 50], [[96, 56], [80, 54]], [[70, 52], [60, 58]]] },
    { id: 'd', t: 'w', ball: true, p: [[108, 66], [[116, 58], [122, 52]], [[130, 44], [150, 46]]] },
    { id: 'e', t: 'w', ball: true, p: [[70, 92], [[60, 86], [52, 76]], [[48, 66], [56, 60]]] },
    { id: 'f', t: 'r', ball: true, p: [[128, 94], [[116, 86], [104, 82]], [[92, 80], [86, 72]]] },
  ],
}

// Week 4 · Base tag – taggers without a ball, safe bases of 3 cones, one player per base
const base = (x: number, y: number): Item => ['cones', 'b', [x - 4, y + 3, x + 4, y + 3, x, y - 4]]
const baseTag: BookScene = {
  steps: 4, speed: 1.2,
  notes: {
    0: ["Sariqlar quvlovchi, ularda to'p yo'q. Qolganlar to'p bilan. Konuslardan 4 ta «uycha»: uychada ushlab bo'lmaydi", "Жёлтые водят, они без мяча. Остальные с мячом. Из фишек 4 «домика»: в домике салить нельзя"],
    1: ["Qizil 1 uychaga kiradi: undagi oq 1 chiqishi kerak, uychada faqat bitta bola turadi", "Красный 1 заходит в домик: белый 1 должен выйти, в домике только один"],
    2: ["Oq 1 yangi joy izlaydi, quvlovchilar unga yaqinlashadi", "Белый 1 ищет новое место, водящие приближаются"],
    3: ["Quvlovchilar uychadan tashqaridagilarni quvlaydi", "Водящие ловят тех, кто вне домиков"],
    4: ["Ushlangan bola chetda to'p bilan mashq qilib qaytadi. Asta-sekin uychalar kamaytiriladi", "Пойманный выполняет упражнение с мячом у края и возвращается. Постепенно домиков становится меньше"],
  },
  noteOnly: [0, 1, 2, 3, 4],
  field: [AREA, base(64, 30), base(140, 26), base(66, 82), base(146, 80)],
  players: [
    coach(14, 30),
    { id: 't1', t: 'y', p: [[106, 46], [92, 40], [76, 34], [74, 36]] },
    { id: 't2', t: 'y', p: [[118, 64], [130, 70], [140, 76], [138, 72]] },
    { id: 'a', t: 'r', ball: true, p: [[90, 30], [[80, 30], [72, 31]], [64, 30], [64, 30]] },
    { id: 'b2', t: 'w', ball: true, p: [[64, 31], [64, 31], [[58, 44], [52, 58]], [48, 64]] },
    { id: 'c', t: 'r', ball: true, p: [[128, 72], [[136, 80], [146, 82]], [146, 81], [146, 81]] },
    { id: 'd', t: 'w', ball: true, p: [[100, 88], [[110, 84], [116, 92]], [[124, 96], [132, 92]]] },
    { id: 'e', t: 'w', ball: true, p: [[150, 46], [[146, 38], [140, 28]], [140, 28], [140, 28]] },
  ],
}

// Week 5 · Sharks & minnows – cross the deep-water channel without losing the ball
const sharks: BookScene = {
  steps: 4, speed: 1.3,
  notes: {
    0: ["Baliqchalar (oqlar) to'p bilan «chuqur suv» kanali tomon yuradi. Akulalar (qizillar) faqat kanal ichida yuradi", "Рыбки (белые) с мячом идут к каналу «глубокая вода». Акулы (красные) ходят только внутри канала"],
    1: ["Baliqchalar kanaldan o'tishga urinadi, qizil 1 oq 2 ning to'pini oladi", "Рыбки пытаются переплыть канал, красный 1 отбирает мяч у белого 2"],
    2: ["Akula to'pni kanaldan tashqariga urib chiqaradi. Qolganlar narigi tomonga o'tib oldi", "Акула выбивает мяч за пределы. Остальные переплыли"],
    3: ["To'pini yo'qotgan oq 2 ham akulaga aylanib, kanalga kiradi", "Белый 2, потерявший мяч, становится акулой и заходит в канал"],
    4: ["Baliqchalar orqaga kanal orqali o'tadi. To'p bilan qolgan oxirgi bola g'olib", "Рыбки плывут обратно через канал. Последний с мячом — победитель"],
  },
  noteOnly: [0, 1, 2, 3, 4],
  field: [AREA, ['line', 30, 46, 170, 46, true], ['line', 30, 62, 170, 62, true], ['cones', 'y', [30, 46, 30, 62, 170, 46, 170, 62, 100, 46, 100, 62]], ['zone', 30, 46, 140, 16, 'rgba(40,110,200,.22)']],
  players: [
    coach(14, 30),
    { id: 's1', t: 'r', p: [[70, 52], [70, 52], [62, 56], [62, 56]] },
    { id: 's2', t: 'r', p: [[132, 52], [132, 52], [128, 54], [116, 56]] },
    { id: 'm1', t: 'w', ball: true, p: [[44, 96], [[46, 84], [42, 74]], [[40, 60], [44, 50]], [[46, 40], [44, 20]]] },
    { id: 'm2', t: 'w', p: [[66, 94], [[64, 80], [62, 70]], [62, 66], [64, 64]] },
    { id: 'm3', t: 'w', ball: true, p: [[96, 96], [[98, 84], [96, 74]], [[94, 60], [100, 50]], [[104, 40], [104, 20]]] },
    { id: 'm4', t: 'w', ball: true, p: [[126, 96], [[124, 82], [130, 72]], [[134, 64], [140, 56]], [[146, 44], [146, 20]]] },
    { id: 'm5', t: 'w', ball: true, p: [[156, 94], [[154, 82], [158, 72]], [[162, 60], [160, 50]], [[156, 40], [160, 20]]] },
  ],
  balls: [['m2', 'm2', 's1', [16, 72]]],
}

// Week 5 · Pacman – Pacman passes into a player's legs, who then becomes Pacman
const pacman: BookScene = {
  steps: 4, speed: 1.25,
  notes: {
    0: ["Ikki Pakmen (P) to'p bilan yurib, boshqalarning oyog'iga tizzadan pastga pas beradi: qizil 1 va oq 1 ga tegdi", "Два Пакмена (P) с мячом пасуют другим в ноги ниже колена: попали в красного 1 и белого 1"],
    1: ["To'p tekkan qizil 1 va oq 1 doira tomon yuguradi", "Красный 1 и белый 1 бегут к кругу с мячами"],
    2: ["Ular doiradan to'p oladi: endi ular ham Pakmen", "Они берут мяч из круга: теперь они тоже Пакмены"],
    3: ["Yangi Pakmenlar to'p bilan boshqalar tomon yuradi", "Новые Пакмены ведут мяч к остальным"],
    4: ["Ular yugurayotgan bolalarga yaqinlashadi", "Они приближаются к бегущим"],
    5: ["Pas oyoqqa tegdi: tegilgan bola doiraga to'p olishga yuguradi. Oxirgi qolgan bola g'olib", "Пас попал в ноги: этот игрок бежит к кругу за мячом. Последний оставшийся побеждает"],
  },
  noteOnly: [0, 1, 2, 3, 4, 5],
  field: [['line', 30, 8, 170, 8], ['line', 30, 8, 30, 102], ['line', 170, 8, 170, 102], ['circle', 42, 44, 10], ['cones', 'y', [42, 33, 52, 44, 42, 55, 32, 44]], ['ball', 38, 41], ['ball', 44, 40], ['ball', 40, 47], ['ball', 46, 46]],
  players: [
    coach(14, 60),
    { id: 'pw', t: 'w', l: 'P', p: [[86, 18], [86, 18], [74, 26], [60, 36]] },
    { id: 'pr', t: 'r', l: 'P', p: [[150, 52], [146, 56]] },
    { id: 'r1', t: 'r', p: [[118, 30], [118, 30], [[90, 32], [56, 40]], [52, 42]] },
    { id: 'w1', t: 'w', p: [[104, 76], [104, 76], [[80, 66], [56, 50]], [50, 48]] },
    { id: 'w2', t: 'w', p: [[156, 92], [150, 94]] },
    { id: 'r2', t: 'r', p: [[56, 90], [64, 92]] },
    { id: 'w3', t: 'w', p: [[162, 26], [164, 30]] },
  ],
  balls: [['pw', [116, 34]], ['pr', [107, 79]], [[42, 44], [42, 44], [42, 44], 'r1'], [[44, 47], [44, 47], [44, 47], 'w1']],
}

// Scrimmage 3v3 on a small field with two small goals at each end
const scrimmage: BookScene = {
  steps: 5, speed: 1.15,
  field: [['area', 20, 12, 160, 86, 'my'], ['mini', 20, 30, 'r', 12], ['mini', 20, 80, 'r', 12], ['mini', 180, 30, 'l', 12], ['mini', 180, 80, 'l', 12]],
  players: [
    { id: 'r1', t: 'r', p: [[70, 40], [86, 36], [100, 32], [110, 32]] },
    { id: 'r2', t: 'r', p: [[60, 70], [80, 72], [104, 74], [126, 76], [148, 78]] },
    { id: 'r3', t: 'r', p: [[42, 55], [56, 55], [70, 55], [86, 56]] },
    { id: 'w1', t: 'w', p: [[130, 34], [124, 36], [118, 40], [122, 46]] },
    { id: 'w2', t: 'w', p: [[136, 66], [130, 66], [120, 60], [134, 70], [154, 74]] },
    { id: 'w3', t: 'w', p: [[156, 52], [150, 54], [148, 58], [152, 64], [160, 70]] },
  ],
  balls: [['r3', 'r1', 'r1', 'r2', [180, 80, 1]]],
}

export const U6_SCENES: Record<string, BookScene> = {
  'e6-1': surfaces, 'e6-2': redLight, 'e6-3': slot, 'e6-4': spell, 'e6-5': kickCoach, 'e6-6': ballTag, 'e6-7': bodyPart,
  'e6-8': coneDestruction, 'e6-9': maze, 'e6-10': gates, 'e6-11': baseTag, 'e6-12': sharks, 'e6-13': pacman, 'e6-14': scrimmage,
}
