import type { BookScene, Item, Player, Pt, Team } from './scene'

/**
 * "100 игр малыми составами" (D. Wright, Russian adaptation A. Gorokhov, 2021):
 * build-up, switching play and combination games, pages 60–110.
 * Drawn after the book's diagrams: red v blue, left GK yellow, right GK purple.
 * Book key: pass = solid line, run = dashed line.
 */
const P = (id: string, t: Team, p: (Pt | Pt[])[], l?: string): Player => ({ id, t, p, l })
const Q = (id: string, t: Team, at: Pt, l?: string): Player => ({ id, t, p: [at], l, quiet: true })

const GL: Item = ['goal', 4, 55, 'r', 12]
const GR: Item = ['goal', 196, 55, 'l', 12]
const FULL: Item[] = [['pitch', 'full'], GL, GR]
const gkL = (p: (Pt | Pt[])[] = [[9, 55]]) => P('gl', 'y', p)
const gkR = (p: (Pt | Pt[])[] = [[191, 55]]) => P('gr', 'k', p)

// p60 Build-up from the goal: 5×4, big goal + GK against two small goals, three zones
const buildFromGoal: BookScene = {
  steps: 4, speed: 1.25, key: 'fifa',
  notes: { 0: ["Qizillar o'rta zona orqali to'pni oldinga olib o'tib, 2 ta kichik darvozadan biriga uradi; ko'klar to'pni olsa katta darvozaga hujum qiladi.", "Красные через среднюю зону продвигают мяч и забивают в одни из двух малых ворот; синие после отбора атакуют большие ворота."] },
  field: [['area', 4, 4, 192, 102, 'c'], ['line', 68, 4, 68, 106, true], ['line', 132, 4, 132, 106, true], ['line', 4, 55, 68, 55, true],
    ['mini', 4, 30, 'r', 9], ['mini', 4, 80, 'r', 9], GR],
  players: [
    gkR(),
    P('cb1', 'r', [[160, 22], [160, 22], [158, 24], [156, 26]], '5'),
    P('cb2', 'r', [[160, 88], [164, 90], [164, 90], [160, 88]], '4'),
    P('m', 'r', [[104, 62], [108, 64], [124, 70], [120, 66]], '6'),
    P('r10', 'r', [[40, 34], [42, 34], [46, 30], [52, 30]], '10'),
    P('r8', 'r', [[40, 82], [42, 82], [44, 80], [44, 78]], '8'),
    P('b1', 'b', [[30, 40], [30, 40], [36, 38], [44, 36]]),
    P('b2', 'b', [[34, 72], [34, 72], [36, 74], [38, 76]]),
    P('b3', 'b', [[96, 55], [100, 58], [112, 64], [116, 64]]),
    P('b4', 'b', [[140, 55], [150, 70], [154, 78], [154, 80]]),
  ],
  balls: [['gr', 'cb2', 'm', 'r10']],
}

// p62 Build-up using the goalkeeper: a goal only counts if the own GK has touched the ball in the attack
const viaKeeper: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol faqat shu hujumda o'z darvozaboni to'pga tekkan bo'lsa hisoblanadi.", "Гол засчитывается, только если в этой атаке мяча коснулся свой вратарь."] },
  field: FULL,
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[150, 88], [156, 90], [156, 90], [150, 86], [146, 84]]),
    P('r2', 'r', [[124, 54], [126, 56], [118, 56], [114, 54], [112, 54]]),
    P('r3', 'r', [[80, 30], [80, 30], [70, 32], [[60, 36], [44, 42]], [40, 44]]),
    P('r4', 'r', [[150, 22], [152, 22], [146, 24], [140, 26], [134, 28]]),
    P('b1', 'b', [[120, 40], [130, 70], [136, 76], [128, 64], [124, 60]]),
    P('b2', 'b', [[100, 70], [104, 70], [110, 64], [110, 60], [106, 58]]),
    P('b3', 'b', [[60, 46], [60, 46], [58, 44], [50, 46], [46, 48]]),
    P('b4', 'b', [[70, 80], [70, 80], [70, 76], [64, 70], [60, 66]]),
  ],
  balls: [['gr', 'r1', 'r2', 'r3', [4, 52, 1]]],
}

// p64 Build-up with the holding midfielder: 4 targets + neutral #4 against a 2-2 press, three lanes, 2 small goals each end
const viaSix: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Ko'klar 2+2 tarzda bosadi. Qizillar 6-raqam orqali bosimni yorib, qarshi tomondagi kichik darvozaga uradi.", "Синие прессингуют 2+2. Красные через опорного проходят прессинг и забивают в малые ворота на другой стороне."] },
  field: [['area', 10, 8, 180, 94, 'c'], ['line', 10, 39, 190, 39, true], ['line', 10, 71, 190, 71, true],
    ['mini', 10, 24, 'r', 9], ['mini', 10, 86, 'r', 9], ['mini', 190, 24, 'l', 9], ['mini', 190, 86, 'l', 9]],
  players: [
    P('cb1', 'r', [[34, 46], [34, 46], [36, 46], [38, 46], [40, 46]], '5'),
    P('cb2', 'r', [[34, 64], [36, 66], [36, 66], [36, 66], [38, 66]], '4'),
    P('fb1', 'r', [[64, 18], [66, 18], [72, 16], [[96, 14], [122, 16]], [150, 20]], '2'),
    P('fb2', 'r', [[64, 92], [66, 92], [70, 92], [74, 90], [80, 88]], '3'),
    P('n', 'y', [[100, 56], [92, 58], [88, 56], [90, 52], [92, 50]], '6'),
    P('b1', 'b', [[66, 44], [62, 58], [60, 60], [62, 56], [66, 52]]),
    P('b2', 'b', [[66, 66], [64, 72], [64, 72], [68, 70], [70, 70]]),
    P('b3', 'b', [[124, 44], [118, 50], [110, 52], [116, 36], [130, 28]]),
    P('b4', 'b', [[124, 68], [120, 66], [114, 64], [114, 62], [116, 60]]),
  ],
  balls: [['cb1', 'cb2', 'n', 'fb1', [190, 24, 1]]],
}

