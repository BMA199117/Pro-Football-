import type { BookScene, More, Pt, Step } from './scene'
import { persp } from './barca-util'
import { replay } from './more-util'

/**
 * "Barça Academy Coaching U7-12": passing and receiving, rondos (book page in the id).
 * Blue = Barça, white / yellow = defenders or second team, T = coach. Pass = dashed, run = solid, dribble = wavy.
 */
const S = { speed: 1.2 }
const SQ: [number, number, number, number] = [55, 8, 145, 102]

// p44 "Back to you": 3 servers with a ball each; the receiver loses the marker, receives and plays back in one touch
const b44 = persp([[333, 388], [753, 388], [222, 793], [860, 793]], SQ, false)
const bc44: BookScene = {
  ...S, steps: 7,
  notes: { 0: ["O'rtadagi o'yinchi qo'riqchidan ajralib chiqib (yolg'on harakat bilan), uzatuvchidan to'p oladi va bir teginishda qaytaradi, keyin keyingi uzatuvchiga ochiladi.", "Игрок в центре уходит от опекуна (ложным движением), получает мяч от подающего и возвращает в одно касание, затем открывается под следующего."] },
  field: [b44.area('cr')],
  players: [
    b44.pl('co', 'c', 'T', [[220, 580]]),
    b44.pl('s5', 'b', undefined, [[360, 402]]), b44.pl('s3', 'b', undefined, [[790, 548]]), b44.pl('s1', 'b', undefined, [[240, 770]]),
    b44.pl('r', 'b', undefined, [[440, 570], [410, 592], [[520, 600], [650, 672]], [650, 672], [[620, 560], [592, 448]], [592, 448], [592, 448]]),
    b44.pl('d', 'y', undefined, [[478, 540], [455, 570], [560, 625], [610, 640], [590, 540], [560, 480], [565, 480]]),
  ],
  balls: b44.balls([['s1', 'r', 's1'], ['s3', 's3', 's3', 'r', 's3'], ['s5', 's5', 's5', 's5', 's5', 'r', 's5']]),
}

// second round: the receiver checks away from the marker again and plays back to all three servers in turn
const more44: More = {
  n: 6,
  p: {
    r: [[[500, 520], [410, 592]], [410, 592], [[520, 600], [650, 672]], [650, 672], [[620, 560], [592, 448]], [592, 448]].map((s) => (Array.isArray(s[0]) ? (s as [number, number][]).map(b44.pt) : b44.pt(s as [number, number]))),
    d: ([[470, 548], [455, 572], [600, 628], [612, 642], [575, 520], [562, 482]] as [number, number][]).map(b44.pt),
  },
  b: [['r', 's1', 's1', 's1', 's1', 's1'], ['s3', 's3', 'r', 's3', 's3', 's3'], ['s5', 's5', 's5', 's5', 'r', 's5']],
}

// p46 Continuous passing and movement in 6 grids with 3 balls: pass and move straight away
const g46 = persp([[300, 330], [790, 330], [120, 785], [962, 785]], [30, 15, 170, 95], false)
const bc46: BookScene = {
  ...S, steps: 5,
  field: [g46.area('cr'), g46.line([548, 330], [548, 785], false), g46.line([255, 437], [835, 437], false), g46.line([210, 590], [885, 590], false)],
  players: [
    g46.pl('co', 'c', 'T', [[205, 500]]),
    g46.pl('a', 'b', undefined, [[352, 440], [380, 420], [400, 400]]),
    g46.pl('b', 'b', undefined, [[452, 360], [452, 375], [470, 390]]),
    g46.pl('c', 'b', undefined, [[593, 398], [593, 398], [593, 412], [596, 470], [596, 470]]),
    g46.pl('d', 'b', undefined, [[672, 342], [672, 342], [672, 342], [680, 365], [690, 360]]),
    g46.pl('e', 'b', undefined, [[752, 512], [752, 512], [[770, 470], [748, 420]], [745, 415], [740, 418]]),
    g46.pl('f', 'b', undefined, [[493, 452], [493, 452], [485, 472], [480, 480]]),
    g46.pl('g', 'b', undefined, [[305, 518], [305, 518], [305, 518], [335, 532]]),
    g46.pl('h', 'b', undefined, [[508, 540], [505, 565], [400, 595], [400, 595]]),
    g46.pl('i', 'b', undefined, [[213, 678], [213, 678], [213, 678], [213, 678], [230, 680]]),
    g46.pl('j', 'b', undefined, [[610, 630], [610, 630], [600, 652]]),
    g46.pl('k', 'b', undefined, [[730, 730], [735, 742], [690, 758], [568, 755]]),
    g46.pl('l', 'b', undefined, [[833, 590], [833, 590], [735, 572]]),
  ],
  balls: g46.balls([['a', 'b', 'c', 'd', 'e'], ['e', 'h', 'f', 'g', 'g'], ['l', 'k', 'j', 'k', 'i']]),
}

