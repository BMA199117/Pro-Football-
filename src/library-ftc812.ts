import type { Row } from './library-books'
import type { Benefit } from './skills'

/**
 * FIFA Training Centre, Grassroots 8–12 sessions (#51, #54, #60, #61, #87). Our own short retelling,
 * not FIFA's wording; sizes and minutes are our suggestion (FIFA gives none). Drawings: src/book/ftc812.ts.
 */
type T = [string, string]
const HEAD: T = ["Boshni ko'taring: sheriklarni ko'ring va to'qnashib ketmang", 'Поднимайте голову: видьте партнёров и не сталкивайтесь']
const SAFE: T = ["Maydonchalar orasida xavfsiz bo'sh joy qoldiring", 'Оставляйте безопасное пространство между площадками']

export const FTC812_ROWS: Row[] = [
  // #51 Training technique
  ['ftc51-3', 'tact', 'smallgame', 'U8–U12', 20, '6–12', 'ftc51',
    ["3×3 nishonga: konusni urib tushirish", '3×3 по мишеням: сбить фишку'],
    ["Kichik maydonlarda 3×3, darvoza yo'q. Raqib tomonida konuslar turadi: konusni to'p bilan urib tushirgan jamoa ochko oladi. 1×1 da raqibni aldab o'tishga undang. Maydonlarda nishonlar har xil bo'lsin, jamoalar maydon almashib turadi. Osonlashtirish: nishonlarni ko'paytirish yoki kattalashtirish, maydonni kattalashtirish. Qiyinlashtirish: nishonlarni kamaytirish, maydonni kichraytirish, nishonga urishdan oldin jamoaning hamma o'yinchisi to'pga tegishi kerak.",
     'На небольших полях 3×3, ворот нет. На стороне соперника стоят фишки: очко получает команда, сбившая фишку мячом. Поощряйте обводку в 1×1. Мишени на полях делайте разными, команды меняются полями. Упрощение: больше или крупнее мишени, поле больше. Усложнение: меньше мишеней, поле меньше, перед ударом по мишени мяча должны коснуться все игроки команды.'],
    ["Kichik maydon (taxminan 25×20 m), nishon uchun 4 ta konus, nimchalar, to'plar", 'Небольшое поле (примерно 25×20 м), 4 фишки-мишени, манишки, мячи'],
    [["1×1 da raqibga qarab boring va aldab o'ting", 'В 1×1 идите на соперника и обыгрывайте'],
      ["Nishonga urish imkonini erta ko'ring", 'Рано замечайте возможность ударить по мишени'],
      ["Raqibdan uzoqroqda ochilib, to'pni qabul qiling", 'Открывайтесь подальше от соперника и принимайте мяч'], SAFE]],

  // #54 Making the right decisions
  ['ftc54-1', 'tech', 'warmup', 'U8–U12', 10, '8–16', 'ftc54',
    ["Bo'sh to'pni egallash: signalga tez javob", 'Займи свободный мяч: быстрая реакция на сигнал'],
    ["Har kimda to'p, hamma maydon ichida olib yuradi. Murabbiy kelishilgan so'zni aytganda, o'yinchilar o'z to'pini qoldirib, boshqa to'pga yuguradi va oyog'ini ustiga qo'yadi. Har raundda murabbiy bitta to'pni olib qo'yadi, to'psiz qolgan o'yinchi chiqadi. Birinchi chiqqan ikki-uch o'yinchi to'p olib qo'yishda murabbiyga yordam beradi. Osonlashtirish: to'pni bitta odam oladi, maydon kichikroq. Qiyinlashtirish: to'pni uch kishi oladi, maydon kattaroq.",
     'У каждого мяч, все ведут его в площадке. Когда тренер говорит условленное слово, игроки оставляют свой мяч, бегут к другому и ставят на него ногу. Каждый раунд тренер убирает один мяч, оставшийся без мяча выбывает. Первые два-три выбывших помогают тренеру убирать мячи. Упрощение: мяч убирает один человек, площадка меньше. Усложнение: мячи убирают трое, площадка больше.'],
    ["Maydon (taxminan 20×20 m), 4 ta konus, har kimga to'p", 'Площадка (примерно 20×20 м), 4 фишки, мяч у каждого'],
    [["Olib yurganda boshni ko'tarib, bo'sh to'plarni oldindan ko'ring", 'Во время ведения поднимайте голову и заранее замечайте свободные мячи'],
      ["Signaldan keyin eng yaqin bo'sh to'pga keskin yuguring", 'После сигнала резко бегите к ближайшему свободному мячу'],
      ["Yutish uchun qanday yo'l eng yaxshi, o'ylab ko'ring", 'Подумайте, как лучше всего выиграть'], HEAD]],
  ['ftc54-3', 'tact', 'rondo', 'U8–U12', 20, '12', 'ftc54',
    ["4×4 + 4 burchak tayanchi: ochilgan sherikni topish", '4×4 + 4 опорных в углах: найди открытого партнёра'],
    ["Kvadratda uch jamoa, har birida 4 o'yinchi. Ikki jamoa ichkarida 4×4 o'ynaydi, uchinchi jamoa o'yinchilari to'rt burchakda tayanch bo'lib turadi. Avval har jamoada o'z to'pi bo'ladi: kim burchakdagi o'yinchilarga belgilangan paslar sonini tezroq bersa. Keyin bitta to'p bilan o'ynaladi: burchakka har bir aniq pas 1 ochko, to'pni yo'qotmasdan to'rt burchakni aylanib chiqish bonus. Har o'yindan keyin burchak jamoasi almashadi. Maydon kattaligini o'zgartirsangiz, paslar turi ham o'zgaradi. Osonlashtirish: har jamoada o'z to'pi qoladi. Qiyinlashtirish: burchakka faqat bir teginishda pas, yoki burchakka to'pni olib borish kerak.",
     'В квадрате три команды по 4 игрока. Две команды играют внутри 4×4, игроки третьей стоят опорными в четырёх углах. Сначала у каждой команды свой мяч: кто быстрее сделает заданное число передач угловым игрокам. Затем играют одним мячом: каждый точный пас в угол приносит 1 очко, обход всех четырёх углов без потери мяча даёт бонус. После каждой игры угловая команда меняется. Если менять размер площадки, меняется и тип передач. Упрощение: у каждой команды остаётся свой мяч. Усложнение: пас в угол только в одно касание, или мяч в угол нужно довести.'],
    ["Kvadrat (taxminan 25×25 m), 4 ta konus, 3 rangdagi nimchalar, to'plar", 'Квадрат (примерно 25×25 м), 4 фишки, манишки трёх цветов, мячи'],
    [["Burchakka qachon pas berish eng to'g'ri ekanini tanlang", 'Выбирайте лучший момент для паса в угол'],
      ["Bir tomon yopiq bo'lsa, o'yin yo'nalishini o'zgartiring", 'Если одна сторона закрыта, смените направление игры'],
      ["Burchakdagi o'yinchi pas burchagini ochish uchun joyida harakatlansin", 'Угловой игрок двигается в своём углу, чтобы открыть угол для паса'],
      ["To'p yo'qotilsa, darhol qaytarib olishga harakat qiling", 'Потеряли мяч, сразу старайтесь вернуть его']]],

  // #60 From building possession to goal-scoring
  ['ftc60-2', 'tact', 'rondo', 'U8–U12', 15, '10–12', 'ftc60',
    ["6×6 to'p nazorati: 10 ta ketma-ket pas", '6×6 на владение: 10 передач подряд'],
    ["Ikki jamoa, har birida 6 tagacha o'yinchi. Jamoa ketma-ket 10 ta pas qilsa, 1 ochko oladi, keyin to'p raqibga o'tadi. O'yinchilar soni toq bo'lsa, bitta o'yinchi to'pni egallagan jamoa uchun o'ynaydi. Osonlashtirish: bitta jamoaga qo'shimcha o'yinchi. Qiyinlashtirish: bitta jamoada o'yinchi kamroq, paslar sonini oshirish yoki to'pni bir daqiqa ushlab turish vazifasi.",
     'Две команды до 6 игроков. Команда, сделавшая 10 передач подряд, получает 1 очко, затем мяч переходит сопернику. При нечётном числе игроков один играет за команду, владеющую мячом. Упрощение: лишний игрок одной команде. Усложнение: у одной команды меньше игроков, больше передач или задача удержать мяч одну минуту.'],
    ["Maydon (taxminan 30×25 m), 4 ta konus, ikki rangdagi nimchalar, to'plar", 'Площадка (примерно 30×25 м), 4 фишки, манишки двух цветов, мячи'],
    [["Kenglikda va chuqurlikda yoyilib, butun maydondan foydalaning", 'Растягивайтесь в ширину и глубину, используйте всю площадку'],
      ["To'pni ovoz bilan so'rang", 'Просите мяч голосом'],
      ["Himoyada to'pni tez qaytarib olishga harakat qiling", 'В обороне старайтесь быстро вернуть мяч'],
      ["Pasdan keyin yangi pas chizig'iga ochiling", 'После паса открывайтесь на новую линию передачи']]],
  ['ftc60-3', 'tact', 'overload', 'U8–U12', 20, '12–14', 'ftc60',
    ["7×7: hujumda son ustunligi (4×3)", '7×7: численное большинство в атаке (4×3)'],
    ["Kichik maydonda teng jamoalar, 7×7 gacha, darvozabonlar bilan. Har jamoaning uchta maydon o'yinchisi o'z yarmida, uchtasi raqib yarmida turadi. To'pni egallagan jamoa hujum yarmiga o'tganda, bitta himoyachi hujumga qo'shilishi mumkin: 4×3 bo'ladi. Har hujumdan keyin yana har yarimda 3×3 bilan boshlanadi. O'yinchilar hakamlikni o'zlari qiladi. Osonlashtirish: kuchsizroq jamoaga qo'shimcha o'yinchi yoki ikki himoyachi qo'shilib 5×3. Qiyinlashtirish: teginishlar sonini cheklash, bitta jamoada o'yinchi kamroq.",
     'Равные команды до 7×7 на небольшом поле, с вратарями. У каждой команды три полевых игрока в своей половине и три в половине соперника. Когда команда с мячом переходит в половину атаки, к атаке может подключиться один защитник: получается 4×3. После каждой атаки снова 3×3 в каждой половине. Игроки судят сами. Упрощение: лишний игрок более слабой команде, или подключаются два защитника и получается 5×3. Усложнение: ограничить касания, у одной команды меньше игроков.'],
    ["Maydon (taxminan 40×30 m), o'rta chiziq, 2 ta darvoza, nimchalar, to'plar", 'Поле (примерно 40×30 м), средняя линия, 2 ворот, манишки, мячи'],
    [["Qo'shimcha o'yinchidan foydalaning: u ochiq qolgan joyga pas bering", 'Используйте лишнего игрока: отдавайте пас туда, где он открыт'],
      ["Hujum yarmiga iloji boricha tez-tez o'ting", 'Как можно чаще переходите в половину атаки'],
      ["Son kam bo'lsa, ixcham turib, darvozaga yo'lni yoping", 'В меньшинстве держитесь компактно и закрывайте путь к воротам'],
      ["Hujumdan keyin o'z yarmingizga tez qayting", 'После атаки быстро возвращайтесь в свою половину']]],

  // #61 Technical activation and small-sided games
  ['ftc61-1', 'tech', 'shoot', 'U8–U12', 12, '8–10', 'ftc61',
    ["Pas, burilish va zarba: juftliklar poygasi", 'Пас, разворот и удар: гонка пар'],
    ["Ikki jamoa, har birida 5 tagacha o'yinchi, bitta darvozaga hujum qiladi. Murabbiy «Bor!» deganda ikki jamoaning birinchi o'yinchisi bir vaqtda boshlaydi: to'pni olib yurib, darvozaga orqa o'girib turgan hujumchiga pas beradi. Hujumchi qabul qilib, darvoza tomonga burilib oladi va zarba beradi. Raundda birinchi gol urgan jamoaga 2 ochko, ikkinchi gol uchun 1 ochko. Qaytgan to'pdan ham gol urish mumkin. O'yinchilar o'rin almashadi: pas bergan hujumchi bo'ladi, hujumchi navbat oxiriga turadi. Osonlashtirish: darvozabonsiz, bo'sh darvozaga poyga. Qiyinlashtirish: pas va zarba masofasini uzaytirish.",
     'Две команды до 5 игроков атакуют одни ворота. По команде тренера «Пошёл!» первые игроки обеих команд стартуют одновременно: ведут мяч и отдают пас нападающему, стоящему спиной к воротам. Нападающий принимает мяч, разворачивается к воротам и бьёт. Первой забившей в раунде команде 2 очка, за второй гол 1 очко. Забивать можно и с добивания. Игроки меняются местами: пасовавший становится нападающим, нападающий встаёт в конец очереди. Упрощение: без вратаря, гонка к пустым воротам. Усложнение: увеличить расстояние паса и удара.'],
    ["Maydon (taxminan 30×20 m), 1 ta darvoza, konuslar, to'plar, nimchalar", 'Поле (примерно 30×20 м), 1 ворота, фишки, мячи, манишки'],
    [["To'p bilan tez burilib, darhol zarba bering", 'Быстро разворачивайтесь с мячом и сразу бейте'],
      ["Birinchi teginishda burilishni sinab ko'ring", 'Попробуйте развернуться первым касанием'],
      ["Zarbadan keyin qaytgan to'pga yuguring", 'После удара бегите на добивание'],
      ["Pas hujumchining oldingi oyog'iga emas, uzoqdagisiga borsin", 'Отдавайте пас под дальнюю ногу нападающего, а не под ближнюю']]],
  ['ftc61-2', 'tact', 'smallgame', 'U8–U12', 15, '10', 'ftc61',
    ["5×5 nishon zonalariga: bo'sh zonani topish", '5×5 на целевые зоны: найди свободную зону'],
    ["Maydonda uchta nishon zonasi belgilanadi, 5×5. Jamoa to'pni pas bilan yoki olib yurib bo'sh nishon zonasiga kiritsa, ochko oladi. O'yinchilar ko'p bo'lsa, zonalarni ko'paytiring. Avval to'pni qo'lda tashlab ilib olish bilan boshlab, keyin oyoq bilan o'ynash mumkin. Osonlashtirish: zonalar ko'proq yoki kattaroq. Qiyinlashtirish: zonalar kamroq yoki kichikroq.",
     'На площадке размечены три целевые зоны, 5×5. Команда получает очко, заведя мяч в свободную целевую зону пасом или ведением. Если игроков много, добавьте зоны. Можно начать с бросков и ловли руками, затем перейти на игру ногами. Упрощение: больше зон или зоны крупнее. Усложнение: меньше зон или зоны меньше.'],
    ["Maydon (taxminan 35×25 m), uchta zona uchun 12 ta konus, nimchalar, to'plar", 'Площадка (примерно 35×25 м), 12 фишек на три зоны, манишки, мячи'],
    [["Bo'sh qolgan zonaga pas berish imkonini erta ko'ring", 'Рано замечайте возможность отдать пас в свободную зону'],
      ["Jamoa bo'lib harakatlanib, bo'sh joy yarating", 'Двигайтесь командой и создавайте свободное пространство'],
      ["Himoyada tanlang: to'pga bosim qilasizmi yoki zonani qo'riqlaysizmi", 'В обороне выбирайте: давить на мяч или охранять зону']]],
  ['ftc61-3', 'tact', 'smallgame', 'U8–U12', 20, '10–12', 'ftc61',
    ["5×5 to'rt darvozaga: hujum uchun bo'sh darvozani tanlash", '5×5 на четверо ворот: выбор свободных ворот для атаки'],
    ["Kichik maydonda 5×5, yon chiziqlarda to'rtta kichik darvoza, ikkitadan qarama-qarshi. Avval istalgan darvozaga gol urish mumkin, goldan keyin o'tkazib yuborgan jamoa boshlaydi. Keyingi bosqich: har jamoa faqat o'zining ikki darvozasiga gol uradi. Yana bir variant: diagonal bo'yicha qarama-qarshi darvozalarga hujum. O'yinchilar hakamlikni o'zlari qiladi. Osonlashtirish: kuchsizroq jamoaga qo'shimcha o'yinchi. Qiyinlashtirish: gol urishdan oldin jamoaning hamma o'yinchisi to'pga tegishi kerak, bitta jamoada o'yinchi kamroq, darvozabonlar qo'shish.",
     'Небольшое поле 5×5, на боковых линиях четверо мини-ворот, по двое напротив друг друга. Сначала можно забивать в любые ворота, после гола начинает пропустившая команда. Следующий этап: каждая команда забивает только в свои двое ворот. Ещё вариант: атака на противоположные ворота по диагонали. Игроки судят сами. Упрощение: лишний игрок более слабой команде. Усложнение: перед голом мяча должны коснуться все игроки команды, у одной команды меньше игроков, добавить вратарей.'],
    ["Maydon (taxminan 35×25 m), 4 ta kichik darvoza, nimchalar, to'plar", 'Поле (примерно 35×25 м), 4 мини-ворот, манишки, мячи'],
    [["Hujum qilish uchun eng qulay darvozani tanlang", 'Выбирайте самые удобные ворота для атаки'],
      ["Kenglikda joylashib, bo'sh joy yarating", 'Располагайтесь в ширину и создавайте пространство'],
      ["To'p yo'qotilsa, darhol himoyaga qayting", 'Потеряли мяч, сразу возвращайтесь в оборону']]],

  // #87 Find the gap
  ['ftc87-2', 'tech', 'rondo', 'U8–U12', 15, '4–16', 'ftc87',
    ["Uchburchak darvoza: 3×1 da pas va gol", 'Треугольные ворота: пас и гол в 3×1'],
    ["To'rt kishilik guruhlar, har guruh o'z kvadratida. Kvadrat o'rtasiga konuslardan uchburchak qo'yiladi: uning har bir tomoni darvoza. Uch o'yinchi tashqarida pas almashadi va to'pni uchburchakning istalgan tomonidan o'tkazib gol uradi. To'rtinchi o'yinchi darvozabon: to'pga qarab harakatlanib, eng yaqin tomonni yopadi. Darvozabon har daqiqada almashadi. Osonlashtirish: kvadrat va uchburchakni kattalashtirish, avval to'pni qo'l bilan tashlab yoki yumalatib boshlash. Qiyinlashtirish: faqat oyoq bilan, teginishlar sonini cheklash.",
     'Группы по четыре, у каждой свой квадрат. В середине квадрата из фишек ставится треугольник: каждая его сторона — ворота. Трое снаружи обмениваются пасами и забивают, проводя мяч через любую сторону треугольника. Четвёртый игрок — вратарь: смещается за мячом и закрывает ближнюю сторону. Вратарь меняется каждую минуту. Упрощение: увеличить квадрат и треугольник, сначала бросать или катить мяч руками. Усложнение: только ногами, ограничить касания.'],
    ["Har guruhga kvadrat (taxminan 15×15 m) va uchburchak uchun 3 ta konus, to'p", 'На группу квадрат (примерно 15×15 м) и 3 фишки для треугольника, мяч'],
    [["To'pni tez aylantirib, darvozabonni siljishga majbur qiling", 'Быстро гоняйте мяч и заставляйте вратаря смещаться'],
      ["Darvozabon ulgurmagan tomonga zarba bering", 'Бейте в ту сторону, куда вратарь не успел'],
      ["Shoshilmang: to'pni nazorat qilib, sovuqqonlik bilan o'ynang", 'Не спешите: контролируйте мяч и играйте хладнокровно']]],
  ['ftc87-3', 'tact', 'smallgame', 'U8–U12', 20, '12', 'ftc87',
    ["6×6 markazdagi to'rt darvozaga: o'yinni boshqa tomonga o'tkazish", '6×6 на четверо ворот в центре: перевод игры'],
    ["Maydonda ikki jamoa 6×6. O'rtada to'rtta darvoza orqama-orqa turadi. O'yin uch bosqichda: avval istalgan darvozaga gol urish mumkin; keyin faqat yonma-yon turgan ikki darvozaga, bu o'yinni boshqa tomonga o'tkazishga o'rgatadi; oxirida faqat diagonaldagi ikki darvozaga, bu bo'sh joyni topishga o'rgatadi. Osonlashtirish: maydonni ikkiga bo'lib, har yarimda 3×3, avval ikki to'p bilan, keyin bitta. Qiyinlashtirish: har yarimda bitta darvozabon tayinlanadi yoki darvozaga eng yaqin o'yinchi qo'l bilan o'ynashi mumkin.",
     'Две команды 6×6. В центре площадки четверо ворот стоят спина к спине. Игра идёт в три этапа: сначала можно забивать в любые ворота; затем только в двое ворот, стоящих рядом, это учит переводить игру; в конце только в двое ворот по диагонали, это учит находить свободное пространство. Упрощение: разделить поле пополам и играть 3×3 в каждой половине, сначала двумя мячами, потом одним. Усложнение: в каждой половине назначается вратарь, или ближайший к воротам игрок может играть руками.'],
    ["Maydon (taxminan 40×30 m), 4 ta kichik darvoza, nimchalar, to'plar", 'Поле (примерно 40×30 м), 4 мини-ворот, манишки, мячи'],
    [["To'pni qabul qilish uchun raqibdan uzoqroqda bo'sh joy toping", 'Найдите свободное место подальше от соперника, чтобы принять мяч'],
      ["Bir tomon yopiq bo'lsa, o'yinni tez boshqa tomonga o'tkazing", 'Если одна сторона закрыта, быстро переводите игру на другую'],
      ["To'psiz paytda qaysi darvozalarni himoya qilish kerakligini biling", 'Без мяча знайте, какие ворота нужно защищать'],
      ["Jamoangizning hamma o'yinchisi to'pga tegsin", 'Пусть мяча касаются все игроки команды']]],
]

