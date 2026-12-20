import { createFileRoute } from "@tanstack/react-router";
import { EdgeView } from "@/components/desk/edge-view";
import { edgeSearch } from "@/data/edge";

export const Route = createFileRoute("/edge")({
  validateSearch: edgeSearch,
  component: EdgePage,
});

function EdgePage() {
  return (
    <main>
      <EdgeView />
    </main>
  );
}
