export type Contract = {
  id: string;
  question: string;
  yesCents: number;
  figure: string;
  source: string;
};

/** Yes prices are the published snapshot figures, not a live book. */
export const contracts: Contract[] = [
  {
    id: "steelers-berth",
    question: "Do the Steelers reach the playoffs?",
    yesCents: 85,
    figure: "85%",
    source: "Playoff-berth figure on the Steelers record board, through Week 14.",
  },
  {
    id: "steelers-division",
    question: "Do the Steelers win the AFC North?",
    yesCents: 21,
    figure: "21%",
    source: "Division-title figure printed beside that 85% berth number.",
  },
  {
    id: "penguins-playoff",
    question: "Do the Penguins reach the playoffs?",
    yesCents: 4,
    figure: "4%",
    source: "Published playoff odds. They have 28 points, 9 out of a wild card.",
  },
];

export type CardGame = {
  id: string;
  when: string;
  title: string;
  us: string;
  them: string;
  facts: string[];
};

export const cardGames: CardGame[] = [
  {
    id: "steelers-ravens",
    when: "Sun, Dec. 20",
    title: "Steelers vs Ravens",
    us: "Steelers",
    them: "Ravens",
    facts: [
      "Steelers 8–5, 3rd in the North, No. 7 seed. Ravens are 4–9 in that table.",
      "Berth 85%. Division title 21%.",
      "Steelers score 20.2 a game and allow 18.7.",
      "No spread or moneyline is in this snapshot.",
    ],
  },
  {
    id: "penguins-lightning",
    when: "Tonight, 7:00 p.m. ET",
    title: "Penguins vs Lightning",
    us: "Penguins",
    them: "Lightning",
    facts: [
      "Penguins 13–18–2, 28 points, 8th in the Metro. Playoff odds 4%.",
      "Dec. 12 at Tampa ended 2–1. Crosby scored on the power play, then in the shootout.",
      "Power play 18.2%, 28th in the league.",
      "No puck line is in this snapshot.",
    ],
  },
  {
    id: "pitt-jmu",
    when: "Sat, Dec. 26 · 2:00 p.m. ET",
    title: "Pitt vs James Madison",
    us: "Pitt",
    them: "James Madison",
    facts: [
      "Pitt is 6–6 and 3–6 in the ACC. James Madison is 9–3.",
      "Nov. 28 at Cal ended 17–41, with three interceptions.",
      "Wasabi Fenway Bowl in Boston.",
      "No spread is in this snapshot.",
    ],
  },
  {
    id: "duquesne-delaware",
    when: "Tonight, 7:00 p.m.",
    title: "Duquesne vs Delaware",
    us: "Duquesne",
    them: "Delaware",
    facts: [
      "Duquesne men’s basketball is 8–3 and 6–0 at home. Delaware is 7–4 on that board.",
      "Last game was an 85–67 win over Canisius.",
      "The Duquesne note says the Dukes are favored. It does not give a number.",
      "UPMC Cooper Fieldhouse.",
    ],
  },
];

export type FantasyPos = "QB" | "RB" | "WR";

export type FantasyPlayer = {
  id: string;
  name: string;
  team: string;
  pos: FantasyPos;
  points: number;
  formula: string;
  note: string;
};

/**
 * Standard scoring on the published line only:
 * pass yards ÷ 25, pass TD × 4, INT × −2, rush or receiving yards ÷ 10, rush or receiving TD × 6.
 */
export const seasonPlayers: FantasyPlayer[] = [
  {
    id: "boyd",
    name: "Bobbie Boyd Jr.",
    team: "PennWest Cal",
    pos: "RB",
    points: 107.2,
    formula: "712 rush yds ÷ 10 + 6 rush TD × 6",
    note: "Through Nov. 14. Receptions were not posted.",
  },
  {
    id: "warren",
    name: "Jaylen Warren",
    team: "Steelers",
    pos: "RB",
    points: 101.8,
    formula: "898 rush yds ÷ 10 + 2 rush TD × 6",
    note: "Receptions were not posted, so this is not PPR.",
  },
  {
    id: "llanos",
    name: "Jayden Llanos",
    team: "Seton Hill",
    pos: "WR",
    points: 61.3,
    formula: "613 rec yds ÷ 10",
    note: "Season receiving lead in 10 games. Touchdowns were not posted.",
  },
  {
    id: "metcalf",
    name: "D.K. Metcalf",
    team: "Steelers",
    pos: "WR",
    points: 52.9,
    formula: "529 rec yds ÷ 10",
    note: "Entering Week 15. Monday’s 54-yard catch is not folded into the 529. Catches and touchdowns were not posted.",
  },
];

