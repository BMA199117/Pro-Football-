import type { Row } from './library-books'
import type { Benefit } from './skills'
import { FTC812_ROWS, BENEFITS_FTC812 } from './library-ftc812'

/**
 * FIFA Training Centre sessions (fifatrainingcentre.com). They are free for every coach on the site
 * (not behind the paywall) and link to the original page on FIFA's site, where the video and PDF are.
 * Text is our own short retelling, not FIFA's wording. Drawings: src/book/ftc.ts.
 */
type T = [string, string]
const SQ: T = ["Kvadrat (taxminan 15×15 m), 4–5 ta konus, har guruhga bitta to'p", 'Квадрат (примерно 15×15 м), 4–5 фишек, по мячу на группу']
const CIRCLE_EQ: T = ["Markaziy doira (yoki diametri ~20 m doira), har kimga to'p, ikki rangdagi nimchalar", 'Центральный круг (или круг диаметром ~20 м), мяч у каждого, манишки двух цветов']
const QUICK2: T = ["Bir-ikki teginishda tez o'ynang", 'Играйте быстро, в одно-два касания']
const HEAD: T = ["Boshni ko'taring: sheriklarni ko'ring va to'qnashib ketmang", 'Поднимайте голову: видьте партнёров и не сталкивайтесь']

