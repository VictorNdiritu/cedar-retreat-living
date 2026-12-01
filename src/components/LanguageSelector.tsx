import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";

import {
  buildLocalizedPath,
  LANGUAGE_META,
  savePreferredLanguage,
  SUPPORTED_LANGUAGES,
  type SupportedLang,
} from "@/i18n";

export function LanguageSelector({
  currentPath,
  onSelect,
  variant = "desktop",
}: {
  currentPath: string;
  onSelect?: () => void;
  variant?: "desktop" | "mobile";
}) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.language as SupportedLang) || "en";

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLang = event.target.value as SupportedLang;
    if (!SUPPORTED_LANGUAGES.includes(nextLang)) return;

    savePreferredLanguage(nextLang);
    void i18n.changeLanguage(nextLang);

    if (typeof document !== "undefined") {
      document.documentElement.lang = nextLang;
    }

    if (typeof window !== "undefined") {
      const nextUrl = buildLocalizedPath(currentPath, nextLang);
      if (window.location.pathname !== nextUrl) {
        window.history.replaceState(null, "", nextUrl);
      }
    }

    onSelect?.();
  }

  return (
    <label className={variant === "mobile" ? "lang-selector lang-selector-mobile" : "lang-selector"}>
      <span className="sr-only">{t("nav.languageLabel")}</span>
      <select
        aria-label={t("nav.languageLabel")}
        value={activeLang}
        onChange={handleChange}
      >
        {SUPPORTED_LANGUAGES.map((code) => {
          const meta = LANGUAGE_META[code];
          return (
            <option key={code} value={code}>
              {meta.flag} {meta.nativeName}
            </option>
          );
        })}
      </select>
    </label>
  );
}
