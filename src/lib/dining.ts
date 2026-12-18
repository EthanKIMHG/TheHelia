export const courses = [
  { ko: '한식', en: 'Korean' },
  { ko: '특식', en: 'Specials' },
  { ko: '간식', en: 'Snacks' },
]

function dish(course: number, name: string, ko: string, en: string) {
  return { course, src: '/img/retreat/table/selected/' + name + '.webp', ko, en }
}

export const dishes = [
  dish(0, 'bulgogi', '불고기와 애호박전, 미역국', 'Bulgogi, zucchini pancakes and seaweed soup'),
  dish(0, 'fish', '생선구이와 제철 과일, 미소된장국', 'Grilled fish, seasonal fruit and miso soup'),
  dish(0, 'pork', '돼지고기와 새우구이, 미역국', 'Sliced pork, grilled shrimp and seaweed soup'),
  dish(0, 'jeon', '모둠전과 채소 샐러드, 미역국', 'Korean pancakes, garden salad and seaweed soup'),
  dish(0, 'grilled', '생선구이와 채소말이, 미역국', 'Grilled fish, vegetable rolls and seaweed soup'),
  dish(1, 'lobster', '랍스터 치즈구이와 크림 파스타', 'Lobster gratin and creamy pasta'),
  dish(1, 'cutlet', '커틀릿과 카프레제, 버섯 미소된장국', 'Cutlet, caprese and mushroom miso soup'),
  dish(1, 'special', '함박스테이크와 브로콜리 수프', 'Hamburg steak and broccoli soup'),
  dish(1, 'salsa', '채소 살사를 곁들인 구이와 멘보샤', 'Grilled entrée with vegetable salsa and shrimp toast'),
  dish(2, 'berries', '블루베리를 올린 요거트', 'Yogurt with blueberries'),
  dish(2, 'gambas', '새우 감바스와 구운 빵', 'Garlic shrimp with toasted bread'),
]
