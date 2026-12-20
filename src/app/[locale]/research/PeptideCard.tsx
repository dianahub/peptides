"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { PeptideCard as CardData } from "@/lib/search/goal-search";
import { evidenceTier, type EvidenceLabel } from "@/lib/evidence/label";
import { TopicDetailBody } from "@/components/TopicDetailBody";
import { PeptideVideos } from "@/components/PeptideVideos";
import { YouTubeButton } from "@/components/YouTubeButton";
import { Link } from "@/i18n/navigation";

const TIER_CLASSES: Record<ReturnType<typeof evidenceTier>, string> = {
  // Dark-theme tiers: translucent fill + bright foreground. All pass WCAG AA
  // against the page gradient (contrast ≥ 7:1).
  green: "bg-emerald-400/15 text-emerald-200 border-emerald-400/35",
  blue: "bg-sky-400/15 text-sky-200 border-sky-400/35",
  amber: "bg-amber-400/15 text-amber-200 border-amber-400/35",
  slate: "bg-white/10 text-white/85 border-white/25",
};

function translateEvidence(t: ReturnType<typeof useTranslations>, label: EvidenceLabel): string {
  switch (label.kind) {
    case "humanRct":
      return label.n != null ? t("humanRctN", { n: label.n }) : t("humanRct");
    case "humanCohort":
      return label.n != null ? t("humanCohortN", { n: label.n }) : t("humanCohort");
    case "humanCaseSeries":
      return label.n != null ? t("humanCaseSeriesN", { n: label.n }) : t("humanCaseSeries");
    case "humanOther":
      return label.n != null ? t("humanOtherN", { n: label.n }) : t("humanOther");
    case "animalOnly":
      return label.n != null ? t("animalOnlyN", { n: label.n }) : t("animalOnly");
    case "inVitroOnly":
      return t("inVitroOnly");
    case "review":
      return t("review");
    case "preclinical":
      return t("preclinical");
    case "unknown":
      return t("unknown");
  }
}

export function PeptideCard({ card }: { card: CardData }) {
  const t = useTranslations("research");
  const tEv = useTranslations("evidence");
  const tStudy = useTranslations("studyTypes");
  const locale = useLocale();
  const [papersOpen, setPapersOpen] = useState(false);

  const fdaLine =
    card.fdaStatus === "approved" && card.fdaIndication
      ? t("fdaApproved", { indication: card.fdaIndication })
      : card.fdaStatus === "approved"
      ? t("fdaApprovedGeneric")
      : card.fdaStatus === "cosmetic_use"
      ? t("cosmeticUse")
      : card.fdaStatus === "investigational"
      ? t("investigational")
      : t("researchOnly");

  const hasPapers = card.paperCount > 0;
  const tier = hasPapers && card.bestEvidence ? evidenceTier(card.bestEvidence) : "slate";
  const badgeText = hasPapers && card.bestEvidence
    ? translateEvidence(tEv, card.bestEvidence)
    : t("noStudiesBadge");

  return (
    <article className="glass-card overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl text-white font-bold">{card.canonicalName}</h3>
            {card.synonyms.length > 0 && (
              <p className="text-xs text-[color:var(--color-lavender)] mt-1">
                {card.synonyms.slice(0, 3).join(" · ")}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <YouTubeButton
              href={locale === "es" ? card.youtubeUrlEs : card.youtubeUrlEn}
              size="sm"
            />
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${TIER_CLASSES[tier]}`}
            >
              {badgeText}
            </span>
          </div>
        </div>

        <p className="mt-3 text-sm">
          <span
            className={`font-semibold ${
              card.fdaStatus === "approved"
                ? "text-emerald-200"
                : "text-[color:var(--color-lavender-soft)]"
            }`}
          >
            {fdaLine}
          </span>
        </p>
        {card.fdaStatusNote && (
          <p className="mt-1 text-xs text-[color:var(--color-lavender)]">
            {t(card.fdaStatusNote as Parameters<typeof t>[0])}
          </p>
        )}

        {/* Topic body or placeholder */}
        {card.topicDetail ? (
          <div className="mt-4 border-t border-white/10 pt-4">
            <TopicDetailBody detail={card.topicDetail} compact />
            {card.topicSlug && (
              <p className="mt-2">
                <Link
                  href={`/topics/${card.topicSlug}` as "/topics/[slug]"}
                  className="text-sm font-semibold text-[color:var(--color-gold-brand)] hover:text-[color:var(--color-gold-brand-light)] hover:underline"
                >
                  {t("readFullPage")} →
                </Link>
              </p>
            )}
          </div>
        ) : card.parentBlend ? (
          <p className="mt-4 text-sm border-t border-white/10 pt-4">
            <Link
              href={`/topics/${card.parentBlend.slug}` as "/topics/[slug]"}
              className="font-semibold text-[color:var(--color-gold-brand)] hover:text-[color:var(--color-gold-brand-light)] hover:underline"
            >
              {t("partOfBlend", { blend: card.parentBlend.name })} →
            </Link>
          </p>
        ) : (
          <p className="mt-4 text-sm text-[color:var(--color-lavender)] italic border-t border-white/10 pt-4">
            {t("fullPageComingSoon")}
          </p>
        )}

        {/* Our videos (external YouTube link is in the header top-right) */}
        {card.ourVideos.length > 0 && (
          <div className="mt-4 border-t border-white/10 pt-4">
            <PeptideVideos ourVideos={card.ourVideos} />
          </div>
        )}

        {/* Research papers (collapsible) */}
        <div className="mt-4 border-t border-white/10 pt-4">
          <p className="text-sm text-[color:var(--color-lavender-soft)] mb-2">
            {t("paperCount", { count: card.paperCount })}
          </p>
          {hasPapers ? (
            <button
              type="button"
              onClick={() => setPapersOpen((v) => !v)}
              className="text-sm font-semibold text-[color:var(--color-gold-brand)] hover:underline focus:outline-none focus-visible:underline"
              aria-expanded={papersOpen}
            >
              {t("researchSection")} {papersOpen ? "▴" : "▾"}
            </button>
          ) : (
            <p className="text-sm text-[color:var(--color-lavender)]">{t("noPapers")}</p>
          )}
        </div>

        <div className="mt-4 border-t border-white/10 pt-4">
          <Link
            href="/sourcing"
            className="text-sm font-semibold text-[color:var(--color-gold-brand)] hover:text-[color:var(--color-gold-brand-light)] hover:underline"
          >
            {t("whereToBuyLink")}
          </Link>
        </div>
      </div>

      {papersOpen && hasPapers && (
        <ul className="divide-y divide-white/10 border-t border-white/10 bg-black/20">
          {card.topPapers.map((p, i) => (
            <li key={p.pmid ?? i} className="p-4 text-sm">
              <p className="font-medium text-white">{p.title ?? "(untitled)"}</p>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[color:var(--color-lavender-soft)]">
                {p.pubYear != null && <span>{t("pubYearLabel")}: {p.pubYear}</span>}
                {p.species && p.species.length > 0 && (
                  <span>{t("speciesLabel")}: {p.species.join(", ")}</span>
                )}
                {p.studyType && (
                  <span>
                    {t("studyTypeLabel")}: {tStudy(p.studyType as Parameters<typeof tStudy>[0])}
                  </span>
                )}
                {p.sampleSize != null && <span>{t("nLabel")}: {p.sampleSize}</span>}
              </div>
              {p.pubmedUrl && (
                <a
                  href={p.pubmedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs text-[color:var(--color-gold-brand)] hover:underline"
                >
                  {t("viewOnPubmed")}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
