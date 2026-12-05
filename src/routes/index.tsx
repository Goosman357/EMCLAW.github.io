import { createFileRoute } from "@tanstack/react-router";
import { Chambers } from "@/components/chambers";
import { DOCKET } from "@/docket/library.config";

export const Route = createFileRoute("/")({
  component: Chambers,
  head: () => ({
    meta: [
      { title: `${DOCKET.matter} · South Hialeah Law Group` },
      { name: "description", content: DOCKET.intro },
    ],
  }),
});