export const gameLines: FantasyPlayer[] = [
  {
    id: "owens",
    name: "DaOne Owens",
    team: "Slippery Rock",
    pos: "QB",
    points: 42.6,
    formula: "192 pass yds ÷ 25 + 169 rush yds ÷ 10 + 3 rush TD × 6",
    note: "Harding semifinal only. Passing touchdowns and interceptions were not posted.",
  },
  {
    id: "wagner",
    name: "Braylon Wagner",
    team: "W&J",
    pos: "QB",
    points: 21.2,
    formula: "330 pass yds ÷ 25 + 2 pass TD × 4",
    note: "Christopher Newport game only. Interceptions were not posted.",
  },
];

export type CharacterStat = { label: string; value: string };

export type EdgeCharacter = {
  id: string;
  name: string;
  team: string;
  pos: string;
  window: "Season" | "One game";
  line: string;
  points: number | null;
  formula: string | null;
  stats: CharacterStat[];
  missing: string;
  context: string[];
};

/** Every figure below is already on the Dec. 15 desk. Nothing biographical was added. */
export const characters: EdgeCharacter[] = [
  {
    id: "warren",
    name: "Jaylen Warren",
    team: "Steelers",
    pos: "RB",
    window: "Season",
    line: "898 yds",
    points: 101.8,
    formula: "898 rush yds ÷ 10 + 2 rush TD × 6",
    stats: [
      { label: "Rush yards", value: "898" },
      { label: "Attempts", value: "186" },
      { label: "Average", value: "4.8" },
      { label: "Rush TD", value: "2" },
    ],
    missing: "Receptions and receiving yards were not posted. This is not a PPR total.",
    context: ["Rushing line on the Steelers board. No single-game split was printed."],
  },
  {
    id: "metcalf",
    name: "D.K. Metcalf",
    team: "Steelers",
    pos: "WR",
    window: "Season",
    line: "529 yds",
    points: 52.9,
    formula: "529 rec yds ÷ 10",
    stats: [
      { label: "Rec yards", value: "529" },
      { label: "Board", value: "Pre-Monday" },
      { label: "Monday", value: "54-yd catch" },
      { label: "From", value: "Rudolph" },
    ],
    missing: "Catches and receiving touchdowns were not posted. The Monday 54-yard catch is not added to the 529.",
    context: [
      "Receiving lead entering Week 15.",
      "At Jacksonville, Rudolph hit him for 54 yards. Boswell kicked again. Pittsburgh never scored a touchdown.",
    ],
  },
  {
    id: "boyd",
    name: "Bobbie Boyd Jr.",
    team: "PennWest Cal",
    pos: "RB",
    window: "Season",
    line: "712 yds",
    points: 107.2,
    formula: "712 rush yds ÷ 10 + 6 rush TD × 6",
    stats: [
      { label: "Rush yards", value: "712" },
      { label: "Carries", value: "155" },
      { label: "Rush TD", value: "6" },
      { label: "Through", value: "Nov. 14" },
    ],
    missing: "Receptions were not posted. Nothing after Nov. 14 is on this desk.",
    context: ["All-PSAC West. Season desk pick for PennWest California."],
  },
  {
    id: "llanos",
    name: "Jayden Llanos",
    team: "Seton Hill",
    pos: "WR",
    window: "Season",
    line: "613 rec",
    points: 61.3,
    formula: "613 rec yds ÷ 10",
    stats: [
      { label: "Rec yards", value: "613" },
      { label: "Games", value: "10" },
      { label: "Rank", value: "Team lead" },
    ],
    missing: "Catches and touchdowns were not posted.",
    context: ["Season receiving lead in 10 games."],
  },
  {
    id: "owens",
    name: "DaOne Owens",
    team: "Slippery Rock",
    pos: "QB",
    window: "One game",
    line: "3 rush TD",
    points: 42.6,
    formula: "192 pass yds ÷ 25 + 169 rush yds ÷ 10 + 3 rush TD × 6",
    stats: [
      { label: "Pass", value: "14-of-26" },
      { label: "Pass yards", value: "192" },
      { label: "Rush yards", value: "169" },
      { label: "Rush TD", value: "3" },
    ],
    missing: "Passing touchdowns and interceptions were not posted, so they are not scored.",
    context: ["National semifinal against Harding. Slippery Rock lost 42–35. This is one game, not the season."],
  },
  {
    id: "wagner",
    name: "Braylon Wagner",
    team: "W&J",
    pos: "QB",
    window: "One game",
    line: "330 yds",
    points: 21.2,
    formula: "330 pass yds ÷ 25 + 2 pass TD × 4",
    stats: [
      { label: "Pass", value: "20-of-35" },
      { label: "Pass yards", value: "330" },
      { label: "Pass TD", value: "2" },
    ],
    missing: "Interceptions and rushing were not posted.",
    context: ["NCAA playoff opener against Christopher Newport. W&J lost 37–27. One game only."],
  },
];

