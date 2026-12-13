"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import { HeliaLogo } from "./common/HeliaLogo";
import styles from "./footer/Policy.module.css";
import { useThemeLocale } from "@/context/theme-locale-context";
import { LandingFooter } from "./home/LandingFooter";

function PolicyText({ text }: { text: string }) {
  return text.trim().split(/\r?\n\s*\r?\n/).map((block, index) => {
    const [heading, ...lines] = block.split(/\r?\n/)
    if (/^(❖ |Section \d+\.)/.test(heading)) {
      return (
        <section key={index}>
          <h3>{heading}</h3>
          {lines.map((line, i) => <p key={i}>{line}</p>)}
        </section>
      )
    }
    return <p key={index}>{block}</p>
  })
}

export function Footer() {
  const { locale } = useThemeLocale();
  const lenis = useLenis();
  const dialog = useRef<HTMLDialogElement>(null);
  const [policyModalTitle, setPolicyModalTitle] = useState("");
  const [policyTextByLocale, setPolicyTextByLocale] = useState<{
    ko: string;
    en: string;
  }>({
    ko: "",
    en: "",
  });
  const [isPolicyLoading, setIsPolicyLoading] = useState(false);
  const [policyLoadError, setPolicyLoadError] = useState<string | null>(null);
  const policyText = policyTextByLocale[locale];

  const openPolicyModal = async (title: string) => {
    setPolicyModalTitle(title);

    if (policyTextByLocale[locale] || isPolicyLoading) return;

    setPolicyLoadError(null);
    setIsPolicyLoading(true);
    try {
      const response = await fetch(`/api/terms-policy?locale=${locale}`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error("Failed to fetch terms and policy");
      }
      const text = await response.text();
      setPolicyTextByLocale((prev) => ({ ...prev, [locale]: text }));
    } catch {
      setPolicyLoadError(
        locale === "ko"
          ? "약관/정책 내용을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
          : "Unable to load the terms and policy right now. Please try again.",
      );
    } finally {
      setIsPolicyLoading(false);
    }
  };

  useEffect(() => {
    if (!policyModalTitle) return;
    const modal = dialog.current!;
    modal.showModal();
    lenis?.stop();
    return () => {
      modal.close();
      lenis?.start();
    };
  }, [policyModalTitle, lenis]);

  return (
    <footer className="zone-dark text-foreground">
      <LandingFooter locale={locale} onPolicy={openPolicyModal} />
      {policyModalTitle && (
        <dialog
          ref={dialog}
          className={styles.dialog}
          aria-labelledby="policy-modal-title"
          data-lenis-prevent
          onCancel={() => setPolicyModalTitle("")}
          onClick={event => {
            if (event.target === event.currentTarget) setPolicyModalTitle("");
          }}
        >
          <header>
            <HeliaLogo variant="symbol" className={styles.symbol} />
            <h2 id="policy-modal-title">{policyModalTitle}</h2>
            <button
              type="button"
              aria-label={locale === "ko" ? "모달 닫기" : "Close modal"}
              onClick={() => setPolicyModalTitle("")}
            >
              <X size={22} strokeWidth={1.3} />
            </button>
          </header>
          <article tabIndex={0} aria-busy={isPolicyLoading}>
            {isPolicyLoading ? (
              <p role="status">{locale === "ko" ? "약관/정책 내용을 불러오는 중입니다..." : "Loading terms and policy..."}</p>
            ) : policyLoadError ? (
              <p role="alert">{policyLoadError}</p>
            ) : (
              <PolicyText text={policyText} />
            )}
          </article>
        </dialog>
      )}
    </footer>
  );
}
