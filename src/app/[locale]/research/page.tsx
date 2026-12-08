import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  searchByGoalOrPeptide,
  searchByGoalSlug,
  listGoalsWithPeptides,
} from "@/lib/search/goal-search";
import { SearchForm } from "./SearchForm";
import { PeptideCard } from "./PeptideCard";
import { BlendCard } from "./BlendCard";

type Lang = "en" | "es";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "research" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function ResearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; goal?: string }>;
}) {
  const { locale } = await params;
  const { q = "", goal = "" } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "research" });
  const tGoals = await getTranslations({ locale, namespace: "goals" });

  const lang: Lang = locale === "es" ? "es" : "en";

  const [goals, result] = await Promise.all([
    listGoalsWithPeptides(),
    goal.trim()
      ? searchByGoalSlug(goal, lang)
      : q.trim()
      ? searchByGoalOrPeptide(q, lang)
      : null,
  ]);

  const matchedGoalSlug =
    result?.matched?.kind === "goal" ? result.matched.slug : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <header className="mb-8">
        <h1 className="text-4xl">{t("pageTitle")}</h1>
        <p className="mt-3 text-[color:var(--color-lavender-text)] max-w-3xl">
          {t("pageDescription")}
        </p>
      </header>

      <section className="mb-8">
        <SearchForm initialQuery={q} />
      </section>

      <section className="mb-10">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[color:var(--color-lavender)] mb-3">
          {t("goalsHeading")}
        </h2>
        <ul className="flex flex-wrap gap-2" role="list">
          {goals.map((g) => {
            const active = matchedGoalSlug === g.slug;
            return (
              <li key={g.slug}>
                <Link
                  href={{ pathname: "/research", query: { goal: g.slug } }}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-gold-brand)] ${
                    active
                      ? "border-[color:var(--color-gold-brand)] bg-[color:var(--color-gold-brand)] text-[color:var(--color-bg-deep)] font-semibold"
                      : "border-white/20 text-white hover:bg-white/5"
                  }`}
                >
                  <span>{tGoals(g.slug as Parameters<typeof tGoals>[0])}</span>
                  <span
                    className={`text-xs ${
                      active ? "text-[color:var(--color-bg-deep)]/70" : "text-[color:var(--color-lavender)]"
                    }`}
                  >
                    {g.peptideCount}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {result && (
        <section className="mb-10">
          {result.matched?.kind === "goal" && (
            <p className="text-sm text-[color:var(--color-lavender-text)] mb-4">
              {t("matchedGoal", {
                goal: tGoals(result.matched.slug as Parameters<typeof tGoals>[0]),
              })}
            </p>
          )}
          {result.matched?.kind === "peptide" && (
            <p className="text-sm text-[color:var(--color-lavender-text)] mb-4">
              {t("matchedPeptide", { peptide: result.matched.canonicalName })}
            </p>
          )}
          {result.matched?.kind === "blend" && (
            <p className="text-sm text-[color:var(--color-lavender-text)] mb-4">
              {t("matchedBlend", { blend: result.matched.canonicalName })}
            </p>
          )}
          {result.blend && (
            <div className="mb-4">
              <BlendCard card={result.blend} locale={locale} />
            </div>
          )}
          {!result.matched && (
            <div className="rounded border border-amber-400/40 bg-amber-400/10 text-amber-100 px-4 py-3 text-sm">
              <p>{t("noMatch", { query: result.query })}</p>
              {result.didYouMean && (
                <p className="mt-1">
                  {t("didYouMean", { suggestion: result.didYouMean })}
                </p>
              )}
            </div>
          )}

          {result.matched && result.peptides.length === 0 && (
            <p className="text-sm text-[color:var(--color-lavender)]">
              {t("noPeptides")}
            </p>
          )}

          <div className="grid gap-4 mt-4">
            {result.peptides.map((card) => (
              <PeptideCard key={card.id} card={card} />
            ))}
          </div>
        </section>
      )}

      <footer className="mt-12 border-t border-white/10 pt-6">
        <p className="text-xs text-[color:var(--color-lavender)]">{t("disclaimer")}</p>
      </footer>
    </div>
  );
}