export const FTC_ROWS: Row[] = [
  ['ftc94-1', 'tech', 'warmup', 'U8–U12', 10, '6–18', 'ftc94',
    ["Qo'lda pas ber va harakatlan", 'Передай руками и двигайся'],
    ["Guruhlarda 6 tagacha o'yinchi, har biriga raqam beriladi (1 dan 6 gacha). To'p qo'lda tartib bilan uzatiladi: 1 → 2 → 3 … → 6 → 1. To'pni uzatgan o'yinchi darhol harakatlanadi: avval kamida bitta konusni aylanib o'tib yangi joyga chiqadi, keyin butun kvadratni aylanib yuguradi. Guruhlar musobaqalashadi: kim belgilangan uzatishlar soniga birinchi yetadi. To'p yerga tushsa, hisob noldan boshlanadi. Bolalarga to'pni har xil usulda tashlab va ilib olishni taklif qiling. Osonlashtirish: joyida turib, tartib bilan uzatish. Qiyinlashtirish: doim harakatda bo'lish, bir qo'l bilan tashlab ilish, boshqa guruhdan bitta to'suvchi qo'shish.",
     'Группы до 6 игроков, у каждого свой номер (от 1 до 6). Мяч передают руками по порядку: 1 → 2 → 3 … → 6 → 1. Отдав мяч, игрок сразу двигается: сначала обегает хотя бы одну фишку и выходит на новое место, затем обегает весь квадрат. Группы соревнуются: кто первым наберёт заданное число передач. Если мяч упал, счёт начинается с нуля. Предложите детям бросать и ловить мяч по-разному. Упрощение: стоять на месте и передавать по порядку. Усложнение: всё время двигаться, бросать и ловить одной рукой, добавить одного блокирующего из другой группы.'],
    SQ, [["Sherigingizga aniq uzating: u to'pni oson ilib olsin", 'Передавайте партнёру точно, чтобы ему было легко поймать'],
      ["Uzatdingizmi, darhol yangi joyga harakatlaning", 'Отдали мяч — сразу двигайтесь на новое место'],
      ["Bir-biringizga yordam bering: keyingi raqam qayerdaligini oldindan ko'ring", 'Помогайте друг другу: заранее смотрите, где следующий номер'], HEAD]],
  ['ftc94-2', 'tech', 'pass', 'U8–U12', 15, '6–18', 'ftc94',
    ["Pas ber va harakatlan (oyoq bilan)", 'Отдай пас и двигайся (ногами)'],
    ["Tuzilish birinchi mashqdagidek: guruhlarda 6 tagacha o'yinchi, raqamlar bo'yicha. Endi pas oyoq bilan beriladi va to'p kvadratdan chiqmasligi kerak. Pas bergan o'yinchi konusni aylanib yangi bo'sh joyga ochiladi, keyingi bosqichda butun kvadratni aylanib yuguradi. Qaysi guruh to'pni kvadratdan chiqarmasdan belgilangan paslar soniga birinchi yetsa, o'sha g'olib. To'p chiqib ketsa, hisob noldan boshlanadi. Oyoqning turli qismlari bilan pas berishni sinab ko'ring. Osonlashtirish: joyida turib pas berish. Qiyinlashtirish: doim harakatda bo'lish, faqat kuchsiz oyoq bilan yoki bir teginishda o'ynash, boshqa guruhdan bitta to'suvchi qo'shish.",
     'Организация как в первом упражнении: группы до 6 игроков, по номерам. Теперь передача ногой, и мяч не должен покинуть квадрат. Отдав пас, игрок обегает фишку и открывается в новое свободное место, на следующем этапе обегает весь квадрат. Побеждает группа, которая первой наберёт заданное число передач, не выпустив мяч из квадрата. Если мяч вышел, счёт начинается с нуля. Пробуйте передачи разными частями стопы. Упрощение: передачи на месте. Усложнение: всё время двигаться, играть только слабой ногой или в одно касание, добавить одного блокирующего из другой группы.'],
    SQ, [["Pasni aniq va sherikning oyog'iga bering", 'Отдавайте пас точно, в ноги партнёру'],
      ["Pas berdingizmi, darhol bo'sh joyga ochiling", 'Отдали пас — сразу открывайтесь в свободное место'],
      ["To'pni keyingi raqam tomonga qabul qiling, shunda pas tezroq bo'ladi", 'Принимайте мяч в сторону следующего номера, так передача будет быстрее'], HEAD]],
  ['ftc94-3', 'tact', 'smallgame', 'U8–U12', 20, '8–10', 'ftc94',
    ["5×5: qanot darvozachalari orqali gol", '5×5: гол через фланговые воротца'],
    ["Kichik maydonda 5×5 gacha o'yin, ikki tomonda darvoza. Maydonning ikki qanotida konuslardan kichik darvozacha qo'yiladi. Jamoa gol urishdan oldin hujum davomida to'pni kamida bitta qanot darvozachasi orqali o'tkazishi kerak: to'p bilan olib o'tish yoki sherikka darvozacha orqali pas berish mumkin. Bu o'yinchilarni maydon kengligidan foydalanishga va kengroq joylashishga o'rgatadi. Avval oddiy qoidalar bilan boshlang. Bir nechta maydon bo'lsa, jamoalarni almashtirib turing. Osonlashtirish: darvozachalar sonini ko'paytirish. Qiyinlashtirish: ikki qanot darvozachasini torroq qilish.",
     'Игра до 5×5 на небольшом поле, с двух сторон ворота. На обоих флангах поля из фишек ставятся маленькие воротца. Прежде чем забить, команда в ходе атаки должна провести мяч хотя бы через одни фланговые воротца: пройти через них с мячом или отдать через них пас партнёру. Это учит игроков использовать ширину поля и шире располагаться. Сначала играйте по обычным правилам. Если полей несколько, меняйте соперников. Упрощение: больше воротец. Усложнение: сузить двое фланговых воротец.'],
    ["Kichik maydon, 2 ta darvoza, 4 ta konus (qanot darvozachalari), nimchalar, to'plar", 'Небольшое поле, 2 ворот, 4 фишки (фланговые воротца), манишки, мячи'],
    [["Qanot darvozachasidan iloji boricha erta o'ting", 'Проходите через фланговые воротца как можно раньше'],
      ["Kenglikda joylashing: darvozacha yonida ochilib, pasni qabul qiling", 'Располагайтесь в ширину: открывайтесь у воротец и принимайте пас'],
      ["Himoyada o'ylang: darvozachani yopish kerakmi yoki darvozani?", 'В обороне думайте: закрывать воротца или ворота?'],
      ["Maydonlar orasida xavfsiz bo'sh joy qoldiring", 'Оставляйте безопасное пространство между полями']]],
  // FIFA Training Centre: «Directing the ball with the first touch» (Jacqueline Dünker). Warm-up from the FIFA video.
  ['ftcft-1', 'tech', 'dribble', 'U11–U15', 5, '12–20', 'ftcFt',
    ["Doirada olib yurish: murabbiy aytgan joy bilan to'xtatish", 'Ведение в круге: остановка той частью тела, которую назвал тренер'],
    ["Har bir o'yinchida to'p, hamma markaziy doira ichida olib yuradi. To'pga emas, atrofga qarab yuring. Murabbiy tana qismini aytadi, masalan «Tizza!». O'yinchilar to'pni to'xtatib, unga tizzasi bilan tegadi va yana olib yurishda davom etadi. Keyin murabbiy ketma-ket ikki-uch qismni aytadi («Tizza, qorin, burun!»), o'yinchilar to'pga shu tartibda tegadi. Bu badan qizdirish: shoshilish shart emas, asosiysi to'pni nazorat qilish.",
     'У каждого мяч, все ведут его в центральном круге. Смотрите не на мяч, а вокруг. Тренер называет часть тела, например «Колено!». Игроки останавливают мяч, касаются его коленом и продолжают ведение. Затем тренер называет две-три части подряд («Колено, живот, нос!»), и игроки касаются мяча в этом порядке. Это разминка: спешить не нужно, главное контролировать мяч.'],
    CIRCLE_EQ, [["Boshni ko'taring: to'pga emas, bo'sh joyga qarang", 'Поднимайте голову: смотрите не на мяч, а на свободное место'],
      ["To'pni oyoqqa yaqin olib yuring, shunda tez to'xtata olasiz", 'Держите мяч близко к ноге, тогда быстро остановите его'],
      ["Murabbiy aytgan tartibni chalkashtirmang", 'Не путайте порядок, который назвал тренер'],
      ["Tezlik emas, nazorat muhim", 'Важна не скорость, а контроль']]],
  ['ftcft-2', 'tech', 'dribble', 'U11–U15', 5, '12–20', 'ftcFt',
    ["Doirada to'p almashish", 'Обмен мячами в круге'],
    ["Hamma doira ichida to'p olib yuradi. Ikki o'yinchi bir-biriga qarab yuradi, yaqinlashganda sherigining ismini aytadi va to'plarni almashtiradi: har kim sherigining to'pini olib, yangi yo'nalishda davom etadi. Keyin boshqa sherik bilan yana almashadi. Ismni baland aytish shart: o'yinda muloqot shundan boshlanadi.",
     'Все ведут мяч в круге. Два игрока идут навстречу друг другу, сблизившись, называют имя партнёра и меняются мячами: каждый забирает мяч партнёра и ведёт его в новом направлении. Затем меняется уже с другим партнёром. Имя нужно называть громко: с этого начинается общение на поле.'],
    CIRCLE_EQ, [["Almashishdan oldin sherigingizni ismi bilan chaqiring", 'Перед обменом позовите партнёра по имени'],
      ["To'pni sherigingizga qoldiring, uni tepib yubormang", 'Оставляйте мяч партнёру, не отбрасывайте его'],
      ["Yangi to'pni olgach, darhol boshqa yo'nalishga buriling", 'Забрав новый мяч, сразу уходите в другую сторону'], HEAD]],
  ['ftcft-3', 'tech', 'pass', 'U11–U15', 6, '12–20', 'ftcFt',
    ["Doirada devor pas: qabul qilib, burilib chiqish", 'Стенка в круге: приём с разворотом и уход'],
    ["Ikki jamoa. Ko'klar doira chizig'ida turadi, to'q sariqlar to'p bilan doira ichida yuradi. To'q sariq o'yinchi bo'sh ko'k sherikni topib, unga taxminan 5 metrdan pas beradi va devor pas (bir-ikki) o'ynaydi. Qaytgan to'pni ochiq tana bilan, burilib qabul qiladi va darhol keyingi sherikni qidirib olib ketadi. 30 soniya ishlab, jamoalar o'rin almashadi.",
     'Две команды. Синие стоят на линии круга, оранжевые с мячом двигаются внутри. Оранжевый игрок находит свободного синего партнёра, отдаёт ему пас примерно с 5 метров и играет в стенку. Вернувшийся мяч принимает открытым корпусом с разворотом и сразу уводит его, отыскивая следующего партнёра. 30 секунд работы, затем команды меняются местами.'],
    CIRCLE_EQ, [["Pasdan oldin yelka orqali qarang: bo'sh joy qayerda?", 'Перед пасом посмотрите через плечо: где свободное место?'],
      ["Tanani ochiq tuting, qayerga to'p kerakligini ko'rsating", 'Держите корпус открытым и показывайте, куда нужен мяч'],
      ["Oyoq uchida turing, qabul qilishga tayyor bo'ling", 'Стойте на носках, будьте готовы к приёму'],
      ["Birinchi teginishda to'pni bo'sh joyga yo'naltiring", 'Первым касанием направляйте мяч в свободное место']]],
  ['ftcft-4', 'tech', 'pass', 'U11–U15', 6, '12–20', 'ftcFt',
    ["Ikki pas: devor pas va yon tomonga ochilish", 'Две передачи: стенка и смещение в сторону'],
    ["Oldingi mashqning murakkab varianti. To'q sariq o'yinchi chiziqdagi sherik bilan devor pas o'ynaydi. Shu payt chiziqdagi o'yinchi yon tomonga bir-ikki qadam ochiladi va qo'li bilan to'pni qayerga kutayotganini ko'rsatadi. To'q sariq o'yinchi unga ikkinchi pasni beradi, qaytgan to'pni qabul qilib, keyingi sherikka olib ketadi. Yon tomonga ochilish o'yinda himoyachini o'ziga tortib, sherikka chiqish yo'lini ochishga o'xshaydi.",
     'Усложнённый вариант предыдущего упражнения. Оранжевый игрок играет в стенку с партнёром на линии. В это время игрок на линии смещается на шаг-два в сторону и рукой показывает, куда ждёт мяч. Оранжевый отдаёт ему второй пас, принимает возврат и уводит мяч к следующему партнёру. Смещение в сторону похоже на то, как в игре притягивают защитника и открывают партнёру путь.'],
    CIRCLE_EQ, [["Qo'l bilan qayerga pas kerakligini ko'rsating", 'Показывайте рукой, куда нужен пас'],
      ["Yon tomonga ochilib, sherikka yangi pas yo'lini oching", 'Сместившись в сторону, откройте партнёру новую линию передачи'],
      ["Bo'sh joy bo'lmasa, to'pni qaytaring va boshqa tomonga chiqing", 'Если места нет, верните мяч и уходите в другую сторону'], QUICK2]],
  ['ftcft-5', 'tech', 'shoot', 'U11–U15', 15, '10–16', 'ftcFt',
    ["Birinchi teginishda yo'naltirib, ikkinchisida zarba", 'Направить первым касанием, ударить вторым'],
    ["Maydon 30×20 m, ikki tomonda darvoza va darvozabon. O'rtada 5 metr oraliqda ikkita konus. Ko'k o'yinchi o'ng konusda, to'q sariq chap konusda turadi; qolganlar to'p bilan maydon yon tomonlarida navbatda. Markazdagi o'yinchi ikkinchi konusni aylanib yuguradi, yondan kelgan pasni birinchi teginishda darvoza tomonga yo'naltiradi va ikkinchi teginishda zarba beradi. Pas bergan o'yinchi bo'shagan konusga o'tadi. Musobaqa varianti: har gol jamoaga 1 ochko.",
     'Поле 30×20 м, с двух сторон ворота с вратарями. В середине две фишки в 5 метрах друг от друга. Синий игрок стоит у правой фишки, оранжевый у левой; остальные с мячами в очереди по бокам площадки. Центральный игрок огибает вторую фишку, первым касанием направляет пас сбоку в сторону ворот и вторым касанием бьёт. Отдавший пас переходит к освободившейся фишке. Соревновательный вариант: каждый гол приносит команде 1 очко.'],
    ["Maydon 30×20 m, 2 ta darvoza, 2 ta konus, to'plar, nimchalar", 'Поле 30×20 м, 2 ворот, 2 фишки, мячи, манишки'],
    [["Pasga qarab harakatlaning, to'pni joyida kutmang", 'Двигайтесь навстречу пасу, не ждите мяч на месте'],
      ["Bir oyoq bilan qabul qilib, ikkinchisi bilan zarba bering", 'Принимайте одной ногой, бейте другой'],
      ["Birinchi teginish to'pni zarbaga qulay joyga olib chiqsin", 'Первое касание должно вывести мяч под удар'],
      ["Himoyachidan qutulish uchun keskin, portlovchi harakat qiling", 'Чтобы уйти от защитника, двигайтесь резко и взрывно']]],
  ['ftcft-6', 'tact', 'duel', 'U11–U15', 15, '10–16', 'ftcFt',
    ["Kichik darvozaga pas, so'ng 2×2", 'Пас в мини-ворота, затем 2×2'],
    ["Maydon 30×20 m, ikki tomonda darvoza va darvozabon. Bitta darvoza ortida, 10 metr orqada ikkita kichik darvoza; yaqin burchaklarda konus. Har jamoadan bitta o'yinchi burchakda, qolganlar o'z tomonidagi kichik darvoza ortida navbatda. Navbatdagi o'yinchi burchakdagi sherigiga pas beradi. U to'pni birinchi teginishda yo'naltirib, ikkinchi teginishda kichik darvozaga pas beradi, pas bergan sherik esa maydonga yuguradi. Murabbiy kichik darvozaga birinchi bo'lib pas bergan juftlikka yangi to'p beradi. Shu juftlik 2×2 da uzoqdagi katta darvozaga hujum qiladi; himoyachilar to'pni olsa, yaqindagi darvozaga gol ura oladi. O'yinchilar sekinlashsa, murabbiy beshdan orqaga sanaydi.",
     'Поле 30×20 м, с двух сторон ворота с вратарями. За одними воротами, в 10 метрах, двое мини-ворот; в ближних углах фишки. От каждой команды один игрок в углу, остальные в очереди за мини-воротами своей стороны. Игрок из очереди пасует партнёру в угол. Тот первым касанием направляет мяч, вторым отдаёт пас в мини-ворота, а пасовавший партнёр вбегает на поле. Тренер отдаёт новый мяч паре, которая первой попала в мини-ворота. Эта пара в 2×2 атакует дальние большие ворота; если защитники отобрали мяч, они могут забить в ближние. Если игроки затягивают, тренер считает от пяти до нуля.'],
    ["Maydon 30×20 m, 2 ta katta va 2 ta kichik darvoza, konuslar, to'plar, nimchalar", 'Поле 30×20 м, 2 больших и 2 мини-ворот, фишки, мячи, манишки'],
    [["Birinchi pas kuchli va aniq bo'lsin", 'Первый пас должен быть сильным и точным'],
      ["Tanani ochib, to'pni keyingi harakatga qabul qiling", 'Раскрывайте корпус и принимайте мяч под следующее действие'],
      ["2×2 da tez qaror qiling: o'zingiz olib o'tasizmi yoki sherikka berasizmi", 'В 2×2 решайте быстро: обыграть самому или отдать партнёру'],
      ["To'p yo'qotilsa, darhol himoyaga o'ting", 'Потеряли мяч, сразу переходите в оборону']]],
  ['ftcft-7', 'tact', 'smallgame', 'U11–U15', 15, '10–16', 'ftcFt',
    ["Murabbiy sonlari bo'yicha kichik o'yin", 'Игра малыми составами по числам тренера'],
    ["Maydon 30×20 m, ikki tomonda darvoza va darvozabon. Har jamoa o'z darvozasining ikki yonida turadi. Murabbiy tez-tez ikki son aytadi: birinchisi nechta ko'k, ikkinchisi nechta to'q sariq o'yinchi kirishini bildiradi (masalan «2, 3!»). Murabbiy to'pni soni kam jamoaga beradi, u raqib darvozasiga hujum qiladi. Sonlar teng bo'lsa, to'pni murabbiy tanlagan jamoa oladi. Himoyachilar to'pni olsa, qarshi hujumga o'tadi. Gol urilsa yoki to'p chiqsa, keyingi guruh kiradi. Variant: to'p soni ko'p jamoaga beriladi. 2×2 da sekinlashsa, murabbiy o'ndan orqaga sanaydi.",
     'Поле 30×20 м, с двух сторон ворота с вратарями. Каждая команда стоит по бокам своих ворот. Тренер быстро называет два числа: первое означает, сколько синих выходит, второе, сколько оранжевых (например «2, 3!»). Тренер отдаёт мяч команде, где игроков меньше, и она атакует ворота соперника. При равенстве мяч получает команда по выбору тренера. Отобрав мяч, защитники переходят в контратаку. После гола или выхода мяча выходит следующая группа. Вариант: мяч получает команда, где игроков больше. Если в 2×2 затягивают, тренер считает от десяти до нуля.'],
    ["Maydon 30×20 m, 2 ta darvoza, to'plar, nimchalar", 'Поле 30×20 м, 2 ворот, мячи, манишки'],
    [["Iloji bo'lsa, birinchi teginishda to'pni darvoza tomonga yo'naltiring", 'По возможности первым касанием направляйте мяч к воротам'],
      ["Tana va oyoq holatini tez o'zgartiring", 'Быстро меняйте положение корпуса и ног'],
      ["Tanani ochib, qayerga pas kerakligini ko'rsating", 'Раскрывайте корпус и показывайте, куда нужен пас'],
      ["Murabbiy sonini eshitgan zahoti harakatlaning", 'Двигайтесь сразу, как услышали число тренера']]],
  ...FTC812_ROWS,
]