// p48 2v1 "passing through" gauntlet: pairs from both end lines get through the middle zone past a defender
const p48 = persp([[298, 325], [785, 325], [120, 775], [962, 775]], [28, 12, 172, 98])
const bc48: BookScene = {
  ...S, steps: 8,
  notes: { 0: ["Himoyachi to'pni olsa, xato qilgan o'yinchi bilan almashadi.", "Если защитник отобрал мяч, он меняется с ошибившимся."] },
  field: [p48.area('cr'), p48.zone([290, 475], [800, 475], [230, 580], [855, 580], 'rgba(255,240,120,.18)'),
    p48.line([290, 475], [800, 475]), p48.line([230, 580], [855, 580]), p48.line([355, 360], [730, 360]), p48.line([548, 360], [548, 775])],
  players: [
    p48.pl('co', 'c', 'T', [[205, 490]]),
    p48.pl('w1', 'w', undefined, [[350, 530], [335, 560], [320, 565], [370, 565], [445, 545], [390, 505], [380, 480]]),
    p48.pl('w2', 'w', undefined, [[697, 480], [660, 470], [610, 488], [700, 520], [735, 560], [735, 560]]),
    p48.pl('a', 'b', undefined, [[200, 742], [252, 675], [255, 675], [[290, 630], [312, 585]], [318, 580], [328, 485], [[350, 450], [375, 415]], [380, 410]]),
    p48.pl('b', 'b', undefined, [[465, 690], [465, 690], [465, 690], [[500, 620], [490, 555]], [490, 555], [480, 540], [470, 500], [460, 470]]),
    p48.pl('c', 'b', undefined, [[632, 350], [[650, 380], [662, 410]], [690, 410], [[760, 470], [775, 545]], [[772, 590], [770, 630]], [770, 630]]),
    p48.pl('d', 'b', undefined, [[665, 332], [[600, 380], [568, 492]], [568, 492], [580, 500], [600, 520], [620, 540]]),
    p48.pl('t1', 'b', undefined, [[420, 335]], true), p48.pl('t2', 'b', undefined, [[493, 325]], true),
    p48.pl('t3', 'b', undefined, [[608, 312]], true), p48.pl('t4', 'b', undefined, [[683, 312]], true),
    p48.pl('e1', 'b', undefined, [[157, 778]], true), p48.pl('e2', 'b', undefined, [[422, 772]], true),
    p48.pl('e3', 'b', undefined, [[690, 752]], true), p48.pl('e4', 'b', undefined, [[870, 748]], true),
  ],
  balls: p48.balls([['a', 'b', 'a', 'a', 'b', 'a', 'a', ['l', [470, 352]]], ['c', 'c', 'd', 'c', 'c', 'e3']]),
}

