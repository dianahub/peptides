"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { TopicDetailModal } from "./TopicDetailModal";
import { PeptideVideos } from "./PeptideVideos";
import { YouTubeButton } from "./YouTubeButton";
import topicDetails from "@/data/topicDetails.json";
import { slugify } from "@/lib/slugify";
import { videosForTopic, youtubeSearchUrl } from "@/lib/videos/for-peptide";
import { mergeFeatured } from "@/lib/videos/merge";
import type { VideoEntry } from "@/types/videos";

interface TopicCardProps {
  title: string;
  researchArea: string;
  group: string;
  featuredVideos?: VideoEntry[];
}

export function TopicCard({ title, researchArea, group, featuredVideos = [] }: TopicCardProps) {
  const t = useTranslations("topics");
  const locale = useLocale();
  const consultationParams = new URLSearchParams({ topic: `${title} (${group})` });
  const hasDetail = title in topicDetails;
  const isKlow = title === "KLOW";
  const slug = slugify(title);
  const ourVideos = mergeFeatured(featuredVideos, videosForTopic(title, slug));
  const youtubeUrl = youtubeSearchUrl(title, locale === "es" ? "es" : "en");

  return (
    <div
      className={`glass-card glass-card-hover p-4 flex flex-col gap-3 ${
        isKlow ? "ring-1 ring-[color:var(--color-gold-brand)]/30" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <Link
            href={`/topics/${slug}`}
            className="font-semibold text-white hover:text-[color:var(--color-gold-brand)] transition-colors focus:outline-none focus-visible:underline"
          >
            {title}
          </Link>
          <p className="text-sm text-[color:var(--color-lavender)] mt-0.5">{researchArea}</p>
        </div>
        <YouTubeButton href={youtubeUrl} size="sm" />
      </div>
      <div className="flex flex-col gap-2 mt-auto">
        {hasDetail ? (
          <TopicDetailModal title={title} group={group} />
        ) : (
          <Link
            href={`/consultation?${consultationParams.toString()}`}
            className="text-sm font-semibold text-[color:var(--color-gold-brand)] border border-[color:var(--color-gold-brand)]/50 rounded px-3 py-1.5 hover:bg-[color:var(--color-gold-brand)]/10 transition-colors text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-gold-brand)]"
          >
            {t("askTopic")}
          </Link>
        )}
        <Link
          href={`/topics/${slug}`}
          className="text-xs text-[color:var(--color-lavender)] hover:text-white text-center transition-colors"
        >
          {t("learnMore")}
        </Link>
      </div>
      {ourVideos.length > 0 && (
        <div className="border-t border-white/10 pt-3">
          <PeptideVideos ourVideos={ourVideos} />
        </div>
      )}
    </div>
  );
}
