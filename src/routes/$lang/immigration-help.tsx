import { createFileRoute, notFound } from "@tanstack/react-router";

import { ImmigrationHelpPage } from "@/components/pages/ImmigrationHelpPage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/immigration-help")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedImmigrationHelpRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "immigrationHelp",
      undefined,
      "/immigration-help",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedImmigrationHelpRoute() {
  const { lang } = Route.useParams();
  return <ImmigrationHelpPage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
