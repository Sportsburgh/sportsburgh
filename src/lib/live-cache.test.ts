import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { backoffDelayMs, createUrlCache } from "./live-cache.ts";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

describe("backoffDelayMs", () => {
  it("doubles until the cap", () => {
    assert.deepEqual(
      [1, 2, 3, 4, 5, 6].map((failures) => backoffDelayMs(failures, 1_000, 16_000)),
      [1_000, 2_000, 4_000, 8_000, 16_000, 16_000],
    );
  });
});

describe("createUrlCache", () => {
  it("returns a fresh value without reloading inside the TTL", async () => {
    const cache = createUrlCache();
    let loads = 0;
    const load = async () => {
      loads += 1;
      return loads;
    };
    const first = await cache.get("score", 1_000, load);
    const second = await cache.get("score", 1_000, load);
    assert.equal(first.value, 1);
    assert.equal(second.value, 1);
    assert.equal(second.stale, false);
    assert.equal(loads, 1);
  });

  it("coalesces overlapping loads for the same key", async () => {
    const cache = createUrlCache();
    let loads = 0;
    const load = async () => {
      loads += 1;
      await wait(30);
      return "ok";
    };
    const [a, b] = await Promise.all([cache.get("desk", 1_000, load), cache.get("desk", 1_000, load)]);
    assert.equal(a.value, "ok");
    assert.equal(b.value, "ok");
    assert.equal(loads, 1);
  });

  it("serves the last good value and marks it stale after a failure", async () => {
    const cache = createUrlCache();
    const first = await cache.get("score", 1, async () => "live");
    assert.equal(first.stale, false);
    await wait(5);
    const second = await cache.get("score", 1, async () => {
      throw new Error("429");
    });
    assert.equal(second.value, "live");
    assert.equal(second.stale, true);
  });
});