// p49 "Last player standing": 2v1 in the first zone, 1v1 in the yellow zone, then 1v1 against the goalkeeper (two halves)
const l49 = persp([[300, 383], [790, 383], [118, 787], [962, 787]], [26, 6, 178, 104])
const bc49: BookScene = {
  ...S, steps: 6,
  notes: { 0: ["Birinchi zonada 2×1, keyin 1×1, so'ng darvozabonga qarshi zarba; har himoyachi o'z zonasida qoladi.", "В первой зоне 2×1, затем 1×1 и удар против вратаря; каждый защитник остаётся в своей зоне."] },
  field: [l49.area(''), l49.goal([545, 383], 'd', 16), l49.zone([240, 515], [850, 515], [190, 597], [900, 597], 'rgba(255,240,120,.2)'),
    l49.line([240, 515], [850, 515]), l49.line([190, 597], [900, 597]), l49.line([545, 383], [545, 787])],
  players: [
    l49.pl('co', 'c', 'T', [[420, 805]]),
    l49.pl('gk', 'k', undefined, [[575, 405], [570, 405], [560, 405], [560, 400], [540, 400], [515, 392]]),
    // left half: blues attack
    l49.pl('a1', 'b', undefined, [[205, 760], [[215, 700], [262, 622]], [262, 622], [262, 622], [[310, 575], [390, 560], [430, 490]], [432, 482]]),
    l49.pl('a2', 'b', undefined, [[520, 712], [515, 740], [[490, 700], [462, 672]], [462, 672], [470, 660]]),
    l49.pl('w1', 'w', undefined, [[430, 615], [420, 640], [400, 650], [330, 630], [360, 610]]),
    l49.pl('w2', 'w', undefined, [[375, 520], [378, 522], [385, 528], [372, 560], [420, 515], [440, 480]]),
    // right half: whites attack
    l49.pl('x1', 'w', undefined, [[928, 748], [930, 735], [[935, 700], [905, 675]], [905, 675], [900, 670]]),
    l49.pl('x2', 'w', undefined, [[605, 715], [622, 730], [622, 730], [[620, 680], [618, 630]], [[645, 560], [600, 478]], [600, 470]]),
    l49.pl('d1', 'b', undefined, [[688, 655], [690, 690], [770, 680], [700, 650], [670, 620]]),
    l49.pl('d2', 'b', undefined, [[690, 530], [690, 530], [690, 540], [655, 560], [625, 500], [612, 480]]),
  ],
  balls: l49.balls([['a1', 'a2', 'a2', 'a1', 'a1', ['s', [492, 375]]], ['x1', 'x2', 'x1', 'x2', 'x2', ['s', [600, 378]]]]),
}

// p52 5v3 in the big zone: 5 passes in a row, then the last two who touched the ball play 2v1 through a cone gate and 1v1 v the GK
const z52 = persp([[300, 365], [790, 365], [118, 787], [962, 787]], [26, 6, 178, 104])
const bc52: BookScene = {
  ...S, steps: 12, speed: 1.1,
  notes: { 7: ["5 ta pas bajarildi: to'pga oxirgi tekkan ikki o'yinchi o'rta zonaga o'tib, 2×1 o'ynaydi", '5 передач выполнено: двое последних, кто касался мяча, переходят в среднюю зону и играют 2×1'] },
  field: [z52.area(''), z52.goal([545, 365], 'd', 16), z52.line([255, 485], [835, 485]), z52.line([210, 565], [880, 565]),
    z52.cone([348, 485], 'b'), z52.cone([415, 485], 'b'), z52.cone([520, 485], 'b'), z52.cone([580, 485], 'b'), z52.cone([683, 485], 'b'), z52.cone([740, 485], 'b')],
  players: [
    z52.pl('co', 'c', 'T', [[418, 800]]),
    z52.pl('gk', 'k', undefined, [[520, 360], [520, 360], [520, 360], [520, 360], [520, 360], [520, 360], [520, 360], [520, 360], [530, 365], [535, 380], [525, 390]]),
    z52.pl('p1', 'b', '1', [[175, 690]]),
    z52.pl('p2', 'b', '2', [[512, 745], [512, 745], [512, 762], [512, 762], [532, 718]]),
    z52.pl('p3', 'b', '3', [[742, 650], [742, 650], [742, 650], [742, 668], [742, 668], [[780, 740], [830, 738]]]),
    z52.pl('p4', 'b', '4', [[888, 600], [888, 600], [888, 600], [888, 600], [888, 600], [888, 600], [885, 615], [885, 615], [[700, 560], [565, 522]], [[555, 470], [520, 400]], [515, 395]]),
    z52.pl('p5', 'b', '5', [[283, 572], [283, 572], [283, 572], [283, 572], [283, 572], [283, 572], [283, 572], [285, 585], [320, 530]]),
    z52.pl('w1', 'w', undefined, [[225, 660], [210, 680], [300, 700], [350, 690], [420, 700], [500, 720], [600, 690], [400, 620], [340, 580]]),
    z52.pl('w2', 'w', undefined, [[478, 640], [470, 660], [490, 700], [560, 700], [530, 700], [620, 700], [700, 660], [600, 620], [550, 600]]),
    z52.pl('w3', 'w', undefined, [[703, 620], [690, 640], [700, 650], [720, 660], [700, 680], [760, 700], [820, 640], [760, 620], [740, 610]]),
    z52.pl('w4', 'w', undefined, [[383, 490], [383, 490], [383, 490], [383, 490], [383, 490], [383, 490], [383, 490], [370, 505], [360, 515], [470, 500], [500, 480]]),
  ],
  balls: z52.balls([['co', 'p1', 'p2', 'p3', 'p2', 'p3', 'p4', 'p5', 'p5', 'p4', 'p4', ['s', [490, 368]]]]),
}