export const BENEFITS_FTC: Record<string, Benefit> = {
  ...BENEFITS_FTC812,
  'ftcft-1': [['drib', 'vision', 'coord'], "To'pni yaqin nazorat qilish va boshni ko'tarib olib yurish o'yin tarzida mashq qilinadi; murabbiy buyrug'iga e'tibor diqqatni ham rivojlantiradi.", 'В игровой форме отрабатываются близкий контроль мяча и ведение с поднятой головой; реакция на команды тренера тренирует и внимание.'],
  'ftcft-2': [['drib', 'comm', 'vision'], "Gavjum joyda boshni ko'tarib yurish va sherikni ismi bilan chaqirish odati shakllanadi.", 'Формируется привычка вести мяч с поднятой головой в тесноте и звать партнёра по имени.'],
  'ftcft-3': [['touch', 'vision', 'pass'], "To'pni ochiq tana bilan qabul qilib, birinchi teginishda bo'sh joyga yo'naltirish o'rganiladi: o'yinchi bosimdan burilib chiqishni o'rganadi.", 'Учатся принимать мяч открытым корпусом и первым касанием направлять его в свободное место, то есть уходить от давления с разворотом.'],
  'ftcft-4': [['support', 'comm', 'touch'], "Yon tomonga ochilib, pas yo'lini yaratish va qo'l bilan ko'rsatib muloqot qilish o'yindagi vaziyatga yaqin sharoitda mashq qilinadi.", 'В условиях, близких к игровым, отрабатываются смещение для создания линии передачи и общение жестом.'],
  'ftcft-5': [['touch', 'shoot', 'speed'], "Harakatda qabul qilib, to'pni zarbaga qulay joyga yo'naltirish va tez yakunlash ko'p takrorlanadi.", 'Много повторений приёма в движении с выводом мяча под удар и быстрого завершения.'],
  'ftcft-6': [['touch', 'duel', 'trans'], "Aniq pas va yo'naltirilgan qabul tezlik musobaqasiga, keyin 2×2 dagi tez qaror va o'tishlarga ulanadi.", 'Точный пас и направленный приём переходят в соревнование на скорость, а затем в быстрые решения и переходы в 2×2.'],
  'ftcft-7': [['decide', 'touch', 'trans'], "Son ustunligi va kamchiligida o'ynash, birinchi teginishda darvozaga burilish va qarshi hujum bir o'yinda mashq qilinadi.", 'В одной игре отрабатываются игра в большинстве и меньшинстве, разворот к воротам первым касанием и контратака.'],
  'ftc94-1': [['pass', 'support', 'comm'], "«Pas ber va harakatlan» tamoyili qo'l bilan, oson sharoitda o'rganiladi: bolalar uzatgandan keyin to'xtab qolmay, yangi joyga chiqishga odatlanadi.", 'Принцип «отдай и двигайся» осваивается руками, в простых условиях: дети привыкают не останавливаться после передачи, а выходить на новое место.'],
  'ftc94-2': [['pass', 'touch', 'support'], "Aniq pas, keyingi harakatga mos qabul va pasdan keyin darhol ochilish ko'p takrorlanadi.", 'Много повторений точной передачи, приёма под следующее действие и открывания сразу после паса.'],
  'ftc94-3': [['team', 'position', 'decide'], "Qanot darvozachalari o'yinni kenglikka yoyadi: bolalar qanotdan hujum qilishni va to'g'ri vaqtda kenglikda ochilishni o'rganadi.", 'Фланговые воротца растягивают игру в ширину: дети учатся атаковать через фланг и вовремя открываться в ширину.'],
}

/** FIFA Training Centre drills and plans: open to every coach. */
export const OPEN_DRILLS = new Set(FTC_ROWS.map((r) => r[0]))
export const isOpenPlan = (id: string) => id.startsWith('ftc')
