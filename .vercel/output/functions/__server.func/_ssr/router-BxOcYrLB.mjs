import { i as __toESM } from "../_runtime.mjs";
import { r as persist, t as create } from "../_libs/zustand.mjs";
import { n as safeJSONStorage, t as cn } from "./storage-BX4IZ2-0.mjs";
import { J as require_jsx_runtime, Y as require_react, _ as createFileRoute, b as Link, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, q as notFound, v as createRootRoute, x as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Pin, t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chrome-Cc55_aHU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var colleges = [
	{
		slug: "duquesne",
		name: "Duquesne Dukes",
		short: "Duquesne",
		sport: "College",
		league: "Atlantic 10 · NEC football",
		season: "2026–27",
		phase: "In season",
		record: "8–3",
		place: "Men’s basketball · Uptown · Football finished 6–5",
		coach: "Men’s basketball",
		venue: "UPMC Cooper Fieldhouse",
		summary: "The Dukes are 8–3 and host Delaware tonight. Football already shared the NEC title at 6–5, 5–2.",
		next: {
			when: "Tonight, 7:00 p.m.",
			detail: "vs Delaware · UPMC Cooper Fieldhouse"
		},
		image: "/clubs/duquesne-play.jpg",
		imageAlt: "A Duquesne player in a white jersey driving to the basket",
		groups: [{
			id: "mbb",
			title: "Men’s basketball",
			stats: [
				{
					label: "Record",
					value: "8–3",
					hint: "0–0 Atlantic 10"
				},
				{
					label: "Home",
					value: "6–0",
					hint: "Through Saturday"
				},
				{
					label: "Last game",
					value: "W 85–67",
					hint: "vs Canisius, Dec. 12"
				},
				{
					label: "Tonight",
					value: "Delaware",
					hint: "7–4, 7:00 p.m."
				}
			],
			players: [
				{
					name: "Yoav Berman",
					role: "G",
					line: "19 pts",
					detail: "5 rebounds · 6 assists vs Canisius"
				},
				{
					name: "Kerem Konan",
					role: "F",
					line: "15 pts",
					detail: "10 rebounds vs Canisius"
				},
				{
					name: "Jake DiMichele",
					role: "G",
					line: "12 pts",
					detail: "vs Canisius"
				}
			],
			plays: [
				{
					mark: "1st",
					text: "Duquesne leads Canisius 39–26 at the half on the Bluff.",
					score: true
				},
				{
					mark: "Final",
					text: "Yoav Berman finishes with 19. Dukes 85, Canisius 67.",
					score: true
				},
				{
					mark: "Tonight",
					text: "Delaware comes to Cooper Fieldhouse at 7:00 p.m. Dukes are favored."
				}
			]
		}, {
			id: "fb",
			title: "Football",
			blurb: "A share of the NEC championship. Season is closed.",
			stats: [
				{
					label: "Record",
					value: "6–5",
					hint: "5–2 in the NEC"
				},
				{
					label: "Title",
					value: "Share",
					hint: "Eighth NEC crown"
				},
				{
					label: "Closer",
					value: "W 24–17",
					hint: "at Central Connecticut, Nov. 23"
				}
			],
			players: [{
				name: "Ness Davis",
				role: "RB",
				line: "All-NEC",
				detail: "First team · second straight all-league year"
			}]
		}]
	},
	{
		slug: "robert-morris",
		name: "Robert Morris Colonials",
		short: "Robert Morris",
		sport: "College",
		league: "Horizon League",
		season: "2026–27",
		phase: "In season",
		record: "3–9",
		place: "Men’s basketball · 0–2 Horizon · Moon Township",
		coach: "Men’s basketball",
		venue: "UPMC Events Center",
		summary: "Anthony Valentine’s 31 points snapped a five-game slide. The Colonials are 3–9 and host Vermont on Dec. 20.",
		next: {
			when: "Sun, Dec. 20 · 2:00 p.m.",
			detail: "vs Vermont · UPMC Events Center"
		},
		image: "/clubs/robert-morris-play.jpg",
		imageAlt: "A Robert Morris player in a Colonials jersey",
		groups: [{
			id: "mbb",
			title: "Men’s basketball",
			stats: [
				{
					label: "Record",
					value: "3–9",
					hint: "0–2 Horizon"
				},
				{
					label: "Home",
					value: "2–1",
					hint: "Through Sunday"
				},
				{
					label: "Last game",
					value: "W 76–57",
					hint: "vs Monmouth, Dec. 13"
				},
				{
					label: "City game",
					value: "L 66–43",
					hint: "at Duquesne, Dec. 9"
				}
			],
			players: [{
				name: "Anthony Valentine",
				role: "G",
				line: "31 pts",
				detail: "12-of-18 vs Monmouth"
			}, {
				name: "Samuel Obenjo",
				role: "F",
				line: "13 pts",
				detail: "6 rebounds vs Monmouth"
			}],
			plays: [{
				mark: "1st",
				text: "Tied at 4, then Robert Morris runs it out to a 38–16 halftime lead.",
				score: true
			}, {
				mark: "Final",
				text: "Valentine scores 31. Colonials 76, Monmouth 57. The five-game slide is over.",
				score: true
			}],
			schedule: [{
				when: "Dec 20",
				detail: "vs Vermont, 2:00 p.m."
			}]
		}]
	},
	{
		slug: "carnegie-mellon",
		name: "Carnegie Mellon Tartans",
		short: "Carnegie Mellon",
		sport: "College",
		league: "UAA · Centennial football",
		season: "2026–27",
		phase: "In season",
		record: "5–3",
		place: "Men’s basketball · Oakland · Football finished 6–5",
		coach: "Men’s basketball",
		venue: "Oakland",
		summary: "Basketball is 5–3 after a 90–60 win over Middlebury. Football closed 6–5 with a bowl-series win at Stevenson.",
		next: {
			when: "Sat, Dec. 19 · 1:00 p.m.",
			detail: "at Chatham"
		},
		image: "/clubs/cmu-play.jpg",
		imageAlt: "Carnegie Mellon football players running onto the field",
		groups: [{
			id: "mbb",
			title: "Men’s basketball",
			stats: [
				{
					label: "Record",
					value: "5–3",
					hint: "0–0 UAA"
				},
				{
					label: "Last game",
					value: "W 90–60",
					hint: "vs Middlebury"
				},
				{
					label: "City",
					value: "W 91–52",
					hint: "vs W&J, 3 OT, Nov. 23"
				},
				{
					label: "Next",
					value: "at Chatham",
					hint: "Dec. 19, 1:00 p.m."
				}
			],
			plays: [{
				mark: "1st",
				text: "Carnegie Mellon leads Middlebury 49–18 at the half.",
				score: true
			}, {
				mark: "Final",
				text: "Tartans 90, Middlebury 60. A program record for threes in the game.",
				score: true
			}]
		}, {
			id: "fb",
			title: "Football",
			stats: [
				{
					label: "Record",
					value: "6–5",
					hint: "Regular season 5–5, 4–3 Centennial"
				},
				{
					label: "Finale",
					value: "W 35–16",
					hint: "at Stevenson, Centennial-MAC bowl series"
				},
				{
					label: "Rank",
					value: "No. 52",
					hint: "Division III, through the postseason"
				}
			],
			players: [{
				name: "Brendan McCullough",
				role: "MVP",
				line: "Bowl series",
				detail: "Most valuable player vs Stevenson"
			}]
		}]
	},
	{
		slug: "slippery-rock",
		name: "Slippery Rock",
		short: "Slippery Rock",
		sport: "College",
		league: "PSAC · Division II",
		season: "2026",
		phase: "Offseason",
		record: "14–1",
		place: "Football · PSAC champions · Butler County",
		coach: "Football",
		venue: "Slippery Rock, Pa.",
		summary: "The Rock went 12–0 in the PSAC, won Super Region One, and lost the national semifinal to Harding, 42–35.",
		image: "/clubs/slippery-rock-play.jpg",
		imageAlt: "A Slippery Rock player in a green The Rock jersey",
		groups: [{
			id: "fb",
			title: "Football",
			stats: [
				{
					label: "Record",
					value: "14–1",
					hint: "12–0 in the PSAC"
				},
				{
					label: "PSAC title",
					value: "13th",
					hint: "Beat East Stroudsburg 44–14"
				},
				{
					label: "Region",
					value: "W 35–23",
					hint: "vs Kutztown, Dec. 5"
				},
				{
					label: "Semifinal",
					value: "L 42–35",
					hint: "vs Harding, Dec. 12"
				}
			],
			plays: [{
				mark: "Dec 5",
				text: "Slippery Rock beats Kutztown 35–23 and takes Super Region One.",
				score: true
			}, {
				mark: "Dec 12",
				text: "Harding wins the national semifinal in Slippery Rock, 42–35. The season ends at 14–1.",
				score: true
			}]
		}]
	},
	{
		slug: "pennwest-california",
		name: "PennWest California Vulcans",
		short: "PennWest Cal",
		sport: "College",
		league: "PSAC · Division II",
		season: "2026",
		phase: "Offseason",
		record: "9–4",
		place: "Football · 7–4 PSAC · Washington County",
		coach: "Football",
		venue: "California, Pa.",
		summary: "The Vulcans reached the Division II playoffs at 9–4 and lost at Slippery Rock, 42–21, on Nov. 28.",
		image: "/clubs/pennwest-play.jpg",
		imageAlt: "PennWest California players in Vulcans jerseys",
		groups: [{
			id: "fb",
			title: "Football",
			stats: [
				{
					label: "Record",
					value: "9–4",
					hint: "7–4 in the PSAC"
				},
				{
					label: "Playoff",
					value: "L 42–21",
					hint: "at Slippery Rock, Nov. 28"
				},
				{
					label: "Seton Hill",
					value: "L 29–0",
					hint: "Oct. 3 in Greensburg"
				}
			]
		}]
	},
	{
		slug: "washjeff",
		name: "Washington & Jefferson",
		short: "W&J",
		sport: "College",
		league: "PAC · Division III",
		season: "2026",
		phase: "Offseason",
		record: "9–2",
		place: "Football · PAC champions · Washington County",
		coach: "Football",
		venue: "Washington, Pa.",
		summary: "The Presidents went 7–0 in the PAC, then lost the NCAA playoff opener to Christopher Newport, 37–27.",
		image: "/clubs/washjeff-play.jpg",
		imageAlt: "A Washington and Jefferson player in a red Presidents jersey",
		groups: [{
			id: "fb",
			title: "Football",
			stats: [
				{
					label: "Record",
					value: "9–2",
					hint: "7–0, outright PAC title"
				},
				{
					label: "Points / game",
					value: "45.1",
					hint: "496 points"
				},
				{
					label: "Points allowed",
					value: "9.8",
					hint: "108 points"
				},
				{
					label: "Playoff",
					value: "L 37–27",
					hint: "vs Christopher Newport, Nov. 28"
				}
			],
			plays: [{
				mark: "Nov 14",
				text: "W&J beats Westminster 44–14 and locks the PAC title outright.",
				score: true
			}, {
				mark: "Nov 28",
				text: "Christopher Newport ends the year, 37–27, in the NCAA playoffs.",
				score: true
			}]
		}]
	},
	{
		slug: "geneva",
		name: "Geneva Golden Tornadoes",
		short: "Geneva",
		sport: "College",
		league: "PAC · Division III",
		season: "2026",
		phase: "Offseason",
		record: "4–6",
		place: "Football · 2–5 PAC · Beaver Falls",
		coach: "Tom Contenta",
		venue: "Reeves Stadium",
		summary: "Geneva closed 4–6. Quarterback Caleb Romano threw for 2,676 yards, second in the PAC.",
		image: "/clubs/geneva-play.jpg",
		imageAlt: "Geneva players and coaches on the sideline at Reeves Field",
		groups: [{
			id: "fb",
			title: "Football",
			stats: [{
				label: "Record",
				value: "4–6",
				hint: "2–5 in the PAC"
			}, {
				label: "W&J",
				value: "L 55–0",
				hint: "Oct. 3 in Washington"
			}],
			players: [{
				name: "Caleb Romano",
				role: "QB",
				line: "2,676 yds",
				detail: "Second in the PAC · 7,011 for his career"
			}, {
				name: "Jerry Davis",
				role: "WR",
				line: "784 yds",
				detail: "46 catches · 5 TD · third in the PAC"
			}]
		}]
	},
	{
		slug: "seton-hill",
		name: "Seton Hill Griffins",
		short: "Seton Hill",
		sport: "College",
		league: "PSAC · Division II",
		season: "2026",
		phase: "Offseason",
		record: "4–7",
		place: "Football · 4–6 PSAC · Greensburg",
		coach: "Football",
		venue: "Greensburg, Pa.",
		summary: "Seton Hill finished 4–7. The Griffins shut out PennWest California and split the rest of a hard PSAC slate.",
		image: "/clubs/seton-hill-play.jpg",
		imageAlt: "Seton Hill players running out in white and red",
		groups: [{
			id: "fb",
			title: "Football",
			stats: [
				{
					label: "Record",
					value: "4–7",
					hint: "4–6 in the PSAC"
				},
				{
					label: "PennWest Cal",
					value: "W 29–0",
					hint: "Oct. 3 in Greensburg"
				},
				{
					label: "Slippery Rock",
					value: "L 59–14",
					hint: "Oct. 10"
				},
				{
					label: "Closer",
					value: "L 47–7",
					hint: "vs Kutztown, Nov. 14"
				}
			]
		}]
	},
	{
		slug: "saint-vincent",
		name: "Saint Vincent Bearcats",
		short: "Saint Vincent",
		sport: "College",
		league: "PAC · Division III",
		season: "2026–27",
		phase: "In season",
		record: "7–3",
		place: "Men’s basketball · 3–1 PAC · Football finished 5–4 · Latrobe",
		coach: "Men’s basketball",
		venue: "Robert S. Carey Center",
		summary: "Basketball is 7–3 and 3–1 in the PAC after an 82–59 win at Grove City. Football had its first winning season since 2011.",
		image: "/clubs/saint-vincent-play.jpg",
		imageAlt: "Saint Vincent players in green Bearcats jerseys",
		groups: [{
			id: "mbb",
			title: "Men’s basketball",
			blurb: "Through Dec. 12. The Dec. 5 win over Franciscan is still the Christmas game on this board.",
			stats: [
				{
					label: "Record",
					value: "7–3",
					hint: "3–1 PAC"
				},
				{
					label: "Last game",
					value: "W 82–59",
					hint: "at Grove City, Dec. 12"
				},
				{
					label: "Dec. 9",
					value: "L 79–73",
					hint: "at Bethany"
				}
			],
			plays: [{
				mark: "Dec 5",
				text: "Saint Vincent beats Franciscan 77–66. Six blocks, 21 bench points, Santa in the building.",
				score: true
			}]
		}, {
			id: "fb",
			title: "Football",
			stats: [{
				label: "Record",
				value: "5–4",
				hint: "3–4 in the PAC"
			}, {
				label: "Note",
				value: "Since ’11",
				hint: "First winning season in 15 years"
			}]
		}]
	},
	{
		slug: "point-park",
		name: "Point Park Pioneers",
		short: "Point Park",
		sport: "College",
		league: "MEC · Division II",
		season: "2026–27",
		phase: "In season",
		record: "1–6",
		place: "Men’s basketball · 1–2 MEC · Downtown",
		coach: "Men’s basketball",
		venue: "CCAC Allegheny",
		summary: "Point Park is 1–6 after a 71–52 loss to West Liberty on Dec. 9. Grant Welch is averaging 16.7 points.",
		image: "/clubs/point-park-play.jpg",
		imageAlt: "Point Park players in green and gold",
		groups: [{
			id: "mbb",
			title: "Men’s basketball",
			blurb: "Through Dec. 9. Saturday’s game at Wheeling is not on this snapshot.",
			stats: [
				{
					label: "Record",
					value: "1–6",
					hint: "1–2 Mountain East"
				},
				{
					label: "Last game",
					value: "L 71–52",
					hint: "vs No. 21 West Liberty"
				},
				{
					label: "Defense",
					value: "76.7",
					hint: "Points allowed per game, 4th in the MEC"
				}
			],
			players: [{
				name: "Grant Welch",
				role: "G",
				line: "16.7 ppg",
				detail: "38.4% from three · 20 assists"
			}, {
				name: "Obi Okafor",
				role: "F",
				line: "10 & 11",
				detail: "Fourth double-double vs West Liberty"
			}],
			plays: [{
				mark: "Dec 9",
				text: "West Liberty forces 24 turnovers and wins 71–52 at CCAC Allegheny. Welch scores 15.",
				score: true
			}]
		}]
	},
	{
		slug: "chatham",
		name: "Chatham Cougars",
		short: "Chatham",
		sport: "College",
		league: "PAC · Division III",
		season: "2026–27",
		phase: "In season",
		record: "3–5",
		place: "Women’s basketball · 1–3 PAC · Shadyside",
		coach: "Women’s basketball",
		venue: "Athletic and Fitness Center",
		summary: "Chatham’s women are 3–5 after an 83–60 win over Carlow, their first home win of the year.",
		image: "/clubs/chatham-play.jpg",
		imageAlt: "A Chatham player in a white Cougars jersey",
		groups: [{
			id: "wbb",
			title: "Women’s basketball",
			stats: [
				{
					label: "Record",
					value: "3–5",
					hint: "1–3 in the PAC"
				},
				{
					label: "Carlow",
					value: "W 83–60",
					hint: "Dec. 7, first home win"
				},
				{
					label: "Shooting",
					value: "45.9%",
					hint: "28-of-61 against Carlow"
				}
			],
			plays: [{
				mark: "Dec 7",
				text: "Fifth Avenue neighbors. Chatham 83, Carlow 60 at the Athletic and Fitness Center.",
				score: true
			}]
		}]
	},
	{
		slug: "carlow",
		name: "Carlow Celtics",
		short: "Carlow",
		sport: "College",
		league: "AMCC · Division III",
		season: "2026–27",
		phase: "In season",
		record: "0–7",
		place: "Women’s basketball · Oakland",
		coach: "Women’s basketball",
		venue: "Oakland",
		summary: "Carlow’s women are 0–7. The latest city loss was 83–60 at Chatham on Dec. 7.",
		image: "/clubs/carlow-play.jpg",
		imageAlt: "A Carlow player in a white Celtics jersey shooting",
		groups: [{
			id: "wbb",
			title: "Women’s basketball",
			stats: [
				{
					label: "Record",
					value: "0–7",
					hint: "Through Dec. 7"
				},
				{
					label: "Chatham",
					value: "L 83–60",
					hint: "Dec. 7 on Fifth Avenue"
				},
				{
					label: "Shooting",
					value: "35.0%",
					hint: "In the loss at Chatham"
				}
			]
		}]
	},
	{
		slug: "la-roche",
		name: "La Roche Redhawks",
		short: "La Roche",
		sport: "College",
		league: "AMCC · Division III",
		season: "2026–27",
		phase: "In season",
		record: "1–9",
		place: "Men’s basketball · McCandless",
		coach: "Men’s basketball",
		venue: "McCandless",
		summary: "La Roche is 1–9 after an 81–65 loss at Case Western Reserve on Dec. 11.",
		image: "/clubs/la-roche-play.jpg",
		imageAlt: "La Roche players in white jerseys on the floor",
		groups: [{
			id: "mbb",
			title: "Men’s basketball",
			stats: [
				{
					label: "Record",
					value: "1–9",
					hint: "0–0 AMCC on the Dec. 11 box"
				},
				{
					label: "Last game",
					value: "L 81–65",
					hint: "at Case Western Reserve"
				},
				{
					label: "Half",
					value: "45–27",
					hint: "Case led at the break"
				}
			],
			plays: [{
				mark: "Dec 11",
				text: "Case Western leads 45–27 at half and wins 81–65 in Cleveland. La Roche falls to 1–9.",
				score: true
			}]
		}]
	}
];
/** Varsity programs with a record printed on an official site, Dec. 15, 2026. */
var programsBySlug = {
	panthers: [
		{
			sport: "Men’s basketball",
			record: "10–1",
			note: "0–0 ACC. Lost to West Virginia 93–59. Drexel is tonight."
		},
		{
			sport: "Women’s basketball",
			record: "8–2",
			note: "1–0 ACC. Beat Georgia Tech 70–67. Mercyhurst is Dec. 17."
		},
		{
			sport: "Volleyball",
			record: "33–1",
			note: "19–1 ACC. Swept No. 6 Florida. Final Four vs Wisconsin Dec. 17."
		},
		{
			sport: "Wrestling",
			record: "4–3",
			note: "Lost 11–22 to No. 18 Oklahoma on Dec. 12."
		},
		{
			sport: "Football",
			record: "6–6",
			note: "3–6 ACC. Fenway Bowl vs James Madison, Dec. 26."
		},
		{
			sport: "Men’s soccer",
			record: "9–5–4",
			note: "4–2–2 ACC. Season ended with a 0–1 double-OT loss to Grand Canyon."
		},
		{
			sport: "Women’s soccer",
			record: "7–8–3",
			note: "1–7–2 ACC. Closed 2–2 at SMU."
		},
		{
			sport: "Men’s swimming",
			record: "1–2",
			note: "Dual record. Diving is at Winter Nationals."
		},
		{
			sport: "Women’s swimming",
			record: "4–0",
			note: "Dual record as posted."
		},
		{
			sport: "Cross country",
			record: "10th / 15th",
			note: "ACC finish, men then women. NCAA meet was Nov. 21."
		},
		{
			sport: "Softball",
			record: "5–0 fall",
			note: "Fall ball only. Last win was 9–0 vs Case Western, Oct. 4."
		},
		{
			sport: "Baseball",
			record: "Not started",
			note: "First listed game is the Puerto Rico Challenge in February."
		},
		{
			sport: "Gymnastics",
			record: "Not started",
			note: "Panther Preview is Dec. 18."
		}
	],
	duquesne: [
		{
			sport: "Men’s basketball",
			record: "8–3",
			note: "0–0 A-10. Beat Canisius 85–67. Delaware is tonight."
		},
		{
			sport: "Women’s basketball",
			record: "12–1",
			note: "1–0 A-10. Beat Western Michigan 66–48. At Akron Dec. 17."
		},
		{
			sport: "Football",
			record: "6–5",
			note: "5–2 NEC, co-champions. Closed 24–17 at Central Connecticut."
		},
		{
			sport: "Men’s soccer",
			record: "10–6–2",
			note: "6–2–0 A-10. Season ended with a 2–5 loss to Fordham."
		},
		{
			sport: "Women’s soccer",
			record: "5–9–4",
			note: "2–5–3 A-10. Closed with a 0–3 loss at La Salle."
		},
		{
			sport: "Volleyball",
			record: "18–12",
			note: "9–9 in conference. Lost 1–3 to Loyola Chicago in the A-10 tournament."
		},
		{
			sport: "Women’s bowling",
			record: "32–28",
			note: "In season. Last match was a loss to FDU at the NEC meet."
		},
		{
			sport: "Women’s lacrosse",
			record: "Not started",
			note: "2027 schedule is posted at 0–0."
		}
	],
	"robert-morris": [
		{
			sport: "Men’s basketball",
			record: "3–9",
			note: "0–2 Horizon. Valentine scored 31 vs Monmouth. Vermont is Dec. 20."
		},
		{
			sport: "Women’s basketball",
			record: "6–5",
			note: "1–1 Horizon. Beat Shippensburg 73–17. At West Virginia tonight."
		},
		{
			sport: "Women’s hockey",
			record: "9–8–2",
			note: "Beat Assumption 4–2 on Dec. 5."
		},
		{
			sport: "Men’s hockey",
			record: "W 3–1",
			note: "Beat Canisius Dec. 5. The season record was not posted."
		},
		{
			sport: "Football",
			record: "6–6",
			note: "4–3 NEC. Season ended with a 22–26 loss to LIU."
		}
	],
	"carnegie-mellon": [
		{
			sport: "Men’s basketball",
			record: "5–3",
			note: "0–0 UAA. Beat Middlebury 90–60. Next is at Chatham, Dec. 19."
		},
		{
			sport: "Women’s basketball",
			record: "6–2",
			note: "0–0 UAA. Beat Mt. Aloysius 88–49. Mount Union is Dec. 16."
		},
		{
			sport: "Football",
			record: "6–5",
			note: "4–3 Centennial. Bowl-series win at Stevenson, 35–16."
		},
		{
			sport: "Men’s soccer",
			record: "15–4–4",
			note: "3–2–2 UAA. Lost the NCAA semifinal to Cortland, 0–1 in OT."
		},
		{
			sport: "Women’s soccer",
			record: "11–4–3",
			note: "4–2–1 UAA. Lost to Lynchburg 2–1 in double OT."
		},
		{
			sport: "Volleyball",
			record: "28–6",
			note: "4–3 UAA. Lost the NCAA quarterfinal to Batten, 3–1."
		},
		{
			sport: "Men’s cross country",
			record: "19th",
			note: "NCAA. Second at the UAA meet."
		},
		{
			sport: "Women’s cross country",
			record: "10th",
			note: "NCAA, of 32 teams. Fourth at the UAA meet."
		},
		{
			sport: "Indoor track",
			record: "Not started",
			note: "First meet is Jan. 23."
		}
	],
	"slippery-rock": [
		{
			sport: "Men’s basketball",
			record: "4–4",
			note: "0–2 PSAC. Lost to Millersville 89–91 on Dec. 5."
		},
		{
			sport: "Women’s basketball",
			record: "5–3",
			note: "1–1 PSAC. Lost to Millersville 64–79 on Dec. 5."
		},
		{
			sport: "Football",
			record: "14–1",
			note: "PSAC champions. Lost the national semifinal to Harding, 42–35."
		},
		{
			sport: "Men’s soccer",
			record: "5–6–7",
			note: "3–3–4. Lost the PSAC quarterfinal at Millersville, 0–2."
		},
		{
			sport: "Women’s soccer",
			record: "15–4–3",
			note: "13–1–2. Last listed result was a 0–1 loss to Frostburg State."
		},
		{
			sport: "Volleyball",
			record: "8–18",
			note: "2–12 PSAC West. Closed with a 3–2 win over Seton Hill."
		},
		{
			sport: "Men’s cross country",
			record: "7th",
			note: "PSAC championship meet."
		},
		{
			sport: "Women’s cross country",
			record: "5th",
			note: "PSAC championship meet."
		},
		{
			sport: "Baseball",
			record: "Not started",
			note: "2027 schedule is posted at 0–0."
		}
	],
	"pennwest-california": [
		{
			sport: "Men’s basketball",
			record: "4–4",
			note: "Beat Waynesburg 84–58 on Dec. 12."
		},
		{
			sport: "Women’s basketball",
			record: "4–4",
			note: "Beat Salem 78–70 on Dec. 9."
		},
		{
			sport: "Football",
			record: "9–4",
			note: "Playoff loss at Slippery Rock, 21–42, on Nov. 28."
		},
		{
			sport: "Men’s soccer",
			record: "4–9–4",
			note: "3–6–1 PSAC West. Closed with a 4–1 win over Pitt-Johnstown."
		},
		{
			sport: "Volleyball",
			record: "10–18",
			note: "4–9 PSAC after a 3–2 win at Slippery Rock on Nov. 6."
		},
		{
			sport: "Men’s cross country",
			record: "11th",
			note: "PSAC championship meet."
		},
		{
			sport: "Women’s cross country",
			record: "7th",
			note: "PSAC. 16th at the NCAA regional."
		}
	],
	washjeff: [
		{
			sport: "Men’s basketball",
			record: "4–4",
			note: "2–0 PAC. Beat Chatham 102–79. At Pitt-Bradford tonight."
		},
		{
			sport: "Women’s basketball",
			record: "6–2",
			note: "2–0 PAC. Beat Chatham 50–36. At Franciscan tonight."
		},
		{
			sport: "Football",
			record: "9–2",
			note: "7–0 PAC. Playoff loss to Christopher Newport, 27–37."
		},
		{
			sport: "Softball",
			record: "Not started",
			note: "2027 schedule is posted at 0–0."
		},
		{
			sport: "Men’s lacrosse",
			record: "Not started",
			note: "2027 schedule is posted at 0–0."
		}
	],
	geneva: [{
		sport: "Men’s basketball",
		record: "6–3",
		note: "2–1 PAC. Beat Grove City 75–61. Maverick Ball scored 34."
	}, {
		sport: "Football",
		record: "4–6",
		note: "2–5 PAC. Caleb Romano threw for 2,676 yards."
	}],
	"seton-hill": [{
		sport: "Men’s basketball",
		record: "5–3",
		note: "1–1 PSAC. Beat Shippensburg 97–67. East Stroudsburg is today."
	}, {
		sport: "Football",
		record: "4–7",
		note: "4–6 PSAC. Shut out PennWest California, 29–0."
	}],
	"saint-vincent": [
		{
			sport: "Men’s basketball",
			record: "7–3",
			note: "3–1 PAC. Beat Grove City 82–59 on Dec. 12."
		},
		{
			sport: "Women’s basketball",
			record: "6–4",
			note: "3–1 PAC. Lost at Grove City 63–57 on Dec. 12."
		},
		{
			sport: "Football",
			record: "5–4",
			note: "3–4 PAC. First winning season since 2011."
		}
	],
	"point-park": [{
		sport: "Men’s basketball",
		record: "1–6",
		note: "1–2 MEC through the Dec. 9 loss to West Liberty, 71–52."
	}],
	chatham: [{
		sport: "Men’s basketball",
		record: "4–6",
		note: "2–3 PAC. Beat Thiel 89–62. Drew Vizenor had 30 and 11."
	}, {
		sport: "Women’s basketball",
		record: "3–5",
		note: "1–3 PAC. Beat Carlow 83–60, the first home win."
	}],
	carlow: [{
		sport: "Women’s basketball",
		record: "0–7",
		note: "Through the Dec. 7 loss at Chatham, 83–60."
	}],
	"la-roche": [{
		sport: "Men’s basketball",
		record: "1–9",
		note: "Lost at Case Western Reserve, 81–65, on Dec. 11."
	}]
};
var updatedLabel = "Dec. 15, 2026";
var clubs = [...[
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
		summary: "A 27–9 Monday loss in Jacksonville dropped Pittsburgh to third in the North. They still hold the last AFC wild-card spot.",
		next: {
			when: "Sun, Dec. 20",
			detail: "vs Baltimore Ravens · Acrisure Stadium"
		},
		form: [
			"L",
			"L",
			"W",
			"W",
			"L"
		],
		image: "/clubs/steelers-team.jpg",
		imageAlt: "Steelers players running out of the tunnel",
		groups: [
			{
				id: "call",
				title: "Play-by-play",
				blurb: "Monday night in the rain at EverBank. Jacksonville 27, Pittsburgh 9. Pittsburgh never reached the end zone.",
				plays: [
					{
						mark: "Q1",
						text: "Alex Highsmith recovers Trevor Lawrence’s backward pass. Chris Boswell kicks a field goal. Steelers lead."
					},
					{
						mark: "Q1",
						text: "Mason Rudolph hits D.K. Metcalf for 54 yards. Boswell adds another. Still no touchdown.",
						score: true
					},
					{
						mark: "Q2",
						text: "J.K. Dobbins, in his Jacksonville debut, scores from 8 yards. The lead is gone.",
						score: true
					},
					{
						mark: "Q2",
						text: "Bhayshul Tuten takes a direct snap and scores from 5. Lawrence is lined up at receiver.",
						score: true
					},
					{
						mark: "Q3",
						text: "Boswell’s 54-yarder makes it 17–9. Those are the only Steelers points of the night.",
						score: true
					},
					{
						mark: "Q3",
						text: "Jacksonville grinds 15 plays and 9:57 off the clock. Cam Little’s field goal makes it 20–9.",
						score: true
					},
					{
						mark: "8:15",
						text: "Travis Hunter dives in front of Germie Bernard. Lawrence finds Jakobi Meyers from 5 yards. 27–9.",
						score: true
					},
					{
						mark: "Late",
						text: "Cameron Heyward intercepts. Pittsburgh is stopped on fourth down three times after halftime. Final, 27–9."
					}
				]
			},
			{
				id: "record",
				title: "Record",
				blurb: "Still the last wild-card spot. Division title is a long shot.",
				stats: [
					{
						label: "Record",
						value: "8–5",
						hint: "Through Week 14"
					},
					{
						label: "Playoff berth",
						value: "85%",
						hint: "Division title 21%"
					},
					{
						label: "Seed",
						value: "No. 7",
						hint: "AFC wild card"
					},
					{
						label: "Division",
						value: "3rd",
						hint: "AFC North, 2–2"
					}
				]
			},
			{
				id: "offense",
				title: "Offense",
				stats: [
					{
						label: "Points / game",
						value: "20.2",
						hint: "25th in the NFL"
					},
					{
						label: "Yards / game",
						value: "305.5",
						hint: "24th"
					},
					{
						label: "Rush yards",
						value: "104.2",
						hint: "Per game, 24th"
					},
					{
						label: "Pass yards",
						value: "201.2",
						hint: "Per game, 21st"
					}
				]
			},
			{
				id: "defense",
				title: "Defense",
				stats: [
					{
						label: "Points allowed",
						value: "18.7",
						hint: "5th in the NFL"
					},
					{
						label: "Yards allowed",
						value: "302.9",
						hint: "Per game, 5th"
					},
					{
						label: "Rush defense",
						value: "84.5",
						hint: "Yards per game, 1st"
					},
					{
						label: "Pass defense",
						value: "218.4",
						hint: "Yards per game, 13th"
					}
				]
			},
			{
				id: "passing",
				title: "Passing",
				players: [{
					name: "Aaron Rodgers",
					role: "QB",
					line: "2,241 yds",
					detail: "16 TD · 6 INT · 60.9%"
				}]
			},
			{
				id: "rushing",
				title: "Rushing",
				players: [{
					name: "Jaylen Warren",
					role: "RB",
					line: "898 yds",
					detail: "186 att · 4.8 avg · 2 TD"
				}]
			},
			{
				id: "receiving",
				title: "Receiving",
				blurb: "Yardage is the last published board before Monday’s game.",
				players: [{
					name: "D.K. Metcalf",
					role: "WR",
					line: "529 yds",
					detail: "Receiving lead entering Week 15"
				}]
			},
			{
				id: "north",
				title: "AFC North",
				standingsHint: "Wins",
				standings: [
					{
						team: "Bengals",
						line: "9–4 · No. 4",
						value: 9
					},
					{
						team: "Browns",
						line: "8–5 · No. 6",
						value: 8
					},
					{
						team: "Steelers",
						line: "8–5 · No. 7",
						value: 8,
						us: true
					},
					{
						team: "Ravens",
						line: "4–9",
						value: 4
					}
				]
			},
			{
				id: "schedule",
				title: "Schedule",
				results: [
					{
						date: "Dec 14",
						opponent: "at Jaguars",
						score: "9–27",
						outcome: "L"
					},
					{
						date: "Dec 6",
						opponent: "Texans",
						score: "13–10",
						outcome: "W"
					},
					{
						date: "Nov 27",
						opponent: "Broncos",
						score: "27–5",
						outcome: "W"
					},
					{
						date: "Nov 22",
						opponent: "at Eagles",
						score: "16–19",
						outcome: "L"
					},
					{
						date: "Nov 15",
						opponent: "at Bengals",
						score: "18–38",
						outcome: "L"
					},
					{
						date: "Nov 1",
						opponent: "Browns",
						score: "27–6",
						outcome: "W"
					}
				],
				schedule: [
					{
						when: "Dec 20",
						detail: "vs Ravens"
					},
					{
						when: "Dec 27",
						detail: "vs Panthers"
					},
					{
						when: "Jan 3",
						detail: "at Titans"
					},
					{
						when: "Jan 10",
						detail: "at Ravens"
					}
				]
			}
		]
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
		summary: "Nine points out of a wild card after 33 games. Scoring is thin, and the power play is near the bottom of the league.",
		next: {
			when: "Tonight, 7:00 p.m. ET",
			detail: "vs Tampa Bay Lightning · PPG Paints Arena"
		},
		form: [
			"W",
			"W",
			"L",
			"W"
		],
		image: "/clubs/penguins-team.jpg",
		imageAlt: "Penguins players celebrating on the ice",
		groups: [
			{
				id: "call",
				title: "Play-by-play",
				blurb: "Saturday in Tampa. Penguins 2, Lightning 1. Crosby scored in regulation, then won it in the shootout.",
				plays: [
					{
						mark: "2nd",
						text: "Sidney Crosby scores on the power play. Pittsburgh leads 1–0.",
						score: true
					},
					{
						mark: "Reg",
						text: "Tampa Bay finds an equalizer. It will not be settled in 60 minutes."
					},
					{
						mark: "SO",
						text: "Crosby takes the only shootout goal. Penguins leave with a 2–1 win.",
						score: true
					}
				]
			},
			{
				id: "record",
				title: "Record",
				stats: [
					{
						label: "Record",
						value: "13–18–2",
						hint: "33 games"
					},
					{
						label: "Points",
						value: "28",
						hint: "Points % .424"
					},
					{
						label: "Playoff odds",
						value: "4%",
						hint: "9 pts out of a wild card"
					},
					{
						label: "Last 10",
						value: "6–4–0",
						hint: "Home 7–8–1 · Road 6–10–1"
					}
				]
			},
			{
				id: "scoring",
				title: "Scoring",
				stats: [{
					label: "Goals for",
					value: "96",
					hint: "About 2.9 per game"
				}, {
					label: "Goals against",
					value: "113",
					hint: "About 3.4 per game"
				}],
				players: [
					{
						name: "Evgeni Malkin",
						role: "C",
						line: "29 pts",
						detail: "11 G · 18 A · 29 GP"
					},
					{
						name: "Erik Karlsson",
						role: "D",
						line: "27 pts",
						detail: "3 G · 24 A"
					},
					{
						name: "Sidney Crosby",
						role: "C",
						line: "22 pts",
						detail: "10 G · 12 A · 33 GP"
					},
					{
						name: "Tommy Novak",
						role: "C",
						line: "21 pts",
						detail: "11 G · 10 A"
					},
					{
						name: "Ben Kindel",
						role: "C",
						line: "18 pts",
						detail: "6 G · 12 A · 30 GP"
					}
				]
			},
			{
				id: "special",
				title: "Special teams",
				stats: [{
					label: "Power play",
					value: "18.2%",
					hint: "28th in the NHL · 16/88"
				}, {
					label: "Penalty kill",
					value: "78.3%",
					hint: "17th–18th"
				}]
			},
			{
				id: "goalies",
				title: "Goaltending",
				players: [{
					name: "Arturs Silovs",
					role: "G",
					line: ".879 SV%",
					detail: "19 starts · 3.19 GAA"
				}, {
					name: "Sergei Murashov",
					role: "G",
					line: "14 starts",
					detail: "The other half of the tandem"
				}]
			},
			{
				id: "metro",
				title: "Metropolitan",
				standingsHint: "Points",
				standings: [
					{
						team: "Hurricanes",
						line: "25–4–3 · 53",
						value: 53
					},
					{
						team: "Devils",
						line: "25–8–0 · 50",
						value: 50
					},
					{
						team: "Rangers",
						line: "17–14–2 · 36",
						value: 36
					},
					{
						team: "Islanders",
						line: "14–11–7 · 35",
						value: 35
					},
					{
						team: "Capitals",
						line: "17–13–0 · 34",
						value: 34
					},
					{
						team: "Flyers",
						line: "12–17–6 · 30",
						value: 30
					},
					{
						team: "Blue Jackets",
						line: "14–16–1 · 29",
						value: 29
					},
					{
						team: "Penguins",
						line: "13–18–2 · 28",
						value: 28,
						us: true
					}
				]
			},
			{
				id: "recent",
				title: "Recent",
				results: [
					{
						date: "Dec 12",
						opponent: "at Lightning",
						score: "2–1",
						outcome: "W"
					},
					{
						date: "Dec 10",
						opponent: "at Panthers",
						score: "0–2",
						outcome: "L"
					},
					{
						date: "Dec 8",
						opponent: "Blackhawks",
						score: "5–3",
						outcome: "W"
					},
					{
						date: "Dec 6",
						opponent: "Sharks",
						score: "3–2",
						outcome: "W"
					}
				],
				schedule: [{
					when: "Dec 15",
					detail: "vs Lightning, 7:00 p.m. ET"
				}]
			}
		]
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
		summary: "A win on the last day ended an eight-year run of losing seasons. Third in the Central, and done until spring.",
		image: "/clubs/pirates-team.jpg",
		imageAlt: "Paul Skenes pitching in a Pirates uniform",
		groups: [
			{
				id: "call",
				title: "Play-by-play",
				blurb: "September 27, the last day. A win against Detroit ends eight straight losing seasons.",
				plays: [{
					mark: "Final",
					text: "Pittsburgh beats Detroit on the last day of the season.",
					score: true
				}, {
					mark: "82–80",
					text: "The win ends an eight-year run of losing seasons. Third in the NL Central, 21 games back of Milwaukee."
				}]
			},
			{
				id: "record",
				title: "Record",
				stats: [
					{
						label: "Record",
						value: "82–80",
						hint: ".506"
					},
					{
						label: "Place",
						value: "3rd",
						hint: "21 games back"
					},
					{
						label: "Run diff",
						value: "+28",
						hint: "767 runs scored"
					},
					{
						label: "Last 10",
						value: "7–3",
						hint: "Closed the year hot"
					}
				]
			},
			{
				id: "hitting",
				title: "Hitting",
				stats: [
					{
						label: "Average",
						value: ".253",
						hint: "5th in MLB"
					},
					{
						label: "OPS",
						value: ".734",
						hint: "6th"
					},
					{
						label: "Home runs",
						value: "186",
						hint: "13th"
					},
					{
						label: "Runs",
						value: "767",
						hint: "6th"
					}
				],
				players: [
					{
						name: "Brandon Lowe",
						role: "2B",
						line: "35 HR",
						detail: ".260 · 96 RBI · 150 G"
					},
					{
						name: "Bryan Reynolds",
						role: "LF",
						line: ".261",
						detail: "17 HR · 72 RBI · 102 R"
					},
					{
						name: "Nick Gonzales",
						role: "3B",
						line: ".303",
						detail: "6 HR · 61 RBI"
					},
					{
						name: "Oneil Cruz",
						role: "OF",
						line: "20 HR",
						detail: ".280 · 30 SB · 97 G"
					}
				]
			},
			{
				id: "pitching",
				title: "Pitching",
				stats: [
					{
						label: "Team ERA",
						value: "4.14",
						hint: "16th in MLB"
					},
					{
						label: "WHIP",
						value: "1.30",
						hint: "17th"
					},
					{
						label: "K/9",
						value: "9.3",
						hint: "5th"
					}
				],
				players: [{
					name: "Paul Skenes",
					role: "RHP",
					line: "3.82 ERA",
					detail: "10–11 · 174.1 IP · 200 K"
				}, {
					name: "Braxton Ashcraft",
					role: "RHP",
					line: "3.65 ERA",
					detail: "28 starts"
				}]
			},
			{
				id: "central",
				title: "NL Central",
				standingsHint: "Wins",
				standings: [
					{
						team: "Brewers",
						line: "103–59",
						value: 103
					},
					{
						team: "Cubs",
						line: "89–73 · 14 GB",
						value: 89
					},
					{
						team: "Pirates",
						line: "82–80 · 21 GB",
						value: 82,
						us: true
					},
					{
						team: "Cardinals",
						line: "77–85",
						value: 77
					},
					{
						team: "Reds",
						line: "75–87",
						value: 75
					}
				]
			}
		]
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
		summary: "Football is bowl-bound at 6–6. Men’s basketball is 10–1 and plays Drexel tonight at the Petersen Events Center after a 93–59 loss to West Virginia.",
		next: {
			when: "Sat, Dec. 26 · 2:00 p.m. ET",
			detail: "vs James Madison · Fenway Bowl, Boston"
		},
		form: [
			"W",
			"L",
			"L",
			"L"
		],
		image: "/clubs/panthers-team.jpg",
		imageAlt: "A Pitt ballcarrier in navy and gold",
		groups: [
			{
				id: "call",
				title: "Play-by-play",
				blurb: "November 28 at California. Pitt 17, Cal 41. The regular season ends on three interceptions.",
				plays: [
					{
						mark: "2nd",
						text: "Dailey is intercepted and the return goes for a touchdown.",
						score: true
					},
					{
						mark: "2nd",
						text: "A second Dailey interception is also brought back. Two of his three picks become scores.",
						score: true
					},
					{
						mark: "Final",
						text: "California 41, Pitt 17. The Panthers finish 6–6 and head to the Fenway Bowl without a named quarterback."
					}
				]
			},
			{
				id: "mbb",
				title: "Men’s basketball",
				blurb: "10–1 and ranked as high as No. 23, then a 93–59 loss to West Virginia. Drexel is tonight at the Pete.",
				stats: [
					{
						label: "Record",
						value: "10–1",
						hint: "0–0 in the ACC"
					},
					{
						label: "Home",
						value: "5–0",
						hint: "Road 2–0 · Neutral 3–1"
					},
					{
						label: "Last game",
						value: "L 93–59",
						hint: "vs West Virginia, Dec. 9"
					},
					{
						label: "Tonight",
						value: "Drexel",
						hint: "7:00 p.m. at the Pete"
					}
				],
				players: [{
					name: "Jonathan Powell",
					role: "G",
					line: "12 pts",
					detail: "vs West Virginia · 3-of-5 from three"
				}, {
					name: "Baye Ndongo",
					role: "F",
					line: "12 pts",
					detail: "7 rebounds · 3 steals vs West Virginia"
				}],
				plays: [
					{
						mark: "Dec 9",
						text: "No. 23 Pitt meets West Virginia at PPG Paints Arena and loses 93–59. First defeat after 10 straight wins.",
						score: true
					},
					{
						mark: "2nd",
						text: "Jonathan Powell scores 10 of his 12 after halftime. Baye Ndongo finishes with 12 points, seven rebounds, and three steals."
					},
					{
						mark: "Tonight",
						text: "Drexel (5–5) at Petersen Events Center, 7:00 p.m."
					}
				],
				schedule: [
					{
						when: "Dec 15",
						detail: "vs Drexel, 7:00 p.m."
					},
					{
						when: "Dec 18",
						detail: "vs Georgia State, 7:00 p.m."
					},
					{
						when: "Dec 21",
						detail: "vs Cleveland State, 7:00 p.m."
					},
					{
						when: "Jan 2",
						detail: "vs Miami, 2:00 p.m."
					}
				]
			},
			{
				id: "record",
				title: "Football",
				stats: [
					{
						label: "Overall",
						value: "6–6",
						hint: "12 games"
					},
					{
						label: "ACC",
						value: "3–6",
						hint: "Tied with Virginia Tech"
					},
					{
						label: "Differential",
						value: "+47",
						hint: "324 for, 277 against"
					},
					{
						label: "Coach",
						value: "12th",
						hint: "Season for Narduzzi"
					}
				]
			},
			{
				id: "offense",
				title: "Offense",
				stats: [{
					label: "Points / game",
					value: "27.0",
					hint: "324 points"
				}, {
					label: "Quarterback",
					value: "Open",
					hint: "Heintschel is out"
				}],
				players: [{
					name: "Geriner or Dailey",
					role: "QB",
					line: "Unsettled",
					detail: "Staff has not named a bowl starter"
				}]
			},
			{
				id: "defense",
				title: "Defense",
				stats: [{
					label: "Points allowed",
					value: "23.1",
					hint: "Per game"
				}, {
					label: "Points against",
					value: "277",
					hint: "In 12 games"
				}]
			},
			{
				id: "acc",
				title: "ACC",
				standingsHint: "Overall wins",
				standings: [
					{
						team: "Wake Forest",
						line: "12–1 · 9–1 ACC",
						value: 12
					},
					{
						team: "Miami",
						line: "11–2 · 9–1 ACC",
						value: 11
					},
					{
						team: "Louisville",
						line: "8–4 · 7–2",
						value: 8
					},
					{
						team: "North Carolina",
						line: "6–6 · 3–5",
						value: 6
					},
					{
						team: "Pitt",
						line: "6–6 · 3–6",
						value: 6,
						us: true
					},
					{
						team: "Virginia Tech",
						line: "6–6 · 3–6",
						value: 6
					},
					{
						team: "Florida State",
						line: "5–7 · 3–5",
						value: 5
					}
				]
			},
			{
				id: "bowl",
				title: "Bowl",
				blurb: "Wasabi Fenway Bowl against James Madison, who are 9–3.",
				schedule: [{
					when: "Dec 26",
					detail: "vs James Madison, 2:00 p.m. ET"
				}],
				results: [
					{
						date: "Nov 28",
						opponent: "at California",
						score: "17–41",
						outcome: "L"
					},
					{
						date: "Nov 21",
						opponent: "at Louisville",
						score: "10–42",
						outcome: "L"
					},
					{
						date: "Nov 13",
						opponent: "Florida State",
						score: "10–16",
						outcome: "L"
					},
					{
						date: "Oct 31",
						opponent: "Georgia Tech",
						score: "34–11",
						outcome: "W"
					}
				]
			}
		]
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
		summary: "Defending champions made the playoffs again, then lost the conference quarterfinal in extra time at Louisville.",
		image: "/clubs/riverhounds-team.jpg",
		imageAlt: "Riverhounds players celebrating a goal",
		groups: [
			{
				id: "call",
				title: "Play-by-play",
				blurb: "July 18 at home. Riverhounds 3, Louisville City 1. Trevor Amann scores three times in four minutes.",
				plays: [
					{
						mark: "47'",
						text: "Amann opens the scoring just after halftime.",
						score: true
					},
					{
						mark: "48'",
						text: "Amann again, a minute later. The South Side is on its feet.",
						score: true
					},
					{
						mark: "50'",
						text: "The hat trick is complete before the hour. 3–0.",
						score: true
					},
					{
						mark: "68'",
						text: "Louisville answers from the penalty spot. Wilson. It does not change the night.",
						score: true
					},
					{
						mark: "90'",
						text: "Final, 3–1. The defending champions take the derby."
					}
				]
			},
			{
				id: "record",
				title: "Record",
				stats: [
					{
						label: "Record",
						value: "13–11–6",
						hint: "30 matches"
					},
					{
						label: "Points",
						value: "45",
						hint: "5th in the East"
					},
					{
						label: "Goal diff",
						value: "+3",
						hint: "33 scored, 30 allowed"
					},
					{
						label: "Home gate",
						value: "5,318",
						hint: "Average, 10th in USL"
					}
				]
			},
			{
				id: "attack",
				title: "Attack",
				players: [
					{
						name: "Trevor Amann",
						role: "FW",
						line: "9 goals",
						detail: "2 assists · 28 GP"
					},
					{
						name: "Albert Dikwa",
						role: "FW",
						line: "6 goals",
						detail: "2 assists · 23 GP"
					},
					{
						name: "Sam Bassett",
						role: "FW",
						line: "6 goals",
						detail: "1 assist · 26 GP"
					},
					{
						name: "Charles Ahl",
						role: "MF",
						line: "5 assists",
						detail: "2 goals · 29 GP"
					},
					{
						name: "Eliot Goldthorp",
						role: "MF",
						line: "3 goals",
						detail: "1 assist · 27 GP"
					}
				]
			},
			{
				id: "east",
				title: "Eastern",
				standingsHint: "Points, final",
				standings: [
					{
						team: "Tampa Bay",
						line: "18–5–7 · 61",
						value: 61
					},
					{
						team: "Charleston",
						line: "16–9–5 · 53",
						value: 53
					},
					{
						team: "Detroit",
						line: "14–7–9 · 51",
						value: 51
					},
					{
						team: "Louisville",
						line: "13–9–8 · 47",
						value: 47
					},
					{
						team: "Riverhounds",
						line: "13–11–6 · 45",
						value: 45,
						us: true
					},
					{
						team: "Hartford",
						line: "10–7–13 · 43",
						value: 43
					},
					{
						team: "Rhode Island",
						line: "12–12–6 · 42",
						value: 42
					},
					{
						team: "Miami FC",
						line: "9–12–9 · 36",
						value: 36
					}
				]
			},
			{
				id: "playoffs",
				title: "Playoffs",
				blurb: "Conference quarterfinal, extra time.",
				results: [{
					date: "Oct 30",
					opponent: "at Louisville",
					score: "0–1 AET",
					outcome: "L",
					note: "Conference quarterfinal"
				}]
			},
			{
				id: "cup",
				title: "Open Cup",
				results: [{
					date: "Apr 15",
					opponent: "NY Red Bulls",
					score: "1–3",
					outcome: "L",
					note: "Round of 32"
				}]
			}
		]
	}
], ...colleges].map((club) => {
	const programs = programsBySlug[club.slug];
	return programs ? {
		...club,
		programs
	} : club;
});
function getClub(slug) {
	return clubs.find((club) => club.slug === slug);
}
function clubPlayers(club) {
	return club.groups.flatMap((group) => (group.players ?? []).map((player) => ({
		group,
		player
	})));
}
function pointsPct(club) {
	if (club.slug === "steelers") return 8 / 13;
	if (club.slug === "penguins") return 28 / 66;
	if (club.slug === "pirates") return 82 / 162;
	if (club.slug === "panthers") return 6 / 12;
	return 45 / 90;
}
var usePins = create()(persist((set, get) => ({
	slugs: [],
	toggle: (slug) => {
		set({ slugs: get().slugs.includes(slug) ? get().slugs.filter((item) => item !== slug) : [...get().slugs, slug] });
	}
}), {
	name: "three-rivers-pins",
	storage: safeJSONStorage
}));
function Masthead() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-20 border-b border-line bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-1 bg-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-9 place-items-center rounded-control bg-gold font-display text-base font-semibold text-ink",
					children: "S"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-display text-xl leading-none font-semibold tracking-tight",
						children: "Sportsburgh"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-sm text-muted",
						children: ["Pittsburgh sports · ", updatedLabel]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/edge",
				className: "inline-flex h-11 shrink-0 items-center rounded-full border border-gold px-4 text-sm font-semibold text-gold",
				children: "Edge"
			})]
		})]
	});
}
var markClass = {
	W: "bg-win text-ink",
	L: "bg-loss text-ink",
	T: "bg-draw text-ink",
	O: "bg-draw text-ink"
};
function FormStrip({ marks }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "flex gap-1.5",
		"aria-label": "Recent results, oldest first",
		children: marks.map((mark, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: cn("grid size-7 place-items-center rounded-full font-mono text-xs", markClass[mark]),
			children: mark
		}, `${mark}-${index}`))
	});
}
function PinButton({ slug, name }) {
	const slugs = usePins((state) => state.slugs);
	const toggle = usePins((state) => state.toggle);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setReady(usePins.persist.hasHydrated());
		return usePins.persist.onFinishHydration(() => setReady(true));
	}, []);
	const pinned = ready && slugs.includes(slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": pinned,
		"aria-label": pinned ? `Unpin ${name}` : `Pin ${name}`,
		onClick: (event) => {
			event.preventDefault();
			event.stopPropagation();
			toggle(slug);
		},
		className: cn("grid size-11 place-items-center rounded-control border border-line text-muted transition-colors duration-150", pinned && "border-gold text-gold"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
			className: "size-4",
			strokeWidth: 1.75,
			fill: pinned ? "currentColor" : "none"
		})
	});
}
function useHydratedPins() {
	const slugs = usePins((state) => state.slugs);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setReady(usePins.persist.hasHydrated());
		return usePins.persist.onFinishHydration(() => setReady(true));
	}, []);
	return ready ? slugs : [];
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-BxOcYrLB.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-CMKxv3oW.css";
var APP_NAME = "Sportsburgh";
var Route$3 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Pittsburgh sports stats for the Steelers, Penguins, Pirates, Pitt Panthers, and Riverhounds."
			},
			{
				name: "theme-color",
				content: "#070708"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Outfit:wght@400;500;600&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "min-h-screen bg-bg text-fg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Masthead, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var categories = [
	"Football",
	"Hockey",
	"Baseball",
	"Soccer",
	"College"
];
function deskSearch(search) {
	return {
		cat: categories.includes(search.cat) ? search.cat : "Football",
		mode: search.mode === "Players" ? "Players" : "Teams",
		school: typeof search.school === "string" && search.school ? search.school : "all",
		team: text(search.team),
		player: text(search.player),
		group: text(search.group),
		sport: text(search.sport)
	};
}
function nextSearch(patch) {
	return {
		cat: patch.cat,
		mode: patch.mode ?? "Teams",
		school: patch.school ?? "all",
		team: patch.team,
		player: patch.player,
		group: patch.group,
		sport: patch.sport
	};
}
function text(value) {
	return typeof value === "string" && value ? value : void 0;
}
var $$splitComponentImporter$2 = () => import("./routes-Bntk1p-w.mjs");
var Route$2 = createFileRoute("/")({
	validateSearch: deskSearch,
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./edge-BEVZH5bt.mjs");
var Route$1 = createFileRoute("/edge")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitNotFoundComponentImporter = () => import("./team._slug-BRbjN23B.mjs");
var $$splitComponentImporter = () => import("./team._slug-DutUBD4i.mjs");
var Route = createFileRoute("/team/$slug")({
	loader: ({ params }) => {
		const club = getClub(params.slug);
		if (!club) throw notFound();
		return { club };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
var rootRouteChildren = {
	IndexRoute: Route$2.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	EdgeRoute: Route$1.update({
		id: "/edge",
		path: "/edge",
		getParentRoute: () => Route$3
	}),
	TeamSlugRoute: Route.update({
		id: "/team/$slug",
		path: "/team/$slug",
		getParentRoute: () => Route$3
	})
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { FormStrip as a, clubs as c, useHydratedPins as d, nextSearch as i, pointsPct as l, Route as n, PinButton as o, categories as r, clubPlayers as s, router_exports as t, updatedLabel as u };
