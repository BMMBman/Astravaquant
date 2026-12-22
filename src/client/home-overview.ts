import { publicModel } from "./model-links.js";
import { drawSeries } from "./series-chart.js";
import type {
  BitcoinValuationDashboard,
  MarketDashboard,
  WorkbookDashboard,
  WorkbookScoreSeries
} from "../shared/contracts.js";
import { apiRequest } from "./api.js";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);
}

function formatDate(value: string | null | undefined): string {
  if (!value) return "Unavailable";
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value;
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime())
    ? "Unavailable"
    : new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(parsed);
}

function formatScore(value: number | null, suffix = ""): string {
  if (value === null) return "--";
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}${suffix}`;
}

function renderTape(markets: MarketDashboard | null): void {
  const tape = document.querySelector<HTMLElement>("[data-tape]")!;
  const symbols = { bitcoin: "BTC", ethereum: "ETH", nasdaq: "NDX", sp500: "SPX", total: "TOTAL" };
  tape.innerHTML = Object.entries(symbols).map(([id, name]) => {
    const metric = markets?.metrics.find(item => item.id === id);
    if (!metric || metric.value === null) return `<div>${name} <small>Unavailable</small></div>`;
    const change = metric.change;
    const value = id === "total" ? "$" + (metric.value / 1e12).toFixed(2) + "T"
      : (metric.unit === "index" ? "" : "$") + metric.value.toLocaleString("en-US", {maximumFractionDigits: 2});
    return `<div title="${escapeHtml(metric.label + " · " + metric.source + " · " + metric.frequency)}"><b>${name}</b> ${value}
      <strong class="${(change ?? 0) < 0 ? "down" : "up"}">${change === null ? "" : formatScore(change, "%")}</strong>
      <small>${escapeHtml(formatDate(metric.asOf))}</small></div>`;
  }).join("");
}

const names = {
  mtpi: "Medium Term Trend", sniper1d: "Total ES 1D Sniper", btc6d: "BTC 6D Sniper",
  eth6d: "ETH 6D Sniper", ndx6d: "NDX 6D Sniper", ltpi: "Long-Term Trend", liquiditytpi: "Liquidity Trend"
};

function monitor(workbook: WorkbookDashboard | null): string {
  return Object.entries(names).map(([id, name]) => {
    const signal = workbook?.signals.find(item => item.id === id && item.source === "google_sheets");
    const series = workbook?.scoreSeries.find(item => item.id === id);
    const point = series?.points.at(-1);
    const score = signal?.value ?? point?.score ?? null;
    const date = signal ? signal.updatedLabel : point?.date;
    const label = signal?.state ?? (point ? "Dated score" : "Unavailable");
    return `<a href="models.html?model=${publicModel(id)}"><div>${name}<small>${escapeHtml(date ? formatDate(date) : "Date pending")}</small></div>
      <div class="${score === null ? "" : score < 0 ? "down" : "up"}">${formatScore(score)}<small>${escapeHtml(label)}</small></div></a>`;
  }).join("");
}

function renderChart(root:HTMLElement,series:WorkbookScoreSeries):void {
  const points = series.points;
  const observations = [...points].reverse().map(point=>`<li><time>${escapeHtml(formatDate(point.date))}</time><strong>${formatScore(point.score)}</strong></li>`).join("");
  root.innerHTML = `<div data-plot></div><div class="aq-history-legend"><span class="is-positive">Risk-on ≥ 0</span><span class="is-negative">Risk-off &lt; 0</span><small>${points.length} observations</small></div>
    <details class="aq-history-observations"><summary>View dated observations</summary><ol>${observations}</ol></details>`;
  drawSeries(root.querySelector<HTMLElement>("[data-plot]")!,points.map(p=>({date:p.date,value:p.score})),
    {format:formatScore,title:series.label,extent:[-1,1],bands:[0,0]});
}

export async function bootHomeOverview(): Promise<void> {
  const history = document.querySelector<HTMLElement>("[data-home-history]")!;
  const snapshot = document.querySelector<HTMLElement>("[data-home-hero-snapshot]")!;
  const summary = document.querySelector<HTMLElement>("[data-home-forward-summary]")!;
  const request = <T>(path: string) => apiRequest<T>(path, {signal: AbortSignal.timeout(18000)}).catch(() => null);
  const prices = () => void request<MarketDashboard>("/api/markets").then(renderTape);
  prices();
  window.setInterval(prices, 300000);
  const refresh = async () => {
    const value = request<BitcoinValuationDashboard>("/api/valuation");
    const workbook = await request<WorkbookDashboard>("/api/workbook");
    snapshot.innerHTML = monitor(workbook);
    void value.then(data => {
      const score = data?.score ?? null;
      snapshot.insertAdjacentHTML("beforeend", `<a href="valuation.html"><div>Bitcoin valuation<small>${escapeHtml(formatDate(data?.workbookUpdatedLabel))}</small></div><div>${formatScore(score,"σ")}<small>${escapeHtml(data?.state ?? "Unavailable")}</small></div></a>`);
    });
    const active = summary.querySelector<HTMLButtonElement>(".is-active")?.dataset.homeHistorySeries ?? "mtpi";
    summary.innerHTML = Object.entries(names).map(([id,name]) => `<button type="button" data-home-history-series="${id}">${name}</button>`).join("");
    const seriesById = new Map(workbook?.scoreSeries.map((series) => [series.id, series]));
    const renderHistory = (seriesId: WorkbookScoreSeries["id"]) => {
      document.querySelector<HTMLAnchorElement>("[data-history-test]")!.href = "backtesting.html?model=" + publicModel(seriesId);
      const series = seriesById.get(seriesId);
      if (!series) {
        history.innerHTML = '<p class="aq-history-empty">Published trend history is temporarily unavailable.</p>';
        return;
      }
      renderChart(history,series);
    };

    document.querySelectorAll<HTMLButtonElement>("[data-home-history-series]").forEach((button) => {
      button.addEventListener("click", () => {
        const seriesId = button.dataset.homeHistorySeries as WorkbookScoreSeries["id"];
        document.querySelectorAll<HTMLButtonElement>("[data-home-history-series]").forEach((item) => item.classList.toggle("is-active", item === button));
        renderHistory(seriesId);
      });
    });
    summary.querySelector<HTMLButtonElement>(`[data-home-history-series="${active}"]`)?.click();
  };
  await refresh();
  window.setInterval(()=>{ if (!document.hidden) void refresh(); },300000);
}
