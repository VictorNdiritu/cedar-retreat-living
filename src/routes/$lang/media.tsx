import { createFileRoute, notFound } from "@tanstack/react-router";

import { MediaPage } from "@/components/pages/MediaPage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/media")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedMediaRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "media",
      undefined,
      "/media",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedMediaRoute() {
  const { lang } = Route.useParams();
  return <MediaPage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
