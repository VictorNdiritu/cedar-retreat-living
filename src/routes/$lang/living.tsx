import { createFileRoute, notFound } from "@tanstack/react-router";

import { LivingOptionsPage } from "@/components/pages/LivingOptionsPage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/living")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedLivingRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "living",
      undefined,
      "/living",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedLivingRoute() {
  const { lang } = Route.useParams();
  return <LivingOptionsPage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
