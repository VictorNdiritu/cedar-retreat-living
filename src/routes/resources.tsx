import { createFileRoute } from "@tanstack/react-router";

import { ResourcesPage } from "@/components/pages/ResourcesPage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/resources")({
  component: () => <ResourcesPage lang="en" />,
  head: () => cedarPageMeta("resources", undefined, "/resources", "en"),
});
