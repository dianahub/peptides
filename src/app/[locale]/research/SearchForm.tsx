"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { useRouter, usePathname } from "@/i18n/navigation";

export function SearchForm({ initialQuery }: { initialQuery: string }) {
  const t = useTranslations("research");
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState(initialQuery);
  const [isPending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = q.trim();
    startTransition(() => {
      if (trimmed) {
        router.replace(`${pathname}?q=${encodeURIComponent(trimmed)}`);
      } else {
        router.replace(pathname);
      }
    });
  }

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
      <label htmlFor="research-q" className="sr-only">
        {t("searchLabel")}
      </label>
      <input
        id="research-q"
        type="search"
        inputMode="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("searchPlaceholder")}
        className="dark-input flex-1 text-sm"
      />
      <button
        type="submit"
        disabled={isPending}
        className="btn-base btn-primary disabled:opacity-60"
      >
        {t("searchButton")}
      </button>
      {initialQuery && (
        <button
          type="button"
          onClick={() => {
            setQ("");
            startTransition(() => router.replace(pathname));
          }}
          className="btn-base btn-ghost"
        >
          {t("clearSearch")}
        </button>
      )}
    </form>
  );
}
