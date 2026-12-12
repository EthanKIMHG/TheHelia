"use client";

import { useOptionalThemeLocale } from "@/context/theme-locale-context";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { REVIEWS } from "@/components/stories/reviews";
import { spaPhotos } from "./spaPhotos";
import { SpaServiceBento } from "./SpaServiceBento";
import s from "../ui/DetailBody.module.css";

const prenatalReview = REVIEWS.find(review => review.id === 3);

export function HeliaSpaPageContent() {
  const locale = useOptionalThemeLocale()?.locale ?? "ko";
  const ko = locale === "ko";
  const programs = [
    {
      id: "head-spa",
      badge: "HEAD SPA",
      title: ko ? "프리미엄 헤드스파" : "Head spa",
      summary: ko ? "아로마 향과 함께 두피와 목의 긴장을 풀어보세요." : "A quiet pause with gentle scalp care and aromatherapy.",
      description: ko ? "편안히 누워 따뜻한 물소리에 귀를 기울여 보세요. 두피 상태를 살핀 뒤 부드럽게 씻어내고 머리와 목 주변을 마사지합니다." :
        "Lie back and listen to the water. Your therapist checks your scalp, then gently cleanses it and massages your head and neck.",
      images: spaPhotos("headSpa", locale),
      features: [
        { title: ko ? "두피 관리" : "Scalp care", items: ko ? ["두피 세정과 쿨링 케어", "두피와 모발 영양 관리"] : ["Cleansing and cooling", "Conditioning for the scalp and hair"] },
        { title: ko ? "휴식" : "Relaxation", items: ko ? ["아로마를 곁들인 두피 마사지"] : ["Scalp massage with aromatherapy"] },
      ],
    },
    {
      id: "prenatal",
      badge: "PRENATAL",
      title: ko ? "산전 바디 테라피" : "Prenatal body therapy",
      summary: ko ? "그날의 컨디션을 듣고 마사지 강도를 조절합니다." : "Massage pressure tailored to how you feel that day.",
      description: ko ? "허리와 어깨가 뻐근한 날도, 다리가 유난히 무거운 날도 있습니다. 오늘 어떤 곳이 가장 불편한지 알려주세요. 관리 중에도 압이 편안한지 확인합니다." :
        "Let us know whether your back feels tight or your legs feel heavy. Your therapist checks in throughout the session and adjusts the pressure to your comfort.",
      images: spaPhotos("prenatal", locale),
      features: [
        { title: ko ? "부위별 관리" : "Areas of focus", items: ko ? ["무거워진 다리와 발", "긴장하기 쉬운 목과 어깨, 허리 주변"] : ["Legs and feet", "Neck, shoulders and lower back"] },
      ],
      review: prenatalReview,
    },
    {
      id: "postpartum",
      badge: "POSTPARTUM",
      title: ko ? "산후 바디 테라피" : "Postpartum body therapy",
      summary: ko ? "출산 후 달라진 몸과 수유 자세로 뭉친 부위를 살핍니다." : "Care for changing posture and areas of tension after birth.",
      description: ko ? "아기를 안거나 수유하는 시간이 길어지면 어깨와 등이 쉽게 뭉칩니다. 출산 후 몸 상태에 맞춰 집중적으로 관리받고 싶은 부위를 상담하세요." :
        "Holding and feeding your baby can leave your shoulders and back feeling tight. Talk with your therapist about where you would like extra attention.",
      images: spaPhotos("postpartum", locale),
      features: [
        { title: ko ? "바디 케어" : "Body care", items: ko ? ["목과 어깨, 등 주변 마사지", "골반 주변과 다리 관리"] : ["Neck, shoulder and back massage", "Hip and leg care"] },
        { title: ko ? "온열 관리" : "Warmth", items: ko ? ["컨디션에 맞춘 온열 돔 이용"] : ["Optional warming dome based on your comfort"] },
      ],
    },
    {
      id: "breast-care",
      badge: "BREAST CARE",
      title: ko ? "가슴 마사지" : "Breast care",
      summary: ko ? "수유를 준비할 때부터 단유를 고민할 때까지 함께합니다." : "Individual support from first feeds through weaning.",
      description: ko ? "수유할 때 느끼는 불편함과 궁금한 점을 편하게 이야기해 주세요. 지금의 수유 단계에 맞춰 필요한 관리와 자세를 함께 살펴봅니다." :
        "Bring your questions about feeding and any discomfort. Together we’ll explore positions and care suited to your current stage.",
      images: spaPhotos("breastCare", locale),
      features: [
        { title: ko ? "수유 중" : "While feeding", items: ko ? ["가슴 마사지와 수유 자세 상담"] : ["Breast massage and guidance on feeding positions"] },
        { title: ko ? "단유 준비" : "Preparing to wean", items: ko ? ["단유 시기에 맞춘 개별 상담과 관리"] : ["Personal guidance and care during weaning"] },
      ],
    },
  ];

  return (
    <div className={s.sequence}>
      <section className={s.index}>
        <div>
          <span className="eyebrow">Treatments</span>
          <h2>{ko ? "스파 프로그램" : "Our treatments"}</h2>
          <p>{ko ? "출산 전후로 달라지는 몸에 맞춰 관리 부위와 강도를 함께 정합니다." :
            "Choose the areas to focus on and the pressure you prefer, before and after birth."}</p>
        </div>
        <ol className={s.treatments}>
          {programs.map(({id, title, summary}, i) => (
            <li key={id}>
              <span>0{i + 1}</span>
              <a href={'#' + id}><h3>{title}<ArrowDown aria-hidden /></h3><p>{summary}</p></a>
            </li>
          ))}
        </ol>
      </section>
      {programs.map(({id, review, ...content}, i) => (
        <div id={id} key={id}>
          <SpaServiceBento {...content} showThumbnails reversed={i % 2 === 1}>
            {review && <a className={s.textLink} href={review.link} target="_blank" rel="noopener noreferrer">
              {ko ? '산전 관리 강도와 패키지 선택 후기' : 'Guest story on massage pressure and packages'}
              <ArrowUpRight aria-hidden />
            </a>}
          </SpaServiceBento>
        </div>
      ))}
    </div>
  );
}
