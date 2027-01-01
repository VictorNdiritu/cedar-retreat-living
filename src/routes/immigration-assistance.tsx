import { createFileRoute } from "@tanstack/react-router";

import { ImmigrationAssistancePage } from "@/components/pages/ImmigrationAssistancePage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/immigration-assistance")({
  component: () => <ImmigrationAssistancePage lang="en" />,
  head: () =>
    cedarPageMeta("immigration", undefined, "/immigration-assistance", "en"),
});
