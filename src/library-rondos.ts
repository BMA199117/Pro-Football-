import type { Row } from './library-books'
import type { Benefit } from './skills'

/**
 * "Ebook Rondos" (Jesús Alfaro, Alonbalon): rondos retold in our own words.
 * Diagrams and animations: src/book/rondos.ts (ids rd-<number in the book>).
 */
type T = [string, string]
const S = 'alonRondos'
const r = (id: string, min: number, players: string, name: T, desc: T, equip: T, points: T[]): Row =>
  [id, 'tech', 'rondo', 'U13–U17', min, players, S, name, desc, equip, points]

const EQ: T = ["Konuslar, nimchalar, to'plar", 'Конусы, манишки, мячи']
const BODY: T = ["To'pni yarim burilgan holda qabul qiling, shunda ikkala tomonga pas berish mumkin", 'Принимайте мяч вполоборота, чтобы можно было отдать в обе стороны']
const PRESS2: T = ["To'p oluvchilar juft bo'lib ishlaydi: biri bosadi, ikkinchisi pas yo'lini yopadi", 'Отбирающие работают парой: один атакует мяч, второй закрывает линию передачи']
const SPARE: T = ["Zaxira to'plarni kvadrat yonida saqlang, o'yin to'xtab qolmasin", 'Держите запасные мячи рядом с квадратом, чтобы игра не останавливалась']

