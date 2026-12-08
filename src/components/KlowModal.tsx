"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import topicDetails from "@/data/topicDetails.json";

const klow = topicDetails.KLOW;

export function KlowModal({ group }: { group: string }) {
  const t = useTranslations("topics");
  const [open, setOpen] = useState(false);
  const params = new URLSearchParams({ topic: `KLOW (${group})` });

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-auto text-sm font-semibold text-[color:var(--color-gold-brand)] border border-[color:var(--color-gold-brand)]/50 rounded px-3 py-1.5 hover:bg-[color:var(--color-gold-brand)]/10 transition-colors text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-gold-brand)] w-full"
      >
        {t("learnAbout", { title: "KLOW" })}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="klow-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div
            className="relative glass-card-strong max-w-lg w-full max-h-[90vh] overflow-y-auto p-6"
            style={{ background: "rgba(15,18,38,0.92)" }}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-[color:var(--color-lavender)] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-gold-brand)] rounded"
              aria-label={t("close")}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex items-center gap-5 mb-5">
              <Image
                src="/klow-bottle.svg"
                alt="KLOW peptide blend bottle"
                width={70}
                height={117}
                className="flex-shrink-0"
              />
              <div>
                <h2 id="klow-modal-title" className="text-2xl font-bold text-white">
                  KLOW
                </h2>
                <p className="text-sm text-[color:var(--color-gold-brand)] font-medium">
                  Beauty · Vitality · Power
                </p>
                <p className="text-xs text-[color:var(--color-lavender)] mt-1">{klow.subtitle}</p>
              </div>
            </div>

            <div className="bg-amber-400/10 border border-amber-400/30 rounded px-3 py-2 text-xs text-amber-100 mb-4">
              {t("modalDisclaimer")}
            </div>

            <p className="text-sm text-[color:var(--color-lavender-text)] mb-5 leading-relaxed">
              {klow.summary}
            </p>

            <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">
              {t("modalBlendIngredients")}
            </h3>
            <div className="space-y-3 mb-6">
              {klow.ingredients.map((ing) => (
                <div key={ing.name} className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-white text-sm">{ing.name}</span>
                    <span className="text-xs text-[color:var(--color-gold-brand)]">{ing.label}</span>
                  </div>
                  <p className="text-xs text-[color:var(--color-lavender-soft)] mt-1">
                    {ing.researchArea}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[color:var(--color-lavender)] italic mb-5 border-t border-white/10 pt-4">
              {klow.consultationNote}
            </p>

            <Link
              href={`/consultation?${params.toString()}`}
              onClick={() => setOpen(false)}
              className="btn-base btn-primary w-full"
            >
              {t("askAboutCta", { title: "KLOW" })}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
