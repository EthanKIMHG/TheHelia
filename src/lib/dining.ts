export const courses = [
  { ko: '한식', en: 'Korean' },
  { ko: '특식', en: 'Specials' },
  { ko: '간식', en: 'Snacks' },
]

function dish(course: number, name: string, ko: string, en: string) {
  return { course, src: '/img/retreat/table/' + name + '.webp', ko, en }
}

export const dishes = [
  dish(0, 'wraps', '쌈 채소와 수육, 나물 반찬', 'Sliced pork, fresh greens and seasoned vegetables'),
  dish(0, 'rolls', '새우구이와 채소 달걀말이', 'Grilled prawns and vegetable egg rolls'),
  dish(0, 'fish', '생선구이와 삼색 반찬, 제철 과일', 'Grilled fish, three side dishes and fruit'),
  dish(0, 'greens', '양념구이와 채소 샐러드', 'Marinated grill with a fresh salad'),
  dish(0, 'assortment', '구이와 두부를 곁들인 한 상', 'A Korean set with grilled sides and tofu'),
  dish(1, 'special', '구운 채소와 샐러드를 곁들인 특식', 'A special plate with grilled vegetables and salad'),
  dish(1, 'cutlet', '바삭한 커틀릿과 토마토 카프레제', 'Crisp cutlet with tomato caprese'),
  dish(1, 'salad', '스테이크와 채소 샐러드', 'Steak and mixed greens'),
  dish(1, 'skewers', '채소 꼬치와 구이 한 접시', 'A grilled plate with vegetable skewers'),
  dish(1, 'platter', '샐러드와 과일을 곁들인 브런치', 'Brunch with salad and fresh fruit'),
  dish(2, 'berries', '블루베리를 올린 요거트', 'Yogurt topped with blueberries'),
  dish(2, 'fruit', '딸기를 곁들인 과일 디저트', 'Fruit dessert with strawberries'),
  dish(2, 'sandwich', '토마토와 달걀을 올린 오픈 샌드위치', 'Open sandwiches with tomato and egg'),
  dish(2, 'toast', '채소를 곁들인 토스트와 두유', 'Toast with vegetables and soy milk'),
  dish(2, 'pudding', '베리와 민트를 올린 디저트', 'A dessert with berries and mint'),
]
export const landingDishes = courses.flatMap((_,i) => dishes.filter(d => d.course === i).slice(0,2))
