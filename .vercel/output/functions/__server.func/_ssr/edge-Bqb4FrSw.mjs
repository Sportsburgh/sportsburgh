//#region node_modules/.nitro/vite/services/ssr/assets/edge-Bqb4FrSw.js
/** Yes prices are the published snapshot figures, not a live book. */
var contracts = [
	{
		id: "steelers-berth",
		question: "Do the Steelers reach the playoffs?",
		yesCents: 85,
		figure: "85%",
		source: "Playoff-berth figure on the Steelers record board, through Week 14."
	},
	{
		id: "steelers-division",
		question: "Do the Steelers win the AFC North?",
		yesCents: 21,
		figure: "21%",
		source: "Division-title figure printed beside that 85% berth number."
	},
	{
		id: "penguins-playoff",
		question: "Do the Penguins reach the playoffs?",
		yesCents: 4,
		figure: "4%",
		source: "Published playoff odds. They have 28 points, 9 out of a wild card."
	}
];
var cardGames = [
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
			"No spread or moneyline is in this snapshot."
		]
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
			"No puck line is in this snapshot."
		]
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
			"No spread is in this snapshot."
		]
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
			"UPMC Cooper Fieldhouse."
		]
	}
];
/**
* Standard scoring on the published line only:
* pass yards ÷ 25, pass TD × 4, INT × −2, rush or receiving yards ÷ 10, rush or receiving TD × 6.
*/
var seasonPlayers = [
	{
		id: "rodgers",
		name: "Aaron Rodgers",
		team: "Steelers",
		pos: "QB",
		points: 141.6,
		formula: "2,241 pass yds ÷ 25 + 16 TD × 4 − 6 INT × 2",
		note: "Rushing was not posted, so it is not included. Monday’s starter was Mason Rudolph."
	},
	{
		id: "boyd",
		name: "Bobbie Boyd Jr.",
		team: "PennWest Cal",
		pos: "RB",
		points: 107.2,
		formula: "712 rush yds ÷ 10 + 6 rush TD × 6",
		note: "Through Nov. 14. Receptions were not posted."
	},
	{
		id: "warren",
		name: "Jaylen Warren",
		team: "Steelers",
		pos: "RB",
		points: 101.8,
		formula: "898 rush yds ÷ 10 + 2 rush TD × 6",
		note: "Receptions were not posted, so this is not PPR."
	},
	{
		id: "llanos",
		name: "Jayden Llanos",
		team: "Seton Hill",
		pos: "WR",
		points: 61.3,
		formula: "613 rec yds ÷ 10",
		note: "Season receiving lead in 10 games. Touchdowns were not posted."
	},
	{
		id: "metcalf",
		name: "D.K. Metcalf",
		team: "Steelers",
		pos: "WR",
		points: 52.9,
		formula: "529 rec yds ÷ 10",
		note: "Entering Week 15. Monday’s 54-yard catch is not folded into the 529. Catches and touchdowns were not posted."
	}
];
var gameLines = [{
	id: "owens",
	name: "DaOne Owens",
	team: "Slippery Rock",
	pos: "QB",
	points: 42.6,
	formula: "192 pass yds ÷ 25 + 169 rush yds ÷ 10 + 3 rush TD × 6",
	note: "Harding semifinal only. Passing touchdowns and interceptions were not posted."
}, {
	id: "wagner",
	name: "Braylon Wagner",
	team: "W&J",
	pos: "QB",
	points: 21.2,
	formula: "330 pass yds ÷ 25 + 2 pass TD × 4",
	note: "Christopher Newport game only. Interceptions were not posted."
}];
/** Every figure below is already on the Dec. 15 desk. Nothing biographical was added. */
var characters = [
	{
		id: "rodgers",
		name: "Aaron Rodgers",
		team: "Steelers",
		pos: "QB",
		window: "Season",
		line: "2,241 yds",
		points: 141.6,
		formula: "2,241 pass yds ÷ 25 + 16 TD × 4 − 6 INT × 2",
		stats: [
			{
				label: "Pass yards",
				value: "2,241"
			},
			{
				label: "Pass TD",
				value: "16"
			},
			{
				label: "Interceptions",
				value: "6"
			},
			{
				label: "Completion",
				value: "60.9%"
			}
		],
		missing: "Rushing yards and rushing touchdowns were not posted, so they are not in the fantasy total.",
		context: ["He is the season passing leader on the Steelers board.", "Monday at Jacksonville was Mason Rudolph’s start, not Rodgers. The 27–9 loss is not his line."]
	},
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
			{
				label: "Rush yards",
				value: "898"
			},
			{
				label: "Attempts",
				value: "186"
			},
			{
				label: "Average",
				value: "4.8"
			},
			{
				label: "Rush TD",
				value: "2"
			}
		],
		missing: "Receptions and receiving yards were not posted. This is not a PPR total.",
		context: ["Rushing line on the Steelers board. No single-game split was printed."]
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
			{
				label: "Rec yards",
				value: "529"
			},
			{
				label: "Board",
				value: "Pre-Monday"
			},
			{
				label: "Monday",
				value: "54-yd catch"
			},
			{
				label: "From",
				value: "Rudolph"
			}
		],
		missing: "Catches and receiving touchdowns were not posted. The Monday 54-yard catch is not added to the 529.",
		context: ["Receiving lead entering Week 15.", "At Jacksonville, Rudolph hit him for 54 yards. Boswell kicked again. Pittsburgh never scored a touchdown."]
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
			{
				label: "Rush yards",
				value: "712"
			},
			{
				label: "Carries",
				value: "155"
			},
			{
				label: "Rush TD",
				value: "6"
			},
			{
				label: "Through",
				value: "Nov. 14"
			}
		],
		missing: "Receptions were not posted. Nothing after Nov. 14 is on this desk.",
		context: ["All-PSAC West. Season desk pick for PennWest California."]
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
			{
				label: "Rec yards",
				value: "613"
			},
			{
				label: "Games",
				value: "10"
			},
			{
				label: "Rank",
				value: "Team lead"
			}
		],
		missing: "Catches and touchdowns were not posted.",
		context: ["Season receiving lead in 10 games."]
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
			{
				label: "Pass",
				value: "14-of-26"
			},
			{
				label: "Pass yards",
				value: "192"
			},
			{
				label: "Rush yards",
				value: "169"
			},
			{
				label: "Rush TD",
				value: "3"
			}
		],
		missing: "Passing touchdowns and interceptions were not posted, so they are not scored.",
		context: ["National semifinal against Harding. Slippery Rock lost 42–35. This is one game, not the season."]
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
			{
				label: "Pass",
				value: "20-of-35"
			},
			{
				label: "Pass yards",
				value: "330"
			},
			{
				label: "Pass TD",
				value: "2"
			}
		],
		missing: "Interceptions and rushing were not posted.",
		context: ["NCAA playoff opener against Christopher Newport. W&J lost 37–27. One game only."]
	}
];
function characterById(id) {
	return characters.find((character) => character.id === id);
}
var EDGE_PRICE = "$4.99";
var EDGE_BLURB = "Contracts, a game card, and a fantasy lineup from the Dec. 15 desk.";
var PAPER_START_CENTS = 1e4;
//#endregion
export { characterById as a, seasonPlayers as c, cardGames as i, EDGE_PRICE as n, contracts as o, PAPER_START_CENTS as r, gameLines as s, EDGE_BLURB as t };