// p66 3×3 high press (waves): GK + 2 CB + CM build up against three pressers, then attack three target goals
const highPress33: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Murabbiy to'pni darvozabonga oshirib bergani boshlash belgisi bo'ladi. Qizillar bosimdan chiqib kichik darvozaga uradi; keyingi uchlik (pushti) navbat kutadi.", "Сигнал к началу: тренер набрасывает мяч вратарю. Красные выходят из-под прессинга и забивают в малые ворота; следующая тройка (розовые) ждёт своей волны."] },
  field: [['pitch', 'right'], GR, ['mini', 60, 55, 'l', 9], ['mini', 64, 18, 'l', 9], ['mini', 64, 92, 'l', 9], ['ball', 30, 40], ['ball', 30, 46], ['ball', 34, 43]],
  players: [
    gkR([[190, 55], [190, 55], [189, 56], [189, 56], [189, 56]]),
    P('cb1', 'r', [[170, 28], [172, 24], [172, 24], [166, 26], [160, 28]]),
    P('cb2', 'r', [[170, 82], [172, 86], [170, 84], [166, 80], [160, 78]]),
    P('cm', 'r', [[136, 55], [140, 58], [[150, 60], [160, 56]], [150, 52], [[120, 44], [92, 30]]]),
    P('b1', 'b', [[130, 34], [146, 30], [156, 30], [154, 28], [140, 32]]),
    P('b2', 'b', [[130, 76], [146, 80], [156, 82], [152, 78], [140, 70]]),
    P('b3', 'b', [[110, 55], [124, 55], [138, 56], [146, 54], [134, 48]]),
    Q('o1', 'o', [40, 30]), Q('o2', 'o', [40, 55]), Q('o3', 'o', [40, 80]),
  ],
  balls: [['gr', 'gr', 'cm', 'cm', [64, 20, 1]]],
}

// p67 Build-up using diamonds: CB–FB–CM–#10 on each side, one big goal, three target goals; flanks play independently
const diamonds: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Romb ichida pas berib, bosimni chetlab o'tish va nishon darvozaga chiqish kerak.", "Передачами внутри ромба нужно обойти прессинг и выйти к целевым воротам."] },
  field: [['pitch', 'right'], GR, ['line', 60, 36, 196, 36, true], ['line', 60, 74, 196, 74, true],
    ['mini', 60, 55, 'l', 9], ['mini', 64, 18, 'l', 9], ['mini', 64, 92, 'l', 9]],
  players: [
    gkR(),
    P('r5', 'r', [[170, 78], [172, 82], [172, 82], [170, 80], [168, 78]], '5'),
    P('r2', 'r', [[146, 96], [146, 98], [140, 98], [[124, 98], [110, 94]], [96, 92]], '2'),
    P('r4', 'r', [[130, 58], [138, 62], [140, 66], [138, 66], [134, 64]], '4'),
    P('r10', 'r', [[104, 84], [104, 84], [112, 80], [108, 76], [100, 72]], '10'),
    P('r6', 'r', [[170, 32], [170, 32], [168, 30], [168, 30], [166, 30]], '6'),
    P('r3', 'r', [[146, 14], [146, 14], [142, 14], [140, 14], [138, 14]], '3'),
    P('r8', 'r', [[104, 26], [104, 26], [108, 28], [110, 30], [110, 30]], '8'),
    P('b1', 'b', [[146, 72], [156, 78], [148, 72], [140, 82], [128, 88]]),
    P('b2', 'b', [[120, 90], [124, 90], [130, 92], [130, 90], [118, 88]]),
    P('b3', 'b', [[116, 60], [124, 62], [130, 64], [126, 68], [118, 72]]),
    P('b4', 'b', [[146, 34], [150, 32], [150, 32], [148, 34], [146, 36]]),
    P('b5', 'b', [[118, 20], [118, 20], [120, 22], [120, 24], [120, 26]]),
  ],
  balls: [['gr', 'r5', 'r4', 'r2', [64, 90, 1]]],
}

