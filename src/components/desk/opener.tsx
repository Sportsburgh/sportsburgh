import { Link } from "@tanstack/react-router";
import { clubs, type Club } from "@/data/clubs";
import { categories, nextSearch, type Category, type DeskSearch } from "@/lib/desk-search";
import { useLiveClub } from "./live";

const city = ["steelers", "penguins", "pirates", "panthers", "riverhounds"]
  .map((slug) => clubs.find((club) => club.slug === slug))
  .filter((club): club is Club => club != null);

export function Opener() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8">
      <div className="max-w-xl">
        <p className="text-sm font-semibold tracking-wide text-gold">The Point</p>
        <h1 className="mt-2 font-display text-4xl leading-none font-semibold tracking-tight">
          Where the rivers meet.
        </h1>
        <p className="mt-4 text-base text-muted">
          Steelers, Penguins, Pirates, Pitt, and the Riverhounds. Acrisure, PPG, PNC Park, the Pete, and F.N.B. Stadium on the South Side.
        </p>
        <Link
          to="/"
          search={nextSearch({ cat: "Football", mode: "Teams", team: "steelers" })}
          className="mt-6 inline-flex h-12 items-center rounded-control bg-gold px-5 text-sm font-semibold text-ink no-underline"
        >
          Enter the desk
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3">
        {city.map((club, index) => (
          <li key={club.slug} className={index === 0 ? "col-span-2" : undefined}>
            <ClubGate club={club} lead={index === 0} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ClubGate({ club, lead }: { club: Club; lead: boolean }) {
  const live = useLiveClub(club.slug);
  const record = live?.record || club.record;
  return (
    <Link
      to="/"
      search={gateSearch(club)}
      className="block overflow-hidden rounded-card border border-line bg-surface no-underline"
    >
      <img
        src={club.image}
        alt={club.imageAlt}
        className={lead ? "h-52 w-full object-cover" : "h-28 w-full object-cover"}
      />
      <div className="p-3">
        <p className="text-xs text-subtle">
          {club.league}
          <span> · </span>
          {club.venue}
        </p>
        <p className="mt-1 font-display text-xl leading-none font-semibold tracking-tight">{club.short}</p>
        <p className="mt-2 font-mono text-sm text-gold">{record}</p>
      </div>
    </Link>
  );
}

function gateSearch(club: Club): DeskSearch {
  const cat = (categories as readonly string[]).includes(club.sport) ? (club.sport as Category) : "College";
  return nextSearch({
    cat,
    mode: "Teams",
    school: cat === "College" ? club.slug : "all",
    team: club.slug,
  });
}