// p56 3v1 rondo: get into the passing line and receive with the back foot
const r56 = persp([[333, 380], [755, 380], [222, 785], [862, 785]], SQ, false)
const bc56: BookScene = {
  ...S, steps: 4,
  notes: {
    0: ["Himoyachi to'pni olsa, xato qilgan o'yinchi bilan almashadi.", "Если защитник отобрал мяч, он меняется с ошибившимся."],
    3: ["Ko'k 4 to'pni ko'k 3 ga qaytaradi, sariq himoyachi pas yo'lini yopishga yuguradi.", "Синий 4 возвращает мяч синему 3, жёлтый защитник бежит закрыть линию передачи."],
    4: ["Ko'k 3 ko'k 2 ga uzatadi, sariq unga yaqinlashib bosim beradi.", "Синий 3 отдаёт синему 2, жёлтый подходит и прессингует."],
    5: ["Ko'k 2 shoshilib ko'k 4 ga uzatadi, sariq pasni kesib oladi.", "Синий 2 торопится отдать синему 4, жёлтый перехватывает передачу."],
    6: ["Almashish: sariq to'p bilan ko'k 2 ning joyiga chiqadi, xato qilgan ko'k 2 o'rtaga kirib himoyachi bo'ladi.", "Смена: жёлтый с мячом выходит на место синего 2, ошибившийся синий 2 уходит в центр и становится защитником."],
    7: ["Yangi rondo: sariq endi hujumchi sifatida ko'k 3 ga uzatadi, ko'k 2 bosim beradi.", "Новое рондо: жёлтый теперь в атаке отдаёт синему 3, синий 2 прессингует."],
  },
  noteOnly: [3, 4, 5, 6, 7],
  field: [r56.area('cr'), r56.ball([215, 608])],
  players: [
    r56.pl('nx', 'b', undefined, [[238, 545]], true),
    r56.pl('b1', 'b', undefined, [[318, 522]]),
    r56.pl('b2', 'b', undefined, [[547, 375], [562, 392], [[590, 400], [612, 398]]]),
    r56.pl('b3', 'b', undefined, [[580, 772], [[700, 730], [805, 672]], [805, 668]]),
    r56.pl('d', 'y', undefined, [[575, 470], [565, 440], [590, 440], [640, 500]]),
  ],
  balls: r56.balls([['b1', 'b2', 'b2', 'b3']]),
}

