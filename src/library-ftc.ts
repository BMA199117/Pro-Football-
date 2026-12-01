import type { Row } from './library-books'
import type { Benefit } from './skills'

/**
 * FIFA Training Centre sessions (fifatrainingcentre.com). They are free for every coach on the site
 * (not behind the paywall) and link to the original page on FIFA's site, where the video and PDF are.
 * Text is our own short retelling, not FIFA's wording. Drawings: src/book/ftc.ts.
 */
type T = [string, string]
const SQ: T = ["Kvadrat (taxminan 15×15 m), 4–5 ta konus, har guruhga bitta to'p", 'Квадрат (примерно 15×15 м), 4–5 фишек, по мячу на группу']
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
]

export const BENEFITS_FTC: Record<string, Benefit> = {
  'ftc94-1': [['pass', 'support', 'comm'], "«Pas ber va harakatlan» tamoyili qo'l bilan, oson sharoitda o'rganiladi: bolalar uzatgandan keyin to'xtab qolmay, yangi joyga chiqishga odatlanadi.", 'Принцип «отдай и двигайся» осваивается руками, в простых условиях: дети привыкают не останавливаться после передачи, а выходить на новое место.'],
  'ftc94-2': [['pass', 'touch', 'support'], "Aniq pas, keyingi harakatga mos qabul va pasdan keyin darhol ochilish ko'p takrorlanadi.", 'Много повторений точной передачи, приёма под следующее действие и открывания сразу после паса.'],
  'ftc94-3': [['team', 'position', 'decide'], "Qanot darvozachalari o'yinni kenglikka yoyadi: bolalar qanotdan hujum qilishni va to'g'ri vaqtda kenglikda ochilishni o'rganadi.", 'Фланговые воротца растягивают игру в ширину: дети учатся атаковать через фланг и вовремя открываться в ширину.'],
}

/** FIFA Training Centre drills and plans: open to every coach. */
export const OPEN_DRILLS = new Set(FTC_ROWS.map((r) => r[0]))
export const isOpenPlan = (id: string) => id.startsWith('ftc')
