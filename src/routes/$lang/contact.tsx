import { createFileRoute, notFound } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/ContactPage";
import { DEFAULT_LANG, isSupportedLang } from "@/i18n";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/$lang/contact")({
  beforeLoad: ({ params }) => {
    if (params.lang === DEFAULT_LANG || !isSupportedLang(params.lang)) {
      throw notFound();
    }
  },
  component: LocalizedContactRoute,
  head: ({ params }) =>
    cedarPageMeta(
      "contact",
      undefined,
      "/contact",
      isSupportedLang(params.lang) ? params.lang : DEFAULT_LANG,
    ),
});

function LocalizedContactRoute() {
  const { lang } = Route.useParams();
  return <ContactPage lang={isSupportedLang(lang) ? lang : DEFAULT_LANG} />;
}
