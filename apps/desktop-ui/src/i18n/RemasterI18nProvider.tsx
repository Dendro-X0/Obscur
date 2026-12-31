/**
 * HFR28 — RemasterI18nProvider + useRemasterI18n / t().
 * Local residue language · ≠ sync Pass · ≠ PWA i18n dump.
 */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  applyRemasterDocumentLang,
  isRemasterLocale,
  readRemasterLocale,
  REMASTER_I18N_CHANGED_EVENT,
  REMASTER_LOCALE_DEFAULT,
  translateRemaster,
  type RemasterLocale,
} from "./remaster-i18n";
import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";

export type RemasterI18nValue = Readonly<{
  language: RemasterLocale;
  setLanguage: (next: RemasterLocale) => void;
  t: (key: string) => string;
}>;

const RemasterI18nContext = createContext<RemasterI18nValue | null>(null);

export type RemasterI18nProviderProps = Readonly<{
  profileId: string;
  children: ReactNode;
}>;

export function RemasterI18nProvider(props: RemasterI18nProviderProps) {
  const [language, setLanguageState] = useState<RemasterLocale>(() => {
    const initial = readRemasterLocale(readViteSettingsResidue(props.profileId));
    applyRemasterDocumentLang(initial);
    return initial;
  });

  const setLanguage = useCallback((next: RemasterLocale) => {
    if (!isRemasterLocale(next)) {
      return;
    }
    setLanguageState(next);
    applyRemasterDocumentLang(next);
    const current = readViteSettingsResidue(props.profileId);
    writeViteSettingsResidue(props.profileId, {
      ...current,
      uiSettings: {
        ...current.uiSettings,
        language: next,
      },
    });
    if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent(REMASTER_I18N_CHANGED_EVENT, {
        detail: { language: next, profileId: props.profileId },
      }));
    }
  }, [props.profileId]);

  const t = useCallback((key: string): string => (
    translateRemaster(language, key)
  ), [language]);

  const value = useMemo<RemasterI18nValue>(() => ({
    language,
    setLanguage,
    t,
  }), [language, setLanguage, t]);

  return (
    <RemasterI18nContext.Provider value={value}>
      {props.children}
    </RemasterI18nContext.Provider>
  );
}

const FALLBACK: RemasterI18nValue = {
  language: REMASTER_LOCALE_DEFAULT,
  setLanguage: () => undefined,
  t: (key: string) => translateRemaster(REMASTER_LOCALE_DEFAULT, key),
};

export function useRemasterI18n(): RemasterI18nValue {
  return useContext(RemasterI18nContext) ?? FALLBACK;
}
