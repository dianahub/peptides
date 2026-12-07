import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { BlendCardData } from "@/lib/search/goal-search";

export async function BlendCard({
  card,
  locale,
}: {
  card: BlendCardData;
  locale: string;
}) {
  const t = await getTranslations({ locale, namespace: "research" });

  return (
    <article className="rounded-lg border border-navy/20 bg-paper/60 shadow-sm p-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-navy/60">
            {t("blendLabel")}
          </p>
          <h3 className="font-serif text-2xl text-navy mt-1">{card.canonicalName}</h3>
        </div>
        {card.topicSlug && (
          <Link
            href={`/topics/${card.topicSlug}` as "/topics/[slug]"}
            className="inline-flex items-center rounded-md border border-navy/30 bg-white px-3 py-1.5 text-sm font-semibold text-navy hover:bg-navy/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {t("viewBlendPage", { name: card.canonicalName })} →
          </Link>
        )}
      </div>
      <p className="mt-3 text-sm text-ink/80">
        <span className="font-semibold text-navy">
          {t("blendIngredientsInline")}
        </span>{" "}
        {card.ingredients.map((i) => i.canonicalName).join(" · ")}
      </p>
      <p className="mt-2 text-xs text-ink/60">{t("blendIngredientsHint")}</p>
    </article>
  );
}
