import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Club, Group, Mark, Program } from "@/data/clubs";
import { rosterPlayers } from "@/data/rosters";
import { cn } from "@/lib/cn";
import { FormStrip, PinButton } from "./chrome";
import { InfoBoard } from "./info-board";
import { mergeLiveRoster, useLiveClub, useLiveDesk } from "./live";

const outcomeClass: Record<Mark, string> = {
  W: "text-win",
  L: "text-loss",
  T: "text-muted",
  O: "text-muted",
};

export function TeamView({ club }: { club: Club }) {
  const live = useLiveClub(club.slug);
  const desk = useLiveDesk();
  const roster = mergeLiveRoster(desk, rosterPlayers).filter((player) => player.slug === club.slug);
  const [groupId, setGroupId] = useState(club.groups[0]?.id ?? "");

  useEffect(() => {
    setGroupId(club.groups[0]?.id ?? "");
  }, [club.slug, club.groups]);

  const group = club.groups.find((item) => item.id === groupId) ?? club.groups[0];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
      <div className="flex items-center justify-between">
        <Link to="/" className="inline-flex h-11 items-center gap-2 text-sm text-muted">
          <ArrowLeft className="size-4" strokeWidth={1.75} />
          All clubs
        </Link>
        <PinButton slug={club.slug} name={club.short} />
      </div>

      <header>
        <div className="overflow-hidden rounded-card border border-line bg-ink">
          <img
            src={club.image}
            alt={club.imageAlt}
            className={cn(
              "w-full",
              club.imageFit === "contain" ? "h-52 object-contain p-6 sm:h-60" : "h-56 object-cover sm:h-72",
            )}
          />
        </div>
        <p className="mt-4 text-sm text-gold">
          {club.league} · {club.season} · {club.phase}
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">{club.name}</h2>
        <p className="mt-3 text-sm text-muted">Plays at</p>
        <p className="font-display text-2xl font-semibold tracking-tight">{club.venue}</p>
        <p className="mt-3 font-display text-3xl leading-none font-semibold tabular-nums text-gold">
          {live?.record ?? club.record}
        </p>
        {live?.line ? <p className="mt-2 text-sm text-gold">{live.state === "in" ? "Live" : "Feed"} · {live.line}</p> : null}
        {live?.aside ? <p className="mt-1 text-sm text-muted">{live.aside}</p> : null}
      </header>

      <div>
        <p className="text-base text-muted">{club.place}</p>
        <p className="mt-3 max-w-2xl text-base">{club.summary}</p>
        <p className="mt-3 text-sm text-subtle">{club.coach}</p>
        {club.form ? (
          <div className="mt-4">
            <FormStrip marks={club.form} />
          </div>
        ) : null}
      </div>

      {club.programs ? <ProgramList programs={club.programs} /> : null}

      {roster.length > 0 ? <ClubRoster players={roster} /> : null}

      {live?.line ? (
        <section className="rounded-card border border-line border-t-2 border-t-gold bg-surface p-4">
          <p className="text-sm text-gold">{live.state === "in" ? "Live" : live.state === "pre" ? "Next" : "Last"}</p>
          <p className="mt-1 font-display text-xl font-semibold">{live.line}</p>
        </section>
      ) : club.next ? (
        <section className="rounded-card border border-line border-t-2 border-t-gold bg-surface p-4">
          <p className="text-sm text-gold">Next</p>
          <p className="mt-1 font-display text-xl font-semibold">{club.next.when}</p>
          <p className="text-sm text-muted">{club.next.detail}</p>
        </section>
      ) : null}

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="tablist" aria-label={`${club.short} stat categories`}>
        {club.groups.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === group?.id}
            onClick={() => setGroupId(item.id)}
            className={cn(
              "h-11 shrink-0 rounded-full border px-4 text-sm font-medium",
              item.id === group?.id
                ? "border-gold bg-gold text-ink"
                : "border-line bg-surface text-muted",
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      {group ? <GroupPanel group={group} /> : null}

      <InfoBoard clubs={[club]} />
    </div>
  );
}

function ProgramList({ programs }: { programs: Program[] }) {
  return (
    <section>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-xl font-semibold tracking-tight">All teams</h3>
        <p className="font-mono text-xs tracking-wide text-subtle uppercase">{programs.length}</p>
      </div>
      <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
        {programs.map((program) => (
          <li key={program.sport} className="flex items-start justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="text-base">{program.sport}</p>
              <p className="text-sm text-muted">{program.note}</p>
            </div>
            <p className="shrink-0 font-mono text-sm tabular-nums text-gold">{program.record}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function GroupPanel({ group }: { group: Group }) {
  return (
    <section className="flex flex-col gap-4" role="tabpanel">
      <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
      {group.blurb ? <p className="max-w-2xl text-base text-muted">{group.blurb}</p> : null}

      {group.stats ? (
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {group.stats.map((stat) => (
            <li key={stat.label} className="rounded-card border border-line bg-surface p-4">
              <p className="text-sm text-subtle">{stat.label}</p>
              <p className="mt-2 font-display text-2xl font-semibold tabular-nums tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted">{stat.hint}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {group.players ? (
        <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
          {group.players.map((player) => (
            <li key={player.name} className="flex items-center justify-between gap-3 px-4 py-3">
              <div>
                <p className="text-base">{player.name}</p>
                <p className="text-sm text-muted">
                  {player.role} · {player.detail}
                </p>
              </div>
              <p className="text-right font-mono text-sm tabular-nums">{player.line}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {group.standings ? <StandingChart group={group} /> : null}

      {group.plays ? (
        <ol className="flex flex-col gap-0 overflow-hidden rounded-card border border-line bg-surface">
          {group.plays.map((play) => (
            <li key={`${play.mark}-${play.text}`} className="grid grid-cols-[4.25rem_1fr] gap-3 border-b border-line px-4 py-3 last:border-b-0">
              <span className="font-mono text-sm text-gold">{play.mark}</span>
              <p className={play.score ? "text-fg" : "text-muted"}>{play.text}</p>
            </li>
          ))}
        </ol>
      ) : null}

      {group.results ? (
        <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
          {group.results.map((result) => (
            <li key={`${result.date}-${result.opponent}`} className="flex items-center gap-3 px-4 py-3">
              <span className={cn("w-6 font-mono text-sm", outcomeClass[result.outcome])}>
                {result.outcome}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base">{result.opponent}</p>
                <p className="text-sm text-subtle">
                  {result.date}
                  {result.note ? ` · ${result.note}` : ""}
                </p>
              </div>
              <p className="font-mono text-sm tabular-nums">{result.score}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {group.schedule ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {group.schedule.map((item) => (
            <li key={item.when} className="rounded-card border border-line bg-surface px-4 py-3">
              <p className="font-mono text-sm text-gold">{item.when}</p>
              <p className="text-base">{item.detail}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function StandingChart({ group }: { group: Group }) {
  const rows = group.standings ?? [];
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <p className="mb-3 text-sm text-subtle">{group.standingsHint}</p>
      <div className="h-64">
        {ready ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} layout="vertical" margin={{ left: 8, right: 8 }}>
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="team"
                width={104}
                tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "var(--color-surface-2)" }}
                contentStyle={{
                  background: "var(--color-surface-2)",
                  border: "1px solid var(--color-line)",
                  borderRadius: 8,
                  color: "var(--color-fg)",
                  fontSize: 13,
                }}
                formatter={(value, _name, item) => {
                  const line = (item?.payload as { line?: string } | undefined)?.line;
                  return [line ?? value, group.standingsHint ?? "Standing"];
                }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={14}>
                {rows.map((row) => (
                  <Cell key={row.team} fill={row.us ? "var(--color-gold)" : "var(--color-subtle)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : null}
      </div>
      <ul className="mt-2 divide-y divide-line">
        {rows.map((row) => (
          <li
            key={row.team}
            className={cn("flex items-center justify-between py-2 text-sm", row.us ? "text-fg" : "text-muted")}
          >
            <span>{row.team}</span>
            <span className="font-mono tabular-nums">{row.line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ClubRoster({ players }: { players: typeof rosterPlayers }) {
  const units = [...new Set(players.map((player) => player.unit))]
    .map((unit) => ({
      unit,
      players: players
        .filter((player) => player.unit === unit)
        .sort((a, b) => {
          if (a.value == null && b.value == null) return a.name.localeCompare(b.name);
          if (a.value == null) return 1;
          if (b.value == null) return -1;
          return b.value - a.value;
        }),
    }))
    .filter((unit) => unit.players.length > 0);

  return (
    <details className="rounded-card border border-line bg-surface">
      <summary className="flex h-12 cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold text-gold [&::-webkit-details-marker]:hidden">
        Roster
        <span className="font-mono text-xs font-normal text-muted">{players.length}</span>
      </summary>
      <div className="flex flex-col gap-4 px-4 pb-4">
        {units.map((unit) => (
          <div key={unit.unit}>
            <p className="text-sm text-gold">{unit.unit}</p>
            <ul className="mt-2 divide-y divide-line overflow-hidden rounded-card border border-line">
              {unit.players.map((player) => (
                <li key={player.id} className="flex items-baseline justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-base">{player.name}</p>
                    <p className="text-sm text-subtle">
                      {player.pos}
                      {player.detail !== "No counting stat on this feed" ? ` · ${player.detail}` : ""}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-sm tabular-nums text-gold">{player.line}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