// p69 Classic switch: a goal counts only after the ball has been in both flank zones
const classicSwitch: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol faqat to'p hujum davomida ikkala qanot zonasida bo'lgan bo'lsa hisoblanadi.", "Гол засчитывается, только если мяч в этой атаке побывал в обеих фланговых зонах."] },
  field: [...FULL, ['line', 4, 24, 196, 24, true], ['line', 4, 86, 196, 86, true]],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[104, 50], [106, 50], [108, 48], [110, 48], [110, 48]]),
    P('r2', 'r', [[130, 30], [[124, 22], [116, 14]], [114, 14], [114, 16], [114, 18]]),
    P('r3', 'r', [[140, 82], [140, 86], [[132, 92], [124, 96]], [116, 92], [110, 88]]),
    P('r4', 'r', [[70, 60], [70, 60], [68, 62], [[60, 62], [50, 58]], [44, 56]]),
    P('b1', 'b', [[90, 40], [100, 34], [108, 24], [110, 30], [108, 36]]),
    P('b2', 'b', [[84, 64], [88, 60], [90, 62], [100, 76], [104, 80]]),
    P('b3', 'b', [[56, 46], [56, 46], [56, 50], [56, 56], [52, 56]]),
    P('b4', 'b', [[64, 84], [66, 84], [70, 84], [74, 82], [72, 74]]),
  ],
  balls: [['r1', 'r2', 'r3', 'r4', [4, 54, 1]]],
}

// p70 Four goals: each team defends 2 small goals and attacks 2; flank zones, no keepers
const fourGoals: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Har jamoa 2 ta darvozani himoya qiladi va 2 tasiga hujum qiladi. To'p egasi qaysi darvoza «yopiq» ekanini ko'rib, o'yinni ochiq tomonga o'tkazadi.", "Каждая команда защищает двое ворот и атакует двое других. Владеющий мячом видит, какие ворота «закрыты», и переводит игру в открытую сторону."] },
  field: [['area', 6, 6, 188, 98, 'c'], ['line', 6, 26, 194, 26, true], ['line', 6, 84, 194, 84, true],
    ['mini', 6, 36, 'r', 10], ['mini', 6, 74, 'r', 10], ['mini', 194, 36, 'l', 10], ['mini', 194, 74, 'l', 10]],
  players: [
    P('r1', 'r', [[150, 46], [150, 46], [148, 48], [146, 50]]),
    P('r2', 'r', [[74, 44], [[72, 40], [70, 42]], [72, 44], [74, 46]]),
    P('r3', 'r', [[60, 90], [56, 86], [[48, 82], [36, 76]], [34, 76]]),
    P('r4', 'r', [[150, 92], [146, 90], [142, 88], [140, 86]]),
    P('b1', 'b', [[110, 46], [100, 46], [92, 50], [88, 54]]),
    P('b2', 'b', [[60, 60], [60, 56], [52, 62], [44, 70]]),
    P('b3', 'b', [[48, 30], [52, 34], [52, 40], [50, 46]]),
    P('b4', 'b', [[140, 20], [130, 24], [124, 30], [120, 36]]),
  ],
  balls: [['r1', 'r2', 'r3', [6, 74, 1]]],
}

// p73 Six goals: 2 big goals with keepers + 4 target goals in the flank zones; levels 1–4 (side goals, big goal, after a switch, after a cross)
const sixGoals: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["O'yin «darajalar» bilan boradi: 1 — chetdagi darvozalardan biriga 2 gol (faqat qanotdan); 2 — katta darvozaga gol; 3 — o'yinni qanotdan qanotga o'tkazgandan keyin gol; 4 — oshirmadan keyin gol.", "Игра идёт по уровням: 1 — 2 гола в боковые ворота (только с фланга); 2 — гол в большие ворота; 3 — гол после перевода игры с фланга на фланг; 4 — гол после навеса."] },
  field: [...FULL, ['line', 4, 28, 196, 28, true], ['line', 4, 82, 196, 82, true],
    ['mini', 4, 15, 'r', 9], ['mini', 4, 95, 'r', 9], ['mini', 196, 15, 'l', 9], ['mini', 196, 95, 'l', 9]],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[124, 62], [124, 62], [126, 60], [128, 60]]),
    P('r2', 'r', [[82, 30], [[78, 24], [72, 16]], [56, 16], [50, 18]]),
    P('r3', 'r', [[110, 18], [112, 20], [112, 22], [110, 24]]),
    P('r4', 'r', [[86, 70], [84, 70], [80, 66], [76, 62]]),
    P('r5', 'r', [[150, 94], [150, 94], [146, 92], [142, 90]]),
    P('b1', 'b', [[70, 40], [70, 36], [64, 26], [58, 24]]),
    P('b2', 'b', [[44, 58], [44, 58], [44, 56], [42, 54]]),
    P('b3', 'b', [[104, 54], [108, 54], [106, 50], [100, 46]]),
    P('b4', 'b', [[60, 92], [60, 90], [60, 86], [60, 84]]),
    P('b5', 'b', [[126, 30], [122, 26], [118, 26], [116, 28]]),
  ],
  balls: [['r1', 'r2', 'r2', [4, 16, 1]]],
}

