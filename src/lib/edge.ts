import { create } from "zustand";
import { persist } from "zustand/middleware";
import { cardGames, contracts, PAPER_START_CENTS, seasonPlayers, type FantasyPos } from "@/data/edge";
import { safeJSONStorage } from "@/lib/storage";

export type Side = "yes" | "no";
export type LeanSide = "us" | "them";
export type Slot = "qb" | "rb" | "wr" | "flex";

export type Position = {
  id: string;
  side: Side;
  qty: number;
  priceCents: number;
};

export type Lean = {
  gameId: string;
  side: LeanSide;
};

export type Lineup = Record<Slot, string | null>;

const emptyLineup: Lineup = { qb: null, rb: null, wr: null, flex: null };

type EdgeStore = {
  active: boolean;
  startedAt: string | null;
  balanceCents: number;
  positions: Position[];
  leans: Lean[];
  lineup: Lineup;
  subscribe: () => void;
  cancel: () => void;
  buy: (id: string, side: Side, qty: number) => boolean;
  closePosition: (id: string, side: Side) => void;
  lean: (gameId: string, side: LeanSide) => void;
  setSlot: (slot: Slot, playerId: string | null) => void;
};

function priceCents(id: string, side: Side) {
  const contract = contracts.find((item) => item.id === id);
  if (!contract) return null;
  return side === "yes" ? contract.yesCents : 100 - contract.yesCents;
}

function posAllowed(slot: Slot, pos: FantasyPos) {
  if (slot === "qb") return pos === "QB";
  if (slot === "rb") return pos === "RB";
  if (slot === "wr") return pos === "WR";
  return pos === "RB" || pos === "WR";
}

export const useEdge = create<EdgeStore>()(
  persist(
    (set, get) => ({
      active: false,
      startedAt: null,
      balanceCents: PAPER_START_CENTS,
      positions: [],
      leans: [],
      lineup: emptyLineup,
      subscribe: () => set({ active: true, startedAt: new Date().toISOString() }),
      cancel: () => set({ active: false, startedAt: null }),
      buy: (id, side, qty) => {
        const price = priceCents(id, side);
        if (price == null || qty < 1 || price < 1) return false;
        const cost = price * qty;
        const { balanceCents, positions } = get();
        if (cost > balanceCents) return false;
        const existing = positions.find((item) => item.id === id && item.side === side);
        const next = existing
          ? positions.map((item) =>
              item === existing ? { ...item, qty: item.qty + qty } : item,
            )
          : [...positions, { id, side, qty, priceCents: price }];
        set({ balanceCents: balanceCents - cost, positions: next });
        return true;
      },
      closePosition: (id, side) => {
        const pos = get().positions.find((item) => item.id === id && item.side === side);
        if (!pos) return;
        set({
          balanceCents: get().balanceCents + pos.priceCents * pos.qty,
          positions: get().positions.filter((item) => item !== pos),
        });
      },
      lean: (gameId, side) => {
        if (!cardGames.some((game) => game.id === gameId)) return;
        const current = get().leans.find((item) => item.gameId === gameId);
        const rest = get().leans.filter((item) => item.gameId !== gameId);
        set({ leans: current?.side === side ? rest : [...rest, { gameId, side }] });
      },
      setSlot: (slot, playerId) => {
        const lineup: Lineup = { ...get().lineup };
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
        (Object.keys(lineup) as Slot[]).forEach((key) => {
          if (lineup[key] === playerId) lineup[key] = null;
        });
        lineup[slot] = playerId;
        set({ lineup });
      },
    }),
    { name: "sportsburgh-edge", storage: safeJSONStorage },
  ),
);
