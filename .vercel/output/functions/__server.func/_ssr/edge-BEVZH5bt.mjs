import { i as __toESM } from "../_runtime.mjs";
import { r as persist, t as create } from "../_libs/zustand.mjs";
import { n as safeJSONStorage, t as cn } from "./storage-BX4IZ2-0.mjs";
import { a as characterById, c as seasonPlayers, i as cardGames, n as EDGE_PRICE, o as contracts, r as PAPER_START_CENTS, s as gameLines, t as EDGE_BLURB } from "./edge-Bqb4FrSw.mjs";
import { J as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Lock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/edge-BEVZH5bt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyLineup = {
	qb: null,
	rb: null,
	wr: null,
	flex: null
};
function priceCents(id, side) {
	const contract = contracts.find((item) => item.id === id);
	if (!contract) return null;
	return side === "yes" ? contract.yesCents : 100 - contract.yesCents;
}
function posAllowed(slot, pos) {
	if (slot === "qb") return pos === "QB";
	if (slot === "rb") return pos === "RB";
	if (slot === "wr") return pos === "WR";
	return pos === "RB" || pos === "WR";
}
var useEdge = create()(persist((set, get) => ({
	active: false,
	startedAt: null,
	balanceCents: PAPER_START_CENTS,
	positions: [],
	leans: [],
	lineup: emptyLineup,
	subscribe: () => set({
		active: true,
		startedAt: (/* @__PURE__ */ new Date()).toISOString()
	}),
	cancel: () => set({
		active: false,
		startedAt: null
	}),
	buy: (id, side, qty) => {
		const price = priceCents(id, side);
		if (price == null || qty < 1 || price < 1) return false;
		const cost = price * qty;
		const { balanceCents, positions } = get();
		if (cost > balanceCents) return false;
		const existing = positions.find((item) => item.id === id && item.side === side);
		const next = existing ? positions.map((item) => item === existing ? {
			...item,
			qty: item.qty + qty
		} : item) : [...positions, {
			id,
			side,
			qty,
			priceCents: price
		}];
		set({
			balanceCents: balanceCents - cost,
			positions: next
		});
		return true;
	},
	closePosition: (id, side) => {
		const pos = get().positions.find((item) => item.id === id && item.side === side);
		if (!pos) return;
		set({
			balanceCents: get().balanceCents + pos.priceCents * pos.qty,
			positions: get().positions.filter((item) => item !== pos)
		});
	},
	lean: (gameId, side) => {
		if (!cardGames.some((game) => game.id === gameId)) return;
		const current = get().leans.find((item) => item.gameId === gameId);
		const rest = get().leans.filter((item) => item.gameId !== gameId);
		set({ leans: current?.side === side ? rest : [...rest, {
			gameId,
			side
		}] });
	},
	setSlot: (slot, playerId) => {
		const lineup = { ...get().lineup };
		if (playerId == null) {
			lineup[slot] = null;
			set({ lineup });
			return;
		}
		const player = seasonPlayers.find((item) => item.id === playerId);
		if (!player || !posAllowed(slot, player.pos)) return;
		if (lineup[slot] === playerId) {
			lineup[slot] = null;
			set({ lineup });
			return;
		}
		Object.keys(lineup).forEach((key) => {
			if (lineup[key] === playerId) lineup[key] = null;
		});
		lineup[slot] = playerId;
		set({ lineup });
	}
}), {
	name: "sportsburgh-edge",
	storage: safeJSONStorage
}));
var tabs = [
	"Contracts",
	"Card",
	"Fantasy"
];
var slots = [
	{
		id: "qb",
		label: "QB",
		pos: "QB"
	},
	{
		id: "rb",
		label: "RB",
		pos: "RB"
	},
	{
		id: "wr",
		label: "WR",
		pos: "WR"
	},
	{
		id: "flex",
		label: "FLEX",
		pos: "FLEX"
	}
];
function EdgeView() {
	return useEdge((state) => state.active) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paywall, {});
}
function Paywall() {
	const subscribe = useEdge((state) => state.subscribe);
	const [charging, setCharging] = (0, import_react.useState)(false);
	function pay() {
		if (charging) return;
		setCharging(true);
		window.setTimeout(() => subscribe(), 450);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-line border-t-2 border-t-gold bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-gold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "size-4",
							strokeWidth: 1.75
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: "Edge"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl font-semibold tracking-tight",
						children: "Your Pittsburgh ticket"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-base text-muted",
						children: EDGE_BLURB
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 font-display text-4xl font-semibold tabular-nums tracking-tight text-gold",
						children: [EDGE_PRICE, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-2 text-base font-medium text-muted",
							children: "/ month"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "grid gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						index: "01",
						title: "Contracts",
						body: "Buy yes or no at the published price."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						index: "02",
						title: "Game card",
						body: "Lean the next Steelers, Penguins, Pitt, and Duquesne games."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						index: "03",
						title: "Fantasy",
						body: "Lock a lineup and open each player’s sheet."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: charging,
				onClick: pay,
				className: "inline-flex h-12 items-center justify-center rounded-control bg-gold px-4 text-base font-semibold text-ink disabled:opacity-70",
				children: charging ? "Charging…" : `Pay ${EDGE_PRICE}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-subtle",
				children: "Renews monthly on this device until you cancel."
			})
		]
	});
}
function Feature({ index, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-card border border-line bg-surface px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-gold",
				children: index
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 font-display text-xl font-semibold tracking-tight",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: body
			})
		]
	});
}
function Desk() {
	const [tab, setTab] = (0, import_react.useState)("Contracts");
	const cancel = useEdge((state) => state.cancel);
	const [ending, setEnding] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-gold",
					children: [
						"Paid · ",
						EDGE_PRICE,
						"/month"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-3xl font-semibold tracking-tight",
					children: "Edge is on"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-base text-muted",
					children: EDGE_BLURB
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "chip-row -mx-4 flex gap-2 overflow-x-auto px-4 pb-1",
				role: "tablist",
				"aria-label": "Edge desks",
				children: tabs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": tab === item,
					onClick: () => setTab(item),
					className: cn("h-11 shrink-0 rounded-full border px-4 text-sm font-medium", tab === item ? "border-gold bg-gold text-ink" : "border-line bg-surface text-muted"),
					children: item
				}, item))
			}),
			tab === "Contracts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContractsDesk, {}) : null,
			tab === "Card" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDesk, {}) : null,
			tab === "Fantasy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FantasyDesk, {}) : null,
			ending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: cancel,
					className: "inline-flex h-11 items-center justify-center rounded-control border border-line px-4 text-sm text-muted",
					children: "Cancel membership"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setEnding(false),
					className: "inline-flex h-11 items-center text-sm text-gold",
					children: "Keep Edge"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setEnding(true),
				className: "self-start text-sm text-subtle",
				children: "Cancel membership"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinePrint, {})
		]
	});
}
function ContractsDesk() {
	const balanceCents = useEdge((state) => state.balanceCents);
	const positions = useEdge((state) => state.positions);
	const closePosition = useEdge((state) => state.closePosition);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-line border-t-2 border-t-gold bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-gold",
						children: "Bankroll"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-4xl font-semibold tabular-nums tracking-tight",
						children: money(balanceCents)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Spend it on the contracts below. Yes at 85¢ costs 85¢ of this balance."
					})
				]
			}),
			contracts.map((contract) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContractCard, {
				contract,
				balanceCents
			}, contract.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 font-display text-xl font-semibold tracking-tight",
				children: "Open paper"
			}), positions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card border border-line bg-surface px-4 py-6 text-sm text-muted",
				children: "No open contracts."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line overflow-hidden rounded-card border border-line bg-surface",
				children: positions.map((position) => {
					const contract = contracts.find((item) => item.id === position.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: contract?.question
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-mono text-sm tabular-nums text-gold",
								children: [
									position.qty,
									" ",
									position.side === "yes" ? "Yes" : "No",
									" @ ",
									position.priceCents,
									"¢"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => closePosition(position.id, position.side),
							className: "inline-flex h-11 shrink-0 items-center rounded-control border border-line px-3 text-sm text-muted",
							children: "Close"
						})]
					}, `${position.id}-${position.side}`);
				})
			})] })
		]
	});
}
function ContractCard({ contract, balanceCents }) {
	const buy = useEdge((state) => state.buy);
	const [side, setSide] = (0, import_react.useState)("yes");
	const [qty, setQty] = (0, import_react.useState)(1);
	const price = side === "yes" ? contract.yesCents : 100 - contract.yesCents;
	const cost = price * qty;
	const affordable = cost <= balanceCents && price > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-subtle",
				children: contract.source
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-2xl font-semibold tracking-tight",
				children: contract.question
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-4xl font-semibold tabular-nums text-gold",
				children: contract.figure
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					pressed: side === "yes",
					onClick: () => setSide("yes"),
					children: `Yes ${contract.yesCents}¢`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					pressed: side === "no",
					onClick: () => setSide("no"),
					children: `No ${100 - contract.yesCents}¢`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Fewer contracts",
						onClick: () => setQty((value) => Math.max(1, value - 1)),
						className: "grid size-11 place-items-center rounded-control border border-line text-lg text-muted",
						children: "−"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "w-8 text-center font-mono text-base tabular-nums",
						children: qty
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "More contracts",
						onClick: () => setQty((value) => Math.min(20, value + 1)),
						className: "grid size-11 place-items-center rounded-control border border-line text-lg text-muted",
						children: "+"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "ml-auto font-mono text-sm tabular-nums text-muted",
						children: money(cost)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: !affordable,
				onClick: () => buy(contract.id, side, qty),
				className: "mt-3 inline-flex h-11 w-full items-center justify-center rounded-control bg-gold text-sm font-semibold text-ink disabled:opacity-40",
				children: affordable ? `Buy ${side === "yes" ? "Yes" : "No"}` : "Not enough paper"
			})
		]
	});
}
function CardDesk() {
	const leans = useEdge((state) => state.leans);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "A card, not a book. Lean on a side. Nothing here is a point spread, a moneyline, or a wager."
			}),
			cardGames.map((game) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameCard, { game }, game.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 font-display text-xl font-semibold tracking-tight",
				children: "Your card"
			}), leans.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card border border-line bg-surface px-4 py-6 text-sm text-muted",
				children: "No leans yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-line overflow-hidden rounded-card border border-line bg-surface",
				children: leans.map((item) => {
					const game = cardGames.find((entry) => entry.id === item.gameId);
					const name = item.side === "us" ? game?.us : game?.them;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-baseline justify-between gap-3 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: game?.when
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg font-semibold text-gold",
							children: name
						})]
					}, item.gameId);
				})
			})] })
		]
	});
}
function GameCard({ game }) {
	const lean = useEdge((state) => state.lean);
	const side = useEdge((state) => state.leans.find((item) => item.gameId === game.id)?.side);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-line bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-gold",
				children: game.when
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 font-display text-2xl font-semibold tracking-tight",
				children: game.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2",
				children: game.facts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-muted",
					children: fact
				}, fact))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					pressed: side === "us",
					onClick: () => lean(game.id, "us"),
					children: game.us
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					pressed: side === "them",
					onClick: () => lean(game.id, "them"),
					children: game.them
				})]
			})
		]
	});
}
function FantasyDesk() {
	const lineup = useEdge((state) => state.lineup);
	const setSlot = useEdge((state) => state.setSlot);
	const [slot, setActive] = (0, import_react.useState)("qb");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const active = slots.find((item) => item.id === slot) ?? slots[0];
	const open = openId ? characterById(openId) : void 0;
	const total = slots.reduce((sum, item) => {
		const id = lineup[item.id];
		return sum + (seasonPlayers.find((entry) => entry.id === id)?.points ?? 0);
	}, 0);
	(0, import_react.useEffect)(() => {
		if (!openId) return;
		document.getElementById("edge-sheet")?.scrollIntoView({ block: "start" });
	}, [openId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterSheet, {
				character: open,
				onClose: () => setOpenId(null)
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-line border-t-2 border-t-gold bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-gold",
						children: "Season lineup"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-display text-4xl font-semibold tabular-nums tracking-tight",
						children: total.toFixed(1)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Sum of published-line points. Not a projection for the next game. Pass yards ÷ 25, pass TD × 4, interception × −2, rush or receiving yards ÷ 10, touchdown × 6."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid grid-cols-4 gap-2",
						children: slots.map((item) => {
							const player = seasonPlayers.find((entry) => entry.id === lineup[item.id]);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": slot === item.id,
								onClick: () => setActive(item.id),
								className: cn("flex min-h-11 min-w-0 flex-col justify-center rounded-control border px-1 py-2 text-center", slot === item.id ? "border-gold bg-surface-2" : "border-line"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-mono text-xs text-gold",
									children: item.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block truncate text-xs text-muted",
									children: player ? shortName(player.name) : "Empty"
								})]
							}, item.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Filling ",
					active.label,
					". Tap a name to lock it. Tap again to clear it. Sheet opens the posted line."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-3",
				children: seasonPlayers.map((player) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerRow, {
					player,
					legal: legal(active.pos, player.pos),
					on: lineup[slot] === player.id,
					onClick: () => setSlot(slot, player.id),
					onOpen: () => setOpenId(player.id)
				}, player.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 font-display text-xl font-semibold tracking-tight",
					children: "One-game lines"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted",
					children: "Kept off the season total. The windows are not the same."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-3",
					children: gameLines.map((player) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayerRow, {
						player,
						legal: false,
						on: false,
						onClick: () => void 0,
						onOpen: () => setOpenId(player.id)
					}, player.id))
				})
			] })
		]
	});
}
function shortName(name) {
	const parts = name.replace(/\s+(Jr\.|Sr\.)$/, "").split(" ");
	return parts[parts.length - 1] ?? name;
}
function legal(slotPos, pos) {
	if (slotPos === "FLEX") return pos === "RB" || pos === "WR";
	return slotPos === pos;
}
function CharacterSheet({ character, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "edge-sheet",
		className: "scroll-mt-24 rounded-card border border-line border-t-2 border-t-gold bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-gold",
					children: [
						character.team,
						" · ",
						character.pos,
						" · ",
						character.window
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "inline-flex h-11 shrink-0 items-center rounded-control border border-line px-3 text-sm text-muted",
					children: "Close"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-3xl font-semibold tracking-tight",
				children: character.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-4xl font-semibold tabular-nums text-gold",
				children: character.line
			}),
			character.points != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 font-mono text-sm tabular-nums text-muted",
				children: [character.points.toFixed(1), " from the posted line"]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid grid-cols-2 gap-2",
				children: character.stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-control border border-line px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-subtle",
						children: stat.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-semibold tabular-nums",
						children: stat.value
					})]
				}, stat.label))
			}),
			character.formula ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-mono text-xs text-subtle",
				children: character.formula
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: character.missing
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2",
				children: character.context.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-sm text-fg",
					children: line
				}, line))
			})
		]
	});
}
function PlayerRow({ player, legal: allowed, on, onClick, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("overflow-hidden rounded-card border bg-surface", on ? "border-gold" : "border-line", !allowed && "opacity-80"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			disabled: !allowed,
			"aria-pressed": on,
			onClick,
			className: "w-full p-4 text-left disabled:opacity-70",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-semibold tracking-tight",
						children: player.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl font-semibold tabular-nums text-gold",
						children: player.points.toFixed(1)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						player.team,
						" · ",
						player.pos
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-mono text-xs text-subtle",
					children: player.formula
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: player.note
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line px-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onOpen,
				className: "inline-flex h-11 items-center text-sm font-semibold text-gold",
				children: "Sheet"
			})
		})]
	});
}
function Choice({ pressed, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": pressed,
		onClick,
		className: cn("h-11 min-w-0 flex-1 rounded-full border px-3 text-sm font-medium", pressed ? "border-gold bg-gold text-ink" : "border-line text-muted"),
		children
	});
}
function FinePrint() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "pb-6 text-sm text-subtle",
		children: "Prices are the Dec. 15 snapshot, not a live book. Sportsburgh does not book a wager."
	});
}
function money(cents) {
	return (cents / 100).toLocaleString("en-US", {
		style: "currency",
		currency: "USD"
	});
}
function EdgePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EdgeView, {}) });
}
//#endregion
export { EdgePage as component };
