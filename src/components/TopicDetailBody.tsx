"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { TopicDetail } from "@/lib/peptides/topic-map";

/**
 * Renders a topic's prose body (summary + research areas, optionally
 * ingredients, note, citations). `compact` collapses detail-heavy
 * sections behind toggles; the full topic page passes compact=false.
 */
export function TopicDetailBody({
  detail,
  compact = false,
}: {
  detail: TopicDetail;
  compact?: boolean;
}) {
  const t = useTranslations("topics");
  const [raOpen, setRaOpen] = useState(!compact);
  const [refsOpen, setRefsOpen] = useState(!compact);

  const bodyText = "text-[color:var(--color-lavender-text)]";
  const mutedText = "text-[color:var(--color-lavender-soft)]";
  const subtleText = "text-[color:var(--color-lavender)]";

  return (
    <div className={compact ? `text-sm ${bodyText}` : "max-w-none"}>
      {!compact && detail.leadHeading && (
        <h2 className="text-xl font-bold text-white mb-4">{detail.leadHeading}</h2>
      )}
      <p className={compact ? `${bodyText} leading-relaxed mb-4` : `${bodyText} leading-relaxed text-base mb-6`}>
        {detail.summary}
      </p>
      {!compact && detail.additionalParagraphs?.map((p, i) => (
        <p key={i} className={`${bodyText} leading-relaxed text-base mb-6`}>
          {p}
        </p>
      ))}
      {!compact && detail.benefits && detail.benefits.length > 0 && (
        <section className="mb-8">
          {detail.benefitsHeading && (
            <h3 className="text-lg font-semibold text-white mb-3">{detail.benefitsHeading}</h3>
          )}
          <ul className={`list-disc pl-5 space-y-2 ${bodyText} leading-relaxed`}>
            {detail.benefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>
      )}
      {!compact && detail.benefitGroups && detail.benefitGroups.length > 0 && (
        <section className="mb-8">
          {detail.benefitsHeading && !detail.benefits && (
            <h3 className="text-lg font-semibold text-white mb-3">{detail.benefitsHeading}</h3>
          )}
          <div className="space-y-5">
            {detail.benefitGroups.map((g) => (
              <div key={g.heading}>
                <h4 className="font-semibold text-white mb-2">{g.heading}</h4>
                <ul className={`list-disc pl-5 space-y-2 ${bodyText} leading-relaxed`}>
                  {g.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {detail.researchAreas && detail.researchAreas.length > 0 && (
        <section className={compact ? "mb-4" : "mb-8"}>
          {compact ? (
            <button
              type="button"
              onClick={() => setRaOpen((v) => !v)}
              className="text-sm font-semibold text-[color:var(--color-gold-brand)] hover:underline focus:outline-none focus-visible:underline"
              aria-expanded={raOpen}
            >
              {t("researchAreas")} {raOpen ? "▴" : "▾"}{" "}
              <span className={`font-normal ${subtleText}`}>({detail.researchAreas.length})</span>
            </button>
          ) : (
            <h2 className="text-xl font-bold text-white mb-4">{t("researchAreas")}</h2>
          )}
          {raOpen && (
            <div className={compact ? "space-y-3 mt-3" : "space-y-4"}>
              {detail.researchAreas.map((ra) => (
                <div key={ra.area} className="glass-card px-4 py-3">
                  <h3
                    className={
                      compact
                        ? "font-semibold text-white text-sm"
                        : "font-semibold text-white mb-1"
                    }
                  >
                    {ra.area}
                  </h3>
                  <p className={`text-sm ${mutedText} leading-relaxed`}>{ra.detail}</p>
                  {ra.links && ra.links.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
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
          )}
        </section>
      )}

      {!compact && detail.isBlend && detail.ingredients && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">
            {detail.ingredientsHeading ?? t("blendIngredients")}
          </h2>
          <div className="space-y-4">
            {detail.ingredients.map((ing) => (
              <div key={ing.name} className="glass-card px-5 py-4">
                <div className="flex items-baseline gap-2 mb-1">
                  <h3 className="font-bold text-white">{ing.name}</h3>
                  <span className="text-xs text-[color:var(--color-gold-brand)]">{ing.label}</span>
                </div>
                <p className={`text-sm ${mutedText}`}>{ing.researchArea}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(detail.researchNote || detail.consultationNote) && (
        <p
          className={
            compact
              ? `text-xs ${subtleText} italic mb-3`
              : `text-sm ${subtleText} italic border-t border-white/10 pt-4 mb-4`
          }
        >
          {detail.consultationNote ?? detail.researchNote}
        </p>
      )}

      {!compact && detail.citations && detail.citations.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-semibold text-white mb-2">
            {t("researchReferences")}
          </h2>
          <ul className="space-y-1">
            {detail.citations.map((c) => (
              <li key={c.url} className="text-sm">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[color:var(--color-gold-brand)] hover:text-[color:var(--color-gold-brand-light)] hover:underline"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {compact && detail.citations && detail.citations.length > 0 && (
        <section className="mb-2">
          <button
            type="button"
            onClick={() => setRefsOpen((v) => !v)}
            className="text-sm font-semibold text-[color:var(--color-gold-brand)] hover:underline focus:outline-none focus-visible:underline"
            aria-expanded={refsOpen}
          >
            {t("researchReferences")} {refsOpen ? "▴" : "▾"}{" "}
            <span className={`font-normal ${subtleText}`}>({detail.citations.length})</span>
          </button>
          {refsOpen && (
            <ul className="space-y-1 mt-2">
              {detail.citations.map((c) => (
                <li key={c.url} className="text-sm">
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[color:var(--color-gold-brand)] hover:text-[color:var(--color-gold-brand-light)] hover:underline"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
