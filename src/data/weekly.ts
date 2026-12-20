export type WeeklyWindow = "Week" | "Last" | "Season";

export type WeeklyCall = {
  slug: string;
  name: string;
  role: string;
  line: string;
  detail: string;
  window: WeeklyWindow;
};

export const weeklyCalls: WeeklyCall[] = [
  {
    slug: "steelers",
    name: "D.K. Metcalf",
    role: "WR",
    line: "54-yd",
    detail: "Catch from Mason Rudolph at Jacksonville. Pittsburgh did not score a touchdown.",
    window: "Week",
  },
  {
    slug: "penguins",
    name: "Sidney Crosby",
    role: "C",
    line: "SO win",
    detail: "Power-play goal, then the only shootout goal in a 2–1 win at Tampa.",
    window: "Week",
  },
  {
    slug: "pirates",
    name: "Paul Skenes",
    role: "RHP",
    line: "200 K",
    detail: "Season arm. 3.82 ERA, 10–11, 174.1 innings. Baseball is done.",
    window: "Season",
  },
  {
    slug: "panthers",
    name: "Baye Ndongo",
    role: "F",
    line: "12-7-3",
    detail: "Points, rebounds, and steals in the 93–59 loss to West Virginia.",
    window: "Last",
  },
  {
    slug: "riverhounds",
    name: "Trevor Amann",
    role: "FW",
    line: "9 goals",
    detail: "Season lead. Hat trick in four minutes against Louisville on July 18.",
    window: "Season",
  },
  {
    slug: "duquesne",
    name: "Yoav Berman",
    role: "G",
    line: "19 pts",
    detail: "5 rebounds and 6 assists in the 85–67 win over Canisius.",
    window: "Week",
  },
  {
    slug: "robert-morris",
    name: "Anthony Valentine",
    role: "G",
    line: "31 pts",
    detail: "12-of-18 in the 76–57 win over Monmouth.",
    window: "Week",
  },
  {
    slug: "carnegie-mellon",
    name: "Isaac Higgs",
    role: "G",
    line: "9 threes",
    detail: "27 points against Middlebury. Ties the single-game three-point record.",
    window: "Last",
  },
  {
    slug: "slippery-rock",
    name: "DaOne Owens",
    role: "QB",
    line: "3 rush TD",
    detail: "169 rushing yards and 14-of-26 for 192 in the 42–35 semifinal loss to Harding.",
    window: "Week",
  },
  {
    slug: "pennwest-california",
    name: "Bobbie Boyd Jr.",
    role: "RB",
    line: "712 yds",
    detail: "All-PSAC West. 6 rushing touchdowns, 155 carries, through Nov. 14.",
    window: "Season",
  },
  {
    slug: "washjeff",
    name: "Braylon Wagner",
    role: "QB",
    line: "330 yds",
    detail: "20-of-35 and 2 touchdowns in the 37–27 playoff loss to Christopher Newport.",
    window: "Last",
  },
  {
    slug: "geneva",
    name: "Caleb Romano",
    role: "QB",
    line: "2,676",
    detail: "Passing yards, second in the PAC. 7,011 for his career.",
    window: "Season",
  },
  {
    slug: "seton-hill",
    name: "Jayden Llanos",
    role: "WR",
    line: "613 rec",
    detail: "Season receiving lead in 10 games.",
    window: "Season",
  },
  {
    slug: "saint-vincent",
    name: "Collin Jones",
    role: "G",
    line: "18 pts",
    detail: "9-of-15 and 8 rebounds in the 82–59 win at Grove City.",
    window: "Week",
  },
  {
    slug: "point-park",
    name: "Grant Welch",
    role: "G",
    line: "15 pts",
    detail: "Against No. 21 West Liberty. He is averaging 16.7 a game.",
    window: "Last",
  },
  {
    slug: "chatham",
    name: "Sophia Toscano",
    role: "G",
    line: "25 pts",
    detail: "8 rebounds and 4 steals in the 83–60 win over Carlow.",
    window: "Last",
  },
  {
    slug: "carlow",
    name: "No scorer posted",
    role: "WBB",
    line: "35%",
    detail: "Team shooting in the 83–60 loss at Chatham. The recap named no Celtics scorer.",
    window: "Last",
  },
  {
    slug: "la-roche",
    name: "Bryce Epps",
    role: "G",
    line: "17 pts",
    detail: "5 assists in the 81–65 loss at Case Western Reserve.",
    window: "Week",
  },
];

const bySlug = new Map(weeklyCalls.map((call) => [call.slug, call]));

export function weeklyFor(slug: string) {
  return bySlug.get(slug);
}
