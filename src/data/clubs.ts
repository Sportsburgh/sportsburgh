import { colleges } from "./colleges";
import { programsBySlug, type Program } from "./programs";

export type { Program };

export type Mark = "W" | "L" | "T" | "O";

export type Standing = {
  team: string;
  line: string;
  value: number;
  us?: boolean;
};

export type PlayerLine = {
  name: string;
  role: string;
  line: string;
  detail: string;
};

export type Play = {
  mark: string;
  text: string;
  score?: boolean;
};

export type Result = {
  date: string;
  opponent: string;
  score: string;
  outcome: Mark;
  note?: string;
};

export type StatLine = {
  label: string;
  value: string;
  hint: string;
};

export type Group = {
  id: string;
  title: string;
  blurb?: string;
  stats?: StatLine[];
  players?: PlayerLine[];
  results?: Result[];
  schedule?: { when: string; detail: string }[];
  standings?: Standing[];
  standingsHint?: string;
  plays?: Play[];
};

export type Club = {
  slug: string;
  name: string;
  short: string;
  sport: string;
  league: string;
  season: string;
  phase: "In season" | "Bowl" | "Offseason";
  record: string;
  place: string;
  coach: string;
  venue: string;
  summary: string;
  next?: { when: string; detail: string };
  form?: Mark[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  programs?: Program[];
  groups: Group[];
};

export const updatedLabel = "Dec. 15, 2026";

const cityClubs: Club[] = [
  {
    slug: "steelers",
    name: "Pittsburgh Steelers",
    short: "Steelers",
    sport: "Football",
    league: "NFL",
    season: "2026",
    phase: "In season",
    record: "8–5",
    place: "3rd AFC North · No. 7 seed",
    coach: "Mike McCarthy",
    venue: "Acrisure Stadium",
    summary:
      "A 27–9 Monday loss in Jacksonville dropped Pittsburgh to third in the North. They still hold the last AFC wild-card spot.",
    next: {
      when: "Sun, Dec. 20",
      detail: "vs Baltimore Ravens · Acrisure Stadium",
    },
    form: ["L", "L", "W", "W", "L"],
    image: "/clubs/acrisure.jpg",
    imageAlt: "Acrisure Stadium on the North Shore",
    groups: [
      {
        id: "call",
        title: "Play-by-play",
        blurb: "Monday night in the rain at EverBank. Jacksonville 27, Pittsburgh 9. Pittsburgh never reached the end zone.",
        plays: [
          { mark: "Q1", text: "Alex Highsmith recovers Trevor Lawrence’s backward pass. Chris Boswell kicks a field goal. Steelers lead." },
          { mark: "Q1", text: "Mason Rudolph hits D.K. Metcalf for 54 yards. Boswell adds another. Still no touchdown.", score: true },
          { mark: "Q2", text: "J.K. Dobbins, in his Jacksonville debut, scores from 8 yards. The lead is gone.", score: true },
          { mark: "Q2", text: "Bhayshul Tuten takes a direct snap and scores from 5. Lawrence is lined up at receiver.", score: true },
          { mark: "Q3", text: "Boswell’s 54-yarder makes it 17–9. Those are the only Steelers points of the night.", score: true },
          { mark: "Q3", text: "Jacksonville grinds 15 plays and 9:57 off the clock. Cam Little’s field goal makes it 20–9.", score: true },
          { mark: "8:15", text: "Travis Hunter dives in front of Germie Bernard. Lawrence finds Jakobi Meyers from 5 yards. 27–9.", score: true },
          { mark: "Late", text: "Cameron Heyward intercepts. Pittsburgh is stopped on fourth down three times after halftime. Final, 27–9." },
        ],
      },
      {
        id: "record",
        title: "Record",
        blurb: "Still the last wild-card spot. Division title is a long shot.",
        stats: [
          { label: "Record", value: "8–5", hint: "Through Week 14" },
          { label: "Playoff berth", value: "85%", hint: "Division title 21%" },
          { label: "Seed", value: "No. 7", hint: "AFC wild card" },
          { label: "Division", value: "3rd", hint: "AFC North, 2–2" },
        ],
      },
      {
        id: "offense",
        title: "Offense",
        stats: [
          { label: "Points / game", value: "20.2", hint: "25th in the NFL" },
          { label: "Yards / game", value: "305.5", hint: "24th" },
          { label: "Rush yards", value: "104.2", hint: "Per game, 24th" },
          { label: "Pass yards", value: "201.2", hint: "Per game, 21st" },
        ],
      },
      {
        id: "defense",
        title: "Defense",
        stats: [
          { label: "Points allowed", value: "18.7", hint: "5th in the NFL" },
          { label: "Yards allowed", value: "302.9", hint: "Per game, 5th" },
          { label: "Rush defense", value: "84.5", hint: "Yards per game, 1st" },
          { label: "Pass defense", value: "218.4", hint: "Yards per game, 13th" },
        ],
      },
      {
        id: "rushing",
        title: "Rushing",
        players: [
          {
            name: "Jaylen Warren",
            role: "RB",
            line: "898 yds",
            detail: "186 att · 4.8 avg · 2 TD",
          },
        ],
      },
      {
        id: "receiving",
        title: "Receiving",
        blurb: "Yardage is the last published board before Monday’s game.",
        players: [
          {
            name: "D.K. Metcalf",
            role: "WR",
            line: "529 yds",
            detail: "Receiving lead entering Week 15",
          },
        ],
      },
      {
        id: "north",
        title: "AFC North",
        standingsHint: "Wins",
        standings: [
          { team: "Bengals", line: "9–4 · No. 4", value: 9 },
          { team: "Browns", line: "8–5 · No. 6", value: 8 },
          { team: "Steelers", line: "8–5 · No. 7", value: 8, us: true },
          { team: "Ravens", line: "4–9", value: 4 },
        ],
      },
      {
        id: "schedule",
        title: "Schedule",
        results: [
          { date: "Dec 14", opponent: "at Jaguars", score: "9–27", outcome: "L" },
          { date: "Dec 6", opponent: "Texans", score: "13–10", outcome: "W" },
          { date: "Nov 27", opponent: "Broncos", score: "27–5", outcome: "W" },
          { date: "Nov 22", opponent: "at Eagles", score: "16–19", outcome: "L" },
          { date: "Nov 15", opponent: "at Bengals", score: "18–38", outcome: "L" },
          { date: "Nov 1", opponent: "Browns", score: "27–6", outcome: "W" },
        ],
        schedule: [
          { when: "Dec 20", detail: "vs Ravens" },
          { when: "Dec 27", detail: "vs Panthers" },
          { when: "Jan 3", detail: "at Titans" },
          { when: "Jan 10", detail: "at Ravens" },
        ],
      },
    ],
  },
  {
    slug: "penguins",
    name: "Pittsburgh Penguins",
    short: "Penguins",
    sport: "Hockey",
    league: "NHL",
    season: "2026–27",
    phase: "In season",
    record: "13–18–2",
    place: "8th Metropolitan · 28 pts",
    coach: "Dan Muse",
    venue: "PPG Paints Arena",
    summary:
      "Nine points out of a wild card after 33 games. Scoring is thin, and the power play is near the bottom of the league.",
    next: {
      when: "Tonight, 7:00 p.m. ET",
      detail: "vs Tampa Bay Lightning · PPG Paints Arena",
    },
    form: ["W", "W", "L", "W"],
    image: "/clubs/ppg.jpg",
    imageAlt: "PPG Paints Arena in downtown Pittsburgh",
    groups: [
      {
        id: "call",
        title: "Play-by-play",
        blurb: "Saturday in Tampa. Penguins 2, Lightning 1. Crosby scored in regulation, then won it in the shootout.",
        plays: [
          { mark: "2nd", text: "Sidney Crosby scores on the power play. Pittsburgh leads 1–0.", score: true },
          { mark: "Reg", text: "Tampa Bay finds an equalizer. It will not be settled in 60 minutes." },
          { mark: "SO", text: "Crosby takes the only shootout goal. Penguins leave with a 2–1 win.", score: true },
        ],
      },
      {
        id: "record",
        title: "Record",
        stats: [
          { label: "Record", value: "13–18–2", hint: "33 games" },
          { label: "Points", value: "28", hint: "Points % .424" },
          { label: "Playoff odds", value: "4%", hint: "9 pts out of a wild card" },
          { label: "Last 10", value: "6–4–0", hint: "Home 7–8–1 · Road 6–10–1" },
        ],
      },
      {
        id: "scoring",
        title: "Scoring",
        stats: [
          { label: "Goals for", value: "96", hint: "About 2.9 per game" },
          { label: "Goals against", value: "113", hint: "About 3.4 per game" },
        ],
        players: [
          { name: "Evgeni Malkin", role: "C", line: "29 pts", detail: "11 G · 18 A · 29 GP" },
          { name: "Erik Karlsson", role: "D", line: "27 pts", detail: "3 G · 24 A" },
          { name: "Sidney Crosby", role: "C", line: "22 pts", detail: "10 G · 12 A · 33 GP" },
          { name: "Tommy Novak", role: "C", line: "21 pts", detail: "11 G · 10 A" },
          { name: "Ben Kindel", role: "C", line: "18 pts", detail: "6 G · 12 A · 30 GP" },
        ],
      },
      {
        id: "special",
        title: "Special teams",
        stats: [
          { label: "Power play", value: "18.2%", hint: "28th in the NHL · 16/88" },
          { label: "Penalty kill", value: "78.3%", hint: "17th–18th" },
        ],
      },
      {
        id: "goalies",
        title: "Goaltending",
        players: [
          {
            name: "Arturs Silovs",
            role: "G",
            line: ".879 SV%",
            detail: "19 starts · 3.19 GAA",
          },
          {
            name: "Sergei Murashov",
            role: "G",
            line: "14 starts",
            detail: "The other half of the tandem",
          },
        ],
      },
      {
        id: "metro",
        title: "Metropolitan",
        standingsHint: "Points",
        standings: [
          { team: "Hurricanes", line: "25–4–3 · 53", value: 53 },
          { team: "Devils", line: "25–8–0 · 50", value: 50 },
          { team: "Rangers", line: "17–14–2 · 36", value: 36 },
          { team: "Islanders", line: "14–11–7 · 35", value: 35 },
          { team: "Capitals", line: "17–13–0 · 34", value: 34 },
          { team: "Flyers", line: "12–17–6 · 30", value: 30 },
          { team: "Blue Jackets", line: "14–16–1 · 29", value: 29 },
          { team: "Penguins", line: "13–18–2 · 28", value: 28, us: true },
        ],
      },
      {
        id: "recent",
        title: "Recent",
        results: [
          { date: "Dec 12", opponent: "at Lightning", score: "2–1", outcome: "W" },
          { date: "Dec 10", opponent: "at Panthers", score: "0–2", outcome: "L" },
          { date: "Dec 8", opponent: "Blackhawks", score: "5–3", outcome: "W" },
          { date: "Dec 6", opponent: "Sharks", score: "3–2", outcome: "W" },
        ],
        schedule: [{ when: "Dec 15", detail: "vs Lightning, 7:00 p.m. ET" }],
      },
    ],
  },
  {
    slug: "pirates",
    name: "Pittsburgh Pirates",
    short: "Pirates",
    sport: "Baseball",
    league: "MLB",
    season: "2026",
    phase: "Offseason",
    record: "82–80",
    place: "3rd NL Central · 21 GB",
    coach: "Don Kelly",
    venue: "PNC Park",
    summary:
      "A win on the last day ended an eight-year run of losing seasons. Third in the Central, and done until spring.",
    image: "/clubs/pnc.jpg",
    imageAlt: "PNC Park with the downtown skyline and the yellow bridge",
    groups: [
      {
        id: "call",
        title: "Play-by-play",
        blurb: "September 27, the last day. A win against Detroit ends eight straight losing seasons.",
        plays: [
          { mark: "Final", text: "Pittsburgh beats Detroit on the last day of the season.", score: true },
          { mark: "82–80", text: "The win ends an eight-year run of losing seasons. Third in the NL Central, 21 games back of Milwaukee." },
        ],
      },
      {
        id: "record",
        title: "Record",
        stats: [
          { label: "Record", value: "82–80", hint: ".506" },
          { label: "Place", value: "3rd", hint: "21 games back" },
          { label: "Run diff", value: "+28", hint: "767 runs scored" },
          { label: "Last 10", value: "7–3", hint: "Closed the year hot" },
        ],
      },
      {
        id: "hitting",
        title: "Hitting",
        stats: [
          { label: "Average", value: ".253", hint: "5th in MLB" },
          { label: "OPS", value: ".734", hint: "6th" },
          { label: "Home runs", value: "186", hint: "13th" },
          { label: "Runs", value: "767", hint: "6th" },
        ],
        players: [
          { name: "Brandon Lowe", role: "2B", line: "35 HR", detail: ".260 · 96 RBI · 150 G" },
          { name: "Bryan Reynolds", role: "LF", line: ".261", detail: "17 HR · 72 RBI · 102 R" },
          { name: "Nick Gonzales", role: "3B", line: ".303", detail: "6 HR · 61 RBI" },
          { name: "Oneil Cruz", role: "OF", line: "20 HR", detail: ".280 · 30 SB · 97 G" },
        ],
      },
      {
        id: "pitching",
        title: "Pitching",
        stats: [
          { label: "Team ERA", value: "4.14", hint: "16th in MLB" },
          { label: "WHIP", value: "1.30", hint: "17th" },
          { label: "K/9", value: "9.3", hint: "5th" },
        ],
        players: [
          { name: "Paul Skenes", role: "RHP", line: "3.82 ERA", detail: "10–11 · 174.1 IP · 200 K" },
          { name: "Braxton Ashcraft", role: "RHP", line: "3.65 ERA", detail: "28 starts" },
        ],
      },
      {
        id: "central",
        title: "NL Central",
        standingsHint: "Wins",
        standings: [
          { team: "Brewers", line: "103–59", value: 103 },
          { team: "Cubs", line: "89–73 · 14 GB", value: 89 },
          { team: "Pirates", line: "82–80 · 21 GB", value: 82, us: true },
          { team: "Cardinals", line: "77–85", value: 77 },
          { team: "Reds", line: "75–87", value: 75 },
        ],
      },
    ],
  },
  {
    slug: "panthers",
    name: "Pitt Panthers",
    short: "Panthers",
    sport: "College",
    league: "ACC",
    season: "2026",
    phase: "Bowl",
    record: "6–6",
    place: "Football 6–6 · Men’s basketball 10–1",
    coach: "Pat Narduzzi",
    venue: "Acrisure Stadium",
    summary:
      "Football is bowl-bound at 6–6. Men’s basketball is 10–1 and plays Drexel tonight at the Petersen Events Center after a 93–59 loss to West Virginia.",
    next: {
      when: "Sat, Dec. 26 · 2:00 p.m. ET",
      detail: "vs James Madison · Fenway Bowl, Boston",
    },
    form: ["W", "L", "L", "L"],
    image: "/clubs/acrisure.jpg",
    imageAlt: "Acrisure Stadium, where Pitt football plays",
    groups: [
      {
        id: "call",
        title: "Play-by-play",
        blurb: "November 28 at California. Pitt 17, Cal 41. The regular season ends on three interceptions.",
        plays: [
          { mark: "2nd", text: "Dailey is intercepted and the return goes for a touchdown.", score: true },
          { mark: "2nd", text: "A second Dailey interception is also brought back. Two of his three picks become scores.", score: true },
          { mark: "Final", text: "California 41, Pitt 17. The Panthers finish 6–6 and head to the Fenway Bowl without a named quarterback." },
        ],
      },
      {
        id: "mbb",
        title: "Men’s basketball",
        blurb: "10–1 and ranked as high as No. 23, then a 93–59 loss to West Virginia. Drexel is tonight at the Pete.",
        stats: [
          { label: "Record", value: "10–1", hint: "0–0 in the ACC" },
          { label: "Home", value: "5–0", hint: "Road 2–0 · Neutral 3–1" },
          { label: "Last game", value: "L 93–59", hint: "vs West Virginia, Dec. 9" },
          { label: "Tonight", value: "Drexel", hint: "7:00 p.m. at the Pete" },
        ],
        players: [
          { name: "Jonathan Powell", role: "G", line: "12 pts", detail: "vs West Virginia · 3-of-5 from three" },
          { name: "Baye Ndongo", role: "F", line: "12 pts", detail: "7 rebounds · 3 steals vs West Virginia" },
        ],
        plays: [
          { mark: "Dec 9", text: "No. 23 Pitt meets West Virginia at PPG Paints Arena and loses 93–59. First defeat after 10 straight wins.", score: true },
          { mark: "2nd", text: "Jonathan Powell scores 10 of his 12 after halftime. Baye Ndongo finishes with 12 points, seven rebounds, and three steals." },
          { mark: "Tonight", text: "Drexel (5–5) at Petersen Events Center, 7:00 p.m." },
        ],
        schedule: [
          { when: "Dec 15", detail: "vs Drexel, 7:00 p.m." },
          { when: "Dec 18", detail: "vs Georgia State, 7:00 p.m." },
          { when: "Dec 21", detail: "vs Cleveland State, 7:00 p.m." },
          { when: "Jan 2", detail: "vs Miami, 2:00 p.m." },
        ],
      },
      {
        id: "record",
        title: "Football",
        stats: [
          { label: "Overall", value: "6–6", hint: "12 games" },
          { label: "ACC", value: "3–6", hint: "Tied with Virginia Tech" },
          { label: "Differential", value: "+47", hint: "324 for, 277 against" },
          { label: "Coach", value: "12th", hint: "Season for Narduzzi" },
        ],
      },
      {
        id: "offense",
        title: "Offense",
        stats: [
          { label: "Points / game", value: "27.0", hint: "324 points" },
          { label: "Quarterback", value: "Open", hint: "Heintschel is out" },
        ],
        players: [
          {
            name: "Geriner or Dailey",
            role: "QB",
            line: "Unsettled",
            detail: "Staff has not named a bowl starter",
          },
        ],
      },
      {
        id: "defense",
        title: "Defense",
        stats: [
          { label: "Points allowed", value: "23.1", hint: "Per game" },
          { label: "Points against", value: "277", hint: "In 12 games" },
        ],
      },
      {
        id: "acc",
        title: "ACC",
        standingsHint: "Overall wins",
        standings: [
          { team: "Wake Forest", line: "12–1 · 9–1 ACC", value: 12 },
          { team: "Miami", line: "11–2 · 9–1 ACC", value: 11 },
          { team: "Louisville", line: "8–4 · 7–2", value: 8 },
          { team: "North Carolina", line: "6–6 · 3–5", value: 6 },
          { team: "Pitt", line: "6–6 · 3–6", value: 6, us: true },
          { team: "Virginia Tech", line: "6–6 · 3–6", value: 6 },
          { team: "Florida State", line: "5–7 · 3–5", value: 5 },
        ],
      },
      {
        id: "bowl",
        title: "Bowl",
        blurb: "Wasabi Fenway Bowl against James Madison, who are 9–3.",
        schedule: [{ when: "Dec 26", detail: "vs James Madison, 2:00 p.m. ET" }],
        results: [
          { date: "Nov 28", opponent: "at California", score: "17–41", outcome: "L" },
          { date: "Nov 21", opponent: "at Louisville", score: "10–42", outcome: "L" },
          { date: "Nov 13", opponent: "Florida State", score: "10–16", outcome: "L" },
          { date: "Oct 31", opponent: "Georgia Tech", score: "34–11", outcome: "W" },
        ],
      },
    ],
  },
  {
    slug: "riverhounds",
    name: "Pittsburgh Riverhounds",
    short: "Riverhounds",
    sport: "Soccer",
    league: "USL Championship",
    season: "2026",
    phase: "Offseason",
    record: "13–11–6",
    place: "5th Eastern · 45 pts",
    coach: "Rob Vincent",
    venue: "F.N.B. Stadium",
    summary:
      "Defending champions made the playoffs again, then lost the conference quarterfinal in extra time at Louisville.",
    image: "/clubs/fnb.jpg",
    imageAlt: "F.N.B. Stadium on the South Side, beside the Monongahela",
    groups: [
      {
        id: "call",
        title: "Play-by-play",
        blurb: "July 18 at home. Riverhounds 3, Louisville City 1. Trevor Amann scores three times in four minutes.",
        plays: [
          { mark: "47'", text: "Amann opens the scoring just after halftime.", score: true },
          { mark: "48'", text: "Amann again, a minute later. The South Side is on its feet.", score: true },
          { mark: "50'", text: "The hat trick is complete before the hour. 3–0.", score: true },
          { mark: "68'", text: "Louisville answers from the penalty spot. Wilson. It does not change the night.", score: true },
          { mark: "90'", text: "Final, 3–1. The defending champions take the derby." },
        ],
      },
      {
        id: "record",
        title: "Record",
        stats: [
          { label: "Record", value: "13–11–6", hint: "30 matches" },
          { label: "Points", value: "45", hint: "5th in the East" },
          { label: "Goal diff", value: "+3", hint: "33 scored, 30 allowed" },
          { label: "Home gate", value: "5,318", hint: "Average, 10th in USL" },
        ],
      },
      {
        id: "attack",
        title: "Attack",
        players: [
          { name: "Trevor Amann", role: "FW", line: "9 goals", detail: "2 assists · 28 GP" },
          { name: "Albert Dikwa", role: "FW", line: "6 goals", detail: "2 assists · 23 GP" },
          { name: "Sam Bassett", role: "FW", line: "6 goals", detail: "1 assist · 26 GP" },
          { name: "Charles Ahl", role: "MF", line: "5 assists", detail: "2 goals · 29 GP" },
          { name: "Eliot Goldthorp", role: "MF", line: "3 goals", detail: "1 assist · 27 GP" },
        ],
      },
      {
        id: "east",
        title: "Eastern",
        standingsHint: "Points, final",
        standings: [
          { team: "Tampa Bay", line: "18–5–7 · 61", value: 61 },
          { team: "Charleston", line: "16–9–5 · 53", value: 53 },
          { team: "Detroit", line: "14–7–9 · 51", value: 51 },
          { team: "Louisville", line: "13–9–8 · 47", value: 47 },
          { team: "Riverhounds", line: "13–11–6 · 45", value: 45, us: true },
          { team: "Hartford", line: "10–7–13 · 43", value: 43 },
          { team: "Rhode Island", line: "12–12–6 · 42", value: 42 },
          { team: "Miami FC", line: "9–12–9 · 36", value: 36 },
        ],
      },
      {
        id: "playoffs",
        title: "Playoffs",
        blurb: "Conference quarterfinal, extra time.",
        results: [
          {
            date: "Oct 30",
            opponent: "at Louisville",
            score: "0–1 AET",
            outcome: "L",
            note: "Conference quarterfinal",
          },
        ],
      },
      {
        id: "cup",
        title: "Open Cup",
        results: [
          {
            date: "Apr 15",
            opponent: "NY Red Bulls",
            score: "1–3",
            outcome: "L",
            note: "Round of 32",
          },
        ],
      },
    ],
  },
];

export const clubs: Club[] = [...cityClubs, ...colleges].map((club) => {
  const programs = programsBySlug[club.slug];
  return programs ? { ...club, programs } : club;
});

export function getClub(slug: string) {
  return clubs.find((club) => club.slug === slug);
}

export function clubPlayers(club: Club) {
  return club.groups.flatMap((group) =>
    (group.players ?? []).map((player) => ({ group, player })),
  );
}

export function pointsPct(club: Club) {
  if (club.slug === "steelers") return 8 / 13;
  if (club.slug === "penguins") return 28 / 66;
  if (club.slug === "pirates") return 82 / 162;
  if (club.slug === "panthers") return 6 / 12;
  return 45 / 90;
}
