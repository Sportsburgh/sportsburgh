import type { LiveDesk } from "./live-desk-load";

/** iOS SPA stub: the bundled app has no TanStack server routes. */
export async function getLiveDeskFromServer(): Promise<LiveDesk> {
  const { loadLiveDesk } = await import("./live-desk-load");
  return loadLiveDesk();
}
