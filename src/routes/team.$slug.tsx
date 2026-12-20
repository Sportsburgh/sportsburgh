import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { TeamView } from "@/components/desk/team-view";
import { getClub } from "@/data/clubs";

export const Route = createFileRoute("/team/$slug")({
  loader: ({ params }) => {
    const club = getClub(params.slug);
    if (!club) throw notFound();
    return { club };
  },
  component: TeamPage,
  notFoundComponent: Missing,
});

function TeamPage() {
  const { club } = Route.useLoaderData();
  return (
    <main>
      <TeamView club={club} />
    </main>
  );
}

function Missing() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-display text-3xl font-semibold tracking-tight">Club not on the board</h2>
      <Link to="/" className="mt-4 inline-flex h-11 items-center text-gold">
        Back to the board
      </Link>
    </main>
  );
}
