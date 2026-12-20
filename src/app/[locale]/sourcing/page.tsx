import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sourcing" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function SourcingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "sourcing" });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">{t("pageTitle")}</h1>

      <section
        className="glass-card-strong p-6"
        aria-labelledby="partner-heading"
      >
        <p className="text-xs uppercase tracking-wide text-[color:var(--color-gold-brand)] mb-2">
          {t("partnerLabel")}
        </p>
        <h2 id="partner-heading" className="text-2xl font-semibold mb-2">
          Miami BioTides
        </h2>
        <p className="text-[color:var(--color-lavender-text)] leading-relaxed mb-5">
          {t("partnerBlurb")}
        </p>

        <a
          href="https://miamibiotides.com/ref/dianahelene/"
          rel="sponsored noopener"
          target="_blank"
          className="btn-base btn-primary text-lg px-6 py-3"
        >
          {t("shopPartner")} ↗
        </a>

        <div className="rounded-md bg-white/5 border border-white/15 px-4 py-3 mt-5">
          <p className="text-sm text-[color:var(--color-lavender-text)] mb-1">
            {t("codeLabel")}
          </p>
          <p className="text-lg font-mono font-semibold text-[color:var(--color-gold-brand)] tracking-wider">
            DIANA15
          </p>
          <p className="text-xs text-[color:var(--color-lavender-soft)] mt-1">
            {t("codeNote")}
          </p>
        </div>

        <p
          className="text-xs text-[color:var(--color-lavender-soft)] border-l-2 border-white/20 pl-3 mt-4"
          role="note"
        >
          <strong className="text-white">{t("disclosureLabel")}</strong>{" "}
          {t("disclosureText")}
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[color:var(--color-lavender-text)] leading-relaxed">
        <p>{t("intro")}</p>

        <ul className="list-disc pl-6 space-y-2">
          <li>{t("criteriaTesting")}</li>
          <li>{t("criteriaCOA")}</li>
          <li>{t("criteriaStorage")}</li>
          <li>{t("criteriaLegal")}</li>
        </ul>

        <p className="text-sm text-[color:var(--color-lavender)]">{t("notRecommendation")}</p>
      </section>

      <section className="mt-8 rounded-md border border-amber-400/30 bg-amber-400/10 px-4 py-3">
        <p className="text-sm text-amber-100">
          <strong>{t("ruoLabel")}</strong> {t("ruoText")}
        </p>
      </section>

      <p className="text-sm text-[color:var(--color-lavender)] mt-8">
        {t("lastUpdated")}
      </p>
    </div>
  );
}
