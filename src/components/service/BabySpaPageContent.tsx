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
    description: "엄마의 양수와 가장 유사한 환경에서 진행되는 아기만을 위한 특별한 물놀이 시간입니다. 아기의 정서적 안정과 신체 발달을 돕습니다.",
    images: spaPhotos("babySpa", "ko"),
    features: [
      {
        title: "정서적 안정 & 숙면 유도",
        items: [
          "엄마 뱃속과 같은 편안함으로 정서적 안정감 부여",
          "물놀이 후 깊은 수면 유도 및 수면 패턴 개선",
          "부모와의 교감을 통한 애착 형성",
        ],
      },
      {
        title: "신체 발달 & 건강 증진",
        items: [
          "전신 운동을 통한 근육 발달 및 관절 유연성 증대",
          "심폐 기능 강화 및 소화 기능 촉진 (배앓이 완화)",
          "면역력 향상 및 두뇌 발달 자극",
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
      title: "로하스베베 유기농 케어",
      desc: "소중한 우리 아이 피부를 위해 호주 프리미엄 유기농 스킨케어 브랜드 '로하스베베(Lohas Bebe)' 제품만을 사용하여 마사지를 진행합니다.",
    },
    point4: {
      title: "1:1 목욕 교육 & 실습",
      desc: "스파 후 진행되는 1:1 목욕 교육을 통해, 단순히 보는 것을 넘어 전문가의 코칭 아래 직접 아이를 목욕시켜 보는 실습 기회를 제공합니다.",
    },
  },
};

const ENGLISH_COPY = {
  babySpa: {
    badge: "BABY SPA",
    title: "Baby Spa",
    description: "A special water play time just for babies in an environment most similar to the mother's amniotic fluid. It helps the baby's emotional stability and physical development.",
    images: spaPhotos("babySpa", "en"),
    features: [
      {
        title: "Emotional Stability & Sleep Induction",
        items: [
          "Emotional stability with comfort like in the mother's womb",
          "Induction of deep sleep and improvement of sleep patterns after water play",
          "Attachment formation through communion with parents",
        ],
      },
      {
        title: "Physical Development & Health Promotion",
        items: [
          "Muscle development and increased joint flexibility through full-body exercise",
          "Strengthening of cardiopulmonary function and promotion of digestion (colic relief)",
          "Improvement of immunity and stimulation of brain development",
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
      title: "Lohas Bebe Organic Care",
      desc: "We only use premium Australian organic skincare products from 'Lohas Bebe' for massages to protect your baby's precious skin.",
    },
    point4: {
      title: "1:1 Bathing Education",
      desc: "After the spa, we provide 1:1 bathing education where you can directly practice bathing your baby under expert coaching.",
    },
  },
};
