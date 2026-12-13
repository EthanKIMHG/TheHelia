"use client";

import { useOptionalThemeLocale } from "@/context/theme-locale-context";
import { spaPhotos } from "./spaPhotos";
import { SpaServiceBento } from "./SpaServiceBento";

import s from "../ui/DetailBody.module.css";
import Image from "next/image";

export function BabySpaPageContent() {
  const themeLocale = useOptionalThemeLocale();
  const locale = themeLocale?.locale ?? "ko";
  const isKo = locale === "ko";
  const copy = isKo ? KOREAN_COPY : ENGLISH_COPY;

  const lessons = spaPhotos("lessons", locale);
  const { point1, point2, point3, point4 } = copy.strengths
  return (
    <div className={s.sequence}>
      <SpaServiceBento {...copy.babySpa} />
      <section className={s.pairs}>
        {[[point1,point2],[point3,point4]].map((pair,i) => (
          <article key={pair[0].title}>
            <div className={s.frame}>
              <Image src={lessons[i].src} alt={lessons[i].alt} fill sizes="(max-width:760px) 88vw, 44vw" />
            </div>
            {pair.map(({title,desc}) => (
              <div className={s.feature} key={title}><h3>{title}</h3><p>{desc}</p></div>
            ))}
          </article>
        ))}
      </section>
    </div>
  )
}

const KOREAN_COPY = {
  babySpa: {
    badge: "BABY SPA",
    title: "베이비 스파",
    description: "따뜻한 물에 발끝이 닿을 때, 우리 아기는 어떤 표정을 지을까요? 전용 욕조에서 아기의 반응을 가까이 살피고, 스파가 끝나면 선생님과 함께 목욕을 연습합니다.",
    images: spaPhotos("babySpa", "ko"),
    features: [
      {
        title: "아기의 속도에 맞춘 첫 물놀이",
        items: [
          "따뜻한 물의 감촉에 천천히 익숙해지는 시간",
          "물속에서 손발을 움직이는 아기의 모습 관찰",
          "눈을 맞추고 말을 건네며 나누는 교감",
        ],
      },
      {
        title: "집에서의 첫 목욕 준비",
        items: [
          "표정과 몸짓으로 아기가 편안해하는 순간 알아보기",
          "전문가와 일대일로 아기를 안고 씻기는 자세 연습하기",
          "목욕을 마친 뒤 기저귀를 채우며 돌봄 순서 익히기",
        ],
      },
    ],
  },
  strengths: {
    point1: {
      title: "1:1 목욕 교육",
      desc: "초보 부모님도 자신 있게 아이를 목욕시킬 수 있도록 전문가가 1:1로 신생아 목욕 방법을 세심하게 알려드립니다. 목욕 교육 후에는 기저귀 교체, 배꼽 소독 등 신생아 필수 케어까지 함께 교육해 드립니다.",
    },
    point2: {
      title: "수원 유일 베이비 스파",
      desc: "수원 일대에서 유일하게 전문 베이비 스파 시설을 갖추고 있어, 더헬리아만의 특별한 프리미엄 서비스를 경험하실 수 있습니다.",
    },
    point3: {
      title: "쁘리마쥬 베이비 마사지",
      desc: "프랑스 유기농 베이비 스킨케어 브랜드 쁘리마쥬(Primage)의 제품을 사용합니다. 아기의 표정과 몸짓을 살피며 부드럽게 마사지합니다.",
    },
    point4: {
      title: "쁘리마쥬 베이비 스킨케어",
      desc: "쁘리마쥬의 베이비 라인에는 머리와 몸을 함께 씻는 바스&샴푸, 목욕 후 바르는 보습 로션, 부드러운 마사지를 위한 유기농 오일이 있습니다.",
    },
  },
};

const ENGLISH_COPY = {
  babySpa: {
    badge: "BABY SPA",
    title: "Baby Spa",
    description: "How does your baby respond when their toes touch warm water? Watch those first expressions in a dedicated bath, then practise bathing your baby with a specialist.",
    images: spaPhotos("babySpa", "en"),
    features: [
      {
        title: "Water at your baby’s pace",
        items: [
          "Give your baby time to get used to warm water.",
          "Watch how their fingers and toes move in the water.",
          "Make eye contact and talk softly to your baby.",
        ],
      },
      {
        title: "Getting ready for bath time at home",
        items: [
          "Learn to recognise when your baby feels comfortable.",
          "Practise holding and washing your baby with one-to-one guidance.",
          "Try the after-bath routine, including changing a diaper.",
        ],
      },
    ],
  },
  strengths: {
    point1: {
      title: "One-on-One Baby Bath Training",
      desc: "Our experts provide personalized one-on-one guidance to help new parents confidently bathe their newborn. After the bath, you'll also learn essential newborn care, including diaper changing, umbilical cord care, and other daily care techniques.",
    },
    point2: {
      title: "Exclusive in Suwon",
      desc: "We are the only facility in the Suwon area with a specialized baby spa, offering a unique premium service available only at The Helia.",
    },
    point3: {
      title: "Baby Massage with Primage",
      desc: "We use products from Primage, a French organic baby skincare brand. During the massage, we follow your baby’s cues with a gentle touch.",
    },
    point4: {
      title: "Primage Baby Skincare",
      desc: "Primage’s baby care range includes a hair and body wash, a moisturizing lotion for after bath time and an organic oil for gentle massage.",
    },
  },
};