export function characterById(id: string) {
  return characters.find((character) => character.id === id);
}

export type LiveFeed = {
  id: string;
  club: string;
  title: string;
  note: string;
  href: string;
};

/** Official free scoreboards and play-by-play. Not a video pirate. */
export const liveFeeds: LiveFeed[] = [
  {
    id: "nfl",
    club: "Steelers",
    title: "NFL scores",
    note: "Free live scoreboard and play-by-play.",
    href: "https://www.nfl.com/scores/",
  },
  {
    id: "nhl",
    club: "Penguins",
    title: "NHL scores",
    note: "Free live scoreboard. Full video stays on the network that has the game.",
    href: "https://www.nhl.com/scores",
  },
  {
    id: "mlb",
    club: "Pirates",
    title: "MLB scores",
    note: "Free live scoreboard and game feed.",
    href: "https://www.mlb.com/scores",
  },
  {
    id: "pitt-fb",
    club: "Pitt football",
    title: "ESPN college football",
    note: "Free gamecast for Pitt. Video is free only when the network is not behind a login.",
    href: "https://www.espn.com/college-football/team/_/id/221/pittsburgh-panthers",
  },
  {
    id: "pitt-bb",
    club: "Pitt basketball",
    title: "ESPN men’s basketball",
    note: "Free live score and play-by-play.",
    href: "https://www.espn.com/mens-college-basketball/team/_/id/221/pittsburgh-panthers",
  },
  {
    id: "duquesne",
    club: "Duquesne",
    title: "Duquesne athletics",
    note: "Official schedule and the live stats link the school posts for the game.",
    href: "https://goduquesne.com/",
  },
  {
    id: "hounds",
    club: "Riverhounds",
    title: "Riverhounds",
    note: "Official match page. A free stream is listed there when the club puts one up.",
    href: "https://www.riverhounds.com/",
  },
];

export const ticketSheets = ["Markets", "Card", "Fantasy", "Feeds"] as const;
export type TicketSheet = (typeof ticketSheets)[number];

export type EdgeSearch = {
  sheet: TicketSheet;
  player?: string;
  paypal?: "return";
};

export function edgeSearch(search: Record<string, unknown>): EdgeSearch {
  const raw = search.sheet;
  const sheet: TicketSheet = ticketSheets.includes(raw as TicketSheet) ? (raw as TicketSheet) : "Markets";
  const player = typeof search.player === "string" && search.player ? search.player : undefined;
  const paypal = search.paypal === "return" ? "return" : undefined;
  return { sheet, player, paypal };
}

export const EDGE_PRICE = "$4.99";
export const EDGE_BLURB =
  "A cheat sheet for prediction apps, sportsbooks, and fantasy. Nothing here places a bet.";
export const PAPER_START_CENTS = 10_000;
export const PAYPAL_BUSINESS = "rowan.f.oconnor@gmail.com";

export function paypalCheckoutUrl(returnTo: string, cancelTo: string) {
  const params = new URLSearchParams({
    cmd: "_xclick",
    business: PAYPAL_BUSINESS,
    item_name: "Sportsburgh Ticket",
    amount: "4.99",
    currency_code: "USD",
    no_note: "1",
    no_shipping: "1",
    charset: "utf-8",
    rm: "1",
    return: returnTo,
    cancel_return: cancelTo,
  });
  return `https://www.paypal.com/cgi-bin/webscr?${params.toString()}`;
}