// p76 Back-to-back goals in the centre: score in either goal; quarters can be used for rules (switch before scoring)
const backToBack: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Maydon markazida ikkita darvoza bir-biriga orqa qilib qo'yiladi; har jamoa ikkalasiga ham gol ura oladi.", "В центре поля двое ворот поставлены спина к спине; каждая команда может забивать в любые."] },
  field: [['area', 6, 6, 188, 98, 'c'], ['line', 6, 55, 194, 55, true], ['line', 100, 6, 100, 104, true], ['goal', 95, 55, 'l', 14], ['goal', 105, 55, 'r', 14]],
  players: [
    P('r1', 'r', [[166, 16], [166, 16], [164, 18], [162, 20]]),
    P('r2', 'r', [[70, 26], [68, 24], [68, 26], [68, 28]]),
    P('r3', 'r', [[40, 74], [40, 74], [[54, 74], [66, 70]], [70, 66]]),
    P('r4', 'r', [[150, 78], [150, 78], [148, 74], [146, 72]]),
    P('b1', 'b', [[134, 26], [126, 24], [110, 24], [98, 28]]),
    P('b2', 'b', [[72, 40], [72, 40], [76, 44], [80, 50]]),
    P('b3', 'b', [[120, 68], [120, 68], [118, 66], [116, 64]]),
    P('b4', 'b', [[156, 88], [156, 88], [154, 86], [152, 84]]),
  ],
  balls: [['r1', 'r2', 'r3', [95, 56, 1]]],
}

// p79 Switch to score: 3×3 in one square above the box, 1×1 (#10) in the other, wingers #7 and #11 on the outside
const switchToScore: BookScene = {
  steps: 4, speed: 1.25, key: 'fifa',
  notes: { 0: ["Qizillar o'yinni o'tkazib gol urishi kerak: 1-sxema — 10-raqam orqali qo'shni kvadratga, keyin qanotga; 2-sxema — to'g'ridan-to'g'ri qanotga uzun pas.", "Красные должны перевести игру и забить: схема 1 — через №10 в соседний квадрат, затем на вингера; схема 2 — длинной передачей прямо на вингера."] },
  field: [['pitch', 'right'], GR, ['zone', 100, 6, 48, 48], ['zone', 100, 56, 48, 48]],
  players: [
    gkR(),
    P('r1', 'r', [[112, 16], [112, 16], [114, 18], [116, 20]]),
    P('r2', 'r', [[136, 22], [130, 18], [130, 20], [130, 22]]),
    P('r3', 'r', [[124, 44], [124, 46], [126, 46], [126, 46]]),
    P('b1', 'b', [[120, 26], [118, 22], [120, 26], [122, 28]]),
    P('b2', 'b', [[134, 36], [132, 30], [130, 34], [130, 36]]),
    P('b3', 'b', [[110, 38], [110, 34], [112, 38], [114, 40]]),
    P('r10', 'r', [[124, 70], [[120, 64], [118, 62]], [118, 64], [120, 66]], '10'),
    P('b10', 'b', [[130, 78], [126, 70], [124, 68], [124, 68]]),
    P('w7', 'y', [[124, 7]], '7'),
    P('w11', 'y', [[136, 104], [136, 104], [[148, 102], [160, 96]], [178, 70]], '11'),
  ],
  balls: [['r2', 'r10', 'w11', [196, 58, 1]]],
}

// p81 Ball over the line: no goals – score by dribbling or passing into the end zone and controlling the ball there
const overTheLine: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol hisoblanishi uchun to'pni zonaga olib kirish yoki zonaga yugurgan sherikka pas berish kerak, sherik to'pni nazoratda to'xtatadi.", "Гол засчитывается, если завести мяч в зону ведением или передать партнёру, вбегающему в зону, и тот остановит мяч под контролем."] },
  field: [['area', 14, 10, 172, 90, 'c'], ['zone', 14, 10, 30, 90], ['zone', 156, 10, 30, 90]],
  players: [
    P('r1', 'r', [[150, 22], [150, 22], [148, 24], [146, 26]]),
    P('r2', 'r', [[124, 92], [124, 92], [120, 90], [116, 88]]),
    P('r3', 'r', [[90, 44], [84, 42], [[60, 46], [36, 62]], [30, 66]]),
    P('r4', 'r', [[100, 14], [100, 14], [96, 16], [92, 18]]),
    P('b1', 'b', [[118, 30], [122, 50], [118, 66], [110, 70]]),
    P('b2', 'b', [[96, 70], [104, 78], [100, 76], [96, 74]]),
    P('b3', 'b', [[70, 32], [70, 36], [60, 44], [54, 52]]),
    P('b4', 'b', [[74, 64], [72, 66], [66, 68], [60, 70]]),
  ],
  balls: [['r1', 'r2', 'r3', 'r3']],
}

