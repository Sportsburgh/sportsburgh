import { createServerFn } from "@tanstack/react-start";
import type { LiveDesk } from "./live-desk-load";

export const getLiveDeskFromServer = createServerFn({ method: "POST" }).handler(
  async (): Promise<LiveDesk> => {
    const { loadLiveDesk } = await import("./live-desk-load");
    return loadLiveDesk();
  },
);
