import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./storage-BX4IZ2-0.mjs";
import { n as EDGE_PRICE, t as EDGE_BLURB } from "./edge-Bqb4FrSw.mjs";
import { J as require_jsx_runtime, Y as require_react, b as Link, y as getRouteApi } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Search } from "../_libs/lucide-react.mjs";
import { a as FormStrip, c as clubs, d as useHydratedPins, i as nextSearch, l as pointsPct, o as PinButton, r as categories, s as clubPlayers } from "./router-BxOcYrLB.mjs";
import { n as weeklyFor, t as InfoBoard } from "./info-board-BVNG0D-u.mjs";
import { a as Cell, i as Bar, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bntk1p-w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var rows = clubs.filter((club) => [
	"steelers",
	"penguins",
	"pirates",
	"panthers",
	"riverhounds"
].includes(club.slug)).map((club) => ({
	name: club.short,
	pct: Math.round(pointsPct(club) * 1e3) / 10
}));
function PulseChart() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line bg-surface p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl tracking-tight",
				children: "Season rate"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-subtle",
				children: "Win or points percentage"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-56",
			children: ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: "100%",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
					data: rows,
					barCategoryGap: "28%",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							dataKey: "name",
							tick: {
								fill: "var(--color-muted)",
								fontSize: 12
							},
							axisLine: false,
							tickLine: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							domain: [0, 100],
							tick: {
								fill: "var(--color-subtle)",
								fontSize: 12
							},
							axisLine: false,
							tickLine: false,
							width: 32
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							cursor: { fill: "var(--color-surface-2)" },
							contentStyle: {
								background: "var(--color-surface-2)",
								border: "1px solid var(--color-line)",
								borderRadius: 8,
								color: "var(--color-fg)",
								fontSize: 13
							},
							formatter: (value) => [`${value}%`, "Rate"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
							dataKey: "pct",
							radius: [
								6,
								6,
								0,
								0
							],
							children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: row.name === "Steelers" || row.name === "Penguins" ? "var(--color-gold)" : "var(--color-subtle)" }, row.name))
						})
					]
				})
			}) : null
		})]
	});
}
var homeRoute = getRouteApi("/");
var roster = clubs.flatMap((club) => clubPlayers(club).map(({ group, player }) => ({
	club,
	groupId: group.id,
	groupTitle: group.title,
	player
})));
function Board() {
	const search = homeRoute.useSearch();
	const category = search.cat ?? "Football";
	const school = category === "College" ? search.school ?? "all" : "all";
	const mode = search.mode ?? "Teams";
	const [query, setQuery] = (0, import_react.useState)("");
	const pins = useHydratedPins();
	const needle = query.trim().toLowerCase();
	const colleges = (0, import_react.useMemo)(() => clubs.filter((club) => club.sport === "College"), []);
	const inCategory = (0, import_react.useMemo)(() => {
		if (needle) return clubs.filter((club) => clubBlob(club).includes(needle));
		if (category === "College") return school === "all" ? colleges : colleges.filter((club) => club.slug === school);
		return clubs.filter((club) => club.sport === category);
	}, [
		category,
		colleges,
		needle,
		school
	]);
	const playersHere = (0, import_react.useMemo)(() => {
		const slugs = new Set(inCategory.map((club) => club.slug));
		return roster.filter((hit) => {
			if (!slugs.has(hit.club.slug)) return false;
			if (!needle) return true;
			return hit.player.name.toLowerCase().includes(needle) || hit.club.short.toLowerCase().includes(needle);
		});
	}, [inCategory, needle]);
	const active = resolveSelection(search.player && search.team && search.group ? {
		kind: "player",
		slug: search.team,
		groupId: search.group,
		name: search.player
	} : search.sport && search.team ? {
		kind: "program",
		slug: search.team,
		sport: search.sport
	} : {
		kind: "team",
		slug: search.team ?? ""
	}, inCategory, playersHere);
	const schoolClub = !needle && category === "College" && school !== "all" ? colleges.find((club) => club.slug === school) : void 0;
	const showPrograms = mode === "Teams" && Boolean(schoolClub?.programs?.length);
	const hideTeamList = mode === "Teams" && !needle && category === "College" && school === "all";
	const showDesk = hideTeamList;
	const heading = needle ? "Matches" : category === "College" && schoolClub ? schoolClub.short : category;
	const base = {
		cat: category,
		school
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "relative block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Search clubs or players"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle",
						strokeWidth: 1.75
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: "Search a club or player",
						className: "h-12 w-full rounded-control border border-line bg-surface pr-4 pl-10 text-base text-fg outline-none placeholder:text-subtle focus:border-gold"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "tablist",
				"aria-label": "Main categories",
				children: categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: category === item && !needle,
					search: nextSearch({
						cat: item,
						team: clubs.find((club) => club.sport === item)?.slug
					}),
					children: item
				}, item))
			}),
			category === "College" && !needle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				role: "tablist",
				"aria-label": "Colleges",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: school === "all",
					tone: "line",
					search: nextSearch({
						cat: "College",
						school: "all"
					}),
					children: "All colleges"
				}), colleges.map((club) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: school === club.slug,
					tone: "line",
					search: nextSearch({
						cat: "College",
						school: club.slug,
						team: club.slug
					}),
					children: club.short
				}, club.slug))]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				role: "tablist",
				"aria-label": "Select a team or a player",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: mode === "Teams",
					search: nextSearch({
						...base,
						mode: "Teams",
						team: active?.slug
					}),
					children: "Teams"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: mode === "Players",
					search: playerSearch(base, playersHere[0]),
					children: "Players"
				})]
			}),
			mode === "Players" ? playersHere.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No player lines posted on this desk."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "listbox",
				"aria-label": "Players",
				children: playersHere.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: active?.kind === "player" && active.slug === hit.club.slug && active.name === hit.player.name && active.groupId === hit.groupId,
					tone: "line",
					search: playerSearch(base, hit),
					children: hit.player.name
				}, `${hit.club.slug}-${hit.groupId}-${hit.player.name}`))
			}) : showPrograms && schoolClub ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				role: "listbox",
				"aria-label": `${schoolClub.short} teams`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: active?.kind === "team" && active.slug === schoolClub.slug,
					tone: "line",
					search: nextSearch({
						cat: "College",
						school: schoolClub.slug,
						team: schoolClub.slug
					}),
					children: schoolClub.short
				}), schoolClub.programs?.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: active?.kind === "program" && active.slug === schoolClub.slug && active.sport === item.sport,
					tone: "line",
					search: nextSearch({
						cat: "College",
						school: schoolClub.slug,
						team: schoolClub.slug,
						sport: item.sport
					}),
					children: item.sport
				}, item.sport))]
			}) : hideTeamList ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "listbox",
				"aria-label": "Teams",
				children: inCategory.map((club) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: (active?.kind === "team" || active?.kind === "program") && active.slug === club.slug,
					tone: "line",
					search: nextSearch({
						...base,
						mode: "Teams",
						team: club.slug
					}),
					children: club.short
				}, club.slug))
			}),
			showDesk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollegeDesk, { count: colleges.length }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spotlight, { selection: active }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 font-display text-xl tracking-tight",
				children: heading
			}), inCategory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card border border-line bg-surface px-4 py-8 text-center text-muted",
				children: "No club or player matches that."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 lg:grid-cols-2",
				children: inCategory.map((club) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClubCard, {
					club,
					pinned: pins.includes(club.slug),
					selected: !showDesk && active != null && active.kind !== "player" && active.slug === club.slug
				}, club.slug))
			})] }),
			!needle && category !== "College" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PulseChart, {}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoBoard, { clubs: inCategory }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/edge",
				className: "flex items-center justify-between gap-3 rounded-card border border-line border-t-2 border-t-gold bg-surface px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-gold",
						children: [
							"Edge · ",
							EDGE_PRICE,
							"/mo"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-base text-fg",
						children: EDGE_BLURB
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 text-sm font-semibold text-gold",
					children: "Open"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pb-6 text-sm text-subtle",
				children: "Compiled snapshot, not a live wire. Pins stay on this device. College is one desk. Each school sits under it, and only sports with a verified record are listed."
			})
		]
	});
}
function playerSearch(base, hit) {
	if (!hit) return nextSearch({
		...base,
		mode: "Players"
	});
	return nextSearch({
		...base,
		mode: "Players",
		team: hit.club.slug,
		group: hit.groupId,
		player: hit.player.name
	});
}
function Chip({ pressed, search, tone = "fill", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		search,
		resetScroll: false,
		"aria-current": pressed ? "page" : void 0,
		className: cn("inline-flex h-11 items-center rounded-full border px-4 text-sm no-underline", pressed ? tone === "line" ? "border-gold bg-surface-2 text-gold" : "border-gold bg-gold font-medium text-ink" : "border-line bg-surface text-muted"),
		children
	});
}
function CollegeDesk({ count }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line border-t-2 border-t-gold bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-gold",
				children: "College · Greater Pittsburgh"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 font-display text-3xl font-semibold tracking-tight",
				children: "All colleges"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-4xl leading-none font-semibold tabular-nums text-gold",
				children: count
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base text-muted",
				children: "Schools on the desk. Pick one, then a team or a player."
			})
		]
	});
}
function Spotlight({ selection }) {
	if (!selection) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-card border border-line bg-surface px-4 py-8 text-center text-muted",
		children: "Pick a team or a player."
	});
	if (selection.kind === "player") {
		const hit = roster.find((item) => item.club.slug === selection.slug && item.groupId === selection.groupId && item.player.name === selection.name);
		if (!hit) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-card border border-line border-t-2 border-t-gold bg-surface p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-gold",
					children: [
						hit.club.short,
						" · ",
						hit.groupTitle
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-3xl font-semibold tracking-tight",
					children: hit.player.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-4xl leading-none font-semibold tabular-nums text-gold",
					children: hit.player.line
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-base text-muted",
					children: [
						hit.player.role,
						" · ",
						hit.player.detail
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/team/$slug",
					params: { slug: hit.club.slug },
					className: "mt-4 inline-flex h-11 items-center rounded-control bg-gold px-4 text-sm font-semibold text-ink",
					children: [hit.club.short, " desk"]
				})
			]
		});
	}
	const club = clubs.find((item) => item.slug === selection.slug);
	if (!club) return null;
	const program = selection.kind === "program" ? club.programs?.find((item) => item.sport === selection.sport) : void 0;
	const stats = (program ? (club.groups.find((group) => group.title === program.sport)?.stats ?? []).filter((stat) => stat.label !== "Record") : club.groups.flatMap((group) => group.stats ?? [])).slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line border-t-2 border-t-gold bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-gold",
				children: program ? club.short : `${club.league} · ${club.phase}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 font-display text-3xl font-semibold tracking-tight",
				children: program ? program.sport : club.short
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-4xl leading-none font-semibold tabular-nums text-gold",
				children: program ? program.record : club.record
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base text-pretty text-muted",
				children: program ? program.note : club.place
			}),
			club.form && !program ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormStrip, { marks: club.form })
			}) : null,
			stats.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid grid-cols-2 gap-2",
				children: stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-control border border-line px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-subtle",
						children: stat.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-semibold tabular-nums",
						children: stat.value
					})]
				}, stat.label))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/team/$slug",
				params: { slug: club.slug },
				className: "mt-4 inline-flex h-11 items-center rounded-control bg-gold px-4 text-sm font-semibold text-ink",
				children: "The call"
			})
		]
	});
}
function resolveSelection(selection, teams, players) {
	if (selection.kind === "player") {
		if (players.find((item) => item.club.slug === selection.slug && item.groupId === selection.groupId && item.player.name === selection.name)) return selection;
		const fallback = players[0];
		return fallback ? {
			kind: "player",
			slug: fallback.club.slug,
			groupId: fallback.groupId,
			name: fallback.player.name
		} : null;
	}
	if (selection.kind === "program") {
		if (!selection.sport) {
			if (teams.some((club) => club.slug === selection.slug)) return {
				kind: "team",
				slug: selection.slug
			};
		} else if (teams.find((item) => item.slug === selection.slug)?.programs?.some((item) => item.sport === selection.sport)) return selection;
	}
	if (selection.kind === "team" && teams.some((club) => club.slug === selection.slug)) return selection;
	const first = teams[0];
	return first ? {
		kind: "team",
		slug: first.slug
	} : null;
}
function clubBlob(club) {
	return [
		club.name,
		club.short,
		club.league,
		weeklyFor(club.slug)?.name ?? "",
		...(club.programs ?? []).map((program) => program.sport),
		...club.groups.map((group) => group.title),
		...clubPlayers(club).map(({ player }) => player.name)
	].join(" ").toLowerCase();
}
function ClubCard({ club, pinned, selected }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("overflow-hidden rounded-card border border-t-2 border-t-gold bg-surface", selected ? "border-gold" : "border-line"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: club.image,
			alt: club.imageAlt,
			className: cn("w-full bg-ink", club.imageFit === "contain" ? "h-40 object-contain p-3" : "h-40 object-cover")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/team/$slug",
					params: { slug: club.slug },
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								club.league,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-subtle",
									children: " · "
								}),
								club.phase,
								pinned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold",
									children: " · Pinned"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-2xl tracking-tight",
							children: club.short
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-3xl leading-none font-semibold tabular-nums tracking-tight text-gold",
							children: club.record
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: club.place
						}),
						club.programs ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted",
							children: [club.programs.length, " teams on the desk"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-wrap gap-2",
							children: club.groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-full border border-line px-3 py-1 text-sm text-muted",
								children: group.title
							}, group.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinButton, {
					slug: club.slug,
					name: club.short
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center justify-between gap-3",
				children: [club.form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormStrip, { marks: club.form }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/team/$slug",
					params: { slug: club.slug },
					className: "inline-flex h-11 items-center rounded-control bg-gold px-4 text-sm font-semibold text-ink",
					children: "The call"
				})]
			})]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Board, {}) });
}
//#endregion
export { Home as component };