// p82 Pass and supporting run: pass into the end zone for a runner; a second player supports to receive the square pass there
const passAndSupport: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol uchun jamoa zonaga pas beradi, unga bir o'yinchi yuguradi, ikkinchisi yordamga yugurib, zonada ko'ndalang pas oladi.", "Чтобы забить, команда отдаёт передачу в зону, туда вбегает один игрок, а второй делает забегание в поддержку и получает в зоне поперечную передачу."] },
  field: [['area', 14, 10, 172, 90, 'c'], ['zone', 14, 10, 30, 90], ['zone', 156, 10, 30, 90]],
  players: [
    P('r1', 'r', [[136, 90], [136, 90], [134, 88], [132, 86]]),
    P('r2', 'r', [[60, 26], [[44, 20], [30, 18]], [28, 18], [28, 20]]),
    P('r3', 'r', [[54, 80], [50, 84], [[38, 90], [28, 92]], [28, 92]]),
    P('r4', 'r', [[130, 40], [128, 40], [124, 42], [120, 44]]),
    P('r5', 'r', [[100, 54], [100, 54], [96, 56], [92, 58]]),
    P('r6', 'r', [[150, 18], [150, 18], [146, 20], [140, 22]]),
    P('b1', 'b', [[76, 36], [64, 32], [48, 30], [40, 34]]),
    P('b2', 'b', [[84, 72], [80, 76], [66, 80], [52, 84]]),
    P('b3', 'b', [[112, 30], [112, 30], [110, 32], [108, 34]]),
    P('b4', 'b', [[106, 76], [108, 78], [108, 78], [106, 76]]),
    P('b5', 'b', [[120, 60], [120, 62], [118, 62], [116, 62]]),
    P('b6', 'b', [[76, 56], [70, 56], [64, 56], [60, 56]]),
  ],
  balls: [['r1', 'r2', 'r3', 'r3']],
}

// p84 Third-man run: a goal only counts after a "third man" combination
const thirdMan: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol faqat «uchinchi o'yinchi» kombinatsiyasidan keyin hisoblanadi: A to'pni B ga beradi, B uni C ga tashlab beradi, C esa oldinga yugurgan D ga yoruvchi pas uzatadi.", "Гол засчитывается только после комбинации «на третьего»: A отдаёт B, B скидывает C, а C проникающей передачей находит D, который уже начал рывок."] },
  field: [...FULL, ['circle', 110, 40, 7]],
  players: [
    gkL(), gkR(),
    P('a', 'r', [[146, 62], [146, 62], [144, 60], [142, 58], [140, 58]], 'A'),
    P('b', 'r', [[118, 46], [110, 40], [110, 40], [108, 40], [106, 40]], 'B'),
    P('c', 'r', [[130, 22], [126, 24], [124, 24], [122, 26], [120, 28]], 'C'),
    P('d', 'r', [[100, 72], [100, 72], [96, 70], [[80, 64], [58, 56]], [50, 56]], 'D'),
    P('b1', 'b', [[96, 44], [102, 44], [104, 42], [100, 46], [90, 50]]),
    P('b2', 'b', [[116, 64], [116, 60], [120, 50], [118, 40], [116, 36]]),
    P('b3', 'b', [[70, 70], [70, 70], [70, 68], [66, 64], [58, 60]]),
    P('b4', 'b', [[80, 30], [82, 30], [84, 32], [84, 36], [80, 40]]),
  ],
  balls: [['a', 'b', 'c', 'd', [4, 56, 1]]],
}

// p85 3×3 with end zones: score by passing to a partner who times the run into the end zone (over, round or through)
const threeEndZones: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol urish uchun to'p zonaga o'z vaqtida yugurgan sherikka uzatilishi kerak.", "Чтобы забить, мяч нужно отдать партнёру, вовремя вбежавшему в зону."] },
  field: [['area', 30, 14, 140, 82, 'c'], ['zone', 30, 14, 26, 82], ['zone', 144, 14, 26, 82], ['mini', 30, 55, 'r', 10], ['mini', 170, 55, 'l', 10]],
  players: [
    P('r1', 'r', [[88, 30], [88, 30], [90, 32], [92, 34]]),
    P('r2', 'r', [[110, 62], [116, 58], [118, 58], [120, 60]]),
    P('r3', 'r', [[104, 86], [108, 86], [[130, 80], [152, 64]], [160, 58]]),
    P('b1', 'b', [[104, 40], [112, 44], [116, 48], [120, 52]]),
    P('b2', 'b', [[126, 70], [128, 66], [132, 66], [140, 64]]),
    P('b3', 'b', [[76, 56], [80, 50], [84, 48], [88, 48]]),
  ],
  balls: [['r1', 'r2', 'r3', [170, 56, 1]]],
}

// p87 4×4+3 (positional game): two 12 × 12 m squares, reds on the outside, 3 yellow neutrals at the ends and in the middle
const fourFourThree: BookScene = {
  steps: 5, speed: 1.15, key: 'fifa',
  notes: { 0: ["Qizillar 3 neytral (sariq) bilan to'pni ushlaydi, ko'klar olib qo'yishga harakat qiladi. To'pni yo'qotgan jamoa darhol pressing qiladi, olgan jamoa esa chetlarga chiqadi.", "Красные вместе с 3 нейтральными (жёлтые) держат мяч, синие отбирают. Потерявшая мяч команда сразу прессингует, а отобравшая выходит на края."] },
  field: [['area', 40, 12, 120, 86, 'c'], ['line', 100, 12, 100, 98]],
  players: [
    P('r1', 'r', [[70, 12], [70, 12], [72, 12], [72, 12], [72, 12]]),
    P('r2', 'r', [[70, 98], [70, 98], [68, 98], [68, 98], [70, 98]]),
    P('r3', 'r', [[130, 12], [130, 12], [130, 12], [128, 12], [128, 12]]),
    P('r4', 'r', [[130, 98], [130, 98], [130, 98], [132, 98], [134, 98]]),
    P('n1', 'y', [[40, 55]]), P('n2', 'y', [[100, 55], [100, 55], [100, 50], [100, 52], [100, 54]]), P('n3', 'y', [[160, 55]]),
    P('b1', 'b', [[66, 36], [64, 30], [74, 36], [78, 40], [78, 42]]),
    P('b2', 'b', [[66, 74], [64, 70], [72, 66], [80, 68], [80, 70]]),
    P('b3', 'b', [[134, 36], [134, 36], [126, 44], [124, 60], [130, 66]]),
    P('b4', 'b', [[134, 74], [134, 74], [128, 66], [130, 74], [140, 76]]),
  ],
  balls: [['n1', 'r1', 'n2', 'r4', 'n3']],
}

