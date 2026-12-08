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
    <article className="glass-card-strong p-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--color-gold-brand)]">
            {t("blendLabel")}
          </p>
          <h3 className="text-2xl text-white font-bold mt-1">{card.canonicalName}</h3>
        </div>
        {card.topicSlug && (
          <Link
            href={`/topics/${card.topicSlug}` as "/topics/[slug]"}
            className="btn-base btn-ghost"
          >
            {t("viewBlendPage", { name: card.canonicalName })} →
          </Link>
        )}
      </div>
      <p className="mt-3 text-sm text-[color:var(--color-lavender-text)]">
        <span className="font-semibold text-white">{t("blendIngredientsInline")}</span>{" "}
        {card.ingredients.map((i) => i.canonicalName).join(" · ")}
      </p>
      <p className="mt-2 text-xs text-[color:var(--color-lavender)]">
        {t("blendIngredientsHint")}
      </p>
    </article>
  );
}
