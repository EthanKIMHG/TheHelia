"use client";

import s from "../ui/DetailBody.module.css";
import Image from "next/image";

type SpaBrandIntroProps = {
  copy: {
    badge: string;
    thalac: {
      title: string;
      description: string;
      features: {
        icon: "crown" | "sparkles" | "shield";
        title: string;
        description: string;
      }[];
    };
  };
};

export function SpaBrandIntro({ copy }: SpaBrandIntroProps) {
  return (
    <section className={s.service}>
      <div className={s.frame}>
        <Image src="/img/retreat/spa/thalac.webp" alt={copy.thalac.title} fill sizes="(max-width:850px) 88vw, 45vw" />
      </div>
      <div>
        <span className="eyebrow">{copy.badge}</span>
        <h2>{copy.thalac.title}</h2>
        <p>{copy.thalac.description}</p>
        {copy.thalac.features.map(feature => (
          <div className={s.feature} key={feature.title}>
            <h3>{feature.title}</h3><p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