// p90 #10 in the diagonal pocket: 2×2 in one half, full-backs on the outside, #10 waits in the opposite pocket
const diagonalPocket: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["10-raqam doim to'pga qarama-qarshi tomonda, diagonal «cho'ntak»da turadi va to'pni faqat o'sha yerda oladi.", "№10 всегда находится в диагональном «кармане» на стороне, противоположной мячу, и получает мяч только там."] },
  field: [['area', 40, 14, 120, 82, 'c'], ['line', 100, 14, 100, 96], ['line', 40, 55, 160, 55, true]],
  players: [
    P('t1', 'k', [[34, 55]]), P('t2', 'k', [[166, 55]]),
    P('r1', 'r', [[58, 38], [62, 34], [64, 34], [64, 36], [64, 36]]),
    P('r2', 'r', [[84, 72], [80, 76], [80, 80], [82, 80], [82, 80]]),
    P('b1', 'b', [[74, 30], [68, 40], [70, 46], [72, 48], [72, 48]]),
    P('b2', 'b', [[88, 50], [84, 60], [80, 70], [80, 70], [80, 70]]),
    P('fb1', 'y', [[70, 100], [70, 100], [74, 100], [74, 100], [74, 100]], 'FB'),
    P('fb2', 'y', [[130, 10]], 'FB'),
    P('r10', 'r', [[138, 30], [138, 30], [136, 30], [140, 32], [146, 36]], '10'),
  ],
  balls: [['t1', 'r1', 'fb1', 'r10', 't2']],
}

// p91 Combination corridor: in the middle third touches are limited (1–2), free play in the end thirds
const corridor: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Murabbiy teginishlarni cheklaydi (1 yoki 2), yakunlash zonalarida esa cheklov yo'q.", "Тренер ограничивает касания (1 или 2), а в зонах завершения ограничений нет."] },
  field: [...FULL, ['zone', 82, 4, 36, 102]],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[164, 20], [164, 20], [162, 22], [160, 24], [158, 26]]),
    P('r2', 'r', [[124, 30], [[118, 24], [112, 20]], [112, 20], [110, 22], [108, 24]]),
    P('r3', 'r', [[134, 54], [128, 52], [126, 50], [124, 50], [122, 50]]),
    P('r4', 'r', [[100, 86], [96, 86], [[86, 84], [74, 82]], [64, 80], [60, 78]]),
    P('b1', 'b', [[100, 40], [104, 32], [110, 30], [104, 44], [98, 56]]),
    P('b2', 'b', [[150, 40], [148, 36], [144, 40], [138, 46], [134, 50]]),
    P('b3', 'b', [[60, 46], [60, 46], [60, 52], [60, 62], [56, 66]]),
    P('b4', 'b', [[150, 76], [150, 74], [146, 72], [140, 70], [136, 70]]),
  ],
  balls: [['gr', 'r1', 'r2', 'r3', 'r4']],
}

// p93 The ideal pass: blues press high in the reds' half; reds break the press with a penetrating forward pass
const idealPass: BookScene = {
  steps: 4, speed: 1.25, key: 'fifa',
  notes: { 0: ["O'yin bir yarmida boshlanadi: ko'klar yuqori pressing qilib gol urishga intiladi, qizillar esa bosimni yorib, raqib yarmiga «ideal pas» berishga harakat qiladi.", "Игра начинается на одной половине: синие высоко прессингуют и стремятся забить, красные пытаются взломать прессинг «идеальной передачей» на половину соперника."] },
  field: [...FULL, ['cones', 'o', [100, 4, 100, 30, 100, 55, 100, 80, 100, 106]]],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[126, 92], [126, 92], [128, 90], [130, 88]]),
    P('r2', 'r', [[148, 74], [150, 72], [150, 72], [148, 70]]),
    P('r3', 'r', [[150, 50], [152, 48], [150, 50], [148, 52]]),
    P('r4', 'r', [[118, 22], [116, 22], [[96, 18], [70, 16]], [62, 18]]),
    P('b1', 'b', [[120, 80], [136, 80], [142, 72], [140, 66]]),
    P('b2', 'b', [[136, 62], [140, 66], [146, 60], [144, 56]]),
    P('b3', 'b', [[130, 46], [136, 48], [142, 48], [140, 46]]),
    P('b4', 'b', [[150, 30], [152, 36], [150, 40], [146, 40]]),
  ],
  balls: [['r1', 'r2', 'r3', [70, 16, 2]]],
}

