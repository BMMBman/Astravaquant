import { dailySniper, isNewSniper, sniperModel } from "../shared/sniper.js";
import { publicModel } from "./model-links.js";
import { drawSeries } from "./series-chart.js";
import type {
  BitcoinValuationDashboard,
  MarketDashboard,
  WorkbookDashboard,
  WorkbookSignalSnapshot,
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
  const symbols = { bitcoin: "BTC", ethereum: "ETH", nasdaq: "NDX", sp500: "SPX", total: "All crypto" };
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
  mtpi: "Medium Term Trend", sniper1d: dailySniper.name, btc6d: "BTC 6D Sniper",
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
    const sniper = sniperModel(id);
    const recent = isNewSniper(id, series?.points[0]?.date);
    const meta = [sniper?.horizon, date ? formatDate(date) : "Date pending"].filter(Boolean).join(" · ");
    return `<a href="models.html?model=${publicModel(id)}"><div><span${sniper ? ' class="sniper-name"' : ""}>${name}</span>${recent ? '<span class="sniper-new">New</span>' : ""}<small>${escapeHtml(meta)}</small></div>
      <div class="${score === null ? "" : score < 0 ? "down" : "up"}">${formatScore(score)}<small>${escapeHtml(label)}</small></div></a>`;
  }).join("");
}

function renderDailyTrend(workbook: WorkbookDashboard | null): void {
  const current = document.querySelector<HTMLElement>("[data-trend-now]")!;
  const strip = document.querySelector<HTMLElement>("[data-trend-strip]")!;
  const published = workbook?.signals.find(s => s.id === "sniper1d" && s.source === "google_sheets");
  const points = workbook?.scoreSeries.find(s => s.id === "sniper1d")?.points ?? [];
  const latest = points.at(-1);
  const value = published?.value ?? latest?.score;
  const label = (score: number) => score >= 0 ? "Risk-on" : "Risk-off";
  const risk = (score: number) => score >= 0 ? "risk-positive" : "risk-negative";
  const stamp = published ? published.updatedLabel : latest?.date;
  current.innerHTML = value === undefined ? "Signal unavailable" :
    `<strong class="${risk(value)}">${label(value)} · ${formatScore(value)}</strong>
    <span>${published ? "1D Sniper" : "Last record"} · ${formatDate(stamp)}</span>`;
  if (!latest) {
    delete strip.dataset.record;
    strip.textContent = "Dated signal history is unavailable.";
    return;
  }
  const recent = points.slice(-90);
  const record = JSON.stringify(recent);
  if (strip.dataset.record === record) return;
  strip.dataset.record = record;
  const end = recent.length - 1;
  strip.innerHTML = `<div class="risk-days" aria-hidden="true">${recent.map(p => `<i class="${risk(p.score)}"></i>`).join("")}</div>
    <input type="range" aria-label="Daily Sniper observations" min="0" max="${end}" value="${end}" />
    <div class="risk-dates"><span>${formatDate(recent[0]!.date)}</span><output></output><span>${formatDate(latest.date)}</span></div>`;
  const input = strip.querySelector("input")!;
  const output = strip.querySelector("output")!;
  const cells = strip.querySelectorAll("i");
  const inspect = (index: number) => {
    const point = recent[index]!;
    const description = `${formatDate(point.date)} · ${label(point.score)} · ${formatScore(point.score)}`;
    input.value = String(index);
    input.setAttribute("aria-valuetext",description);
    output.textContent = description;
    strip.querySelector(".active")?.classList.remove("active");
    cells[index]!.classList.add("active");
  };
  input.oninput = () => inspect(input.valueAsNumber);
  input.onpointermove = event => {
    if (event.pointerType !== "mouse") return;
    const box = input.getBoundingClientRect();
    inspect(Math.min(end,Math.max(0,Math.floor((event.clientX-box.left)/box.width*recent.length))));
  };
  input.onpointerleave = () => { if (document.activeElement !== input) inspect(end); };
  inspect(end);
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
  let cachedWorkbook: WorkbookDashboard | null = null;
  const refreshSignals = async () => {
    if (document.hidden || !cachedWorkbook) return;
    const update = await request<WorkbookSignalSnapshot>("/api/signals");
    if (!update || !cachedWorkbook || update.updatedAt < cachedWorkbook.updatedAt) return;
    const signals = cachedWorkbook.signals.map(previous =>
      update.signals.find(s => s.id === previous.id && s.source === "google_sheets") ?? previous);
    cachedWorkbook = { ...cachedWorkbook, signals, updatedAt:update.updatedAt };
    renderDailyTrend(cachedWorkbook);
    const valuation = snapshot.querySelector('a[href="valuation.html"]');
    snapshot.innerHTML = monitor(cachedWorkbook);
    if (valuation) snapshot.append(valuation);
  };
  const refresh = async () => {
    const value = request<BitcoinValuationDashboard>("/api/valuation");
    const workbook = await request<WorkbookDashboard>("/api/workbook");
    if (cachedWorkbook && (!workbook || workbook.status === "unavailable")) return;
    if (cachedWorkbook && workbook && workbook.updatedAt < cachedWorkbook.updatedAt) {
      workbook.signals = cachedWorkbook.signals;
    }
    cachedWorkbook = workbook;
    snapshot.innerHTML = monitor(workbook);
    renderDailyTrend(workbook);
    void value.then(data => {
      const score = data?.score ?? null;
      snapshot.insertAdjacentHTML("beforeend", `<a href="valuation.html"><div>Bitcoin valuation<small>${escapeHtml(formatDate(data?.workbookUpdatedLabel))}</small></div><div>${formatScore(score,"σ")}<small>${escapeHtml(data?.state ?? "Unavailable")}</small></div></a>`);
    });
    const active = summary.querySelector<HTMLButtonElement>(".is-active")?.dataset.homeHistorySeries ?? "sniper1d";
    summary.innerHTML = Object.entries(names).map(([id,name]) => `<button type="button" data-home-history-series="${id}" class="${sniperModel(id) ? "sniper-name" : ""}">${name}</button>`).join("");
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
        document.querySelectorAll<HTMLButtonElement>("[data-home-history-series]").forEach((item) => {
          item.classList.toggle("is-active", item === button);
          item.setAttribute("aria-pressed",String(item === button));
        });
        renderHistory(seriesId);
      });
    });
    summary.querySelector<HTMLButtonElement>(`[data-home-history-series="${active}"]`)?.click();
  };
  await refresh();
  window.setInterval(refreshSignals,60000);
  document.addEventListener("visibilitychange", refreshSignals);
  window.setInterval(()=>{ if (!document.hidden) void refresh(); },300000);
}
