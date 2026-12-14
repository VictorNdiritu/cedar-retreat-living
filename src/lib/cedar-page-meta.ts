import {
  buildLocalizedPath,
  DEFAULT_LANG,
  getTranslationForLang,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  type SupportedLang,
} from "@/i18n";

const SITE_ORIGIN = "https://cedarretreat.org";

export type CedarPageKey =
  | "home"
  | "about"
  | "living"
  | "activities"
  | "resources"
  | "media"
  | "contact"
  | "immigrationHelp";

export function cedarPageMeta(
  titleOrKey: string,
  description?: string,
  basePath = "/",
  lang: SupportedLang = DEFAULT_LANG,
) {
  const isKey =
    description === undefined &&
    (
      [
        "home",
        "about",
        "living",
        "activities",
        "resources",
        "media",
        "contact",
        "immigrationHelp",
      ] as const
    ).includes(titleOrKey as CedarPageKey);

  const t = getTranslationForLang(lang);
  const metaTitle = isKey ? t[titleOrKey as CedarPageKey].meta.title : titleOrKey;
  const metaDesc = isKey ? t[titleOrKey as CedarPageKey].meta.description : (description ?? "");

  const localizedPath = buildLocalizedPath(basePath, lang);
  const canonicalUrl = `${SITE_ORIGIN}${localizedPath}`;
  const ogLocale = LANGUAGE_META[lang].ogLocale;

  const hreflangLinks = SUPPORTED_LANGUAGES.map((code) => ({
    rel: "alternate",
    hrefLang: code,
    href: `${SITE_ORIGIN}${buildLocalizedPath(basePath, code)}`,
  }));

  return {
    meta: [
      { title: metaTitle },
      { name: "description", content: metaDesc },
      { property: "og:title", content: metaTitle },
      { property: "og:description", content: metaDesc },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: ogLocale },
      { property: "og:url", content: canonicalUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: canonicalUrl },
      ...hreflangLinks,
      {
        rel: "alternate",
        hrefLang: "x-default",
        href: `${SITE_ORIGIN}${buildLocalizedPath(basePath, DEFAULT_LANG)}`,
      },
    ],
  };
}
