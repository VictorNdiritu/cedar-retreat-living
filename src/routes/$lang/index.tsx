import { createFileRoute, notFound } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/HomePage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedHomeRoute,
  head: ({ params }) =>
    cedarPageMeta("home", undefined, "/", isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG),
});

function LocalizedHomeRoute() {
  const { lang } = Route.useParams();
  return <HomePage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