// p59 "Spot the gap" 4v2 in pairs: a pass between the two defenders = 1 point; the pair that loses the ball defends
const r59 = persp([[333, 375], [755, 375], [222, 790], [860, 790]], SQ, false)
const bc59: BookScene = {
  ...S, steps: 4,
  notes: { 0: ["Ikki himoyachi orasidan o'tgan chiziqni yoruvchi pas 1 ochko beradi.", "Разрезающая передача между двумя защитниками приносит 1 очко."] },
  field: [r59.area('cr'), r59.ball([215, 608])],
  players: [
    r59.pl('nx', 'b', undefined, [[237, 545]], true),
    r59.pl('b1', 'b', undefined, [[540, 760]]),
    r59.pl('b2', 'b', undefined, [[745, 555], [768, 600]]),
    r59.pl('w1', 'w', undefined, [[305, 590]]),
    r59.pl('w2', 'w', undefined, [[575, 398], [540, 400], [480, 405]]),
    r59.pl('y1', 'y', undefined, [[662, 530], [690, 560], [640, 560], [560, 500]]),
    r59.pl('y2', 'y', undefined, [[540, 660], [600, 660], [540, 640], [460, 560]]),
  ],
  balls: r59.balls([['b1', 'b2', 'w1', 'w2']]),
}

// p62 Double rondo: 5v0 keep-ball in one square, 5v1 in the other; whoever loses the ball takes the bib and defends in the other square
const r62 = persp([[390, 608], [700, 608], [328, 822], [757, 822]], [60, 62, 140, 104], false)
const bc62: BookScene = {
  ...S, steps: 6,
  notes: { 4: ["Himoyachi to'pni oldi: to'pni yo'qotgan 2-raqam nimchani olib, ikkinchi kvadratda himoyaga yuguradi", 'Защитник отобрал мяч: потерявший его № 2 берёт манишку и бежит защищаться во второй квадрат'] },
  field: [r62.sub([390, 608], [700, 608], [328, 822], [757, 822], 'cr'), r62.sub([455, 368], [633, 368], [418, 502], [673, 502], 'cb'), r62.ball([290, 545])],
  players: [
    r62.pl('co', 'c', 'T', [[338, 520]]),
    r62.pl('p1', 'b', '1', [[398, 672]]),
    r62.pl('p2', 'b', '2', [[515, 600], [515, 600], [515, 600], [520, 615], [580, 625], [[560, 540], [552, 470]]]),
    r62.pl('p3', 'b', '3', [[700, 672]]),
    r62.pl('p4', 'b', '4', [[628, 770]]),
    r62.pl('p5', 'b', '5', [[450, 772]]),
    r62.pl('d', 'y', 'D', [[458, 685], [490, 650], [570, 700], [640, 700], [560, 650], [540, 630]]),
    r62.pl('t1', 'b', '1', [[465, 398]]), r62.pl('t2', 'b', '2', [[537, 352]]), r62.pl('t3', 'b', '3', [[628, 388]]),
    r62.pl('t4', 'b', '4', [[630, 458]]), r62.pl('t5', 'b', '5', [[480, 465]]),
  ],
  balls: r62.balls([['p1', 'p2', 'p4', 'p3', 'p2', 'd'], ['t1', 't3', 't5', 't2', 't4', 't1']]),
}

// The upper square comes out of the photo's perspective far above the pitch (off the picture): squeeze it
// into the free space above the first square, and number its players 6–10 so the two groups read apart.
{
  const up = (q: Pt): Pt => [Math.round((62 + (q[0] - 58) * 76 / 82.5) * 10) / 10, Math.round((14 + (q[1] + 52.5) * 34 / 79) * 10) / 10]
  const upStep = (s: Step): Step => (Array.isArray(s[0]) ? (s as Pt[]).map(up) : up(s as Pt))
  bc62.field[1] = ['area', 62, 14, 76, 34, 'cb']
  bc62.players = bc62.players.map((p) => {
    if (/^t\d$/.test(p.id)) return { ...p, l: String(5 + Number(p.id[1])), p: p.p.map(upStep) }
    if (p.id === 'p2') return { ...p, p: p.p.map((s, i) => (i === 5 ? [[101, 54], up([102, 12])] : s)) }
    if (p.id === 'co') return { ...p, p: [[38, 55]] }
    return p
  })
}

