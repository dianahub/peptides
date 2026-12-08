"use client";

import { useActionState, useEffect, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { submitConsultation } from "@/app/consultation/actions";

interface Props {
  defaultTopic?: string;
}

export function ConsultationForm({ defaultTopic }: Props) {
  const t = useTranslations("form");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(submitConsultation, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state?.success]);

  if (state?.success) {
    return (
      <div
        role="alert"
        aria-live="polite"
        className="glass-card-strong p-8 text-center"
      >
        <p className="text-2xl mb-2">✓</p>
        <p className="text-lg font-semibold text-white mb-1">{t("successTitle")}</p>
        <p className="text-[color:var(--color-lavender-soft)] text-sm">{t("successBody")}</p>
      </div>
    );
  }

  const inputClass =
    "dark-input w-full text-sm placeholder:text-[color:var(--color-lavender-soft)]/60";

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="space-y-6"
      aria-label={t("ariaLabel")}
    >
      {state?.error && (
        <div
          role="alert"
          className="text-sm text-red-200 bg-red-900/40 border border-red-400/40 rounded px-4 py-2"
        >
          {state.error}
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website (leave blank)</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <input type="hidden" name="topic" value={defaultTopic ?? "Peptides"} />
      <input type="hidden" name="locale" value={locale} />

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-white mb-1">
            {t("nameLabel")} <span className="text-red-300">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder={t("namePlaceholder")}
            className={inputClass}
            aria-required="true"
            aria-describedby={state?.fieldErrors?.name ? "name-error" : undefined}
          />
          {state?.fieldErrors?.name && (
            <p id="name-error" className="text-red-300 text-xs mt-1" role="alert">
              {state.fieldErrors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white mb-1">
            {t("emailLabel")} <span className="text-red-300">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            className={inputClass}
            aria-required="true"
            aria-describedby={state?.fieldErrors?.email ? "email-error" : undefined}
          />
          {state?.fieldErrors?.email && (
            <p id="email-error" className="text-red-300 text-xs mt-1" role="alert">
              {state.fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-white mb-1">
          {t("phoneLabel")}{" "}
          <span className="text-[color:var(--color-lavender-soft)] font-normal">
            {t("optional")}
          </span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          autoComplete="tel"
          placeholder={t("phonePlaceholder")}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-white mb-1">
          {t("messageLabel")}{" "}
          <span className="text-[color:var(--color-lavender-soft)] font-normal">
            {t("optional")}
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder={t("messagePlaceholder")}
          className={`${inputClass} resize-y`}
          aria-describedby="message-note"
        />
        <p id="message-note" className="text-xs text-[color:var(--color-lavender-soft)] mt-1">
          {t("messageNote")}
        </p>
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 rounded border-white/30 bg-white/10 text-[color:var(--color-gold-brand)] focus:ring-[color:var(--color-gold-brand)]"
          aria-required="true"
          aria-describedby={state?.fieldErrors?.consent ? "consent-error" : "consent-label"}
        />
        <label
          id="consent-label"
          htmlFor="consent"
          className="text-xs text-[color:var(--color-lavender-soft)] leading-relaxed"
        >
          {t("consentText")} <span aria-hidden="true">*</span>
        </label>
      </div>
      {state?.fieldErrors?.consent && (
        <p id="consent-error" className="text-red-300 text-xs" role="alert">
          {state.fieldErrors.consent}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-base btn-primary w-full sm:w-auto"
        aria-busy={pending}
      >
        {pending ? t("submitting") : t("submitButton")}
      </button>
    </form>
  );
}
