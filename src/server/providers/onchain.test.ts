import { describe, expect, it } from "vitest";
import { PublicOnchainProvider } from "./onchain.js";

function apiResponse(): Response {
  return new Response(JSON.stringify({
    data: [
      { value: "7", value_classification: "Extreme Fear", timestamp: "1796601600", time_until_update: "5400" },
      { value: "12", value_classification: "Extreme Fear", timestamp: "1796515200" },
      { value: "28", value_classification: "Fear", timestamp: "1793923200" }
    ]
  }), { status: 200, headers: { "Content-Type": "application/json" } });
}

describe("PublicOnchainProvider", () => {
  it("normalizes and caches the public Fear & Greed history", async () => {
    let calls = 0;
    const provider = new PublicOnchainProvider(300_000, async () => {
      calls += 1;
      return apiResponse();
    });
    const first = await provider.getDashboard();
    const second = await provider.getDashboard();
    expect(first.status).toBe("ready");
    expect(first.current).toMatchObject({ value: 7, classification: "Extreme Fear" });
    expect(first.points.map((point) => point.value)).toEqual([28, 12, 7]);
    expect(first.nextUpdateSeconds).toBe(5400);
    expect(second).toBe(first);
    expect(calls).toBe(1);
  });

  it("returns an explicit unavailable state when the public feed fails", async () => {
    const provider = new PublicOnchainProvider(300_000, async () => {
      throw new Error("offline");
    });
    const dashboard = await provider.getDashboard();
    expect(dashboard).toMatchObject({ status: "unavailable", current: null, source: "Alternative.me" });
  });
});
