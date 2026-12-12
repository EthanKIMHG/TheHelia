"use client";

import s from "@/components/ui/DetailBody.module.css";
import { useOptionalThemeLocale } from "@/context/theme-locale-context";

import { motion, wrap } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState, type ReactNode } from "react";

type ServiceFeature = {
  title: string;
  items: string[];
};

type ServiceImage = {
  src: string;
  alt: string;
  tone?: "neutral" | "warm" | "golden";
};

type SpaServiceBentoProps = {
  badge: string;
  title: string;
  description: string;
  images: Array<string | ServiceImage>;
  features: ServiceFeature[];
  reversed?: boolean;
  showThumbnails?: boolean;
  children?: ReactNode;
};

export function SpaServiceBento({
  badge,
  title,
  description,
  images,
  features,
  reversed = false,
  showThumbnails = false,
  children,
}: SpaServiceBentoProps) {
  const [page, setPage] = useState(0);
  const ko = useOptionalThemeLocale()?.locale !== "en";
  const multiple = images.length > 1;
  const normalizedImages: ServiceImage[] = images.map((image) =>
    typeof image === "string"
      ? {
          src: image,
          alt: title,
        }
      : image,
  );
  if (!images.length) return null;
  const imageIndex = wrap(0, normalizedImages.length, page);

  const current = normalizedImages[imageIndex];
  const previews = multiple && showThumbnails;

  const paginate = (newDirection: number) => {
    setPage(current => current + newDirection);
  };

  return (
    <section className={s.service} data-reverse={reversed}>
      <div className={s.viewer} data-previews={previews}>
        <motion.div className={s.frame} onPanEnd={multiple ? (_, { offset: { x, y } }) => {
          if (Math.abs(x) > Math.max(55, Math.abs(y))) paginate(x < 0 ? 1 : -1)
        } : undefined}>
          <Image src={current.src} alt={current.alt} data-tone={current.tone}
            fill unoptimized={current.src.startsWith("/img/retreat/spa/")} quality={90} sizes="(max-width: 850px) 90vw, 55vw" draggable={false} />
        </motion.div>
        {previews && (
          <div className={s.previews} role="group" aria-label={ko ? title + " 사진" : title + " photos"}>
            {normalizedImages.map(({ src, alt, tone }, index) => (
              <button
                type="button"
                key={src}
                aria-label={alt}
                aria-pressed={index === imageIndex}
                onClick={() => setPage(index)}
              >
                <Image src={src} alt="" data-tone={tone} fill sizes="(max-width: 850px) 29vw, 15vw" draggable={false} />
              </button>
            ))}
          </div>
        )}
        {multiple && <div className={s.controls}>
          <button type="button" aria-label={ko ? "이전 사진" : "Previous photo"} onClick={() => paginate(-1)}><ChevronLeft /></button>
          <span aria-live="polite" aria-atomic="true">
            {current.alt !== title && (
              <span className={s.photoLabel}>{current.alt}</span>
            )}
            {imageIndex + 1} / {images.length}
          </span>
          <button type="button" aria-label={ko ? "다음 사진" : "Next photo"} onClick={() => paginate(1)}><ChevronRight /></button>
        </div>}
      </div>
      <div>
        <span className="eyebrow">{badge}</span>
        <h2>{title}</h2>
        <p>{description}</p>
        {features.map(feature => (
          <div className={s.feature} key={feature.title}>
            <h3>{feature.title}</h3>
            <ul>{feature.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
        {children}
      </div>
    </section>
  )
}