// p67 "Invasion rondo" 8v2: 10 passes round the outside = 1 point, or dribble into the central square = 1 point
const r67 = persp([[348, 395], [748, 395], [135, 780], [950, 780]], [40, 6, 160, 104], false)
const bc67: BookScene = {
  ...S, steps: 9,
  notes: { 0: ["Tashqarida 10 ta pas 1 ochko beradi; to'pni markaziy kvadratga olib kirish yoki u yerdagi sherikka pas berish ham 1 ochko.", "10 передач по кругу — 1 очко, вход с мячом в центральный квадрат или пас партнёру туда — тоже 1 очко."] },
  field: [r67.area('cb'), r67.sub([455, 482], [640, 482], [420, 640], [680, 640], 'cy'), r67.ball([170, 515])],
  players: [
    r67.pl('co', 'c', 'T', [[205, 490]]),
    r67.pl('a', 'b', undefined, [[250, 742]]), r67.pl('b', 'b', undefined, [[692, 740]]), r67.pl('c', 'b', undefined, [[818, 598]]),
    r67.pl('d', 'b', undefined, [[692, 432], [692, 432], [692, 432], [698, 460], [[660, 470], [612, 492]]]),
    r67.pl('e', 'b', undefined, [[588, 390]]), r67.pl('f', 'b', undefined, [[415, 388], [415, 388], [415, 388], [415, 388], [430, 405], [450, 428]]),
    r67.pl('g', 'b', undefined, [[350, 458], [350, 458], [350, 458], [350, 458], [350, 458], [350, 458], [352, 480]]),
    r67.pl('h', 'b', undefined, [[345, 548], [345, 548], [345, 548], [345, 548], [345, 548], [345, 548], [345, 548], [350, 562], [[420, 575], [500, 565]]]),
    r67.pl('d1', 'y', 'D', [[578, 588], [600, 620], [700, 620], [720, 560], [660, 520], [560, 480], [480, 500], [440, 540], [460, 560]]),
    r67.pl('d2', 'y', 'D', [[345, 662], [420, 700], [440, 640], [445, 560], [450, 500], [420, 470], [400, 500], [390, 540], [430, 560]]),
  ],
  balls: r67.balls([['a', 'b', 'c', 'd', 'd', 'f', 'g', 'h', 'h']]),
}

// p69 "Inside-out rondo" 3+3 v 3: a pass or dribble into the red square = 1 point; the defenders score by dribbling into an end zone
const r69 = persp([[348, 388], [758, 388], [135, 775], [950, 775]], [26, 8, 174, 102])
const bc69: BookScene = {
  ...S, steps: 7,
  notes: { 0: ["Markaziy kvadratga pas berish yoki to'p olib kirish 1 ochko beradi.", "Пас или вход с мячом в центральный квадрат — 1 очко."] },
  field: [r69.area('cb'), r69.zone([348, 388], [758, 388], [338, 415], [768, 415], 'rgba(255,255,255,.18)'), r69.zone([150, 720], [940, 720], [135, 775], [950, 775], 'rgba(255,255,255,.18)'),
    r69.sub([460, 495], [640, 495], [425, 608], [662, 608], 'cr')],
  players: [
    r69.pl('co', 'c', 'T', [[205, 485]]),
    r69.pl('y1', 'y', undefined, [[288, 608]]), r69.pl('y2', 'y', undefined, [[690, 465], [690, 465], [690, 465], [692, 492]]),
    r69.pl('y3', 'y', undefined, [[800, 602], [800, 602], [790, 628]]), r69.pl('y4', 'y', undefined, [[350, 472], [350, 472], [350, 472], [350, 472], [360, 480], [380, 490], [398, 495]]),
    r69.pl('b1', 'b', undefined, [[528, 505], [528, 505], [528, 505], [528, 505], [532, 525]]),
    r69.pl('b2', 'b', undefined, [[563, 690]]), r69.pl('b3', 'b', undefined, [[558, 422], [558, 422], [558, 422], [558, 422], [558, 422], [555, 440]]),
    r69.pl('w1', 'w', undefined, [[345, 580], [380, 610], [440, 640], [470, 620], [470, 580], [450, 540], [420, 520]]),
    r69.pl('w2', 'w', undefined, [[525, 612], [525, 640], [600, 640], [620, 600], [580, 560], [560, 520], [520, 500]]),
    r69.pl('w3', 'w', undefined, [[622, 552], [622, 580], [680, 590], [690, 540], [640, 520], [600, 480], [580, 460]]),
  ],
  balls: r69.balls([['y1', 'b2', 'y3', 'y2', 'b1', 'b3', 'y4']]),
}
// the coach stood above the picture's edge: put him beside the pitch
bc69.players = bc69.players.map((p) => (p.id === 'co' ? { ...p, p: [[184, 55]] } : p))

