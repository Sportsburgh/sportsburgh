import { getRouteApi, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { clubs, clubPlayers, type Club, type PlayerLine } from "@/data/clubs";
import { rosterPlayers } from "@/data/rosters";
import { EDGE_BLURB, EDGE_PRICE } from "@/data/edge";
import { categories, nextSearch, type Category, type DeskSearch } from "@/lib/desk-search";
import { cn } from "@/lib/cn";
import { mergeLiveRoster, useLiveClub, useLiveDesk } from "./live";
import { FormStrip, PinButton, useHydratedPins } from "./chrome";
import { InfoBoard } from "./info-board";
import { PulseChart } from "./pulse";

const homeRoute = getRouteApi("/");

type PlayerHit = { club: Club; groupId: string; groupTitle: string; player: PlayerLine };

type Selection =
  | { kind: "team"; slug: string }
  | { kind: "player"; slug: string; groupId: string; name: string }
  | { kind: "program"; slug: string; sport: string };

const roster: PlayerHit[] = clubs.flatMap((club) =>
  clubPlayers(club).map(({ group, player }) => ({
    club,
    groupId: group.id,
    groupTitle: group.title,
    player,
  })),
);

export function Board() {
  const search = homeRoute.useSearch();
  const category = search.cat ?? "Football";
  const school = category === "College" ? (search.school ?? "all") : "all";
  const mode = search.mode ?? "Teams";
  const pins = useHydratedPins();
  const desk = useLiveDesk();
  const liveRoster = useMemo(() => mergeLiveRoster(desk, rosterPlayers), [desk]);

  const colleges = useMemo(() => clubs.filter((club) => club.sport === "College"), []);

  const inCategory = useMemo(() => {
    if (category === "College") {
      return school === "all" ? colleges : colleges.filter((club) => club.slug === school);
    }
    return clubs.filter((club) => club.sport === category);
  }, [category, colleges, school]);

  const playersHere = useMemo(() => {
    const slugs = new Set(inCategory.map((club) => club.slug));
    const bundled = liveRoster.filter((player) => slugs.has(player.slug));
    if (bundled.length > 0) {
      return bundled
        .map((player) => {
          const club = clubs.find((item) => item.slug === player.slug);
          if (!club) return null;
          return {
            club,
            groupId: `roster-${player.id}`,
            groupTitle: player.unit,
            player: {
              name: player.name,
              role: player.pos,
              line: player.line,
              detail: player.detail,
            },
            value: player.value,
          };
        })
        .filter((hit): hit is PlayerHit & { value: number | null } => hit != null)
        .sort((a, b) => {
          const unitA = UNIT_ORDER.indexOf(a.groupTitle);
          const unitB = UNIT_ORDER.indexOf(b.groupTitle);
          if (unitA !== unitB) return (unitA === -1 ? 80 : unitA) - (unitB === -1 ? 80 : unitB);
          if (a.value == null && b.value == null) return a.player.name.localeCompare(b.player.name);
          if (a.value == null) return 1;
          if (b.value == null) return -1;
          return b.value - a.value;
        });
    }
    return roster.filter((hit) => slugs.has(hit.club.slug)).sort(comparePlayers);
  }, [inCategory, liveRoster]);

  const selection: Selection = search.player && search.team && search.group
    ? { kind: "player", slug: search.team, groupId: search.group, name: search.player }
    : search.sport && search.team
      ? { kind: "program", slug: search.team, sport: search.sport }
      : { kind: "team", slug: search.team ?? "" };

  const active = resolveSelection(selection, inCategory, playersHere);

  const schoolClub =
    category === "College" && school !== "all" ? colleges.find((club) => club.slug === school) : undefined;
  const showPrograms = mode === "Teams" && Boolean(schoolClub?.programs?.length);
  const hideTeamList = mode === "Teams" && category === "College" && school === "all";
  const showDesk = hideTeamList;
  const heading = category === "College" && schoolClub ? schoolClub.short : category;

  const base = { cat: category, school };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Main categories">
        {categories.map((item) => (
          <Chip
            key={item}
            pressed={category === item}
            search={nextSearch({ cat: item, team: clubs.find((club) => club.sport === item)?.slug })}
          >
            {item}
          </Chip>
        ))}
      </div>

      {category === "College" ? (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Colleges">
          <Chip pressed={school === "all"} tone="line" search={nextSearch({ cat: "College", school: "all" })}>
            All colleges
          </Chip>
          {colleges.map((club) => (
            <Chip
              key={club.slug}
              pressed={school === club.slug}
              tone="line"
              search={nextSearch({ cat: "College", school: club.slug, team: club.slug })}
            >
              {club.short}
            </Chip>
          ))}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select a team or a player">
        <Chip
          pressed={mode === "Teams"}
          search={nextSearch({ ...base, mode: "Teams", team: active?.slug })}
        >
          Teams
        </Chip>
        <Chip pressed={mode === "Players"} search={playerSearch(base, playersHere[0])}>
          Players
        </Chip>
      </div>

      {mode === "Players" ? (
        playersHere.length === 0 ? (
          <p className="text-sm text-muted">No player lines posted on this desk.</p>
        ) : (
          <details className="rounded-card border border-line bg-surface">
            <summary className="flex h-12 cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold text-gold [&::-webkit-details-marker]:hidden">
              Roster
              <span className="font-mono text-xs font-normal text-muted">{playersHere.length}</span>
            </summary>
            <div className="flex flex-col gap-4 px-4 pb-4">
              {playerUnits(playersHere).map((unit) => (
                <div key={unit.title}>
                  <p className="mb-2 text-sm text-gold">{unit.title}</p>
                  <div className="flex flex-wrap gap-2" role="listbox" aria-label={unit.title}>
                    {unit.hits.map((hit) => (
                      <Chip
                        key={`${hit.club.slug}-${hit.groupId}-${hit.player.name}`}
                        pressed={
                          active?.kind === "player" &&
                          active.slug === hit.club.slug &&
                          active.name === hit.player.name &&
                          active.groupId === hit.groupId
                        }
                        tone="line"
                        search={playerSearch(base, hit)}
                      >
                        {chipLabel(hit)}
                      </Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </details>
        )
      ) : showPrograms && schoolClub ? (
        <div className="flex flex-wrap gap-2" role="listbox" aria-label={`${schoolClub.short} teams`}>
          <Chip
            pressed={active?.kind === "team" && active.slug === schoolClub.slug}
            tone="line"
            search={nextSearch({ cat: "College", school: schoolClub.slug, team: schoolClub.slug })}
          >
            {schoolClub.short}
          </Chip>
          {schoolClub.programs?.map((item) => (
            <Chip
              key={item.sport}
              pressed={active?.kind === "program" && active.slug === schoolClub.slug && active.sport === item.sport}
              tone="line"
              search={nextSearch({
                cat: "College",
                school: schoolClub.slug,
                team: schoolClub.slug,
                sport: item.sport,
              })}
            >
              {item.sport}
            </Chip>
          ))}
        </div>
      ) : hideTeamList ? null : (
        <div className="flex flex-wrap gap-2" role="listbox" aria-label="Teams">
          {inCategory.map((club) => (
            <Chip
              key={club.slug}
              pressed={
                (active?.kind === "team" || active?.kind === "program") && active.slug === club.slug
              }
              tone="line"
              search={nextSearch({ ...base, mode: "Teams", team: club.slug })}
            >
              {club.short}
            </Chip>
          ))}
        </div>
      )}

      {showDesk ? <CollegeDesk count={colleges.length} /> : <Spotlight selection={active} playersHere={playersHere} />}

      <section>
        <h2 className="mb-3 font-display text-xl tracking-tight">{heading}</h2>
        {inCategory.length === 0 ? (
          <p className="rounded-card border border-line bg-surface px-4 py-8 text-center text-muted">
            No club or player matches that.
          </p>
        ) : (
          <div className="grid gap-3 lg:grid-cols-2">
            {inCategory.map((club) => (
              <ClubCard
                key={club.slug}
                club={club}
                pinned={pins.includes(club.slug)}
                selected={
                  !showDesk && active != null && active.kind !== "player" && active.slug === club.slug
                }
              />
            ))}
          </div>
        )}
      </section>

      {category !== "College" ? <PulseChart /> : null}

      <InfoBoard clubs={inCategory} />

      <Link
        to="/edge"
        search={{ sheet: "Markets" }}
        className="flex items-center justify-between gap-3 rounded-card border border-line border-t-2 border-t-gold bg-surface px-4 py-3"
      >
        <span className="min-w-0">
          <span className="text-sm text-gold">Ticket · {EDGE_PRICE}/mo</span>
          <span className="mt-1 block text-base text-fg">{EDGE_BLURB}</span>
        </span>
        <span className="shrink-0 text-sm font-semibold text-gold">Open</span>
      </Link>

      <p className="text-sm text-subtle">
        Records, the next game, and the Steelers roster refresh from the live feed while this page is open. A stat line stays on the last published board when the feed does not include it. Pins stay on this device.
      </p>
    </div>
  );
}

const UNIT_ORDER = [
  "Quarterbacks",
  "Running backs",
  "Wide receivers",
  "Tight ends",
  "Offensive line",
  "Defensive line",
  "Linebackers",
  "Defensive backs",
  "Special teams",
  "Centers",
  "Wings",
  "Defense",
  "Goalies",
  "Pitchers",
  "Catchers",
  "Infielders",
  "Outfielders",
  "Designated hitters",
  "Guards",
  "Forwards",
  "Goalkeepers",
  "Defenders",
  "Midfielders",
  "Injured reserve",
];

function playerUnits(hits: PlayerHit[]) {
  const grouped = new Map<string, PlayerHit[]>();
  for (const hit of hits) {
    const title = hit.groupId.startsWith("roster-") ? hit.groupTitle : "Players";
    grouped.set(title, [...(grouped.get(title) ?? []), hit]);
  }
  return [...grouped.entries()]
    .sort((a, b) => {
      const ai = UNIT_ORDER.indexOf(a[0]);
      const bi = UNIT_ORDER.indexOf(b[0]);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    })
    .map(([title, unitHits]) => ({ title, hits: unitHits }));
}

function chipLabel(hit: PlayerHit) {
  if (hit.player.line === hit.player.role) return `${hit.player.name} · ${hit.player.role}`;
  return `${hit.player.name} · ${hit.player.role} · ${hit.player.line}`;
}

function comparePlayers(a: PlayerHit, b: PlayerHit) {
  const [groupA, valueA] = playerRank(a.player.line);
  const [groupB, valueB] = playerRank(b.player.line);
  if (groupA !== groupB) return groupA - groupB;
  if (valueA !== valueB) return valueB - valueA;
  return a.player.name.localeCompare(b.player.name);
}

function playerRank(line: string): [number, number] {
  const text = line.replace(/,/g, "");
  const num = (pattern: RegExp) => {
    const match = text.match(pattern);
    return match ? Number(match[1]) : null;
  };
  const era = num(/([\d.]+)\s*ERA/i);
  if (era != null) return [7, -era];
  const saves = num(/([\d.]+)\s*SV%/i);
  if (saves != null) return [6, saves];
  if (/^\.\d+$/.test(text.trim())) return [5, Number(text)];
  const yards = num(/([\d.]+)\s*yds/i);
  if (yards != null) return [0, yards];
  const perGame = num(/([\d.]+)\s*ppg/i);
  if (perGame != null) return [2, perGame];
  const points = num(/([\d.]+)\s*pts/i);
  if (points != null) return [1, points];
  const goals = num(/([\d.]+)\s*goals/i);
  if (goals != null) return [3, goals];
  const homers = num(/([\d.]+)\s*HR/i);
  if (homers != null) return [3, homers];
  const assists = num(/([\d.]+)\s*assists/i);
  if (assists != null) return [4, assists];
  const any = num(/([\d.]+)/);
  if (any != null) return [8, any];
  return [9, 0];
}

function playerSearch(base: { cat: Category; school: string }, hit?: PlayerHit): DeskSearch {
  if (!hit) return nextSearch({ ...base, mode: "Players" });
  return nextSearch({
    ...base,
    mode: "Players",
    team: hit.club.slug,
    group: hit.groupId,
    player: hit.player.name,
  });
}

function Chip({
  pressed,
  search,
  tone = "fill",
  children,
}: {
  pressed: boolean;
  search: DeskSearch;
  tone?: "fill" | "line";
  children: string;
}) {
  return (
    <Link
      to="/"
      search={search}
      resetScroll={false}
      aria-current={pressed ? "page" : undefined}
      className={cn(
        "inline-flex h-11 items-center rounded-full border px-4 text-sm no-underline",
        pressed
          ? tone === "line"
            ? "border-gold bg-surface-2 text-gold"
            : "border-gold bg-gold font-medium text-ink"
          : "border-line bg-surface text-muted",
      )}
    >
      {children}
    </Link>
  );
}

function CollegeDesk({ count }: { count: number }) {
  return (
    <section className="rounded-card border border-line border-t-2 border-t-gold bg-surface p-4">
      <p className="text-sm text-gold">College · Greater Pittsburgh</p>
      <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">All colleges</h2>
      <p className="mt-2 font-display text-4xl leading-none font-semibold tabular-nums text-gold">{count}</p>
      <p className="mt-3 text-base text-muted">Schools on the desk. Pick one, then a team or a player.</p>
    </section>
  );
}

function Spotlight({
  selection,
  playersHere,
}: {
  selection: Selection | null;
  playersHere: PlayerHit[];
}) {
  const live = useLiveClub(selection?.slug ?? "");
  if (!selection) {
    return (
      <p className="rounded-card border border-line bg-surface px-4 py-8 text-center text-muted">
        Pick a team or a player.
      </p>
    );
  }

  if (selection.kind === "player") {
    const hit =
      playersHere.find(
        (item) =>
          item.club.slug === selection.slug &&
          item.groupId === selection.groupId &&
          item.player.name === selection.name,
      ) ??
      roster.find(
        (item) =>
          item.club.slug === selection.slug &&
          item.groupId === selection.groupId &&
          item.player.name === selection.name,
      );
    if (!hit) return null;
    return (
      <section className="rounded-card border border-line border-t-2 border-t-gold bg-surface p-4">
        <p className="text-sm text-gold">
          {hit.club.short} · {hit.groupTitle}
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">{hit.player.name}</h2>
        <p className="mt-2 font-display text-4xl leading-none font-semibold tabular-nums text-gold">
          {hit.player.line}
        </p>
        <p className="mt-3 text-base text-muted">
          {hit.player.role} · {hit.player.detail}
        </p>
        <Link
          to="/team/$slug"
          params={{ slug: hit.club.slug }}
          className="mt-4 inline-flex h-11 items-center rounded-control bg-gold px-4 text-sm font-semibold text-ink"
        >
          {hit.club.short} desk
        </Link>
      </section>
    );
  }

  const club = clubs.find((item) => item.slug === selection.slug);
  if (!club) return null;
  const program =
    selection.kind === "program" ? club.programs?.find((item) => item.sport === selection.sport) : undefined;
  const stats = (
    program
      ? (club.groups.find((group) => group.title === program.sport)?.stats ?? []).filter(
          (stat) => stat.label !== "Record",
        )
      : club.groups.flatMap((group) => group.stats ?? [])
  ).slice(0, 4);

  return (
    <section className="rounded-card border border-line border-t-2 border-t-gold bg-surface p-4">
      <p className="text-sm text-gold">{program ? club.short : `${club.league} · ${club.phase}`}</p>
      <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">
        {program ? program.sport : club.short}
      </h2>
      <p className="mt-2 font-display text-4xl leading-none font-semibold tabular-nums text-gold">
        {program ? program.record : (live?.record ?? club.record)}
      </p>
      <p className="mt-3 text-base text-pretty text-muted">
        {program ? program.note : live?.line || club.place}
      </p>
      {club.form && !program ? (
        <div className="mt-3">
          <FormStrip marks={club.form} />
        </div>
      ) : null}
      {stats.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {stats.map((stat) => (
            <li key={stat.label} className="rounded-control border border-line px-3 py-2">
              <p className="text-xs text-subtle">{stat.label}</p>
              <p className="font-display text-xl font-semibold tabular-nums">{stat.value}</p>
            </li>
          ))}
        </ul>
      ) : null}
      <Link
        to="/team/$slug"
        params={{ slug: club.slug }}
        className="mt-4 inline-flex h-11 items-center rounded-control bg-gold px-4 text-sm font-semibold text-ink"
      >
        The call
      </Link>
    </section>
  );
}

function resolveSelection(selection: Selection, teams: Club[], players: PlayerHit[]): Selection | null {
  if (selection.kind === "player") {
    const hit = players.find(
      (item) =>
        item.club.slug === selection.slug &&
        item.groupId === selection.groupId &&
        item.player.name === selection.name,
    );
    if (hit) return selection;
    const fallback = players[0];
    return fallback
      ? { kind: "player", slug: fallback.club.slug, groupId: fallback.groupId, name: fallback.player.name }
      : null;
  }
  if (selection.kind === "program") {
    if (!selection.sport) {
      if (teams.some((club) => club.slug === selection.slug)) return { kind: "team", slug: selection.slug };
    } else {
      const club = teams.find((item) => item.slug === selection.slug);
      if (club?.programs?.some((item) => item.sport === selection.sport)) return selection;
    }
  }
  if (selection.kind === "team" && teams.some((club) => club.slug === selection.slug)) return selection;
  const first = teams[0];
  return first ? { kind: "team", slug: first.slug } : null;
}

function ClubCard({ club, pinned, selected }: { club: Club; pinned: boolean; selected: boolean }) {
  const live = useLiveClub(club.slug);
  return (
    <article
      className={cn(
        "overflow-hidden rounded-card border border-t-2 border-t-gold bg-surface",
        selected ? "border-gold" : "border-line",
      )}
    >
      <img
        src={club.image}
        alt={club.imageAlt}
        className={cn(
          "w-full bg-ink",
          club.imageFit === "contain" ? "h-40 object-contain p-3" : "h-40 object-cover",
        )}
      />
      <div className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <Link to="/team/$slug" params={{ slug: club.slug }} className="min-w-0 flex-1">
          <p className="text-sm text-muted">
            {club.league}
            <span className="text-subtle"> · </span>
            {club.phase}
            {pinned ? <span className="text-gold"> · Pinned</span> : null}
          </p>
          <h2 className="mt-1 font-display text-2xl tracking-tight">{club.short}</h2>
          <p className="mt-1 text-sm text-fg">{club.venue}</p>
          <p className="mt-2 font-display text-3xl leading-none font-semibold tabular-nums tracking-tight text-gold">
            {live?.record ?? club.record}
          </p>
          <p className="mt-2 text-sm text-muted">{live?.line || club.place}</p>
          {club.programs ? (
            <p className="mt-3 text-sm text-muted">{club.programs.length} teams on the desk</p>
          ) : (
          <ul className="mt-3 flex flex-wrap gap-2">
            {club.groups.map((group) => (
              <li
                key={group.id}
                className="rounded-full border border-line px-3 py-1 text-sm text-muted"
              >
                {group.title}
              </li>
            ))}
          </ul>
          )}
        </Link>
        <PinButton slug={club.slug} name={club.short} />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {club.form ? <FormStrip marks={club.form} /> : <span />}
        <Link
          to="/team/$slug"
          params={{ slug: club.slug }}
          className="inline-flex h-11 items-center rounded-control bg-gold px-4 text-sm font-semibold text-ink"
        >
          The call
        </Link>
      </div>
      </div>
    </article>
  );
}
