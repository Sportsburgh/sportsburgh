import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { LiveClub, LiveDesk, LiveRosterPlayer } from "@/lib/live-desk";
import { getLiveDesk } from "@/lib/live-desk";
import { backoffDelayMs, POLL_MS, sameLivePayload } from "@/lib/live-cache";
import type { RosterPlayer } from "@/data/rosters";

const LiveContext = createContext<LiveDesk | null>(null);

export function LiveProvider({ children }: { children: ReactNode }) {
  const [desk, setDesk] = useState<LiveDesk | null>(null);

  useEffect(() => {
    let stop = false;
    let timer = 0;
    let inflight = false;
    let queued = false;
    let failures = 0;

    const hidden = () => document.visibilityState === "hidden";

    const schedule = (ms: number) => {
      window.clearTimeout(timer);
      if (stop || hidden()) return;
      timer = window.setTimeout(() => void pull(), ms);
    };

    const pull = async () => {
      if (stop || hidden()) return;
      if (inflight) {
        queued = true;
        return;
      }
      inflight = true;
      try {
        const next = await getLiveDesk();
        if (stop) return;
        failures = next.stale || next.error ? failures + 1 : 0;
        setDesk((prev) => (prev && sameDesk(prev, next) ? prev : next));
        schedule(failures > 0 ? backoffDelayMs(failures, POLL_MS, 16_000) : POLL_MS);
      } catch {
        if (stop) return;
        failures += 1;
        setDesk((prev) => (prev ? { ...prev, stale: true, error: "Feed delayed" } : prev));
        schedule(backoffDelayMs(failures, POLL_MS, 16_000));
      } finally {
        inflight = false;
        if (queued && !stop && !hidden()) {
          queued = false;
          void pull();
        }
      }
    };

    const pause = () => {
      window.clearTimeout(timer);
    };

    const wake = () => {
      if (hidden()) {
        pause();
        return;
      }
      window.clearTimeout(timer);
      void pull();
    };

    void pull();
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    window.addEventListener("online", wake);
    window.addEventListener("pageshow", wake);
    const capApp = (
      window as Window & {
        Capacitor?: { Plugins?: { App?: { addListener?: (event: string, cb: (state: { isActive: boolean }) => void) => void } } };
      }
    ).Capacitor?.Plugins?.App;
    capApp?.addListener?.("appStateChange", (state) => {
      if (state.isActive) wake();
      else pause();
    });
    return () => {
      stop = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
      window.removeEventListener("online", wake);
      window.removeEventListener("pageshow", wake);
    };
  }, []);

  return <LiveContext.Provider value={desk}>{children}</LiveContext.Provider>;
}

function sameDesk(prev: LiveDesk, next: LiveDesk) {
  return (
    prev.stale === next.stale &&
    prev.error === next.error &&
    sameLivePayload(prev.clubs, next.clubs) &&
    sameLivePayload(prev.players, next.players) &&
    stampKey(prev.at) === stampKey(next.at)
  );
}

function stampKey(at: string) {
  return liveStamp(at, false);
}

export function useLiveDesk() {
  return useContext(LiveContext);
}

export function useLiveClub(slug: string): LiveClub | null {
  return useContext(LiveContext)?.clubs.find((club) => club.slug === slug) ?? null;
}

export function mergeLiveRoster(desk: LiveDesk | null, fallback: RosterPlayer[]): RosterPlayer[] {
  if (!desk?.players.length) return fallback;
  const others = fallback.filter((player) => player.slug !== "steelers");
  const steelers = desk.players.map((player: LiveRosterPlayer) => ({
    slug: "steelers",
    ...player,
  }));
  return [...steelers, ...others];
}

export function liveStamp(at: string, stale = false) {
  const time = new Date(at).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "America/New_York",
  });
  return `${stale ? "Stale" : "Live"} · ${time} ET`;
}
