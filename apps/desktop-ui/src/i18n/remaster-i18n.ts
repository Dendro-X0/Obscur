/**
 * HFR28 — remaster-owned localization (en template · cn/es/fr/de).
 * Lightweight · ≠ i18next dump · ≠ PWA feature dump · ≠ invent Pass.
 */

import type { ViteSettingsResidue } from "../settings/vite-settings-residue";
import en from "./locales/en.json";
import cn from "./locales/cn.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import de from "./locales/de.json";

export const REMASTER_LOCALES = ["en", "cn", "es", "fr", "de"] as const;
export type RemasterLocale = (typeof REMASTER_LOCALES)[number];

export const REMASTER_LOCALE_DEFAULT: RemasterLocale = "en";

type TranslationBag = Readonly<Record<string, string>>;

const BUNDLES: Readonly<Record<RemasterLocale, TranslationBag>> = {
  en: en.translation as TranslationBag,
  cn: cn.translation as TranslationBag,
  es: es.translation as TranslationBag,
  fr: fr.translation as TranslationBag,
  de: de.translation as TranslationBag,
};

export const isRemasterLocale = (value: unknown): value is RemasterLocale => (
  typeof value === "string" && (REMASTER_LOCALES as ReadonlyArray<string>).includes(value)
);

export const readRemasterLocale = (
  residue: ViteSettingsResidue | null | undefined,
): RemasterLocale => {
  const raw = residue?.uiSettings.language;
  return isRemasterLocale(raw) ? raw : REMASTER_LOCALE_DEFAULT;
};

export const remasterDocumentLang = (locale: RemasterLocale): string => {
  if (locale === "cn") {
    return "zh-Hans";
  }
  return locale;
};

export const applyRemasterDocumentLang = (locale: RemasterLocale): void => {
  if (typeof document === "undefined") {
    return;
  }
  document.documentElement.lang = remasterDocumentLang(locale);
};

export const translateRemaster = (
  locale: RemasterLocale,
  key: string,
): string => {
  const primary = BUNDLES[locale]?.[key];
  if (typeof primary === "string" && primary.length > 0) {
    return primary;
  }
  const fallback = BUNDLES.en[key];
  if (typeof fallback === "string" && fallback.length > 0) {
    return fallback;
  }
  return key;
};

export const remasterLocaleLabelKey = (locale: RemasterLocale): string => (
  `settings.language.${locale}`
);

/** Settings section id → en-template tab key (private-home → home). */
export const settingsSectionLabelKey = (
  sectionId: string,
): string => {
  if (sectionId === "private-home") {
    return "settings.tabs.home";
  }
  return `settings.tabs.${sectionId}`;
};

export const settingsGroupLabelKey = (groupId: string): string => (
  `settings.groups.${groupId}`
);

export const REMASTER_I18N_CHANGED_EVENT = "obscur:remaster-i18n-changed" as const;
