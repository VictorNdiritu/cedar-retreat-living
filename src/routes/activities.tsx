import { createFileRoute } from "@tanstack/react-router";

import { ActivitiesPage } from "@/components/pages/ActivitiesPage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/activities")({
  component: () => <ActivitiesPage lang="en" />,
  head: () => cedarPageMeta("activities", undefined, "/activities", "en"),
});