export const RONDO_ROWS: Row[] = [
  r('rd-1', 12, '7', ['Rondo 5×2', 'Рондо 5×2'],
    ["10×10 metrli kvadrat. To'rt o'yinchi tomonlarda, beshinchisi ichkarida turadi va to'pni ushlab turadi, ikki o'yinchi o'rtada to'pni olishga harakat qiladi. Har kim ko'pi bilan 2 marta tegadi. O'rtadagi juftlik butun seriya davomida ishlaydi va nechta pasni kesib olganini sanaydi. 5 daqiqadan 2 seriya, orasida 2 daqiqa dam.",
     "Квадрат 10×10 метров. Четверо игроков стоят по сторонам, пятый внутри, они держат мяч, двое в центре отбирают. Не больше 2 касаний. Пара в центре работает всю серию и считает перехваты. 2 серии по 5 минут, между ними 2 минуты отдыха."],
    EQ,
    [["Ichkaridagi o'yinchi doim ikki to'p oluvchi orasida ochiladi", 'Игрок внутри всегда открывается между двумя отбирающими'], BODY, PRESS2,
     ["Variantlar: 4×1, 5×1 yoki 7×2; ichkarida erkin o'yinchi bilan", 'Варианты: 4×1, 5×1 или 7×2; с нейтральным игроком внутри']]),
  r('rd-2', 12, '15–19', ["Ko'chma rondo (4×1, to'rt kvadrat)", 'Подвижное рондо (4×1 в четырёх квадратах)'],
    ["Bir-biridan taxminan 15 metr narida 5×5 metrli 3–4 ta kvadrat. Har birida 4×1 bir teginishda o'ynaladi, faqat bitta kvadratda to'p oluvchi yo'q. To'pni yo'qotgan o'yinchi darhol to'p oluvchisi yo'q kvadratga yugurib, o'sha yerda to'pni olishga kirishadi, uning joyini to'pni kesib olgan o'yinchi egallaydi. Bir kvadratga ikki kishi kelsa, birinchi yetgani qoladi, ikkinchisi boshqa kvadratni qidiradi. 5 daqiqadan 2 seriya, orasida 2 daqiqa dam.",
     "3–4 квадрата 5×5 метров примерно в 15 метрах друг от друга. В каждом играют 4×1 в одно касание, но в одном квадрате отбирающего нет. Потерявший мяч сразу бежит в квадрат без отбирающего и начинает отбирать там, его место занимает игрок, перехвативший мяч. Если в один квадрат прибежали двое, остаётся первый, второй ищет другой квадрат. 2 серии по 5 минут, между ними 2 минуты отдыха."],
    EQ,
    [["To'pni yo'qotgach to'xtamang: bo'sh kvadratni ko'zingiz bilan oldindan toping", 'После потери не останавливайтесь: заранее найдите глазами свободный квадрат'],
     ["Bir teginishda o'ynash uchun pasdan oldin sherik qayerdaligini biling", 'Чтобы играть в одно касание, знайте до паса, где партнёр'],
     ["Yugurib kelgan o'yinchi darhol to'p egasiga bosim beradi", 'Прибежавший игрок сразу атакует владеющего мячом'], SPARE]),
  r('rd-3', 10, '6', ['Rondo 2×2×2 (juftliklar bilan 4×2)', 'Рондо 2×2×2 (4×2 по парам)'],
    ["10×10 metrli kvadrat, uch juftlik. Ikki juftlik tomonlarda turib to'pni ushlaydi, uchinchi juftlik o'rtada to'pni olishga harakat qiladi. Har kim 2–3 marta tegadi. O'rtadagi juftlik butun seriya davomida qoladi va kesib olgan paslarini sanaydi, keyin juftliklar almashadi. Eng ko'p kesib olgan juftlik g'olib bo'ladi. 2 daqiqadan 3 seriya, orasida 1 daqiqa dam.",
     "Квадрат 10×10 метров, три пары. Две пары стоят по сторонам и держат мяч, третья в центре отбирает. По 2–3 касания. Пара в центре остаётся всю серию и считает перехваты, затем пары меняются. Побеждает пара с наибольшим числом перехватов. 3 серии по 2 минуты, между ними 1 минута отдыха."],
    EQ,
    [PRESS2, ["Ikki to'p oluvchi orasidan o'tgan yoruvchi pasni izlang", 'Ищите разрезающую передачу между двумя отбирающими'], BODY,
     ["2 daqiqa to'liq kuch bilan bosing: seriya qisqa, dam olishga vaqt bor", 'Прессингуйте 2 минуты в полную силу: серия короткая, время на отдых есть']]),
  r('rd-4', 14, '8', ["Rondo 6×2 (bo'sh joyni egallash)", 'Рондо 6×2 (создание и занятие свободных зон)'],
    ["12×12 metrli kvadratning har tomoni konus bilan ikkiga bo'linadi, jami 8 bo'lak. Olti o'yinchi bittadan bo'lakni egallaydi, ikki bo'lak doim bo'sh qoladi, ikki o'yinchi o'rtada to'pni oladi. To'pga tekkan har bir o'yinchi pasdan keyin darhol eng yuqori tezlikda bo'sh bo'lakka o'tadi, iloji bo'lsa kvadrat tashqarisidan yuguradi. Har kim ko'pi bilan 2 marta tegadi. 6 daqiqadan 2 seriya, orasida 2 daqiqa dam.",
     "Каждая сторона квадрата 12×12 метров разделена конусом пополам, всего 8 участков. Шесть игроков занимают по участку, два участка всегда свободны, двое в центре отбирают. Каждый коснувшийся мяча после паса сразу на максимальной скорости переходит на свободный участок, по возможности снаружи квадрата. Не больше 2 касаний. 2 серии по 6 минут, между ними 2 минуты отдыха."],
    EQ,
    [["Pas berdingizmi, darhol harakatlaning: joyida turgan o'yinchi qoidani buzadi", 'Отдал — сразу двигайся: стоящий на месте нарушает правило'],
     ["Pasdan oldin qaysi bo'lak bo'shligini ko'rib oling", 'До паса посмотрите, какой участок свободен'],
     ["To'p egasiga har doim ikki tomondan yordam bo'lsin", 'У владеющего мячом всегда должна быть поддержка с двух сторон'], PRESS2]),
  r('rd-6', 12, '6', ["Rondo 4×2 va ikkinchi kvadratga yugurish", 'Рондо 4×2 со сменой квадрата'],
    ["Bir-biridan 20 metr narida ikkita bir xil 10×10 metrli kvadrat. Birida 4×2 o'ynaladi, har kim 2–3 marta tegadi. To'pni yo'qotgan va unga oxirgi pasni bergan o'yinchi o'rtaga kiradi. Murabbiy ishora berganda hamma eng yuqori tezlikda ikkinchi kvadratga yuguradi va o'yinni o'sha yerda davom ettiradi: eng oxirgi yetib kelgan ikki o'yinchi o'rtada qoladi. 5 daqiqadan 2 seriya, orasida 2 daqiqa dam.",
     "Два одинаковых квадрата 10×10 метров в 20 метрах друг от друга. В одном играют 4×2, по 2–3 касания. В центр идут потерявший мяч и тот, кто дал ему последний пас. По сигналу тренера все на максимальной скорости бегут во второй квадрат и продолжают игру там: двое прибежавших последними остаются в центре. 2 серии по 5 минут, между ними 2 минуты отдыха."],
    EQ,
    [["Ishorani kutib turmang, lekin unga birinchi bo'lib javob bering", 'Не ждите сигнала, но реагируйте на него первым'],
     ["Yangi kvadratga yetib kelgach darhol tomonlarga joylashing", 'Прибежав в новый квадрат, сразу занимайте стороны'], BODY,
     ["Variantlar: juftliklar bilan yoki ichkarida erkin o'yinchi bilan", 'Варианты: по парам или с нейтральным игроком внутри']]),
]

