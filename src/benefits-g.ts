import type { Benefit } from './skills'

/** Why each exercise from FIFA part 8 "Physical preparation" (8.1 and 8.2 sections 8–11) is useful. */
export const BENEFITS_G: Record<string, Benefit> = {
  'f81-1': [['endur', 'focus'], "Maksimalga yaqin pulsdagi 4 daqiqalik intervallar yurak «motorini» kattalashtiradi: o'yinchi butun o'yin davomida yuqori tempda yugura oladi.", '4-минутные интервалы на пульсе, близком к максимуму, увеличивают «мотор» сердца: игрок держит высокий темп весь матч.'],
  'f81-2': [['endur', 'duel', 'shoot'], "Chidamlilik to'p bilan: 3 ga 3 da har kim doim harakatda, kurashda va zarbada qatnashadi.", 'Выносливость с мячом: в 3 в 3 каждый всё время в движении, в борьбе и в ударе.'],
  'f81-3': [['endur', 'speed'], "Har bir o'yinchining haqiqiy maksimal pulsi ma'lum bo'lsa, mashg'ulot zonalarini to'g'ri belgilash mumkin.", 'Зная настоящий максимальный пульс каждого игрока, можно точно задавать зоны тренировки.'],
  'f81-4': [['endur', 'focus'], "Oddiy test aerob tayyorgarlikni baholaydi va o'yinchilarni bir xil guruhlarga ajratishga yordam beradi.", 'Простой тест оценивает аэробную подготовку и помогает делить игроков на равные группы.'],
  'f81-5': [['speed', 'react', 'duel'], "Tezlanishdan yakkama-yakkagacha: tezlik oddiy yugurishdan o'yin vaziyatiga bosqichma-bosqich o'tadi.", 'От ускорений до 1 в 1: скорость шаг за шагом переходит от простого бега к игровой ситуации.'],
  'f81-6': [['power', 'shoot', 'speed'], "Og'ir o'tirishdan keyingi sakrash va zarba maksimal kuchni futbol harakatining tezligiga aylantiradi.", 'Прыжки и удар после тяжёлого приседа превращают максимальную силу в скорость футбольного действия.'],
  'f81-7': [['coord', 'touch', 'shoot'], "Burilib qabul qilish va aniq zarba darvozaga orqa bilan turgan hujumchining asosiy harakatidir.", 'Приём с разворотом и точный удар — главное действие нападающего, стоящего спиной к воротам.'],
  'f81-8': [['coord', 'react', 'shoot'], "Umbaloqdan keyin muvozanatni tez tiklash yiqilgandan so'ng darhol o'yinga qaytishni o'rgatadi.", 'Быстрое восстановление равновесия после кувырка учит сразу возвращаться в игру после падения.'],
  'f81-9': [['coord', 'agil', 'cross'], "Ritm, muvozanat va chaqqonlik bitta ketma-ketlikda mashq qilinadi, oxirida esa aniq uzun pas beriladi.", 'Ритм, баланс и ловкость отрабатываются в одной последовательности, а в конце выполняется точный длинный пас.'],
  'f81-10': [['coord', 'duel', 'shoot'], "O'yinda zarba ko'pincha raqib itarib turganda beriladi, shuning uchun muvozanatni saqlash golni hal qiladi.", 'В игре чаще всего бьют под толчками соперника, поэтому сохранённое равновесие решает, будет ли гол.'],
  'f81-11': [['endur', 'speed', 'position'], "Ish va dam nisbati o'yinchining pozitsiyasidagi haqiqiy yuklamaga yaqin: o'yindagidek tiklanib, yana tezlashadi.", 'Соотношение работы и отдыха близко к реальной нагрузке на позиции: восстанавливается и снова ускоряется, как в игре.'],
}