// p78 3v3 (+4 jokers) possession: the jokers move only along their side and play with the team on the ball (7v3)
const r78 = persp([[283, 325], [803, 325], [122, 833], [962, 833]], SQ, false)
const bc78: BookScene = {
  ...S, steps: 12,
  notes: { 4: ["Ko'k o'yinchi to'pni orqadagi oyoq bilan, o'yinni ochib qabul qiladi", 'Синий принимает мяч дальней ногой, открывая игру'] },
  field: [r78.area('cr'), r78.ball([170, 560])],
  players: [
    r78.pl('co', 'c', 'T', [[183, 492]]),
    r78.pl('a', 'b', undefined, [[395, 718], [398, 722], [432, 742], [432, 742], [470, 720], [500, 700], [500, 700], [470, 650], [450, 620], [450, 620], [470, 600], [480, 590]]),
    r78.pl('c', 'b', undefined, [[640, 520], [640, 520], [640, 520], [640, 540], [636, 560], [632, 570], [578, 562], [578, 562], [600, 540], [620, 520], [650, 500], [680, 480]]),
    r78.pl('b', 'b', undefined, [[385, 360], [385, 360], [385, 360], [385, 370], [385, 380], [390, 390], [390, 395], [390, 395], [392, 397], [395, 398], [[460, 404], [520, 410]], [520, 410]]),
    r78.pl('jl', 'y', undefined, [[265, 505]]), r78.pl('jt', 'y', undefined, [[515, 330]]),
    r78.pl('jr', 'y', undefined, [[875, 640], [875, 640], [870, 625], [868, 615]]), r78.pl('jb', 'y', undefined, [[785, 775], [785, 775], [785, 775], [785, 775], [780, 790]]),
    r78.pl('w1', 'w', undefined, [[612, 495], [580, 560], [560, 620], [620, 640], [680, 680], [650, 610], [610, 570], [500, 540], [450, 470], [480, 430], [500, 440], [540, 450]]),
    r78.pl('w2', 'w', undefined, [[380, 615], [385, 670], [405, 700], [470, 690], [560, 700], [580, 650], [560, 610], [420, 560], [400, 480], [430, 440], [460, 430], [500, 450]]),
    r78.pl('w3', 'w', undefined, [[790, 548], [770, 590], [770, 610], [830, 615], [800, 690], [700, 640], [660, 600], [620, 560], [660, 520], [720, 500], [780, 500], [[805, 500], [800, 445]]]),
  ],
  balls: r78.balls([['co', 'a', 'a', 'jr', 'jb', 'c', 'c', 'jl', 'b', 'jt', 'b', 'w3']]),
}