export const BENEFITS_RONDO: Record<string, Benefit> = {
  'rd-1': [['pass', 'touch', 'vision', 'press'], "Tor joyda ikki teginishda o'ynash birinchi teginishni va tez qaror qabul qilishni o'stiradi; o'rtadagi juftlik birga bosishni va pasni kesib olishni mashq qiladi.", 'Игра в два касания на малом пространстве развивает первое касание и быстрые решения; пара в центре отрабатывает совместный прессинг и перехват.'],
  'rd-2': [['pass', 'trans', 'react', 'speed'], "To'pni yo'qotgan o'yinchi darhol boshqa kvadratga yugurib himoyaga o'tadi: bu to'p yo'qotilgandan keyingi birinchi soniyalardagi tez javobni tarbiyalaydi.", 'Потерявший мяч сразу бежит в другой квадрат и переходит к отбору: это воспитывает быструю реакцию в первые секунды после потери.'],
  'rd-3': [['pass', 'press', 'team', 'endur'], "Juftlik butun seriya davomida birga bosadi va natijasini sanaydi, shuning uchun sherik bilan kelishib himoyalanish va qisqa, kuchli ish mashq qilinadi.", 'Пара прессингует вместе всю серию и считает результат, поэтому отрабатываются согласованная оборона в паре и короткая интенсивная работа.'],
  'rd-4': [['pass', 'support', 'vision', 'speed'], "«Pas ber va bo'sh joyga o't» qoidasi to'psiz harakatni odatga aylantiradi: o'yinchi pasdan oldin bo'sh joyni ko'radi va sherigiga doim yordam beradi.", 'Правило «отдал и займи свободное место» делает движение без мяча привычкой: игрок до паса видит свободную зону и всегда поддерживает партнёра.'],
  'rd-6': [['pass', 'react', 'speed', 'trans'], "Ishora bo'yicha tezlanish rondoga jismoniy yuk qo'shadi va e'tiborni ushlab turadi; yangi kvadratda tez joylashish o'yindagi holat o'zgarishiga moslashishni o'rgatadi.", 'Ускорение по сигналу добавляет в рондо физическую нагрузку и держит концентрацию; быстрая расстановка в новом квадрате учит перестраиваться при смене ситуации.'],
}
