"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

type Variant = "desktop" | "mobile" | "hero";

export function NavSearch({
  variant,
  placeholder,
  onNavigate,
}: {
  variant: Variant;
  placeholder?: string;
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav");
  const router = useRouter();
  const [q, setQ] = useState("");
  const [isPending, startTransition] = useTransition();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    startTransition(() => {
      router.push({ pathname: "/research", query: { q: trimmed } });
      setQ("");
      onNavigate?.();
    });
  }

  // Base styling shared by every variant. Uses theme tokens so the
  // focus ring matches the rest of the site (gold brand), and the
  // input remains readable on dark backgrounds.
  const inputBase =
    "w-full rounded-full border border-white/20 bg-white/10 text-white placeholder-white/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-gold-brand)] focus-visible:border-white/40 disabled:opacity-60";

  const inputSize =
    variant === "desktop"
      ? "pl-4 pr-10 py-1.5 text-sm"
      : variant === "mobile"
      ? "pl-4 pr-11 py-2 text-sm"
      : "pl-5 pr-14 py-3.5 text-base"; // hero

  const wrapperWidth =
    variant === "desktop"
      ? "relative w-56"
      : variant === "mobile"
      ? "relative w-full"
      : "relative w-full max-w-xl"; // hero

  const btnSize =
    variant === "desktop"
      ? "h-7 w-7"
      : variant === "mobile"
      ? "h-8 w-8"
      : "h-10 w-10"; // hero

  const iconSize =
    variant === "desktop" ? "h-3.5 w-3.5" : variant === "mobile" ? "h-4 w-4" : "h-5 w-5";

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label={t("searchLabel")}
      className={variant === "hero" ? "flex items-center w-full" : "flex items-center py-2"}
    >
      <label htmlFor={`nav-search-${variant}`} className="sr-only">
        {t("searchLabel")}
      </label>
      <div className={wrapperWidth}>
        <input
          id={`nav-search-${variant}`}
          type="search"
          inputMode="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder ?? t("searchPlaceholder")}
          disabled={isPending}
          className={`${inputBase} ${inputSize}`}
        />
        <button
          type="submit"
          aria-label={t("searchSubmit")}
          disabled={isPending || !q.trim()}
          className={`absolute right-1.5 top-1/2 -translate-y-1/2 ${btnSize} inline-flex items-center justify-center rounded-full bg-[color:var(--color-gold-brand)] text-[color:var(--color-bg-deep)] hover:brightness-110 transition-[filter,background] disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-[color:var(--color-bg-deep)]`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={iconSize}
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </form>
  );
}
