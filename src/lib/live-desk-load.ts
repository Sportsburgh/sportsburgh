import { createUrlCache, LIVE_TTL_MS, SLOW_TTL_MS } from "./live-cache";

export type LiveState = "pre" | "in" | "post" | "off";

export type LiveClub = {
  slug: string;
  record: string | null;
  line: string | null;
  state: LiveState;
  aside: string | null;
  rate: number | null;
};

export type LiveRosterPlayer = {
  id: string;
  name: string;
  pos: string;
  unit: string;
  line: string;
  detail: string;
  value: number | null;
};

export type LiveDesk = {
  at: string;
  clubs: LiveClub[];
  players: LiveRosterPlayer[];
  stale: boolean;
  error: string | null;
};

type Feed = {
  slug: string;
  sport: string;
  league: string;
  team: string;
  hockey?: boolean;
  aside?: { sport: string; league: string; team: string; label: string };
};

const FEEDS: Feed[] = [
  { slug: "steelers", sport: "football", league: "nfl", team: "pit" },
  { slug: "penguins", sport: "hockey", league: "nhl", team: "pit", hockey: true },
  {
    slug: "panthers",
    sport: "football",
    league: "college-football",
    team: "pitt",
    aside: {
      sport: "basketball",
      league: "mens-college-basketball",
      team: "221",
      label: "Men’s basketball",
    },
  },
  { slug: "duquesne", sport: "basketball", league: "mens-college-basketball", team: "duquesne" },
  { slug: "slippery-rock", sport: "football", league: "college-football", team: "sru" },
  { slug: "geneva", sport: "football", league: "college-football", team: "geneva" },
  { slug: "washjeff", sport: "football", league: "college-football", team: "washjeff" },
  { slug: "seton-hill", sport: "football", league: "college-football", team: "seton-hill" },
  { slug: "pirates", sport: "baseball", league: "mlb", team: "pit" },
  { slug: "riverhounds", sport: "soccer", league: "usa.usl.1", team: "17827" },
];

const urlCache = createUrlCache();
let cached: { at: number; desk: LiveDesk } | null = null;
let inflight: Promise<LiveDesk> | null = null;
let loadStale = false;

export async function loadLiveDesk(): Promise<LiveDesk> {
  if (cached && Date.now() - cached.at < LIVE_TTL_MS && !cached.desk.stale) return cached.desk;
  if (inflight) return inflight;
  inflight = assembleDesk().finally(() => {
    inflight = null;
  });
  return inflight;
}

async function assembleDesk(): Promise<LiveDesk> {
  loadStale = false;
  const previous = cached?.desk;
  const [clubs, players] = await Promise.all([
    Promise.all(FEEDS.map((feed) => loadClub(feed, previous))),
    loadSteelersRoster(previous?.players ?? []),
  ]);
  const nextClubs = clubs.filter((club): club is LiveClub => club != null);
  const desk: LiveDesk = {
    at: new Date().toISOString(),
    clubs: nextClubs,
    players,
    stale: loadStale || nextClubs.length === 0,
    error: loadStale || nextClubs.length === 0 ? "Feed delayed" : null,
  };
  if (nextClubs.length > 0) {
    cached = { at: Date.now(), desk };
    return desk;
  }
  if (previous) {
    const staleDesk = { ...previous, stale: true, error: "Feed delayed" };
    cached = { at: cached?.at ?? Date.now(), desk: staleDesk };
    return staleDesk;
  }
  return desk;
}

async function loadClub(feed: Feed, previous?: LiveDesk): Promise<LiveClub | null> {
  try {
    const [team, schedule, asideTeam] = await Promise.all([
      getJson(teamUrl(feed), SLOW_TTL_MS),
      getJson(scheduleUrl(feed), LIVE_TTL_MS),
      feed.aside ? getJson(teamUrl(feed.aside), SLOW_TTL_MS).catch(() => null) : Promise.resolve(null),
    ]);
    const node = teamNode(team);
    const record = recordOf(node, feed.hockey === true);
    const focus = pickEvent(schedule);
    const asideRecord = feed.aside ? recordOf(teamNode(asideTeam), false) : null;
    return {
      slug: feed.slug,
      record: record?.text ?? null,
      line: focus?.line ?? null,
      state: focus?.state ?? "off",
      aside: asideRecord ? `${feed.aside?.label} ${asideRecord.text}` : null,
      rate: record?.rate ?? null,
    };
  } catch {
    loadStale = true;
    return previous?.clubs.find((club) => club.slug === feed.slug) ?? null;
  }
}

function teamUrl(feed: { sport: string; league: string; team: string }) {
  return `https://site.api.espn.com/apis/site/v2/sports/${feed.sport}/${feed.league}/teams/${feed.team}`;
}

function scheduleUrl(feed: Feed) {
  return `${teamUrl(feed)}/schedule`;
}

