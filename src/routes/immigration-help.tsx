import { createFileRoute } from "@tanstack/react-router";

import { ImmigrationHelpPage } from "@/components/pages/ImmigrationHelpPage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/immigration-help")({
  component: () => <ImmigrationHelpPage lang="en" />,
  head: () => cedarPageMeta("immigrationHelp", undefined, "/immigration-help", "en"),
});
