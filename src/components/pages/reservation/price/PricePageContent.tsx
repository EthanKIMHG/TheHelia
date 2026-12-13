"use client";

import { GlassCard } from "@/components/ui/glass/GlassCard";
import Image from "next/image";
import s from "@/components/ui/DetailBody.module.css";
import type { Locale } from "@/components/header/types";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { useContent } from "@/context/content";
import { roomTypes, spaTypes, roomImages, lines } from "@/lib/cms/content";
import Link from "next/link";

type PricePageContentProps = {
  locale: Locale;
};

export function PricePageContent({ locale }: PricePageContentProps) {
  const isKo = locale === "ko";

  return (
    <div className="space-y-16 md:space-y-24">
      <MainPriceSection isKo={isKo} />
      <PromotionSection isKo={isKo} />
      <DetailRatesSection isKo={isKo} />
      <RefundPolicySection isKo={isKo} />
    </div>
  );
}

function MainPriceSection({ isKo }: { isKo: boolean }) {
  const { rooms, copy } = useContent()
  const plans = roomTypes.map((type, i) => ({
    type,
    priceLabel: isKo ? rooms[i][2] + "만원" : Number(rooms[i][2]) / 100 + "M KRW",
    features: lines(copy.features[i]),
  }))
  const locale = isKo ? "ko" : "en"
  return (
    <section>
      <div className={s.rowTitle}>
        <h2>{isKo ? "2주 기준 객실 요금" : "Two-week rates"}</h2>
        <a href="#refund-policy">{isKo ? "환불 규정" : "Refund policy"} <ArrowUpRight /></a>
      </div>
      <div className={s.rates}>
        {plans.map((plan, i) => (
          <article key={plan.type}>
            <Link className={s.rateLink} href={`/${locale}/room-suites/${plan.type.toLowerCase()}`}>
              <div className={s.frame}>
                <Image src={roomImages[i]} alt="" fill priority={i === 0} sizes="(max-width: 850px) 90vw, 31vw" />
              </div>
              <h3 lang="en">{i === 2 ? 'Prestige' : plan.type}<ArrowUpRight /></h3>
            </Link>
            <div className={s.amount}>{plan.priceLabel}<span>{isKo ? ' / 2주' : ' / 2 weeks'}</span></div>
            <ul>{plan.features.map((item, j) => <li key={j}>{item}</li>)}</ul>
            <Link className={s.book} href={`/${locale}/reservation`}>{isKo ? '방문 상담' : 'Book a visit'}<ArrowUpRight /></Link>
          </article>
        ))}
      </div>
    </section>
  )
}

