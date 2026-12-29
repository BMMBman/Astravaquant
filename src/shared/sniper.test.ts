import { describe, expect, it } from "vitest";
import { isNewSniper, sniperModel } from "./sniper.js";

describe("Sniper presentation", () => {
  it("distinguishes daily market cap and long-term asset signals", () => {
    expect(sniperModel("sniper1d")?.horizon).toBe("Daily trend");
    for (const id of ["btc6d","eth6d","ndx6d"]) {
      expect(sniperModel(id)?.horizon).toBe("Long-term trend");
      expect(isNewSniper(id,"2026-11-27",Date.parse("2026-12-29"))).toBe(true);
    }
    expect(sniperModel("mtpi")).toBeUndefined();
  });
  it("expires the badge after 90 days and never marks undated or future records as new", () => {
    const today = Date.parse("2026-04-01");
    expect(isNewSniper("btc6d","2026-01-01",today)).toBe(false);
    expect(isNewSniper("btc6d","2026-04-02",today)).toBe(false);
    expect(isNewSniper("btc6d",undefined,today)).toBe(false);
    expect(isNewSniper("sniper1d","2026-03-01",today)).toBe(false);
  });
});
