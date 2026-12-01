import { createFileRoute, notFound } from "@tanstack/react-router";

import { ActivitiesPage } from "@/components/pages/ActivitiesPage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/activities")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedActivitiesRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "activities",
      undefined,
      "/activities",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedActivitiesRoute() {
  const { lang } = Route.useParams();
  return <ActivitiesPage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
