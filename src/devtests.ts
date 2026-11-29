/*
 * Player development card: the tests a coach can run and the 1–5 marks.
 * Marks follow the four areas FIFA and UEFA use to describe a young player (technique, tactics,
 * physical, psychology/social). Tests are simple field tests that need only cones, a stopwatch and
 * a tape. No age norms are shown (our books give none for children), only the player's own progress
 * and the group's average. The only graded test is Cooper's, with the adult team-sport table from
 * FIFA part 8.1, shown for 15+.
 */
import type { Eval, Player, Text } from './types'

export type TestArea = 'body' | 'phys' | 'tech'
export interface TestDef {
  id: string
  area: TestArea
  name: Text
  unit: Text
  /** which way is better; null = just tracked (height, weight) */
  better: 'low' | 'high' | null
  /** recommended from this age */
  minAge: number
  how: Text
  step: number
}

export const TESTS: TestDef[] = [
  { id: 'h', area: 'body', name: { uz: "Bo'y", ru: 'Рост' }, unit: { uz: 'sm', ru: 'см' }, better: null, minAge: 0, step: 0.5,
    how: { uz: "Poyabzalsiz, devorga orqa bilan. O'sish tezligini kuzatish uchun har 3 oyda o'lchang.", ru: 'Без обуви, спиной к стене. Измеряйте раз в 3 месяца, чтобы видеть темп роста.' } },
  { id: 'w', area: 'body', name: { uz: 'Vazn', ru: 'Вес' }, unit: { uz: 'kg', ru: 'кг' }, better: null, minAge: 0, step: 0.1,
    how: { uz: "Ertalab yoki mashg'ulotdan oldin, yengil kiyimda.", ru: 'Утром или до тренировки, в лёгкой одежде.' } },
  { id: 's10', area: 'phys', name: { uz: '10 m ga yugurish', ru: 'Бег 10 м' }, unit: { uz: 's', ru: 'с' }, better: 'low', minAge: 6, step: 0.01,
    how: { uz: "Yuqori startdan (tik turib). 2 urinish, yaxshisi yoziladi. Startdagi tezlanishni ko'rsatadi.", ru: 'С высокого старта. 2 попытки, записывается лучшая. Показывает стартовое ускорение.' } },
  { id: 's30', area: 'phys', name: { uz: '30 m ga yugurish', ru: 'Бег 30 м' }, unit: { uz: 's', ru: 'с' }, better: 'low', minAge: 9, step: 0.01,
    how: { uz: "Yuqori startdan. 2 urinish, orasida to'liq dam (2–3 daqiqa).", ru: 'С высокого старта. 2 попытки, между ними полный отдых (2–3 минуты).' } },
  { id: 'shuttle', area: 'phys', name: { uz: 'Moki yugurish 4×9 m', ru: 'Челночный бег 4×9 м' }, unit: { uz: 's', ru: 'с' }, better: 'low', minAge: 7, step: 0.01,
    how: { uz: "9 m oraliqda ikki chiziq, 4 marta yugurib, har chiziqqa qo'l tegiziladi. Chaqqonlik va yo'nalishni o'zgartirish.", ru: 'Две линии в 9 м, 4 отрезка с касанием линии рукой. Ловкость и смена направления.' } },
  { id: 'jump', area: 'phys', name: { uz: 'Joyidan uzunlikka sakrash', ru: 'Прыжок в длину с места' }, unit: { uz: 'sm', ru: 'см' }, better: 'high', minAge: 6, step: 1,
    how: { uz: "Ikki oyoqda sakrab, tovondan o'lchanadi. 3 urinish, eng uzog'i yoziladi. Oyoq kuchi.", ru: 'Толчок двумя ногами, замер по пятке. 3 попытки, лучшая. Сила ног.' } },
  { id: 'cooper', area: 'phys', name: { uz: 'Kuper testi (12 daqiqa)', ru: 'Тест Купера (12 минут)' }, unit: { uz: 'm', ru: 'м' }, better: 'high', minAge: 12, step: 10,
    how: { uz: "12 daqiqada aylana bo'ylab iloji boricha uzoq yugurish (FIFA, 8.1-qism). O'yin kuni va oldingi kuni o'tkazmang.", ru: '12 минут как можно дальше по кругу (FIFA, часть 8.1). Не проводите в день матча и накануне.' } },
  { id: 'juggle', area: 'tech', name: { uz: 'Jonglyaj', ru: 'Жонглирование' }, unit: { uz: 'marta', ru: 'раз' }, better: 'high', minAge: 6, step: 1,
    how: { uz: "To'pni yerga tushirmay oyoq, son, bosh bilan urish. 2 urinish, ko'pi yoziladi.", ru: 'Набивание мяча ногами, бедром, головой без падения на землю. 2 попытки, лучшая.' } },
  { id: 'slalom', area: 'tech', name: { uz: "To'p bilan slalom", ru: 'Ведение мяча слаломом' }, unit: { uz: 's', ru: 'с' }, better: 'low', minAge: 6, step: 0.01,
    how: { uz: "6 ta fishka bir chiziqda 2 m oraliqda, borib-kelish. Har safar bir xil joylashuv.", ru: '6 фишек в линию через 2 м, туда и обратно. Каждый раз одна и та же расстановка.' } },
  { id: 'pass', area: 'tech', name: { uz: 'Pas aniqligi', ru: 'Точность передач' }, unit: { uz: '/10', ru: '/10' }, better: 'high', minAge: 6, step: 1,
    how: { uz: "10 m dan 2 m kenglikdagi kichik darvozaga 10 ta pas: 5 tasi o'ng, 5 tasi chap oyoq bilan. Kichiklar uchun 6–8 m.", ru: '10 передач с 10 м в мини-ворота шириной 2 м: 5 правой, 5 левой. Для младших 6–8 м.' } },
  { id: 'shot', area: 'tech', name: { uz: 'Zarba aniqligi', ru: 'Точность ударов' }, unit: { uz: '/10', ru: '/10' }, better: 'high', minAge: 8, step: 1,
    how: { uz: "Jarima maydoni chizig'idan (kichiklar 9–11 m) darvoza burchaklariga 10 ta zarba. Burchak zonalari fishka yoki lenta bilan ajratiladi.", ru: '10 ударов с линии штрафной (младшие 9–11 м) в углы ворот. Угловые зоны отмечены фишками или лентой.' } },
]
export const TEST = Object.fromEntries(TESTS.map((x) => [x.id, x])) as Record<string, TestDef>

