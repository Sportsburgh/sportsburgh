export const LIVE_TTL_MS = 1_000;
export const SLOW_TTL_MS = 60_000;
export const POLL_MS = 1_000;
export const MAX_BACKOFF_MS = 30_000;

export type CacheHit<T> = {
  value: T;
  stale: boolean;
};

type Entry = {
  at: number;
  value: unknown;
};

export function backoffDelayMs(failures: number, baseMs = LIVE_TTL_MS, maxMs = MAX_BACKOFF_MS) {
  const exp = Math.max(0, failures - 1);
  return Math.min(maxMs, baseMs * 2 ** exp);
}

export function createUrlCache() {
  const values = new Map<string, Entry>();
  const inflight = new Map<string, Promise<unknown>>();
  const failures = new Map<string, number>();
  const backoffUntil = new Map<string, number>();

  async function get<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<CacheHit<T>> {
    const now = Date.now();
    const hit = values.get(key);
    if (hit && now - hit.at < ttlMs) return { value: hit.value as T, stale: false };

    const until = backoffUntil.get(key) ?? 0;
    if (hit && now < until) return { value: hit.value as T, stale: true };

    const pending = inflight.get(key);
    if (pending) {
      const value = (await pending) as T;
      const stored = values.get(key);
      return { value, stale: Boolean(hit && stored?.at === hit.at) };
    }

    const task = (async () => {
      try {
        const value = await load();
        values.set(key, { at: Date.now(), value });
        failures.set(key, 0);
        backoffUntil.delete(key);
        return value;
      } catch (error) {
        const nextFailures = (failures.get(key) ?? 0) + 1;
        failures.set(key, nextFailures);
        backoffUntil.set(key, Date.now() + backoffDelayMs(nextFailures));
        if (hit) return hit.value;
        throw error;
      } finally {
        inflight.delete(key);
      }
    })();

    inflight.set(key, task);
    try {
      const value = (await task) as T;
      const stored = values.get(key);
      return { value, stale: Boolean(hit && stored?.at === hit.at) };
    } catch (error) {
      if (hit) return { value: hit.value as T, stale: true };
      throw error;
    }
  }

  function peek<T>(key: string): T | undefined {
    return values.get(key)?.value as T | undefined;
  }

  return { get, peek };
}

export function sameLivePayload(a: unknown, b: unknown) {
  return JSON.stringify(a) === JSON.stringify(b);
}
