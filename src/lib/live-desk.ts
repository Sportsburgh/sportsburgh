import type { LiveDesk } from "./live-desk-load";
import { shouldLoadLiveDeskOnDevice } from "./native";

export type { LiveClub, LiveDesk, LiveRosterPlayer, LiveState } from "./live-desk-load";

function liveApiBase() {
  return (import.meta.env.VITE_LIVE_API_BASE ?? "").trim().replace(/\/$/, "");
}

async function loadLiveDeskOnDevice(): Promise<LiveDesk> {
  const { loadLiveDesk } = await import("./live-desk-load");
  return loadLiveDesk();
}

async function loadLiveDeskFromApi(base: string): Promise<LiveDesk> {
  const response = await fetch(`${base}/api/live-desk`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json() as Promise<LiveDesk>;
}

export async function getLiveDesk(): Promise<LiveDesk> {
  const base = liveApiBase();
  if (base) {
    try {
      return await loadLiveDeskFromApi(base);
    } catch {
      return loadLiveDeskOnDevice();
    }
  }

  if (shouldLoadLiveDeskOnDevice()) {
    return loadLiveDeskOnDevice();
  }

  try {
    const { getLiveDeskFromServer } = await import("./live-desk-server");
    return await getLiveDeskFromServer();
  } catch {
    return loadLiveDeskOnDevice();
  }
}