export type MarkArea = 'tech' | 'tact' | 'phys' | 'psy'
export const MARK_AREAS: { id: MarkArea; name: Text; items: { id: string; name: Text }[] }[] = [
  { id: 'tech', name: { uz: 'Texnika', ru: 'Техника' }, items: [
    { id: 'touch', name: { uz: "To'pni qabul qilish (birinchi teginish)", ru: 'Приём мяча (первое касание)' } },
    { id: 'pass', name: { uz: 'Pas', ru: 'Передача' } },
    { id: 'drib', name: { uz: 'Dribling va 1×1', ru: 'Дриблинг и 1×1' } },
    { id: 'shot', name: { uz: 'Zarba', ru: 'Удар' } },
  ] },
  { id: 'tact', name: { uz: 'Taktika', ru: 'Тактика' }, items: [
    { id: 'pos', name: { uz: 'Joy tanlash va ochilish', ru: 'Выбор позиции и открывание' } },
    { id: 'dec', name: { uz: 'Qaror qabul qilish', ru: 'Принятие решений' } },
    { id: 'def', name: { uz: 'Himoyada harakat', ru: 'Действия в обороне' } },
  ] },
  { id: 'phys', name: { uz: 'Jismoniy', ru: 'Физические' }, items: [
    { id: 'speed', name: { uz: 'Tezlik', ru: 'Быстрота' } },
    { id: 'coord', name: { uz: 'Koordinatsiya va chaqqonlik', ru: 'Координация и ловкость' } },
    { id: 'endur', name: { uz: 'Chidamlilik', ru: 'Выносливость' } },
  ] },
  { id: 'psy', name: { uz: 'Psixologiya', ru: 'Психология' }, items: [
    { id: 'att', name: { uz: 'Ishtiyoq va intizom', ru: 'Настрой и дисциплина' } },
    { id: 'team', name: { uz: 'Jamoaviylik', ru: 'Командная игра' } },
    { id: 'focus', name: { uz: 'Diqqat va xatodan keyin tiklanish', ru: 'Концентрация и реакция на ошибку' } },
  ] },
]
export const MARK_LABEL: Text[] = [
  { uz: "Boshlang'ich", ru: 'Начальный' },
  { uz: 'Rivojlanmoqda', ru: 'Развивается' },
  { uz: 'Yaxshi', ru: 'Хорошо' },
  { uz: 'Juda yaxshi', ru: 'Очень хорошо' },
  { uz: "A'lo", ru: 'Отлично' },
]

/** Player's age: from the year of birth, otherwise from the group (U10 -> 10). */
export function playerAge(p: Player, now = new Date()): number | null {
  if (p.born) return now.getFullYear() - p.born
  const m = /U(\d+)/i.exec(p.group)
  if (m) return Number(m[1])
  if (/pro|18/i.test(p.group)) return 18
  return null
}

/** Cooper test grade for team sports (FIFA part 8.1), meant for 15+. */
export function cooperGrade(m: number): Text {
  if (m > 3200) return { uz: 'juda yaxshi', ru: 'очень хорошо' }
  if (m > 2800) return { uz: 'yaxshi', ru: 'хорошо' }
  if (m > 2400) return { uz: 'qoniqarsiz', ru: 'неудовлетворительно' }
  if (m >= 2000) return { uz: 'yomon', ru: 'плохо' }
  return { uz: 'juda yomon', ru: 'очень плохо' }
}

export const evalId = (pid: string, date: string) => pid + '_' + date

/** A player's assessments, oldest first. */
export const evalsOf = (evals: Eval[] | undefined, pid: string) =>
  (evals ?? []).filter((e) => e.pid === pid).sort((a, b) => a.date.localeCompare(b.date))

/** Every result of one test, oldest first. */
export const testSeries = (list: Eval[], test: string) =>
  list.filter((e) => e.tests?.[test] != null).map((e) => ({ date: e.date, v: e.tests![test] }))

/** Average of the area's marks in one assessment (null if none). */
export function areaAvg(e: Eval | undefined, area: MarkArea): number | null {
  if (!e?.marks) return null
  const ids = MARK_AREAS.find((a) => a.id === area)!.items.map((i) => i.id)
  const v = ids.map((id) => e.marks![area + '.' + id]).filter((x): x is number => typeof x === 'number')
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null
}

/** Latest assessment that has marks. */
export const lastMarked = (list: Eval[]) => [...list].reverse().find((e) => e.marks && Object.keys(e.marks).length)

/** +1 better, -1 worse, 0 same / not comparable. */
export function trend(test: TestDef, prev: number | undefined, cur: number): -1 | 0 | 1 {
  if (prev == null || test.better == null || prev === cur) return 0
  return (test.better === 'low' ? cur < prev : cur > prev) ? 1 : -1
}

export const fmt = (v: number, step: number) => (step < 1 ? v.toFixed(step < 0.1 ? 2 : 1) : String(Math.round(v)))