export const BENEFITS_FTC812: Record<string, Benefit> = {
  'ftc51-3': [['drib', 'duel', 'decide'], "Kichik 3×3 o'yinda 1×1 da aldab o'tish va nishonga urish vaqtini tanlash rivojlanadi.", 'В маленькой игре 3×3 развиваются обводка в 1×1 и выбор момента для удара по мишени.'],
  'ftc54-1': [['react', 'drib', 'vision'], "Boshni ko'tarib olib yurish va signalga tez javob berish o'yin tarzida mashq qilinadi.", 'В игровой форме тренируются ведение с поднятой головой и быстрая реакция на сигнал.'],
  'ftc54-3': [['decide', 'support', 'team'], "Burchakdagi tayanch o'yinchilar bilan to'pni ushlab turish, to'g'ri vaqtda pas berish va o'yin yo'nalishini o'zgartirish mashq qilinadi.", 'Отрабатываются удержание мяча с опорными игроками в углах, пас в нужный момент и смена направления игры.'],
  'ftc60-2': [['pass', 'support', 'press'], "Kenglikda yoyilib to'pni ushlab turish va to'p yo'qotilganda tez qaytarib olish o'rganiladi.", 'Учатся держать мяч, растягиваясь в ширину, и быстро возвращать его после потери.'],
  'ftc60-3': [['decide', 'team', 'trans'], "Hujumda son ustunligidan foydalanish va son kam bo'lganda jamoa bo'lib himoyalanish bir o'yinda mashq qilinadi.", 'В одной игре отрабатываются использование численного большинства в атаке и командная оборона в меньшинстве.'],
  'ftc61-1': [['touch', 'shoot', 'speed'], "Qabul qilib burilish, tez zarba va qaytgan to'pga yugurish poyga sharoitida takrorlanadi.", 'Приём с разворотом, быстрый удар и добивание повторяются в условиях гонки.'],
  'ftc61-2': [['vision', 'pass', 'team'], "Bo'sh zonani ko'rish va jamoa bo'lib harakatlanib bo'sh joy yaratish o'rganiladi.", 'Учатся видеть свободную зону и создавать пространство командным движением.'],
  'ftc61-3': [['decide', 'position', 'trans'], "To'rt darvoza hujumda to'g'ri yo'nalishni tanlashga va to'p yo'qotilganda tez himoyaga qaytishga o'rgatadi.", 'Четверо ворот учат выбирать верное направление атаки и быстро возвращаться в оборону после потери.'],
  'ftc87-2': [['pass', 'gk', 'focus'], "Tez pas almashib, darvozabon ulgurmagan tomonni topish o'rganiladi; darvozabon esa to'pga qarab siljishni mashq qiladi.", 'Учатся быстро обмениваться пасами и находить сторону, куда не успел вратарь; вратарь тренирует смещение за мячом.'],
  'ftc87-3': [['vision', 'decide', 'position'], "O'rtadagi to'rt darvoza o'yinni boshqa tomonga o'tkazishga va bo'sh joyni topishga o'rgatadi.", 'Четверо ворот в центре учат переводить игру на другую сторону и находить свободное пространство.'],
}
