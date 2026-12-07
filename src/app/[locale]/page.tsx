import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { VideoCard } from "@/components/VideoCard";
import videosData from "@/data/videos.json";
import type { VideoEntry } from "@/types/videos";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const featuredVideos = (videosData as VideoEntry[]).filter((v) => v.featured);

const GLASS_STYLE: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 20,
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
};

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
      aria-hidden="true"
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

      {/* Strand A — white */}
      <path
        d="M 100 10 Q 170 75, 100 140 Q 30 205, 100 270 Q 170 335, 100 400 Q 30 465, 100 510"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.4"
        fill="none"
      />
      {/* Strand B — lavender */}
      <path
        d="M 100 10 Q 30 75, 100 140 Q 170 205, 100 270 Q 30 335, 100 400 Q 170 465, 100 510"
        stroke="#B8B4D6"
        strokeOpacity="0.75"
        strokeWidth="1.4"
        fill="none"
      />

      {/* Rungs at widest points */}
      <line x1="38" y1="75" x2="162" y2="75" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <line x1="38" y1="205" x2="162" y2="205" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <line x1="38" y1="335" x2="162" y2="335" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <line x1="38" y1="465" x2="162" y2="465" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />

      {/* Glow halos */}
      <circle cx="162" cy="75" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />
      <circle cx="38" cy="205" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />
      <circle cx="162" cy="335" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />
      <circle cx="38" cy="465" r="9" fill="url(#helixGlow)" filter="url(#dotGlow)" />

      {/* Bright dots */}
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
    { step: "1", title: t("step1Title"), body: t("step1Body") },
    { step: "2", title: t("step2Title"), body: t("step2Body") },
    { step: "3", title: t("step3Title"), body: t("step3Body") },
  ];

  return (
    <div
      className={`${dmSans.variable} relative text-white`}
      style={{
        background:
          "radial-gradient(ellipse at 50% 20%, #2A1F4D 0%, #1A1538 35%, #0F1226 72%, #0A0E1F 100%)",
      }}
    >
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_320px] gap-8 px-4 sm:px-6 py-16 sm:py-24 items-center">
          <div>
            <p
              className="text-[#C99632] text-xs font-semibold uppercase tracking-[0.18em] mb-5"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {t("badge")}
            </p>
            <h1
              className="text-white font-bold leading-[1.05] tracking-tight mb-6"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: "clamp(2.5rem, 5.5vw, 4rem)",
              }}
            >
              {t("h1")}
            </h1>
            <p
              className="text-[#B8B4D6] text-lg max-w-xl mb-9 leading-relaxed"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {t("intro")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center rounded-md px-7 py-3 text-sm font-semibold text-[#0F1226] transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1226]"
                style={{
                  background: "#C99632",
                  boxShadow: "0 14px 32px -12px rgba(201,150,50,0.55)",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                {t("ctaPrimary")}
              </Link>
              <Link
                href="/topics"
                className="inline-flex items-center justify-center rounded-md px-7 py-3 text-sm font-semibold text-white border border-white/30 bg-transparent transition-all hover:bg-white/5 hover:border-white/50 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1226]"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </div>

          {/* DNA helix */}
          <div className="hidden lg:block relative h-[520px]">
            <div
              className="absolute inset-0 rounded-full blur-3xl opacity-40 pointer-events-none"
              style={{ background: "radial-gradient(circle, #4A3A7E 0%, transparent 65%)" }}
              aria-hidden="true"
            />
            <div className="relative h-full w-full flex items-center justify-center">
              <DnaHelix />
            </div>
          </div>
        </div>
      </section>

      {/* Longevity, Biohacking and Peptides */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="p-8 sm:p-10" style={GLASS_STYLE}>
          <h2
            className="text-white text-2xl sm:text-3xl font-bold mb-5"
            style={{ fontFamily: "var(--font-dm-sans)", letterSpacing: "-0.01em" }}
          >
            {t("longevityTitle")}
          </h2>
          <div className="space-y-4 text-[#D4D1E8] leading-relaxed">
            <p>{t("longevityP1")}</p>
            <p>{t("longevityP2")}</p>
            <p>{t("longevityP3")}</p>
            <p>{t("longevityP4")}</p>
          </div>
          <Link
            href="/research"
            className="inline-block mt-6 text-[#C99632] font-semibold text-sm hover:text-[#E0B04A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99632] rounded"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            {t("exploreResearchLink")}
          </Link>
        </div>
      </section>

      {/* Featured videos */}
      {featuredVideos.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
          <h2
            className="text-white text-2xl sm:text-3xl font-bold mb-6"
            style={{ fontFamily: "var(--font-dm-sans)", letterSpacing: "-0.01em" }}
          >
            {t("featuredVideosTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} variant="dark" />
            ))}
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <h2
          className="text-white text-2xl sm:text-3xl font-bold mb-8 text-center"
          style={{ fontFamily: "var(--font-dm-sans)", letterSpacing: "-0.01em" }}
        >
          {t("howItWorksTitle")}
        </h2>
        <ol className="grid sm:grid-cols-3 gap-5" role="list">
          {steps.map(({ step, title, body }) => (
            <li key={step} className="p-6 flex flex-col gap-3 transition-all hover:-translate-y-0.5" style={GLASS_STYLE}>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#0F1226] font-bold text-lg"
                style={{ background: "#C99632" }}
              >
                {step}
              </span>
              <h3
                className="text-white font-semibold"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                {title}
              </h3>
              <p className="text-[#CFCBE5] text-sm leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 text-center">
        <h2
          className="text-white text-2xl sm:text-3xl font-bold mb-3"
          style={{ fontFamily: "var(--font-dm-sans)", letterSpacing: "-0.01em" }}
        >
          {t("readyTitle")}
        </h2>
        <p className="text-[#B8B4D6] mb-7 max-w-xl mx-auto leading-relaxed">
          {t("readyBody")}
        </p>
        <Link
          href="/consultation"
          className="inline-flex items-center justify-center rounded-md px-8 py-3 text-sm font-semibold text-[#0F1226] transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1226]"
          style={{
            background: "#C99632",
            boxShadow: "0 14px 32px -12px rgba(201,150,50,0.55)",
            fontFamily: "var(--font-dm-sans)",
          }}
        >
          {t("readyCta")}
        </Link>
      </section>
    </div>
  );
}