function PromotionSection({ isKo }: { isKo: boolean }) {
  const { copy } = useContent()
  const promotions = lines(copy.promotions)
  const notes = lines(copy.notes)
  return (
    <div>
      <section className="grid gap-x-10 gap-y-12 md:grid-cols-2 max-w-7xl mx-auto">
        {promotions.length > 0 && <div className="border-t border-border pt-6">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <span className="eyebrow mb-3 block">Benefit</span>
              <h3 className="font-display-serif text-2xl font-normal leading-[1.4] text-foreground">
                {isKo ? "프로모션 & 혜택" : "Special Promotions"}
              </h3>
            </div>
            <Sparkles className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} />
          </div>
          <ul>
            {promotions.map((item, i) => (
              <li key={i} className="flex items-center gap-3 border-b border-border py-3 text-[15px] leading-relaxed text-foreground/80">
                <span className="h-px w-3 flex-shrink-0 bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>}

        <div className="border-t border-border pt-6">
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <span className="eyebrow mb-3 block">Check List</span>
              <h3 className="font-display-serif text-2xl font-normal leading-[1.4] text-foreground">
                {isKo ? "이용 안내" : "Service Details"}
              </h3>
            </div>
            <Check className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} />
          </div>
          <ul>
            {notes.map((item, i) => (
              <li key={i} className="flex items-start gap-3 border-b border-border py-3 text-[15px] leading-relaxed text-foreground/80">
                <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" strokeWidth={1.5} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function DetailRatesSection({ isKo }: { isKo: boolean }) {
  const roomHeaders = isKo
    ? ["구분", "1주 (만원)", "9박 10일 (만원)", "2주 (만원)", "3주 (만원)"]
    : ["Type", "1 Week", "9 Nights 10 Days", "2 Weeks", "3 Weeks"];

  const rate = (value: string) => isKo ? value : (Number(value) * 10000).toLocaleString("en-US") + " KRW";
  const { rooms, spa, copy } = useContent()
  const roomRows = roomTypes.map((type, i) => {
    const [w1, d10, w2, w3] = rooms[i]
    return { type, w1, d10, w2, w3 }
  }).reverse()

  const spaHeaders = isKo
    ? ["구분", "정상가", "Package 할인가", "산전 예약 할인가"]
    : ["Course", "Regular Price", "Package Discount", "Pre-booking Discount"];

  const spaRows = spaTypes.map((name, i) => {
    const [reg, pkg, pre] = spa[i].map(value => !value ? "-" : isKo ? value + "만원" : Number(value) / 100 + "M KRW")
    return {
      type: name + " Course", reg,
      pkg: [pkg, copy.packageLabel].join(" ").trim(),
      pre: pre === "-" ? pre : [pre, copy.preLabel].join(" ").trim(),
    }
  })

  const roomMobileFields = isKo
    ? [
        { key: "w1", label: "1주" },
        { key: "d10", label: "9박 10일" },
        { key: "w2", label: "2주" },
        { key: "w3", label: "3주" },
      ]
    : [
        { key: "w1", label: "1 Week" },
        { key: "d10", label: "9N 10D" },
        { key: "w2", label: "2 Weeks" },
        { key: "w3", label: "3 Weeks" },
      ];

  const spaMobileFields = isKo
    ? [
        { key: "reg", label: "정상가" },
        { key: "pkg", label: "Package" },
        { key: "pre", label: "산전 예약가" },
      ]
    : [
        { key: "reg", label: "Regular" },
        { key: "pkg", label: "Package" },
        { key: "pre", label: "Pre-booking" },
      ];

  return (
    <div className="space-y-16">
      <div>
        <section>
          <div className="mb-8 border-t border-border pt-6">
            <h3 className="font-display-serif text-2xl font-normal leading-[1.4] text-foreground">
              {isKo ? "객실 요금 상세" : "Room Rates Detail"}
            </h3>
          </div>
          <div>
            <div className="md:hidden space-y-4">
              {roomRows.map((row) => (
                <GlassCard as="article" key={row.type} radius="card" className="p-4">
                  <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
                    <h4 className="font-display-serif text-lg font-normal text-foreground">{row.type}</h4>
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">
                      {isKo ? "객실" : "Room"}
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {roomMobileFields.map((field) => {
                      const value = row[field.key as keyof typeof row];
                      return (
                        <div key={`${row.type}-${field.key}`} className="border-b border-border py-2">
                          <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{field.label}</dt>
                          <dd className="mt-1 font-display-serif text-sm tabular-nums text-foreground">
                            {rate(value)}{isKo && "만원"}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </GlassCard>
              ))}
            </div>

            <div className="hidden md:block overflow-x-auto border-y border-border">
              <table className="w-full min-w-[600px] text-sm md:text-base border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    {roomHeaders.map((h, i) => (
                      <th key={i} className="px-6 py-4 font-sans text-[10px] tracking-[0.24em] uppercase font-semibold text-primary text-center first:text-left">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {roomRows.map((row) => (
                    <tr key={row.type}>
                      <td className="px-6 py-6 font-display-serif text-lg font-normal text-foreground">{row.type}</td>
                      <td className="px-6 py-6 text-center font-display-serif tabular-nums text-foreground/70">{rate(row.w1)}</td>
                      <td className="px-6 py-6 text-center font-display-serif tabular-nums text-foreground/70">{rate(row.d10)}</td>
                      <td className="px-6 py-6 text-center font-display-serif tabular-nums text-foreground">{rate(row.w2)}</td>
                      <td className="px-6 py-6 text-center font-display-serif tabular-nums text-foreground/70">{rate(row.w3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      <div>
        <section>
          <div className="mb-8 border-t border-border pt-6">
            <h3 className="font-display-serif text-2xl font-normal leading-[1.4] text-foreground">
              {isKo ? "스파 요금 상세" : "Spa Rates Detail"}
            </h3>
          </div>
          <div>
            <div className="md:hidden space-y-4">
              {spaRows.map((row) => (
                <GlassCard as="article" key={row.type} radius="card" className="p-4">
                  <h4 className="mb-3 border-b border-border pb-3 font-display-serif text-lg font-normal text-foreground">{row.type}</h4>
                  <dl>
                    {spaMobileFields.map((field) => {
                      const value = row[field.key as keyof typeof row];
                      const isRegular = field.key === "reg";
                      const isPreBooking = field.key === "pre";
                      return (
                        <div key={`${row.type}-${field.key}`} className="flex items-center justify-between gap-3 border-b border-border py-2.5">
                          <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{field.label}</dt>
                          <dd className={`text-right text-[15px] leading-snug tabular-nums ${isPreBooking ? "font-display-serif text-foreground" : isRegular ? "text-secondary line-through decoration-border" : "text-foreground/80"}`}>
                            {value}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </GlassCard>
              ))}
            </div>

            <div className="hidden md:block overflow-x-auto border-y border-border">
              <table className="w-full min-w-[600px] text-sm md:text-base border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    {spaHeaders.map((h, i) => (
                      <th key={i} className="px-6 py-4 font-sans text-[10px] tracking-[0.24em] uppercase font-semibold text-primary text-center first:text-left">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {spaRows.map((row) => (
                    <tr key={row.type}>
                      <td className="px-6 py-6 font-display-serif text-lg font-normal text-foreground">{row.type}</td>
                      <td className="px-6 py-6 text-center tabular-nums text-secondary line-through decoration-border">{row.reg}</td>
                      <td className="px-6 py-6 text-center tabular-nums text-foreground/80">{row.pkg}</td>
                      <td className="px-6 py-6 text-center font-display-serif text-lg tabular-nums text-foreground">{row.pre}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function RefundPolicySection({ isKo }: { isKo: boolean }) {
  const headers = isKo
    ? ["구분", "91일 이상 또는 계약 후 24시간 이내", "61일 ~ 90일 사이", "31일 ~ 60일 사이", "30일 이내"]
    : ["Type", "91+ Days Before or Within 24 Hours of Contract", "61-90 Days Before", "31-60 Days Before", "30 Days or Less Before"];

  const row = {
    type: isKo ? "계약금" : "Deposit",
    d91: isKo ? "100% 환급" : "100% Refund",
    d61: isKo ? "60% 환급" : "60% Refund",
    d31: isKo ? "30% 환급" : "30% Refund",
    d30: isKo ? "미환급" : "No Refund",
  };

  const mobileRefundCards = [
    {
      period: isKo ? "91일 이상 / 계약 후 24시간 이내" : "91+ Days / Within 24H",
      value: row.d91,
      tone: "text-foreground",
    },
    {
      period: isKo ? "61일 ~ 90일" : "61-90 Days",
      value: row.d61,
      tone: "text-foreground/90",
    },
    {
      period: isKo ? "31일 ~ 60일" : "31-60 Days",
      value: row.d31,
      tone: "text-foreground/85",
    },
    {
      period: isKo ? "30일 이내" : "30 Days or Less",
      value: row.d30,
      tone: "text-foreground/80",
    },
  ];

  return (
    <div>
      <section id="refund-policy" className="scroll-mt-8">
        <div className="mb-8 border-t border-border pt-6">
            <h3 className="font-display-serif text-2xl font-normal leading-[1.4] text-foreground">
            {isKo ? "환불 규정" : "Refund Policy"}
            </h3>
        </div>
        <div>
          <div className="md:hidden">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">{isKo ? "기준" : "Basis"}</span>
              <span className="font-display-serif text-base font-normal text-foreground">{row.type}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {mobileRefundCards.map((card) => (
                <GlassCard as="article" key={card.period} radius="card" className={`p-3 ${card.tone}`}>
                  <p className="font-sans text-[11px] font-semibold text-secondary">{card.period}</p>
                  <p className="mt-1.5 font-display-serif text-base leading-tight tabular-nums">{card.value}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="hidden md:block overflow-x-auto border-y border-border">
            <table className="w-full min-w-[600px] text-sm md:text-base border-collapse">
              <thead>
                <tr className="border-b border-border">
                  {headers.map((h, i) => (
                    <th key={i} className="px-6 py-4 font-sans text-[10px] tracking-[0.24em] uppercase font-semibold text-primary text-center first:text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-6 py-6 font-display-serif text-lg font-normal text-foreground">{row.type}</td>
                  <td className="px-6 py-6 text-center tabular-nums text-foreground">{row.d91}</td>
                  <td className="px-6 py-6 text-center tabular-nums text-foreground/80">{row.d61}</td>
                  <td className="px-6 py-6 text-center tabular-nums text-foreground/80">{row.d31}</td>
                  <td className="px-6 py-6 text-center tabular-nums text-foreground/70">{row.d30}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-6 text-xs leading-[1.85] text-secondary">
          {isKo
            ? "* 태아와 산모의 질환, 단순변심, 부적응 등은 총 이용금액에서 이용기간에 해당하는 요금을 공제하고 남은 금액에 대하여, 미이용금액의 10%를 공제한 잔액을 환급한다. (단, 이용기간 요금 공제시 할인가가 아닌 정상가로 한다.)"
            : "* For cancellations due to medical reasons, change of mind, or maladjustment, the refund will be calculated by deducting the usage fee from the total amount, and then deducting 10% of the remaining unused amount. (Usage fee is based on regular price, not discounted price.)"}
        </p>
      </section>
    </div>
  );
}