// p80 4v4 (+2 roaming jokers): create and use space to keep the ball as long as possible
const r80 = persp([[300, 333], [735, 333], [118, 708], [960, 708]], [40, 6, 160, 104], false)
const bc80: BookScene = {
  ...S, steps: 10,
  notes: { 0: ["4×4 va ikki erkin joker: maqsad to'pni iloji boricha uzoq ushlab turish.", "4×4 и два свободных джокера: цель — как можно дольше удерживать мяч."] },
  field: [r80.area('cr'), r80.ball([862, 500]), r80.zone([235, 450], [385, 450], [235, 535], [385, 535], 'rgba(255,255,255,.16)'), r80.zone([235, 578], [385, 578], [235, 665], [385, 665], 'rgba(255,255,255,.16)'), r80.zone([722, 482], [876, 482], [722, 578], [876, 578], 'rgba(255,255,255,.16)')],
  players: [
    r80.pl('co', 'c', 'T', [[870, 465]]),
    r80.pl('p1', 'b', undefined, [[810, 648], [810, 648], [800, 660], [780, 670], [740, 680], [700, 686], [660, 690], [630, 690], [610, 690], [598, 690]]),
    r80.pl('tr', 'b', undefined, [[683, 350], [683, 350], [683, 350], [683, 352], [[650, 330], [603, 352]], [603, 352], [600, 358], [580, 380], [560, 400], [560, 420]]),
    r80.pl('tl', 'b', undefined, [[415, 348], [415, 348], [415, 348], [415, 348], [415, 352], [418, 355], [[380, 370], [362, 398]], [362, 398], [362, 400], [380, 420]]),
    r80.pl('lb', 'b', undefined, [[215, 628], [215, 628], [215, 628], [215, 628], [220, 610], [[250, 540], [310, 465]], [310, 466], [[250, 540], [280, 628]], [280, 628], [282, 628]]),
    r80.pl('jr', 'y', undefined, [[808, 512], [808, 515], [808, 515], [800, 520], [790, 525], [780, 530]]),
    r80.pl('jc', 'y', undefined, [[555, 545], [555, 545], [560, 548], [560, 548], [540, 540], [520, 525], [497, 512], [497, 512], [500, 520], [[505, 560], [515, 590]]]),
    r80.pl('w1', 'w', undefined, [[572, 415], [600, 450], [610, 470], [640, 420], [560, 380], [580, 370], [520, 420], [470, 470], [430, 520], [470, 600]]),
    r80.pl('w2', 'w', undefined, [[420, 495], [440, 500], [470, 520], [470, 470], [430, 420], [440, 400], [380, 460], [400, 490], [360, 560], [420, 640]]),
    r80.pl('w3', 'w', undefined, [[752, 450], [780, 480], [740, 500], [700, 420], [680, 400], [660, 390], [620, 420], [560, 470], [520, 500], [560, 560]]),
    r80.pl('w4', 'w', undefined, [[675, 610], [720, 600], [640, 580], [620, 540], [600, 520], [580, 500], [540, 520], [520, 560], [440, 600], [520, 650]]),
  ],
  balls: r80.balls([['p1', 'jr', 'jc', 'tr', 'tl', 'tr', 'lb', 'jc', 'lb', 'p1']]),
}

export const BC_B: Record<string, BookScene> = { 'bc-44': bc44, 'bc-46': bc46, 'bc-48': bc48, 'bc-49': bc49, 'bc-52': bc52, 'bc-56': bc56, 'bc-59': bc59, 'bc-62': bc62, 'bc-67': bc67, 'bc-69': bc69, 'bc-78': bc78, 'bc-80': bc80 }
export const MORE_BC_B: Record<string, More> = {
  'bc-44': more44,
  // book rule: the defender wins the ball and swaps with the player who lost it
  'bc-56': {
    n: 5,
    p: {
      b1: [[62, 52], [62, 50], [68, 52], [96, 54], [98, 48]],
      b2: [[112, 16], [110, 16], [110, 18], [112, 16], [112, 16]],
      b3: [[141, 80], [140, 82], [138, 84], [140, 82], [140, 82]],
      d: [[122, 40], [80, 48], [92, 60], [64, 52], [62, 50]],
    },
    b: [['b2', 'b1', 'd', 'd', 'b2']],
  },
  // the pair swaps roles and attacks again
  'bc-49': replay(bc49, { a1: 'a2', a2: 'a1', x1: 'x2', x2: 'x1' }),
  // the next 5 passes, then two other players break out for the 2v1
  'bc-52': replay(bc52, { p1: 'p3', p2: 'p4', p3: 'p5', p4: 'p1', p5: 'p2', w1: 'w1', w2: 'w2', w3: 'w3', w4: 'w4', gk: 'gk' }),
}