// p95 Through the thirds: players restricted to thirds – 1v1 up front, reds 3v4 in midfield, 2v1 at the back
const throughThirds: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Bu misolda qizillar o'rta zonada ozchilikda (3×4): hujumda 1×1, himoyada 2×1. Qizillar yarim himoyachisi orqali to'pni oxirgi uchdan birga, hujumchiga yetkazishi kerak.", "В этом примере красные в меньшинстве в центре (3×4): в атаке 1×1, в обороне 2×1. Красные через полузащитника должны доставить мяч нападающему в последнюю треть."] },
  field: [...FULL, ['zone', 68, 4, 64, 102], ['text', 36, 12, '1×1'], ['text', 100, 12, '3×4'], ['text', 164, 12, '2×1']],
  players: [
    gkL(), gkR(),
    P('r5', 'r', [[156, 32], [156, 32], [154, 34], [152, 36], [150, 38]], '5'),
    P('r6', 'r', [[154, 86], [156, 88], [156, 88], [154, 86], [152, 84]], '6'),
    P('bb', 'b', [[166, 55], [162, 64], [160, 72], [158, 72], [156, 70]]),
    P('r4', 'r', [[122, 60], [124, 62], [[128, 66], [126, 70]], [122, 68], [118, 66]], '4'),
    P('r8', 'r', [[112, 34], [112, 34], [110, 36], [106, 40], [104, 42]], '8'),
    P('r10', 'r', [[102, 80], [102, 80], [100, 78], [96, 74], [94, 72]], '10'),
    P('m1', 'b', [[110, 24], [110, 26], [112, 30], [110, 36], [108, 40]]),
    P('m2', 'b', [[86, 44], [88, 46], [92, 52], [96, 56], [96, 58]]),
    P('m3', 'b', [[86, 68], [88, 68], [94, 70], [98, 68], [98, 68]]),
    P('m4', 'b', [[112, 92], [114, 90], [118, 80], [116, 74], [112, 72]]),
    P('r9', 'r', [[56, 66], [56, 66], [58, 64], [[52, 58], [40, 56]], [34, 56]], '9'),
    P('d', 'b', [[50, 56], [50, 56], [52, 58], [44, 58], [38, 58]]),
  ],
  balls: [['gr', 'r6', 'r4', 'r9', [4, 55, 1]]],
}

// p97 Three, two, one!: 3 touches in the own third, 2 in the middle, 1 in the final third
const threeTwoOne: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["Teginishlar uchdan birlarga qarab cheklanadi: o'z zonasida 3, o'rtada 2, oxirgi uchdan birda faqat 1 teginish.", "Касания ограничены по третям: в своей 3, в средней 2, в последней только 1."] },
  field: [...FULL, ['zone', 68, 4, 64, 102], ['text', 36, 12, '1'], ['text', 100, 12, '2'], ['text', 164, 12, '3']],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[170, 20], [170, 20], [168, 22], [166, 24], [164, 26]]),
    P('r2', 'r', [[166, 84], [168, 86], [166, 86], [162, 84], [160, 82]]),
    P('r3', 'r', [[100, 18], [100, 18], [[90, 16], [80, 16]], [78, 18], [76, 20]]),
    P('r4', 'r', [[90, 92], [90, 92], [[82, 96], [72, 98]], [68, 96], [64, 92]]),
    P('r5', 'r', [[66, 46], [66, 46], [66, 50], [[60, 56], [50, 58]], [46, 58]]),
    P('b1', 'b', [[150, 30], [154, 26], [158, 34], [150, 44], [144, 50]]),
    P('b2', 'b', [[150, 76], [150, 76], [156, 80], [150, 82], [146, 80]]),
    P('b3', 'b', [[112, 54], [112, 54], [108, 60], [96, 70], [88, 74]]),
    P('b4', 'b', [[46, 80], [46, 80], [50, 82], [56, 84], [56, 80]]),
    P('b5', 'b', [[60, 30], [60, 30], [62, 34], [58, 44], [54, 50]]),
  ],
  balls: [['gr', 'r1', 'r2', 'r4', 'r5']],
}

// p100 No back passes: the team in possession may not pass backwards – forward passes, runs and dribbling
const noBackPass: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Cheklov: to'p egasi bo'lgan jamoa orqaga pas bera olmaydi.", "Ограничение: команда с мячом не может отдавать назад."] },
  field: FULL,
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[168, 82], [168, 82], [166, 80], [164, 78]]),
    P('r2', 'r', [[130, 60], [126, 58], [124, 58], [122, 60]]),
    P('r3', 'r', [[84, 92], [80, 90], [[70, 86], [56, 76]], [44, 66]]),
    P('r4', 'r', [[106, 30], [106, 30], [100, 34], [92, 38]]),
    P('b1', 'b', [[140, 70], [146, 72], [138, 66], [130, 64]]),
    P('b2', 'b', [[100, 64], [106, 62], [110, 62], [100, 70]]),
    P('b3', 'b', [[62, 74], [62, 74], [64, 76], [56, 70]]),
    P('b4', 'b', [[70, 40], [70, 40], [70, 44], [66, 50]]),
  ],
  balls: [['r1', 'r2', 'r3', [4, 56, 1]]],
}

