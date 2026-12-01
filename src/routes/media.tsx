import { createFileRoute } from "@tanstack/react-router";

import { MediaPage } from "@/components/pages/MediaPage";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/media")({
  component: () => <MediaPage lang="en" />,
  head: () => cedarPageMeta("media", undefined, "/media", "en"),
});
