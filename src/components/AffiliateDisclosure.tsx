"use client";

import { useTranslations } from "next-intl";

export function AffiliateDisclosure({ className = "" }: { className?: string }) {
  const t = useTranslations("affiliate");
  return (
    <p
      className={`text-xs text-[color:var(--color-lavender-soft)] border-l-2 border-white/20 pl-3 ${className}`}
      role="note"
    >
      <strong className="text-white">{t("disclosure")}</strong> {t("text")}
    </p>
  );
}
