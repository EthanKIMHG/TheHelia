"use client";

import s from "@/components/ui/DetailBody.module.css";
import type { Locale } from "@/components/header/types";

import Image from "next/image";

export function ClassSchedule({ locale }: { locale: Locale }) {
  const isKo = locale === "ko";

  type ScheduleItem = {
    time: string;
    title: string;
    group?: string;
  };

  type ScheduleDay = {
    day: string;
    cadence: string;
    items: ScheduleItem[];
  };

  const scheduleItem = (
    timeKo: string,
    timeEn: string,
    titleKo: string,
    titleEn: string,
    groupKo?: string,
    groupEn?: string
  ): ScheduleItem => ({
    time: isKo ? timeKo : timeEn,
    title: isKo ? titleKo : titleEn,
    group: groupKo && groupEn ? (isKo ? groupKo : groupEn) : undefined
  });

  const weeklySchedule: ScheduleDay[] = [
    {
      day: isKo ? "일요일" : "Sunday",
      cadence: isKo ? "매주" : "Every week",
      items: [
        scheduleItem("PM 02:00", "2:00 PM", "퇴실교육", "Discharge education")
      ]
    },
    {
      day: isKo ? "월요일" : "Monday",
      cadence: isKo ? "매주" : "Every week",
      items: [
        scheduleItem("AM 11:00", "11:00 AM", "스튜디오 촬영", "Studio photo session"),
        scheduleItem("PM 02:00", "2:00 PM", "산후 필라테스", "Postpartum Pilates")
      ]
    },
    {
      day: isKo ? "화요일" : "Tuesday",
      cadence: isKo ? "격주 순환" : "Alternate weeks",
      items: [
        scheduleItem("PM 01:00", "1:00 PM", "아기 언어, 울음 알아듣기", "Understanding baby's language and cries", "격주 A", "Week A"),
        scheduleItem("AM 11:00", "11:00 AM", "유니콘베이비 수면교육", "Unicorn Baby sleep education", "격주 B", "Week B"),
        scheduleItem("PM 01:30", "1:30 PM", "베이비 마사지 및 아토피 예방교육", "Baby massage and atopy prevention", "격주 B", "Week B")
      ]
    },
    {
      day: isKo ? "수요일" : "Wednesday",
      cadence: isKo ? "매주 + 격주" : "Weekly + alternating",
      items: [
        scheduleItem("PM 12:20", "12:20 PM", "소아과 상담", "Pediatric consultation"),
        scheduleItem("AM 11:00", "11:00 AM", "손발조형(유료)", "Hand and foot casting (paid)", "격주 A", "Week A"),
        scheduleItem("AM 11:00", "11:00 AM", "신생아 응급처치", "Newborn emergency care", "격주 B", "Week B")
      ]
    },
    {
      day: isKo ? "목요일" : "Thursday",
      cadence: isKo ? "매주" : "Every week",
      items: [
        scheduleItem("AM 11:00", "11:00 AM", "책 육아법", "Book parenting method"),
        scheduleItem("PM 02:00", "2:00 PM", "산후 필라테스", "Postpartum Pilates")
      ]
    },
    {
      day: isKo ? "금요일" : "Friday",
      cadence: isKo ? "자율 회복일" : "Rest day",
      items: []
    },
    {
      day: isKo ? "토요일" : "Saturday",
      cadence: isKo ? "매주" : "Every week",
      items: [
        scheduleItem("AM 08:00", "8:00 AM", "소아과 상담", "Pediatric consultation")
      ]
    }
  ];



  const programs = [
    {
      id: "pediatric",
      image: "/img/retreat/classes/pediatric.webp",
      title: isKo ? "소아과 상담" : "Pediatric Consultation",
      desc: isKo ? "토요일 08:00 · 수요일 12:20" : "Saturday 8:00 AM · Wednesday 12:20 PM",
    },
    {
      id: "discharge",
      image: "/img/retreat/classes/discharge.webp",
      title: isKo ? "퇴실교육" : "Discharge Education",
      desc: isKo ? "매주 일요일 14:00" : "Every Sunday 2:00 PM",
    },
    {
      id: "photo",
      image: "/img/retreat/classes/photo.webp",
      title: isKo ? "스튜디오 촬영" : "Studio Photo",
      desc: isKo ? "매주 월요일 11:00" : "Every Monday 11:00 AM",
    },
    {
      id: "pilates",
      image: "/img/retreat/classes/pilates.webp",
      title: isKo ? "산후 필라테스" : "Postpartum Pilates",
      desc: isKo ? "매주 월·목요일 14:00" : "Every Monday and Thursday 2:00 PM",
    },
    {
      id: "sleep",
      image: "/img/retreat/classes/sleep.webp",
      title: isKo ? "유니콘베이비 수면교육" : "Unicorn Baby Sleep",
      desc: isKo ? "격주 화요일 11:00" : "Alternate Tuesdays 11:00 AM",
    },
    {
      id: "language",
      image: "/img/retreat/classes/cues.webp",
      title: isKo ? "아기 언어·울음 이해" : "Baby Cues & Cries",
      desc: isKo ? "격주 화요일 13:00" : "Alternate Tuesdays 1:00 PM",
    },
    {
      id: "book",
      image: "/img/retreat/classes/book.webp",
      title: isKo ? "책 육아법" : "Book Parenting",
      desc: isKo ? "매주 목요일 11:00" : "Every Thursday 11:00 AM",
    },
    {
      id: "massage",
      image: "/img/retreat/classes/massage.webp",
      title: isKo ? "베이비 마사지·아토피 예방" : "Baby Massage & Atopy",
      desc: isKo ? "격주 화요일 13:30" : "Alternate Tuesdays 1:30 PM",
    },
    {
      id: "casting",
      image: "/img/retreat/classes/casting.webp",
      title: isKo ? "손발조형(유료)" : "Hand & Foot Casting",
      desc: isKo ? "격주 수요일 11:00" : "Alternate Wednesdays 11:00 AM",
    },
    {
      id: "first-aid",
      image: "/img/retreat/classes/first-aid.webp",
      title: isKo ? "신생아 응급처치" : "Newborn First Aid",
      desc: isKo ? "격주 수요일 11:00" : "Alternate Wednesdays 11:00 AM",
    }
  ];

  return (
    <div>
      <section className={s.index}>
        <div>
          <span className="eyebrow">Weekly Schedule</span>
          <h2>{isKo ? '주간 교육 일정' : 'This week at The Helia'}</h2>
          <p>{isKo ? '매월 반복되는 일정입니다. 강사 사정에 따라 변경될 수 있습니다.' : 'The schedule repeats monthly and may change with instructor availability.'}</p>
          <a className={s.textLink} href="#classes">{isKo ? '프로그램 사진 보기' : 'Explore classes'} ↓</a>
        </div>
        <ol className={s.week}>
          {weeklySchedule.map(({day, cadence, items}) => (
            <li key={day}>
              <div><h3>{day}</h3><small>{cadence}</small></div>
              <div>{items.length ? items.map(item => (
                <div className={s.lesson} key={item.title}>
                  <time>{item.time}</time>
                  <span>{item.group && <small>{item.group}</small>}{item.title}</span>
                </div>
              )) : <p>{isKo ? '정규 교육 없음' : 'No scheduled classes'}</p>}</div>
            </li>
          ))}
        </ol>
      </section>
      <section id="classes" className={s.classes}>
        <div className={s.rowTitle}><h2>{isKo ? '프로그램 구성' : 'Classes and activities'}</h2></div>
        <div className={s.classGrid}>
          {programs.map(item => (
            <article key={item.id}>
              <div className={s.frame}>
                <Image src={item.image} alt={item.title} fill unoptimized />
              </div>
              <h3>{item.title}</h3><p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
