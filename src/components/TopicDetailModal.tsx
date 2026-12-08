"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import topicDetails from "@/data/topicDetails.json";

type TopicDetail = {
  isBlend?: boolean;
  subtitle?: string;
  bottleImage?: string;
  bottleAlt?: string;
  summary: string;
  researchNote?: string;
  consultationNote?: string;
  ingredients?: { name: string; label: string; researchArea: string }[];
  researchAreas?: { area: string; detail: string; links?: { label: string; url: string }[] }[];
};

interface Props {
  title: string;
  group: string;
}

export function TopicDetailModal({ title, group }: Props) {
  const t = useTranslations("topics");
  const [open, setOpen] = useState(false);
  const detail = (topicDetails as Record<string, TopicDetail>)[title];
  const params = new URLSearchParams({ topic: `${title} (${group})` });

  if (!detail) return null;

  const isKlow = detail.isBlend;
  const bottleImage = isKlow ? "/klow-bottle.svg" : detail.bottleImage;
  const bottleAlt = isKlow ? "KLOW peptide blend bottle" : detail.bottleAlt;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-auto text-sm font-semibold rounded px-3 py-1.5 transition-colors text-center w-full text-[color:var(--color-gold-brand)] border border-[color:var(--color-gold-brand)]/50 hover:bg-[color:var(--color-gold-brand)]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-gold-brand)]"
      >
        {t("learnAbout", { title })}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${title.replace(/[\s+()]/g, "-")}`}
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

            <div className="flex items-center gap-4 mb-5">
              {bottleImage && (
                <Image
                  src={bottleImage}
                  alt={bottleAlt ?? `${title} bottle`}
                  width={60}
                  height={100}
                  className="flex-shrink-0"
                />
              )}
              <div>
                <h2
                  id={`modal-title-${title.replace(/[\s+()]/g, "-")}`}
                  className="text-2xl font-bold text-white"
                >
                  {title}
                </h2>
                {detail.subtitle && (
                  <p className="text-sm font-medium mt-0.5 text-[color:var(--color-gold-brand)]">
                    {detail.subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-amber-400/10 border border-amber-400/30 rounded px-3 py-2 text-xs text-amber-100 mb-4">
              {t("modalDisclaimer")}
            </div>

            <p className="text-sm text-[color:var(--color-lavender-text)] mb-4 leading-relaxed">
              {detail.summary}
            </p>

            {detail.researchAreas && detail.researchAreas.length > 0 && (
              <>
                <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">
                  {t("modalResearchAreas")}
                </h3>
                <div className="space-y-3 mb-4">
                  {detail.researchAreas.map((ra) => (
                    <div key={ra.area} className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                      <p className="font-semibold text-white text-sm">{ra.area}</p>
                      <p className="text-xs text-[color:var(--color-lavender-soft)] mt-1">
                        {ra.detail}
                      </p>
                      {ra.links && ra.links.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {ra.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[color:var(--color-gold-brand)] bg-white/5 border border-white/15 rounded px-2 py-0.5 hover:bg-white/10 transition-colors"
                            >
                              <span>↗</span> {link.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {isKlow && detail.ingredients && (
              <>
                <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">
                  {t("modalBlendIngredients")}
                </h3>
                <div className="space-y-3 mb-4">
                  {detail.ingredients.map((ing) => (
                    <div key={ing.name} className="bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                      <div className="flex items-baseline gap-2">
                        <span className="font-bold text-white text-sm">{ing.name}</span>
                        <span className="text-xs text-[color:var(--color-gold-brand)]">
                          {ing.label}
                        </span>
                      </div>
                      <p className="text-xs text-[color:var(--color-lavender-soft)] mt-1">
                        {ing.researchArea}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {(detail.researchNote || detail.consultationNote) && (
              <p className="text-xs text-[color:var(--color-lavender)] italic mb-5 border-t border-white/10 pt-4">
                {detail.consultationNote ?? detail.researchNote}
              </p>
            )}

            <Link
              href={`/consultation?${params.toString()}`}
              onClick={() => setOpen(false)}
              className="btn-base btn-primary w-full"
            >
              {t("askAboutCta", { title })}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
