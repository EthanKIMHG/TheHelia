"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { FileText, X } from "lucide-react";
import { GlassCard } from "@/components/ui/glass/GlassCard";
import { useThemeLocale } from "@/context/theme-locale-context";
import { LandingFooter } from "./home/LandingFooter";

export function Footer() {
  const { locale } = useThemeLocale();
  const lenis = useLenis();
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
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

  const closePolicyModal = () => {
    setIsPolicyModalOpen(false);
  };

  const openPolicyModal = async (title: string) => {
    setPolicyModalTitle(title);
    setIsPolicyModalOpen(true);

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
    if (!isPolicyModalOpen) return;

    lenis?.stop();
    const scrollY = window.scrollY;
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPolicyModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyStyles.overflow;
      document.body.style.position = previousBodyStyles.position;
      document.body.style.top = previousBodyStyles.top;
      document.body.style.left = previousBodyStyles.left;
      document.body.style.right = previousBodyStyles.right;
      document.body.style.width = previousBodyStyles.width;
      window.scrollTo(0, scrollY);
      lenis?.start();
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isPolicyModalOpen, lenis]);

  return (
    <footer className="zone-dark text-foreground">
      <LandingFooter locale={locale} onPolicy={openPolicyModal} />
      {isPolicyModalOpen ? (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 px-4 py-5 backdrop-blur-sm md:px-10"
          onClick={closePolicyModal}
        >
          <GlassCard
            tone="dark"
            radius="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-modal-title"
            className="relative w-full max-w-5xl overflow-hidden p-5 md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="mb-3 inline-flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
                  <FileText className="h-3.5 w-3.5" />
                  {locale === "ko" ? "정책 안내" : "Policy Notice"}
                </div>
                <h3
                  id="policy-modal-title"
                  className="font-display-serif text-xl font-normal tracking-[0.02em] text-foreground md:text-2xl"
                >
                  {policyModalTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {locale === "ko"
                    ? "스크롤하여 이용약관 및 개인정보 처리방침 전문을 확인하세요."
                    : "Scroll to read the full Terms of Service and Privacy Policy text."}
                </p>
              </div>
              <button
                type="button"
                aria-label={locale === "ko" ? "모달 닫기" : "Close modal"}
                onClick={closePolicyModal}
                style={{ borderRadius: "var(--radius-pill)" }}
                className="press-grow inline-flex h-11 w-11 items-center justify-center border border-border bg-accent text-foreground transition-colors hover:bg-accent/80"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              style={{ borderRadius: "var(--radius-md)" }}
              className="mt-6 max-h-[68vh] touch-pan-y overflow-y-auto overscroll-contain border border-border bg-accent/45 p-5 md:p-7"
            >
              {isPolicyLoading ? (
                <p className="text-sm text-secondary">
                  {locale === "ko"
                    ? "약관/정책 내용을 불러오는 중입니다..."
                    : "Loading terms and policy..."}
                </p>
              ) : policyLoadError ? (
                <p className="text-sm text-primary">{policyLoadError}</p>
              ) : (
                <pre
                  className="whitespace-pre-wrap break-words font-sans text-[13px] leading-[1.95] tracking-[0.01em] text-foreground/90 md:text-[15px]"
                >
                  {policyText}
                </pre>
              )}
            </div>
          </GlassCard>
        </div>
      ) : null}
    </footer>
  );
}
