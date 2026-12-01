import { createFileRoute, notFound } from "@tanstack/react-router";

import { ResourcesPage } from "@/components/pages/ResourcesPage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/resources")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedResourcesRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "resources",
      undefined,
      "/resources",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedResourcesRoute() {
  const { lang } = Route.useParams();
  return <ResourcesPage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
