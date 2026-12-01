import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/pages/ContactPage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/contact")({
  component: () => <ContactPage lang="en" />,
  head: () => cedarPageMeta("contact", undefined, "/contact", "en"),
});
