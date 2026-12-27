import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/live-desk")({
  server: {
    handlers: {
      GET: async () => {
        const { loadLiveDesk } = await import("@/lib/live-desk-load");
        const desk = await loadLiveDesk();
        return Response.json(desk, {
          headers: {
            "Cache-Control": "public, max-age=1, stale-while-revalidate=4",
            "Access-Control-Allow-Origin": "*",
          },
        });
      },
    },
  },
});
