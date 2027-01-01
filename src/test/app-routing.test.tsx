import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import {
  buildLocalizedPath,
  getLangFromPath,
  getTranslationForLang,
  stripLangPrefix,
  SUPPORTED_LANGUAGES,
} from "@/i18n";
import { cedarNavigation } from "@/lib/cedar-content";
import { routeTree } from "@/routeTree.gen";

function collectLeafKeys(obj: unknown, prefix = ""): string[] {
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => collectLeafKeys(item, `${prefix}[${idx}]`));
  }
  if (obj && typeof obj === "object") {
    return Object.entries(obj as Record<string, unknown>).flatMap(([key, val]) =>
      collectLeafKeys(val, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(cedarNavigation)("matches an independent English page for $to ($label)", ({ to }) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(to);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.fullPath).toBe(to);
  });

  it.each(
    SUPPORTED_LANGUAGES.filter((l) => l !== "en").flatMap((lang) =>
      cedarNavigation.map((nav) => ({
        lang,
        label: nav.label,
        path: buildLocalizedPath(nav.to, lang),
      })),
    ),
  )("matches localized route $path ($lang - $label)", ({ path }) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(SUPPORTED_LANGUAGES)("matches immigration assistance route for %s", (lang) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const path = buildLocalizedPath("/immigration-assistance", lang);
    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("i18n helpers & translation completeness", () => {
  it("parses and builds localized paths accurately", () => {
    expect(getLangFromPath("/")).toBe("en");
    expect(getLangFromPath("/about")).toBe("en");
    expect(getLangFromPath("/fr/")).toBe("fr");
    expect(getLangFromPath("/de/living")).toBe("de");
    expect(getLangFromPath("/es/contact")).toBe("es");

    expect(stripLangPrefix("/fr/about")).toBe("/about");
    expect(stripLangPrefix("/fr/")).toBe("/");

    expect(buildLocalizedPath("/about", "fr")).toBe("/fr/about");
    expect(buildLocalizedPath("/fr/about", "de")).toBe("/de/about");
    expect(buildLocalizedPath("/fr/about", "en")).toBe("/about");
    expect(buildLocalizedPath("/", "es")).toBe("/es/");
  });

  it("has complete translation key parity across en, fr, de, and es", () => {
    const enKeys = new Set(collectLeafKeys(getTranslationForLang("en")));

    for (const lang of SUPPORTED_LANGUAGES) {
      const langKeys = new Set(collectLeafKeys(getTranslationForLang(lang)));
      const missing = [...enKeys].filter((k) => !langKeys.has(k));
      expect(missing, `Missing keys in ${lang}.json`).toEqual([]);
    }
  });
});
