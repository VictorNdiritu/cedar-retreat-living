import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/AboutPage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/about")({
  component: () => <AboutPage lang="en" />,
  head: () => cedarPageMeta("about", undefined, "/about", "en"),
});