async function getJson(url: string, ttlMs: number) {
  const hit = await urlCache.get(url, ttlMs, () => fetchJson(url));
  if (hit.stale) loadStale = true;
  return hit.value;
}

async function fetchJson(url: string) {
  const native = await nativeJson(url);
  if (native !== undefined) return native;
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) {
    const error = new Error(String(response.status)) as Error & { status: number };
    error.status = response.status;
    throw error;
  }
  return response.json() as Promise<unknown>;
}

async function nativeJson(url: string): Promise<unknown | undefined> {
  if (typeof window === "undefined") return undefined;
  try {
    const { Capacitor, CapacitorHttp } = await import("@capacitor/core");
    if (!Capacitor.isNativePlatform()) return undefined;
    const response = await CapacitorHttp.get({
      url,
      connectTimeout: 8000,
      readTimeout: 8000,
    });
    if (response.status < 200 || response.status >= 300) {
      const error = new Error(String(response.status)) as Error & { status: number };
      error.status = response.status;
      throw error;
    }
    return typeof response.data === "string" ? JSON.parse(response.data) : response.data;
  } catch (error) {
    if (error instanceof Error && /^\d+$/.test(error.message)) throw error;
    return undefined;
  }
}

function teamNode(data: unknown) {
  const root = asRecord(data);
  if (asRecord(root.team)) return root.team;
  const sports = asArray(root.sports)[0];
  const league = asArray(asRecord(sports).leagues)[0];
  const team = asArray(asRecord(league).teams)[0];
  return asRecord(team).team;
}

function recordOf(node: unknown, hockey: boolean): { text: string; rate: number | null } | null {
  const items = asArray(asRecord(asRecord(node).record).items);
  const total = items.map(asRecord).find((item) => item.type === "total") ?? asRecord(items[0]);
  const stats = Object.fromEntries(
    asArray(total.stats)
      .map(asRecord)
      .map((stat) => [String(stat.name), Number(stat.value)]),
  );
  const wins = finite(stats.wins);
  const losses = finite(stats.losses);
  const ot = finite(stats.otLosses) ?? finite(stats.OTLosses);
  const ties = finite(stats.ties);
  const points = finite(stats.points);
  const played = finite(stats.gamesPlayed);
  let text: string | null = null;
  if (wins != null && losses != null && ot) text = `${wins}–${losses}–${ot}`;
  else if (wins != null && losses != null && ties) text = `${wins}–${losses}–${ties}`;
  else if (wins != null && losses != null) text = `${wins}–${losses}`;
  else if (typeof total.summary === "string") text = total.summary.replaceAll("-", "–");
  if (!text) return null;
  const games = played ?? (wins != null && losses != null ? wins + losses + (ot ?? 0) + (ties ?? 0) : null);
  let rate: number | null = null;
  if (hockey && points != null && games) rate = Math.round((points / (games * 2)) * 1000) / 10;
  else if (wins != null && games) rate = Math.round((wins / games) * 1000) / 10;
  return { text, rate };
}

function pickEvent(data: unknown): { state: LiveState; line: string } | null {
  const events = asArray(asRecord(data).events).map(asRecord);
  const parsed = events
    .map((event) => {
      const comp = asRecord(asArray(event.competitions)[0]);
      const status = asRecord(asRecord(comp.status).type);
      const state = status.state === "in" || status.state === "post" || status.state === "pre" ? status.state : "pre";
      const detail = typeof status.shortDetail === "string" ? status.shortDetail : "";
      const sides = asArray(comp.competitors).map(asRecord);
      const away = sides.find((side) => side.homeAway === "away");
      const home = sides.find((side) => side.homeAway === "home");
      const scoreLine = `${label(away)} ${points(away)} at ${label(home)} ${points(home)}`.replace(/\s+/g, " ").trim();
      const line =
        state === "pre"
          ? [detail, `${label(away)} at ${label(home)}`].filter(Boolean).join(" · ")
          : `${state === "in" ? detail || "Live" : "Final"} · ${scoreLine}`;
      return { state: state as LiveState, line, date: typeof event.date === "string" ? event.date : "" };
    })
    .filter((event) => event.line.length > 0);
  const upcoming = parsed
    .filter((event) => event.state === "pre")
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  return (
    parsed.find((event) => event.state === "in") ??
    upcoming ??
    [...parsed].reverse().find((event) => event.state === "post") ??
    null
  );
}

function label(side: Record<string, unknown> | undefined) {
  const team = asRecord(side?.team);
  return String(team.abbreviation || team.shortDisplayName || "TBD");
}

function points(side: Record<string, unknown> | undefined) {
  const score = side?.score;
  if (score && typeof score === "object") {
    const value = asRecord(score).displayValue;
    return value == null ? "" : String(value);
  }
  return score == null ? "" : String(score);
}

function finite(value: number | undefined) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

const ROSTER_GROUPS = new Set(["offense", "defense", "specialTeam", "injuredReserveOrOut"]);

