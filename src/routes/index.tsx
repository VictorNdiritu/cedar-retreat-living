import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/HomePage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/")({
  component: () => <HomePage lang="en" />,
  head: () => cedarPageMeta("home", undefined, "/", "en"),
});
