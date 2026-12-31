import { describe, expect, it, vi } from "vitest";
import { buildWorkbookDashboard, buildWorkbookSignalSnapshot, parseCsv, parseModelResults, parsePublishedRatioFeed, parseRatioModels, parseScoreSeries, PublicGoogleSheetsWorkbookProvider, regimeForScore } from "./workbook.js";

describe("Google workbook normalization", () => {
  it("retries a missing forward-test history without refetching successful sheets", async () => {
    const attempts = new Map<string, number>();
    const provider = new PublicGoogleSheetsWorkbookProvider("test", 300_000, async input => {
      const name = new URL(String(input)).searchParams.get("sheet")!;
      attempts.set(name, (attempts.get(name) ?? 0) + 1);
      if (name === "MT Forward Testing" && attempts.get(name) === 1) return new Response(null, { status: 503 });
      return new Response("Date,Score\n8/4/2025,0.22\n8/5/2025,0.32", { headers: { "content-type":"text/csv" } });
    });
    const dashboard = await provider.getDashboard();
    expect(dashboard.scoreSeries.find(s => s.id === "mtpi")?.points).toHaveLength(2);
    expect(attempts.get("MT Forward Testing")).toBe(2);
    expect(attempts.get("SNIPER V1 Forward Testing")).toBe(1);
  });

  it("reads dated score observations and excludes blanks and formula errors", () => {
    const series = parseScoreSeries("mtpi", "MT Total Forward Testing", [
      ["Date", "MTPI Score"],
      ["8/4/2025", "0.22"],
      ["8/5/2025", "#N/A"],
      ["8/6/2025", "-0.41"],
      ["", ""]
    ]);

    expect(series.status).toBe("ready");
    expect(series.points).toEqual([
      { date: "2025-08-04", score: 0.22 },
      { date: "2025-08-06", score: -0.41 }
    ]);
  });

  it("infers public CSV score columns when Google removes the header row", () => {
    const rows = parseCsv('"8/4/25","0.56",""\n"8/5/25","-0.12",""\n');
    const series = parseScoreSeries("mtpi", "MT Total Forward Testing", rows);
    expect(series.status).toBe("ready");
    expect(series.points).toEqual([
      { date: "2025-08-04", score: 0.56 },
      { date: "2025-08-05", score: -0.12 }
    ]);
  });

  it("recovers the liquidity summary when the public export omits its label cell", () => {
    const dashboard = buildWorkbookDashboard(new Map([
      ["Liquidity Trend TPI", [
        ["", "Perpetual", "Michael's EMA", "3D", "8 - 15", "-1", "Bearish"],
        ["", "", "", "", "", "", "-0.24", "Bearish State"]
      ]]
    ]), 300);

    expect(dashboard.signals.find((signal) => signal.id === "liquiditytpi")).toMatchObject({
      value: -0.24,
      source: "google_sheets",
      sourceTab: "Weekly Liquidty"
    });
  });

  it("publishes the Weekly Liquidty daily update date with its latest score", () => {
    const dashboard = buildWorkbookDashboard(new Map([
      ["Liquidity Trend TPI", [
        ["", "", "", "", "12/02/26", "", "***Update Daily***"],
        ["", "", "", "", "", "GL Trend Average", "-0.15", "Bearish State"]
      ]]
    ]), 60);

    expect(dashboard.signals.find((signal) => signal.id === "liquiditytpi")).toMatchObject({
      value: -0.15,
      updatedLabel: "12/02/26",
      source: "google_sheets"
    });
  });

  it("parses quoted commas and escaped quotes without altering cells", () => {
    expect(parseCsv('"Model, Core","A ""quoted"" cell"\n')).toEqual([["Model, Core", 'A "quoted" cell']]);
  });

  it("extracts the latest relative-strength summary", () => {
    const ratios = parseRatioModels("SMPS", [
      ["ETHBTC Avg Score", "0.33", "Long"],
      ["ETHBTC Avg Score", "-0.55", "Short"],
      ["SUI/SOL Avg Score", "-0.71", "Short"]
    ]);

    expect(ratios).toEqual([
      { id: "eth-btc", label: "ETH / BTC", score: -0.55, state: "SHORT", sourceTab: "SMPS" },
      { id: "sui-sol", label: "SUI / SOL", score: -0.71, state: "SHORT", sourceTab: "SMPS" }
    ]);
  });

  it("reads block-style relative-strength summaries from the public export", () => {
    const ratios = parseRatioModels("SMPS", [
      ["", "", "SOLETH TPI"],
      ["", "Indicator", "2D", "18 - 3", "1", "Bullish"],
      ["", "", "", "", "", "0.88", "Neutral", "ETH", "20%"],
      ["", "", "ETHBTC TPI"],
      ["", "", "", "", "", "-1.00", "BITCOIN", "BTC", "80%"],
      ["", "", "SUISOL TPI"],
      ["", "", "", "", "", "-0.71", "Short", "SOL", "80%"]
    ]);
    expect(ratios).toEqual([
      { id: "sol-eth", label: "SOL / ETH", score: 0.88, state: "NEUTRAL", sourceTab: "SMPS" },
      { id: "eth-btc", label: "ETH / BTC", score: -1, state: "SHORT", sourceTab: "SMPS" },
      { id: "sui-sol", label: "SUI / SOL", score: -0.71, state: "SHORT", sourceTab: "SMPS" }
    ]);
  });

  it("prefers the formula-linked RSPS publication feed and preserves HYPE coverage", () => {
    const published = parsePublishedRatioFeed([
      ["Major Rotational Vector — Published Feed"],
      ["Pair", "Source Tab", "", "State", "", "Refresh Contract", "Feed Status"],
      ["ETH / BTC", "SMPS", "-1.00", "SHORT", "09/03/2026", "Automatic / 5-minute cache", "READY"],
      ["HYPE / BTC", "Alternative SMPS", "0.88", "LONG", "09/21/2026", "Automatic / 5-minute cache", "READY"],
      ["HYPE / ETH", "Alternative SMPS", "#N/A", "LONG", "09/21/2026", "Automatic / 5-minute cache", "CHECK"]
    ]);

    expect(published).toEqual([
      { id: "eth-btc", label: "ETH / BTC", score: -1, state: "SHORT", sourceTab: "SMPS", updatedLabel: "09/03/2026" },
      { id: "hype-btc", label: "HYPE / BTC", score: 0.88, state: "LONG", sourceTab: "Alternative SMPS", updatedLabel: "09/21/2026" }
    ]);

    const dashboard = buildWorkbookDashboard(new Map([
      ["RSPS Published Feed", [
        ["Pair", "Source Tab", "Score", "State", "Source Updated", "Refresh Contract", "Feed Status"],
        ["HYPE / BTC", "Alternative SMPS", "0.88", "LONG", "09/21/2026", "Automatic / 5-minute cache", "READY"]
      ]],
      ["Alternative SMPS", [["HYPEBTC Avg Score", "-1", "Short"]]]
    ]), 300);
    expect(dashboard.ratioModels).toEqual([
      { id: "hype-btc", label: "HYPE / BTC", score: 0.88, state: "LONG", sourceTab: "Alternative SMPS", updatedLabel: "09/21/2026" }
    ]);
  });

  it("publishes seven independently sourced trend models without changing MRPI", () => {
    const dashboard = buildWorkbookDashboard(
      new Map([
        ["Total ES 1D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
        ["MTPI Total", [["DATE UPDATED:", "Oct 20 2026"], ["MTPI Avg Score", "-1", "Short"]]],
        ["Liquidity Trend TPI", [["DATE UPDATED:", "Oct 20 2026"], ["GL Trend Average", "-0.24", "Slight Bear"]]],
        ["BTC 6D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
        ["ETH 6D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
        ["NDX 6D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
        ["Long-Term Trend", [["DATE UPDATED:", "Oct 20 2026"], ["LTPI Avg Score", "0.89", "Long"]]],
        ["Total ES 1D Forward Test", [["Date", "TPI Score"], ["10/19/2026", "-1"], ["10/20/2026", "-1"]]],
        ["MTPI Total Forward Test", [["Date", "TPI Score"], ["10/19/2026", "-1"], ["10/20/2026", "-1"]]],
        ["Liquidity Trend Forward Test", [["Date", "TPI Score"], ["10/20/2026", "-0.24"]]],
        ["BTC 6D Forward Test", [["Date", "TPI Score"], ["10/20/2026", "-1"]]],
        ["ETH 6D Forward Test", [["Date", "TPI Score"], ["10/20/2026", "-1"]]],
        ["NDX 6D Forward Test", [["Date", "TPI Score"], ["10/20/2026", "-1"]]],
        ["Long-Term Forward Test", [["Date", "TPI Score"], ["10/19/2026", "0.88"], ["10/20/2026", "0.89"]]]
      ]),
      300
    );

    expect(dashboard.status).toBe("partial");
    expect(dashboard.signals.find(signal => signal.id === "mtpi")).toMatchObject({
      name: "Medium Term Trend", source: "google_sheets", value: -1
    });
    expect(dashboard.scoreSeries.find(series => series.id === "mtpi")?.label).toBe("Medium Term Trend");
    expect(dashboard.tabs.some(tab => tab.name.includes("MTPI"))).toBe(false);
    expect(dashboard.signals.find((signal) => signal.id === "sniper1d")).toMatchObject({
      name: "Total Crypto Market Cap · 1D Trend Model",
      value: -1,
      state: "RISK-OFF",
      regime: "RISK-OFF",
      source: "google_sheets",
      sourceTab: "1D SNIPER V1"
    });
    expect(dashboard.signals.find((signal) => signal.id === "btc6d")).toMatchObject({
      name: "BTC 6D Sniper V1",
      value: -1,
      sourceTab: "6D BTC SNIPER V1"
    });
    expect(dashboard.scoreSeries.find((series) => series.id === "sniper1d")).toMatchObject({
      label: "Total Crypto Market Cap · 1D Trend Model",
      sourceTab: "SNIPER V1 Forward Testing"
    });
    expect(dashboard.scoreSeries.find((series) => series.id === "ndx6d")).toMatchObject({
      label: "NDX 6D Sniper V1",
      sourceTab: "6D NDX Forward Testing",
      status: "unavailable"
    });
    expect(dashboard.signals.find((signal) => signal.id === "mrpi")).toMatchObject({
      value: -0.79,
      source: "manual_fallback"
    });
  });

  it("builds a lightweight signal snapshot from all seven core score ranges", () => {
    const snapshot = buildWorkbookSignalSnapshot(new Map([
      ["Total ES 1D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
      ["MTPI Total", [["DATE UPDATED:", "Oct 20 2026"], ["MTPI Avg Score", "-1", "Short"]]],
      ["Liquidity Trend TPI", [["DATE UPDATED:", "Oct 20 2026"], ["GL Trend Average", "-0.24", "Slight Bear"]]],
      ["BTC 6D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
      ["ETH 6D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
      ["NDX 6D", [["DATE UPDATED:", "Oct 20 2026"], ["SNIPER Composite Score", "-1", "Short"]]],
      ["Long-Term Trend", [["DATE UPDATED:", "Oct 20 2026"], ["LTPI Avg Score", "0.89", "Long"]]]
    ]), 300);

    expect(snapshot.status).toBe("partial");
    expect(snapshot.signals.map(({ id, value }) => ({ id, value }))).toEqual([
      { id: "sniper1d", value: -1 },
      { id: "mtpi", value: -1 },
      { id: "liquiditytpi", value: -0.24 },
      { id: "btc6d", value: -1 },
      { id: "eth6d", value: -1 },
      { id: "ndx6d", value: -1 },
      { id: "ltpi", value: 0.89 },
      { id: "mrpi", value: -0.79 }
    ]);
  });

  it("fetches only bounded ranges for the seven homepage signals", async () => {
    const fetcher = vi.fn(async (input: string | URL | Request) => {
      const url = new URL(String(input));
      const sheet = url.searchParams.get("sheet");
      const csvBySheet: Record<string, string> = {
        "1D SNIPER V1": '"DATE UPDATED:","Oct 20 2026"\n"SNIPER Composite Score","-1","Short"',
        MTPI: '"DATE UPDATED:","Oct 20 2026"\n"MTPI Avg Score","-1","Short"',
        "Weekly Liquidty": '"DATE UPDATED:","Oct 20 2026"\n"GL Trend Average","-0.24","Slight Bear"',
        "6D BTC SNIPER V1": '"DATE UPDATED:","Oct 20 2026"\n"SNIPER Composite Score","-1","Short"',
        "6D ETH SNIPER V1": '"DATE UPDATED:","Oct 20 2026"\n"SNIPER Composite Score","-1","Short"',
        "6D NDX SNIPER V1": '"DATE UPDATED:","Oct 20 2026"\n"SNIPER Composite Score","-1","Short"',
        LT: '"DATE UPDATED:","Oct 20 2026"\n"LTPI Avg Score","0.89","Long"'
      };
      const csv = csvBySheet[sheet ?? ""] ?? "";
      return new Response(csv, { status: 200, headers: { "content-type": "text/csv" } });
    });
    const provider = new PublicGoogleSheetsWorkbookProvider("test-workbook-id", 300_000, fetcher);

    const first = await provider.getSignalSnapshot();
    const second = await provider.getSignalSnapshot();

    expect(first.signals.map((signal) => signal.id)).not.toContain("nspi");
    expect(second).toBe(first);
    expect(fetcher).toHaveBeenCalledTimes(7);
    expect(fetcher.mock.calls.map(([input]) => new URL(String(input)).searchParams.get("sheet"))).toEqual(["1D SNIPER V1", "MTPI", "Weekly Liquidty", "6D BTC SNIPER V1", "6D ETH SNIPER V1", "6D NDX SNIPER V1", "LT"]);
    expect(fetcher.mock.calls.every(([input]) => new URL(String(input)).searchParams.get("range") === "A1:AZ100")).toBe(true);
  });

  it("preserves published backtest values and review flags", () => {
    const results = parseModelResults([
      ["MODEL BACKTEST RESULTS"],
      ["As of", "2026-10-17", "Models", "3", "Tests", "14", "Best Net Profit", "136644.96%", "Best Sharpe", "1.47", "Best Profit Factor", "20.32", "Review Flags", "3"],
      ["Historical simulated results"],
      ["Model", "Timeframe", "Window", "Start Date", "End / As-of", "Net Profit", "Max Equity DD", "Max Intratrade DD", "Profit Factor", "Win Rate", "Sharpe", "Sortino", "Omega", "Half Kelly", "Trades", "Source / Notes", "Review Status"],
      ["TOTALES", "1D", "Rolling 36 months", "2023-10-17", "2026-10-17", "191.15%", "-27.16%", "-22.44%", "3.88", "58.33%", "0.73", "1.09", "1.3", "36.44%", "12", "Published", "Complete"]
    ]);
    expect(results).toMatchObject({ status: "ready", testCount: 14, reviewFlags: 3, bestSharpe: "1.47" });
    expect(results.results[0]).toMatchObject({ model: "TOTALES", netProfit: "191.15%", reviewStatus: "Complete" });
  });

  it("uses the documented shared regime bands", () => {
    expect(regimeForScore(-0.8)).toBe("EXTREME RISK-OFF");
    expect(regimeForScore(-0.4)).toBe("DEFENSIVE CONTRACTION");
    expect(regimeForScore(0.2)).toBe("NEUTRAL TRANSITION");
    expect(regimeForScore(0.6)).toBe("CONSTRUCTIVE EXPANSION");
    expect(regimeForScore(0.9)).toBe("FULL RISK-ON");
  });
});