// p101 Wall pass to score: a goal only counts after a 1-2 (draw the defender, or the classic wall pass round him)
const wallToScore: BookScene = {
  steps: 4, speed: 1.2, key: 'fifa',
  notes: { 0: ["Gol faqat devor pasdan (1-2) keyin hisoblanadi.", "Гол засчитывается только после «стенки» (1-2)."] },
  field: FULL,
  players: [
    gkL(), gkR(),
    P('a', 'r', [[132, 62], [130, 62], [[118, 72], [100, 66]], [86, 60]]),
    P('b', 'r', [[110, 44], [[112, 48], [112, 50]], [112, 50], [112, 50]]),
    P('r3', 'r', [[150, 20], [150, 20], [146, 22], [140, 26]]),
    P('r4', 'r', [[70, 36], [70, 36], [66, 38], [62, 40]]),
    P('d', 'b', [[118, 58], [122, 58], [120, 60], [112, 60]]),
    P('b2', 'b', [[96, 34], [100, 38], [102, 42], [100, 46]]),
    P('b3', 'b', [[66, 62], [66, 62], [66, 62], [70, 60]]),
    P('b4', 'b', [[140, 34], [140, 34], [138, 34], [134, 36]]),
  ],
  balls: [['a', 'b', 'a', [4, 56, 1]]],
}

// p107 Playmaker: each team picks a playmaker who must be involved in every scoring attack
const playmaker: BookScene = {
  steps: 5, speed: 1.2, key: 'fifa',
  notes: { 0: ["U natijali hujumda to'pda qatnashgan bo'lishi shart, aks holda gol hisoblanmaydi.", "Он обязан участвовать в результативной атаке, иначе гол не засчитывается."] },
  field: [...FULL, ['circle', 124, 56, 9]],
  players: [
    gkL(), gkR(),
    P('r1', 'r', [[150, 92], [150, 92], [148, 90], [146, 88], [144, 86]]),
    P('pm', 'r', [[130, 58], [124, 56], [124, 56], [122, 56], [120, 56]], 'PM'),
    P('r3', 'r', [[124, 30], [126, 26], [128, 22], [126, 22], [124, 22]]),
    P('r4', 'r', [[100, 22], [100, 22], [[90, 18], [70, 18]], [62, 20], [58, 22]]),
    P('b1', 'b', [[110, 62], [116, 58], [118, 54], [114, 50], [110, 48]]),
    P('b2', 'b', [[136, 70], [132, 64], [130, 60], [130, 56], [128, 54]]),
    P('b3', 'b', [[66, 44], [66, 44], [64, 38], [60, 32], [56, 30]]),
    P('b4', 'b', [[96, 40], [100, 38], [104, 32], [100, 28], [94, 28]]),
  ],
  balls: [['r1', 'pm', 'r3', 'r4', [4, 54, 1]]],
}

// p110 Counter-attack: narrow pitch – win the ball back and play forward quickly
const counter: BookScene = {
  steps: 4, speed: 1.15, key: 'fifa',
  notes: { 0: ["Kenglik yo'qligi tez va to'g'ri chiziqli hujumni rag'batlantiradi: to'pni olib qo'ygan jamoa darhol oldinga o'ynaydi.", "Отсутствие ширины провоцирует быструю прямолинейную атаку: отобрать мяч и сразу играть вперёд."] },
  field: [['area', 4, 26, 192, 58, 'c'], ['line', 100, 26, 100, 84], ['goal', 4, 55, 'r', 12], ['goal', 196, 55, 'l', 12], ['circle', 148, 56, 9]],
  players: [
    P('gl', 'y', [[9, 55]]), P('gr', 'k', [[191, 55]]),
    P('b1', 'b', [[116, 78], [116, 78], [118, 76], [122, 74]]),
    P('b2', 'b', [[160, 56], [158, 58], [162, 60], [170, 60]]),
    P('b3', 'b', [[176, 34], [174, 36], [166, 40], [156, 42]]),
    P('b4', 'b', [[150, 30], [148, 32], [140, 36], [128, 40]]),
    P('r1', 'r', [[156, 60], [150, 56], [148, 54], [146, 54]]),
    P('r2', 'r', [[140, 40], [136, 40], [[116, 38], [92, 36]], [74, 40]]),
    P('r3', 'r', [[166, 72], [164, 70], [156, 66], [150, 64]]),
    P('r4', 'r', [[170, 46], [168, 46], [160, 48], [150, 50]]),
  ],
  balls: [['b1', 'r1', 'r2', [4, 54, 1]]],
}

export const SSG100_A: Record<string, BookScene> = {
  's100-60': buildFromGoal, 's100-62': viaKeeper, 's100-64': viaSix, 's100-66': highPress33, 's100-67': diamonds,
  's100-69': classicSwitch, 's100-70': fourGoals, 's100-73': sixGoals, 's100-76': backToBack, 's100-79': switchToScore,
  's100-81': overTheLine, 's100-82': passAndSupport, 's100-84': thirdMan, 's100-85': threeEndZones, 's100-87': fourFourThree,
  's100-90': diagonalPocket, 's100-91': corridor, 's100-93': idealPass, 's100-95': throughThirds, 's100-97': threeTwoOne,
  's100-100': noBackPass, 's100-101': wallToScore, 's100-107': playmaker, 's100-110': counter,
}
