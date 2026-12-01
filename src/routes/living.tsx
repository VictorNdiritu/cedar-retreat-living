import { createFileRoute } from "@tanstack/react-router";

import { LivingOptionsPage } from "@/components/pages/LivingOptionsPage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/living")({
  component: () => <LivingOptionsPage lang="en" />,
  head: () => cedarPageMeta("living", undefined, "/living", "en"),
});
