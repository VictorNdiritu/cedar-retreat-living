import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import de from "./locales/de.json";
import en from "./locales/en.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";

export const DEFAULT_LANG = "en" as const;
export const SUPPORTED_LANGUAGES = ["en", "fr", "de", "es"] as const;
export type SupportedLang = (typeof SUPPORTED_LANGUAGES)[number];

export const LANGUAGE_STORAGE_KEY = "cedar_lang";

export interface LanguageMeta {
  code: SupportedLang;
  nativeName: string;
  flag: string;
  ogLocale: string;
}

export const LANGUAGE_META: Record<SupportedLang, LanguageMeta> = {
  en: { code: "en", nativeName: "English", flag: "🇬🇧", ogLocale: "en_US" },
  fr: { code: "fr", nativeName: "Français", flag: "🇫🇷", ogLocale: "fr_FR" },
  de: { code: "de", nativeName: "Deutsch", flag: "🇩🇪", ogLocale: "de_DE" },
  es: { code: "es", nativeName: "Español", flag: "🇪🇸", ogLocale: "es_ES" },
};

export function isSupportedLang(value: string | undefined | null): value is SupportedLang {
  return Boolean(value && (SUPPORTED_LANGUAGES as readonly string[]).includes(value));
}

export function getLangFromPath(pathname: string): SupportedLang {
  const segment = pathname.split("/").filter(Boolean)[0];
  if (segment && segment !== DEFAULT_LANG && isSupportedLang(segment)) {
    return segment;
  }
  return DEFAULT_LANG;
}

export function stripLangPrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] && segments[0] !== DEFAULT_LANG && isSupportedLang(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname === "" ? "/" : pathname;
}

export function buildLocalizedPath(pathname: string, targetLang: SupportedLang): string {
  const basePath = stripLangPrefix(pathname);
  if (targetLang === DEFAULT_LANG) {
    return basePath;
  }
  return basePath === "/" ? `/${targetLang}/` : `/${targetLang}${basePath}`;
}

export function getStoredLanguage(): SupportedLang | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function savePreferredLanguage(lang: SupportedLang): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function detectBrowserLanguage(): SupportedLang {
  if (typeof navigator === "undefined") return DEFAULT_LANG;
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const locale of candidates) {
    const base = locale?.toLowerCase().split("-")[0];
    if (base && base !== DEFAULT_LANG && isSupportedLang(base)) {
      return base;
    }
  }
  return DEFAULT_LANG;
}

const resources = {
  en: { translation: en },
  fr: { translation: fr },
  de: { translation: de },
  es: { translation: es },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: DEFAULT_LANG,
    fallbackLng: DEFAULT_LANG,
    supportedLngs: [...SUPPORTED_LANGUAGES],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

export function getTranslationForLang(lang: SupportedLang) {
  return resources[lang]?.translation ?? resources.en.translation;
}

export default i18n;
