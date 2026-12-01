import { createFileRoute, notFound } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/AboutPage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/about")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedAboutRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "about",
      undefined,
      "/about",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedAboutRoute() {
  const { lang } = Route.useParams();
  return <AboutPage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