const POSITION_UNITS: Record<string, string> = {
  QB: "Quarterbacks",
  RB: "Running backs",
  FB: "Running backs",
  WR: "Wide receivers",
  TE: "Tight ends",
  OT: "Offensive line",
  G: "Offensive line",
  C: "Offensive line",
  DE: "Defensive line",
  DT: "Defensive line",
  LB: "Linebackers",
  CB: "Defensive backs",
  S: "Defensive backs",
  PK: "Special teams",
  P: "Special teams",
  LS: "Special teams",
};

async function loadSteelersRoster(previous: LiveRosterPlayer[]): Promise<LiveRosterPlayer[]> {
  try {
    const [roster, leaders] = await Promise.all([
      getJson("https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams/pit/roster", SLOW_TTL_MS),
      getJson(
        "https://sports.core.api.espn.com/v2/sports/football/leagues/nfl/seasons/2026/types/2/teams/23/leaders",
        SLOW_TTL_MS,
      ),
    ]);
    const lines = leaderLines(leaders);
    const players: LiveRosterPlayer[] = [];
    for (const group of asArray(asRecord(roster).athletes).map(asRecord)) {
      const groupName = String(group.position ?? "");
      if (!ROSTER_GROUPS.has(groupName)) continue;
      for (const athlete of asArray(group.items).map(asRecord)) {
        const id = String(athlete.id ?? "");
        const name = typeof athlete.displayName === "string" ? athlete.displayName : "";
        const pos = String(asRecord(athlete.position).abbreviation ?? "");
        if (!id || !name || !pos) continue;
        const stat = lines.get(id);
        const headline = headlineFor(pos, stat);
        const reserve = groupName === "injuredReserveOrOut";
        players.push({
          id,
          name,
          pos,
          unit: reserve ? "Injured reserve" : (POSITION_UNITS[pos] ?? pos),
          line: headline.line,
          detail: headline.detail,
          value: headline.value,
        });
      }
    }
    return players.length > 0 ? players : previous;
  } catch {
    loadStale = previous.length === 0 ? loadStale : true;
    return previous;
  }
}

type LeaderLine = {
  pass?: string;
  passValue?: number;
  rush?: string;
  rushValue?: number;
  rec?: string;
  recValue?: number;
  tackles?: string;
  tackleValue?: number;
  sacks?: string;
  sackValue?: number;
};

function leaderLines(data: unknown) {
  const lines = new Map<string, LeaderLine>();
  const take = (id: string) => {
    const current = lines.get(id) ?? {};
    lines.set(id, current);
    return current;
  };
  for (const category of asArray(asRecord(data).categories).map(asRecord)) {
    const name = String(category.name ?? "");
    for (const leader of asArray(category.leaders).map(asRecord)) {
      const id = athleteId(leader.athlete);
      if (!id) continue;
      const row = take(id);
      const display = typeof leader.displayValue === "string" ? leader.displayValue : "";
      const value = typeof leader.value === "number" ? leader.value : null;
      if (name === "passingYards" && value != null) {
        row.pass = display || String(value);
        row.passValue = value;
      } else if (name === "rushingYards" && value != null) {
        row.rush = display || String(value);
        row.rushValue = value;
      } else if (name === "receivingYards" && value != null) {
        row.rec = display || String(value);
        row.recValue = value;
      } else if (name === "totalTackles" && value != null) {
        row.tackles = display || String(value);
        row.tackleValue = value;
      } else if (name === "sacks" && value != null) {
        row.sacks = display || String(value);
        row.sackValue = value;
      }
    }
  }
  return lines;
}

function athleteId(athlete: unknown) {
  const ref = asRecord(athlete).$ref;
  const match = typeof ref === "string" ? ref.match(/\/athletes\/(\d+)/) : null;
  return match?.[1] ?? null;
}

function headlineFor(pos: string, stat: LeaderLine | undefined) {
  if (pos === "QB" && stat?.passValue != null) {
    return { line: `${stat.pass} yds`, detail: "Passing yards", value: stat.passValue };
  }
  if ((pos === "RB" || pos === "FB") && stat?.rushValue != null) {
    return { line: `${stat.rush} yds`, detail: "Rushing yards", value: stat.rushValue };
  }
  if ((pos === "WR" || pos === "TE") && stat?.recValue != null) {
    return { line: `${stat.rec} yds`, detail: "Receiving yards", value: stat.recValue };
  }
  if (["DE", "DT", "LB", "CB", "S"].includes(pos) && stat?.tackleValue != null) {
    const sack = stat.sackValue ? `${stat.sacks} sacks` : "";
    return { line: `${stat.tackles} tkl`, detail: sack || "Tackles", value: stat.tackleValue };
  }
  if (["DE", "DT", "LB"].includes(pos) && stat?.sackValue != null) {
    return { line: `${stat.sacks} sacks`, detail: "Sacks", value: stat.sackValue };
  }
  return { line: pos, detail: "No counting stat on this feed", value: null };
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}
