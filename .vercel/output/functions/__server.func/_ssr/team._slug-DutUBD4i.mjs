import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./storage-BX4IZ2-0.mjs";
import { J as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as FormStrip, n as Route, o as PinButton } from "./router-BxOcYrLB.mjs";
import { t as InfoBoard } from "./info-board-BVNG0D-u.mjs";
import { a as Cell, i as Bar, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team._slug-DutUBD4i.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var outcomeClass = {
	W: "text-win",
	L: "text-loss",
	T: "text-muted",
	O: "text-muted"
};
function TeamView({ club }) {
	const [groupId, setGroupId] = (0, import_react.useState)(club.groups[0]?.id ?? "");
	(0, import_react.useEffect)(() => {
		setGroupId(club.groups[0]?.id ?? "");
	}, [club.slug, club.groups]);
	const group = club.groups.find((item) => item.id === groupId) ?? club.groups[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "inline-flex h-11 items-center gap-2 text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
						className: "size-4",
						strokeWidth: 1.75
					}), "All clubs"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinButton, {
					slug: club.slug,
					name: club.short
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-card border border-line bg-ink",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: club.image,
						alt: club.imageAlt,
						className: cn("w-full", club.imageFit === "contain" ? "h-52 object-contain p-6 sm:h-60" : "h-56 object-cover sm:h-72")
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-gold",
					children: [
						club.league,
						" · ",
						club.season,
						" · ",
						club.phase
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-3xl font-semibold tracking-tight",
					children: club.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-display text-3xl leading-none font-semibold tabular-nums text-gold",
					children: club.record
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base text-muted",
					children: club.place
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-base",
					children: club.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-subtle",
					children: [
						club.coach,
						" · ",
						club.venue
					]
				}),
				club.form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormStrip, { marks: club.form })
				}) : null
			] }),
			club.programs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramList, { programs: club.programs }) : null,
			club.next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-line border-t-2 border-t-gold bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-gold",
						children: "Next"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-xl font-semibold",
						children: club.next.when
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: club.next.detail
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1",
				role: "tablist",
				"aria-label": `${club.short} stat categories`,
				children: club.groups.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": item.id === group?.id,
					onClick: () => setGroupId(item.id),
					className: cn("h-11 shrink-0 rounded-full border px-4 text-sm font-medium", item.id === group?.id ? "border-gold bg-gold text-ink" : "border-line bg-surface text-muted"),
					children: item.title
				}, item.id))
			}),
			group ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupPanel, { group }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoBoard, { clubs: [club] })
		]
	});
}
function ProgramList({ programs }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex items-baseline justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-xl font-semibold tracking-tight",
			children: "All teams"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-xs tracking-wide text-subtle uppercase",
			children: programs.length
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "divide-y divide-line overflow-hidden rounded-card border border-line bg-surface",
		children: programs.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-start justify-between gap-3 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base",
					children: program.sport
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: program.note
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "shrink-0 font-mono text-sm tabular-nums text-gold",
				children: program.record
			})]
		}, program.sport))
	})] });
}
function GroupPanel({ group }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-4",
		role: "tabpanel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-semibold tracking-tight",
				children: group.title
			}),
			group.blurb ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-base text-muted",
				children: group.blurb
			}) : null,
			group.stats ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
				children: group.stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-subtle",
							children: stat.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-2xl font-semibold tabular-nums tracking-tight",
							children: stat.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: stat.hint
						})
					]
				}, stat.label))
			}) : null,
			group.players ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line overflow-hidden rounded-card border border-line bg-surface",
				children: group.players.map((player) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base",
						children: player.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							player.role,
							" · ",
							player.detail
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-right font-mono text-sm tabular-nums",
						children: player.line
					})]
				}, player.name))
			}) : null,
			group.standings ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandingChart, { group }) : null,
			group.plays ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-0 overflow-hidden rounded-card border border-line bg-surface",
				children: group.plays.map((play) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid grid-cols-[4.25rem_1fr] gap-3 border-b border-line px-4 py-3 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-sm text-gold",
						children: play.mark
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: play.score ? "text-fg" : "text-muted",
						children: play.text
					})]
				}, `${play.mark}-${play.text}`))
			}) : null,
			group.results ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line overflow-hidden rounded-card border border-line bg-surface",
				children: group.results.map((result) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("w-6 font-mono text-sm", outcomeClass[result.outcome]),
							children: result.outcome
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base",
								children: result.opponent
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-subtle",
								children: [result.date, result.note ? ` · ${result.note}` : ""]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm tabular-nums",
							children: result.score
						})
					]
				}, `${result.date}-${result.opponent}`))
			}) : null,
			group.schedule ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-2 sm:grid-cols-2",
				children: group.schedule.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card border border-line bg-surface px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-sm text-gold",
						children: item.when
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base",
						children: item.detail
					})]
				}, item.when))
			}) : null
		]
	});
}
function StandingChart({ group }) {
	const rows = group.standings ?? [];
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm text-subtle",
				children: group.standingsHint
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-64",
				children: ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: rows,
						layout: "vertical",
						margin: {
							left: 8,
							right: 8
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								type: "number",
								hide: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								type: "category",
								dataKey: "team",
								width: 104,
								tick: {
									fill: "var(--color-muted)",
									fontSize: 12
								},
								axisLine: false,
								tickLine: false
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
								formatter: (value, _name, item) => {
									return [(item?.payload)?.line ?? value, group.standingsHint ?? "Standing"];
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "value",
								radius: [
									0,
									6,
									6,
									0
								],
								barSize: 14,
								children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: row.us ? "var(--color-gold)" : "var(--color-subtle)" }, row.team))
							})
						]
					})
				}) : null
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 divide-y divide-line",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("flex items-center justify-between py-2 text-sm", row.us ? "text-fg" : "text-muted"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.team }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono tabular-nums",
						children: row.line
					})]
				}, row.team))
			})
		]
	});
}
function TeamPage() {
	const { club } = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamView, { club }) });
}
//#endregion
export { TeamPage as component };
