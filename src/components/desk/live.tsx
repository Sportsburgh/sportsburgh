import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { LiveClub, LiveDesk } from "@/lib/live-desk";
import { getLiveDesk } from "@/lib/live-desk";

const LiveContext = createContext<LiveDesk | null>(null);

export function LiveProvider({ children }: { children: ReactNode }) {
  const [desk, setDesk] = useState<LiveDesk | null>(null);

  useEffect(() => {
    let stop = false;
    let timer = 0;
    let inflight = false;
    let failures = 0;

    const schedule = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void pull(), ms);
    };

    const pull = async () => {
      if (stop || inflight) return;
      inflight = true;
      try {
        const next = await getLiveDesk();
        if (stop) return;
        failures = 0;
        setDesk(next);
        const playing = next.clubs.some((club) => club.state === "in");
        schedule(playing ? 10_000 : 20_000);
      } catch {
        if (stop) return;
        failures += 1;
        schedule(Math.min(20_000, 2_000 * failures));
      } finally {
        inflight = false;
      }
    };

    void pull();
    const wake = () => {
      if (document.visibilityState === "hidden") return;
      window.clearTimeout(timer);
      void pull();
    };
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    window.addEventListener("online", wake);
    return () => {
      stop = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
      window.removeEventListener("online", wake);
    };
  }, []);

  return <LiveContext.Provider value={desk}>{children}</LiveContext.Provider>;
}

export function useLiveDesk() {
  return useContext(LiveContext);
}

export function useLiveClub(slug: string): LiveClub | null {
  return useContext(LiveContext)?.clubs.find((club) => club.slug === slug) ?? null;
}

export function liveStamp(at: string) {
  const time = new Date(at).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
  });
  return `Live · ${time} ET`;
}
