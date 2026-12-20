import { createFileRoute } from "@tanstack/react-router";
import { Board } from "@/components/desk/board";
import { deskSearch } from "@/lib/desk-search";

export const Route = createFileRoute("/")({
  validateSearch: deskSearch,
  component: Home,
});

function Home() {
  return (
    <main>
      <Board />
    </main>
  );
}
