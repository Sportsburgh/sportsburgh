export const categories = ["Football", "Hockey", "Baseball", "Soccer", "College"] as const;
export type Category = (typeof categories)[number];
export type DeskMode = "Teams" | "Players";

export type DeskSearch = {
  cat?: Category;
  mode?: DeskMode;
  school?: string;
  team?: string;
  player?: string;
  group?: string;
  sport?: string;
  q?: string;
};

export function deskSearch(search: Record<string, unknown>): DeskSearch {
  const cat = categories.includes(search.cat as Category) ? (search.cat as Category) : "Football";
  return {
    cat,
    mode: search.mode === "Players" ? "Players" : "Teams",
    school: typeof search.school === "string" && search.school ? search.school : "all",
    team: text(search.team),
    player: text(search.player),
    group: text(search.group),
    sport: text(search.sport),
    q: text(search.q)?.slice(0, 80),
  };
}

export function nextSearch(patch: DeskSearch & { cat: Category }): DeskSearch {
  return {
    cat: patch.cat,
    mode: patch.mode ?? "Teams",
    school: patch.school ?? "all",
    team: patch.team,
    player: patch.player,
    group: patch.group,
    sport: patch.sport,
  };
}

function text(value: unknown) {
  return typeof value === "string" && value ? value : undefined;
}
