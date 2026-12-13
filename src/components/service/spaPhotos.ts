const galleries = {
  headSpa: [
    ["/img/spa/us/headspa-1.webp", "헤드스파 두피 세정", "Scalp rinse at the head spa"],
    ["/img/retreat/spa/head-basin.webp", "헤드스파 전용 세정대", "Head spa wash basin", "warm"],
    ["/img/retreat/spa/head-entry.webp", "헤드스파 관리실 입구", "Entrance to the head spa", "neutral"],
    ["/img/spa/us/headspa-2.webp", "테라피스트의 두피 관리", "Scalp care by a therapist"],
  ],
  prenatal: [
    ["/img/retreat/spa/prenatal-therapy.webp", "산전 관리 중 어깨를 편안하게 풀어주는 모습", "Gentle shoulder care during pregnancy"],
    ["/img/retreat/spa/prenatal.webp", "산전 관리실 전경", "Prenatal treatment room", "neutral"],
    ["/img/retreat/spa/linens.webp", "산전 관리를 위해 준비한 베드", "Bed prepared for prenatal care", "warm"],
  ],
  postpartum: [
    ["/img/retreat/spa/shoulder.webp", "타월 위로 어깨를 관리하는 모습", "Shoulder care over a towel"],
    ["/img/retreat/spa/postnatal-room.webp", "산후 관리실 전경", "Postpartum treatment room"],
    ["/img/retreat/spa/postnatal-dome.webp", "산후 관리실의 온열 돔", "Warming dome in the postpartum treatment room"],
  ],
  breastCare: [
    ["/img/retreat/spa/consultation-care.webp", "관리실에 준비된 수유 쿠션과 타월", "A nursing cushion and folded towels in the care room"],
  ],
  babySpa: [
    ["/img/retreat/babyspa/babyspa3.webp", "베이비 스파 전용 욕조", "Baby spa bath"],
    ["/img/retreat/babyspa/babyspa2.webp", "복도에서 바라본 베이비 스파", "Baby spa from the hallway"],
    ["/img/retreat/babyspa/babyspa4.webp", "욕조와 샤워기", "Bath and handheld shower"],
    ["/img/retreat/babyspa/babyspa1.webp", "베이비 스파 정면", "Front view of the baby spa"],
  ],
  lessons: [
    ["/img/retreat/spa/father-bath-lesson.webp", "선생님과 함께 아기의 머리를 씻기는 아빠", "A father gently washing his baby’s hair with guidance from an instructor"],
    ["/img/retreat/hand.webp", "엄마의 손가락을 감싸 쥔 아기 손", "A baby holding a parent’s finger"],
  ],
} as const;

export function spaPhotos(gallery: keyof typeof galleries, locale: "ko" | "en") {
  return galleries[gallery].map(([src, ko, en, tone]) => ({ src, alt: locale === "ko" ? ko : en, tone }));
}
