import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { VideoCard } from "@/components/VideoCard";
import { NavSearch } from "@/components/NavSearch";
import videosData from "@/data/videos.json";
import type { VideoEntry } from "@/types/videos";

const featuredVideos = (videosData as VideoEntry[]).filter((v) => v.featured);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    openGraph: {
      type: "website",
      siteName: "Futurotek",
      title: t("metaTitle"),
      description: t("metaDescription"),
    },
    twitter: { card: "summary", title: t("metaTitle"), description: t("metaDescription") },
  };
}

function DnaHelix() {
  return (
    <svg
      viewBox="0 0 200 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="helixGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#B8B4D6" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#B8B4D6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#B8B4D6" stopOpacity="0" />
        </radialGradient>
        <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <path
        d="M 100 10 Q 170 75, 100 140 Q 30 205, 100 270 Q 170 335, 100 400 Q 30 465, 100 510"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.4"
        fill="none"
      />
      <path
        d="M 100 10 Q 30 75, 100 140 Q 170 205, 100 270 Q 30 335, 100 400 Q 170 465, 100 510"
        stroke="#B8B4D6"
        strokeOpacity="0.75"
        strokeWidth="1.4"
        fill="none"
      />
      <line x1="38" y1="75" x2="162" y2="75" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <line x1="38" y1="205" x2="162" y2="205" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <line x1="38" y1="335" x2="162" y2="335" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <line x1="38" y1="465" x2="162" y2="465" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <circle cx="162" cy="75" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />
      <circle cx="38" cy="205" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />
      <circle cx="162" cy="335" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />
      <circle cx="38" cy="465" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />
      <circle cx="162" cy="75" r="2.5" fill="#FFFFFF" />
      <circle cx="38" cy="75" r="2" fill="#B8B4D6" />
      <circle cx="38" cy="205" r="2.5" fill="#FFFFFF" />
      <circle cx="162" cy="205" r="2" fill="#B8B4D6" />
      <circle cx="162" cy="335" r="2.5" fill="#FFFFFF" />
      <circle cx="38" cy="335" r="2" fill="#B8B4D6" />
      <circle cx="38" cy="465" r="2.5" fill="#FFFFFF" />
      <circle cx="162" cy="465" r="2" fill="#B8B4D6" />
      <circle cx="100" cy="140" r="1.5" fill="rgba(255,255,255,0.65)" />
      <circle cx="100" cy="270" r="1.5" fill="rgba(255,255,255,0.65)" />
      <circle cx="100" cy="400" r="1.5" fill="rgba(255,255,255,0.65)" />
    </svg>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home" });

  const steps = [
    {
      step: "1",
      title: t("step1Title"),
      body: t("step1Body"),
      cta: { href: "/topics" as const, label: t("step1Cta") },
    },
    {
      step: "2",
      title: t("step2Title"),
      body: t("step2Body"),
      cta: { href: "/consultation" as const, label: t("step2Cta") },
    },
    {
      step: "3",
      title: t("step3Title"),
      body: t("step3Body"),
      cta: null,
    },
  ] as const;

  const siteLinks = [
    { href: "/videos", title: t("exploreVideosTitle"), desc: t("exploreVideosDesc"), cta: t("exploreVideosCta") },
    { href: "/topics", title: t("exploreTopicsTitle"), desc: t("exploreTopicsDesc"), cta: t("exploreTopicsCta") },
    { href: "/research", title: t("exploreResearchTitle"), desc: t("exploreResearchDesc"), cta: t("exploreResearchCta") },
    { href: "/about", title: t("exploreAboutTitle"), desc: t("exploreAboutDesc"), cta: t("exploreAboutCta") },
    { href: "/consultation", title: t("exploreConsultationTitle"), desc: t("exploreConsultationDesc"), cta: t("exploreConsultationCta") },
    { href: "/sourcing", title: t("exploreSourcingTitle"), desc: t("exploreSourcingDesc"), cta: t("exploreSourcingCta") },
  ] as const;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_320px] gap-8 px-4 sm:px-6 py-16 sm:py-24 items-center">
          <div className="relative z-10">
            <p className="text-[color:var(--color-gold-brand)] text-xs font-semibold uppercase tracking-[0.18em] mb-5">
              {t("badge")}
            </p>
            <h1
              className="text-white font-bold leading-[1.05] tracking-tight mb-6"
              style={{ fontSize: "clamp(2.5rem, 5.5vw, 4rem)" }}
            >
              {t("h1")}
            </h1>
            <p className="text-[color:var(--color-lavender)] text-lg max-w-xl mb-9 leading-relaxed">
              {t("intro")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <Link href="/consultation" className="btn-base btn-primary">
                {t("ctaPrimary")}
              </Link>
              <Link href="/topics" className="btn-base btn-ghost">
                {t("ctaSecondary")}
              </Link>
            </div>
            <NavSearch variant="hero" placeholder={t("heroSearchPlaceholder")} />
          </div>

          {/* DNA helix — decorative, not clickable */}
          <div
            className="decorative hidden lg:block relative h-[520px]"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-40"
              style={{ background: "radial-gradient(circle, #4A3A7E 0%, transparent 65%)" }}
            />
            <div className="relative h-full w-full flex items-center justify-center">
              <DnaHelix />
            </div>
          </div>
        </div>
      </section>

      {/* Longevity, Biohacking and Peptides */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="glass-card p-8 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-5">
            {t("longevityTitle")}
          </h2>
          <div className="space-y-4 text-[color:var(--color-lavender-text)] leading-relaxed">
            <p>{t("longevityP1")}</p>
            <p>{t("longevityP2")}</p>
            <p>{t("longevityP3")}</p>
            <p>{t("longevityP4")}</p>
          </div>
          <Link
            href="/research"
            className="inline-block mt-6 text-[color:var(--color-gold-brand)] font-semibold text-sm hover:text-[color:var(--color-gold-brand-light)] rounded"
          >
            {t("exploreResearchLink")}
          </Link>
        </div>
      </section>

      {/* Featured videos */}
      {featuredVideos.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            {t("featuredVideosTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
          {t("howItWorksTitle")}
        </h2>
        <ol className="grid sm:grid-cols-3 gap-5" role="list">
          {steps.map(({ step, title, body, cta }) => (
            <li key={step} className="glass-card glass-card-hover p-6 flex flex-col gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full font-bold text-lg"
                style={{ background: "var(--color-gold-brand)", color: "var(--color-bg-deep)" }}
              >
                {step}
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-[color:var(--color-lavender-soft)] text-sm leading-relaxed flex-1">
                {body}
              </p>
              {cta && (
                <Link href={cta.href} className="btn-base btn-ghost self-start mt-2">
                  {cta.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Explore the site */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
          {t("exploreSiteTitle")}
        </h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" role="list">
          {siteLinks.map((item) => (
            <li
              key={item.href}
              className="glass-card glass-card-hover p-6 flex flex-col gap-3"
            >
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-[color:var(--color-lavender-soft)] text-sm leading-relaxed flex-1">
                {item.desc}
              </p>
              <Link
                href={item.href as "/videos"}
                className="btn-base btn-ghost self-start mt-2"
              >
                {item.cta}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          {t("readyTitle")}
        </h2>
        <p className="text-[color:var(--color-lavender)] mb-7 max-w-xl mx-auto leading-relaxed">
          {t("readyBody")}
        </p>
        <Link href="/consultation" className="btn-base btn-primary">
          {t("readyCta")}
        </Link>
      </section>
    </>
  );
}
