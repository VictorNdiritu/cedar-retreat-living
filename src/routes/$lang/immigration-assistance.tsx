import { createFileRoute, notFound } from "@tanstack/react-router";

import { ImmigrationAssistancePage } from "@/components/pages/ImmigrationAssistancePage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/immigration-assistance")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedImmigrationRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "immigration",
      undefined,
      "/immigration-assistance",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedImmigrationRoute() {
  const { lang } = Route.useParams();
  return <ImmigrationAssistancePage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
