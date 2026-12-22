import type {
  BitcoinValuationDashboard,
  MarketDashboard,
  MarketMetric,
  MarketMetricId,
  WorkbookDashboard,
  WorkbookModelSignal,
  WorkbookRatioModel,
  WorkbookSignalSnapshot
} from "../shared/contracts.js";
import { apiRequest } from "./api.js";
import { renderModelHistory, renderModelHistoryUnavailable } from "./model-history.js";

function signed(value: number): string {
  if (value > 0) return `+${value.toFixed(2)}`;
  return value.toFixed(2);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);
}

const marketTapeIds: MarketMetricId[] = ["bitcoin", "ethereum", "nasdaq", "sp500"];
const marketTapeSymbols: Partial<Record<MarketMetricId, string>> = {
  bitcoin: "BTC",
  ethereum: "ETH",
  nasdaq: "NDX",
  sp500: "ES / SPX"
};

function formatMarketValue(metric: MarketMetric): string {
  if (metric.value === null) return "Unavailable";
  if (metric.unit === "index") {
    return metric.value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: metric.value >= 1_000 ? 0 : 2
  }).format(metric.value);
}

function formatMarketChange(metric: MarketMetric): string {
  if (metric.change === null) return "Change unavailable";
  const prefix = metric.change > 0 ? "+" : "";
  const cadence = metric.id === "bitcoin" || metric.id === "ethereum"
    ? "24h"
    : /snapshot/i.test(metric.frequency)
      ? "today"
      : "latest close";
  return `${prefix}${metric.change.toFixed(2)}% ${cadence}`;
}

function formatMarketTime(metric: MarketMetric): string {
  if (!metric.asOf) return metric.frequency;
  const date = new Date(metric.asOf);
  if (Number.isNaN(date.getTime())) return metric.frequency;
  const hasTime = date.getUTCHours() !== 0 || date.getUTCMinutes() !== 0;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    ...(hasTime ? { hour: "numeric", minute: "2-digit" } : { year: "numeric", timeZone: "UTC" })
  }).format(date);
}

function marketTone(metric: MarketMetric): "positive" | "negative" | "neutral" {
  return metric.change === null ? "neutral" : metric.change >= 0 ? "positive" : "negative";
}

function renderMarketTape(dashboard: MarketDashboard): void {
  const root = document.querySelector<HTMLElement>("[data-model-market-tape]");
  const status = document.querySelector<HTMLElement>("[data-model-market-status]");
  if (!root) return;
  const byId = new Map(dashboard.metrics.map((metric) => [metric.id, metric]));
  root.innerHTML = marketTapeIds.map((id) => {
    const metric = byId.get(id);
    if (!metric) return `<article class="aq-market-tape-card is-unavailable"><div><span>${escapeHtml(marketTapeSymbols[id] ?? id)}</span><small>Feed unavailable</small></div><strong>--</strong></article>`;
    return `<article class="aq-market-tape-card${metric.status === "ready" ? "" : " is-unavailable"}" data-tone="${marketTone(metric)}">
      <div class="aq-market-tape-head"><div><span>${escapeHtml(marketTapeSymbols[id] ?? metric.label)}</span><small>${escapeHtml(metric.label)}</small></div><i aria-hidden="true"></i></div>
      <strong>${escapeHtml(formatMarketValue(metric))}</strong>
      <footer><b>${escapeHtml(formatMarketChange(metric))}</b><time>${escapeHtml(formatMarketTime(metric))}</time></footer>
      <p>${escapeHtml(metric.source)} · ${escapeHtml(metric.frequency)}</p>
    </article>`;
  }).join("");
  if (status) {
    const readyCount = marketTapeIds.filter((id) => byId.get(id)?.status === "ready").length;
    status.textContent = `${readyCount} / ${marketTapeIds.length} feeds online · refreshed ${new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(dashboard.updatedAt))}`;
    status.dataset.state = readyCount === marketTapeIds.length ? "ready" : readyCount > 0 ? "partial" : "unavailable";
  }
}

function renderMarketTapeUnavailable(): void {
  const status = document.querySelector<HTMLElement>("[data-model-market-status]");
  if (status) {
    status.textContent = "Market feeds temporarily delayed";
    status.dataset.state = "unavailable";
  }
}

function tone(signal: WorkbookModelSignal): "good" | "warn" | "bad" | "neutral" {
  if (signal.id === "mrpi") {
    if (signal.value <= -0.75) return "bad";
    if (signal.value < -0.25) return "warn";
    if (signal.value <= 0.25) return "neutral";
    return "good";
  }
  if (signal.value <= -0.75) return "bad";
  if (signal.value < -0.25) return "warn";
  if (signal.value <= 0.25) return "neutral";
  return "good";
}

function updateSignal(signal: WorkbookModelSignal): void {
  const signalTone = tone(signal);
  document.querySelectorAll<HTMLElement>(`[data-model-id="${signal.id}"]`).forEach((root) => {
    root.dataset.tone = signalTone;
    const mode = root.querySelector<HTMLElement>("[data-feed-mode]");
    if (mode) mode.textContent = signal.source === "google_sheets" ? "Sheets" : "Fallback";
    root.querySelectorAll<HTMLElement>("[data-model-value]").forEach((node) => {
      node.textContent = signed(signal.value);
    });
    root.querySelectorAll<HTMLElement>("[data-model-state]").forEach((node) => {
      node.textContent = signal.state;
      node.classList.remove("status-good", "status-warn", "status-bad", "status-neutral");
      node.classList.add(`status-${signalTone}`);
    });
    root.querySelectorAll<HTMLElement>("[data-model-regime]").forEach((node) => {
      node.textContent = signal.id === "mrpi" ? signal.state : signal.regime;
    });
    root.querySelectorAll<HTMLElement>("[data-model-source]").forEach((node) => {
      node.textContent = signal.source === "google_sheets"
        ? `${signal.sourceTab} / ${signal.updatedLabel ?? "live workbook"}`
        : "Manual fallback";
    });
    root.querySelectorAll<HTMLElement>("[data-model-updated]").forEach((node) => {
      if (signal.updatedLabel) node.textContent = signal.updatedLabel;
      else if (signal.source !== "google_sheets") node.textContent = "Manual fallback";
    });
    const dial = root.querySelector<HTMLElement>("[data-dial-value]");
    if (dial) {
      dial.dataset.dialValue = String(signal.value);
      dial.dataset.dialTone = signalTone;
      window.dispatchEvent(new CustomEvent("astrava:model-updated", { detail: { element: dial } }));
    }
  });
}

function updatePublication(dashboard: WorkbookDashboard): void {
  document.querySelectorAll<HTMLElement>("[data-model-publication]").forEach((root) => {
    const title = root.querySelector<HTMLElement>("[data-publication-title]");
    const message = root.querySelector<HTMLElement>("[data-publication-message]");
    const status = root.querySelector<HTMLElement>("[data-publication-status]");
    if (dashboard.status === "ready" || dashboard.status === "partial") {
      if (title) title.textContent = dashboard.status === "ready" ? "Live Google Sheets feed" : "Live feed / partial coverage";
      const mrpiLive = dashboard.mrpiSystem?.status === "ready" || dashboard.mrpiSystem?.status === "partial";
      if (message) message.textContent = mrpiLive
        ? `Crypto and 10US Treasury Module workbooks validated every ${dashboard.refreshSeconds / 60} minutes.`
        : `Crypto workbook validated every ${dashboard.refreshSeconds / 60} minutes. 10US Treasury Module feed delayed.`;
      if (status) status.textContent = `${dashboard.tabs.filter((tab) => tab.status === "ready").length} / ${dashboard.tabs.length} research tabs online`;
      root.dataset.state = dashboard.status;
    } else {
      if (title) title.textContent = "Manual fallback snapshot";
      if (message) message.textContent = "The research workbook connection is pending; existing published values remain visible.";
      if (status) status.textContent = "Workbook offline";
      root.dataset.state = "unavailable";
    }
  });
}

function rotationTone(model: WorkbookRatioModel): "positive" | "negative" | "neutral" {
  if (model.score > 0.25) return "positive";
  if (model.score < -0.25) return "negative";
  return "neutral";
}

let selectedSmpsAsset: string | null = null;

function ratioAssets(models: WorkbookRatioModel[]): string[] {
  return [...new Set(models.flatMap((model) => model.label.split(" / ").map((asset) => asset.trim()).filter(Boolean)))].sort();
}

function perspective(model: WorkbookRatioModel, asset: string): { score: number; peer: string } | null {
  const [numerator, denominator] = model.label.split(" / ").map((value) => value.trim());
  if (!numerator || !denominator) return null;
  if (asset === numerator) return { score: model.score, peer: denominator };
  if (asset === denominator) return { score: -model.score, peer: numerator };
  return null;
}

function strengthState(score: number): string {
  if (score > 0.25) return "LEADING";
  if (score < -0.25) return "LAGGING";
  return "NEUTRAL";
}

function updateRatios(dashboard: WorkbookDashboard): void {
  const root = document.querySelector<HTMLElement>("[data-rotation-board]");
  const leaderRoot = document.querySelector<HTMLElement>("[data-rotation-leader]");
  const pickerRoot = document.querySelector<HTMLElement>("[data-smps-asset-picker]");
  if (!root) return;
  const models = [...new Map(dashboard.ratioModels.map((model) => [model.id, model])).values()]
    .sort((left, right) => right.score - left.score);
  const matrix = document.querySelector<HTMLElement>("[data-pair-matrix]");
  if (matrix) matrix.replaceChildren();
  if (!models.length) {
    root.innerHTML = '<p class="aq-disclosure aq-ratio-unavailable">The live Optimal Asset Selection feed is temporarily unavailable. No substitute scores are shown.</p>';
    if (pickerRoot) pickerRoot.innerHTML = "<span>Assets unavailable</span>";
    if (leaderRoot) leaderRoot.innerHTML = "<span>Current leader</span><strong>Unavailable</strong>";
    return;
  }

  const assets = ratioAssets(models);
  if (matrix) {
    const rows = assets.map(asset=>{
      const cells = assets.map(peer=>models.map(m=>perspective(m,asset)).find(p=>p?.peer===peer)?.score);
      const wins = cells.filter(value=>value !== undefined && value > .25).length;
      return {asset,cells,wins,count:cells.filter(value=>value!==undefined).length};
    }).sort((a,b)=>b.wins-a.wins);
    matrix.innerHTML = `<table><caption>Pairwise strength · ranked by wins above +0.25</caption><thead><tr><th>Asset</th>${assets.map(a=>"<th>"+escapeHtml(a)+"</th>").join("")}<th>Wins / pairs</th></tr></thead><tbody>${rows.map(row=>`<tr>
      <th>${escapeHtml(row.asset)}</th>${row.cells.map(score=>score===undefined?"<td>—</td>":`<td class="${score>.25?"up":score<-.25?"down":""}">${signed(score)}</td>`).join("")}<th>${row.wins} / ${row.count}</th></tr>`).join("")}</tbody></table>`;
  }
  if (!selectedSmpsAsset || !assets.includes(selectedSmpsAsset)) selectedSmpsAsset = assets.includes("BTC") ? "BTC" : assets[0]!;

  const render = () => {
    const selected = selectedSmpsAsset!;
    const filtered = models
      .map((model) => ({ model, perspective: perspective(model, selected) }))
      .filter((entry): entry is { model: WorkbookRatioModel; perspective: { score: number; peer: string } } => entry.perspective !== null)
      .sort((left, right) => right.perspective.score - left.perspective.score);

    if (pickerRoot) {
      pickerRoot.innerHTML = assets.map((asset) => `<button type="button" class="${asset === selected ? "is-active" : ""}" data-smps-asset="${escapeHtml(asset)}" aria-pressed="${asset === selected}">${escapeHtml(asset)}</button>`).join("");
      pickerRoot.querySelectorAll<HTMLButtonElement>("[data-smps-asset]").forEach((button) => {
        button.addEventListener("click", () => {
          selectedSmpsAsset = button.dataset.smpsAsset ?? selected;
          render();
        });
      });
    }

    root.innerHTML = filtered.map(({ model, perspective: selectedPerspective }, index) => {
      const position = Math.min(100, Math.max(0, ((selectedPerspective.score + 1) / 2) * 100));
      const tone = rotationTone({ ...model, score: selectedPerspective.score });
      const state = strengthState(selectedPerspective.score);
      return `<article class="aq-grid-card aq-ratio-card" data-tone="${tone}">
        <div class="aq-ratio-head"><span>${String(index + 1).padStart(2, "0")} / Optimal Asset Selection</span><b>${state}</b></div>
        <h3>${escapeHtml(selected)} <span>vs ${escapeHtml(selectedPerspective.peer)}</span></h3>
        <div class="aq-ratio-reading"><strong>${signed(selectedPerspective.score)}</strong><span>${escapeHtml(selected)} relative-strength score</span></div>
        <div class="aq-ratio-rail" aria-label="${escapeHtml(selected)} relative strength versus ${escapeHtml(selectedPerspective.peer)} ${signed(selectedPerspective.score)}"><i></i><b style="left:${position.toFixed(1)}%"></b></div>
        <footer class="aq-ratio-scale"><span>Lagging</span><span>Neutral</span><span>Leading</span></footer>
      </article>`;
    }).join("") || `<p class="aq-disclosure aq-ratio-unavailable">No published Optimal Asset Selection relationships include ${escapeHtml(selected)}.</p>`;

    const leader = filtered[0];
    if (leaderRoot) leaderRoot.innerHTML = leader
      ? `<span>${escapeHtml(selected)} strongest relationship</span><strong>vs ${escapeHtml(leader.perspective.peer)} <b>${signed(leader.perspective.score)}</b></strong>`
      : `<span>Selected asset</span><strong>${escapeHtml(selected)} unavailable</strong>`;
  };

  render();
}

function updateRotationRefresh(dashboard: WorkbookDashboard, delayed = false): void {
  const node = document.querySelector<HTMLElement>("[data-rotation-refresh]");
  if (!node) return;
  if (delayed) {
    node.textContent = "Latest published readings retained · automatic refresh temporarily delayed";
    node.dataset.state = "delayed";
    return;
  }
  if (!dashboard.ratioModels.length) {
    node.textContent = "Relative-strength publication feed unavailable";
    node.dataset.state = "unavailable";
    return;
  }
  const sourceDates = [...new Set(dashboard.ratioModels.map((model) => model.updatedLabel).filter((value): value is string => Boolean(value)))];
  const syncedAt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(dashboard.updatedAt));
  const cadence = Math.max(1, Math.round(dashboard.refreshSeconds / 60));
  const sourceText = sourceDates.length ? ` · source ${sourceDates.join(" / ")}` : "";
  node.textContent = `${dashboard.ratioModels.length} published relationships${sourceText} · refreshes every ${cadence} min · synced ${syncedAt}`;
  node.dataset.state = "ready";
}

function valuationScore(value: number | null): string {
  if (value === null) return "--";
  return `${signed(value)}\u03c3`;
}

function valuationDate(value: string | null): string {
  if (!value) return "Verified dates only";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date);
}

function renderValuationBrief(dashboard: BitcoinValuationDashboard): void {
  const root = document.querySelector<HTMLElement>("[data-valuation-brief]");
  if (!root) return;
  root.dataset.state = dashboard.status;
  const score = root.querySelector<HTMLElement>("[data-valuation-brief-score]");
  const state = root.querySelector<HTMLElement>("[data-valuation-brief-state]");
  const date = root.querySelector<HTMLElement>("[data-valuation-brief-date]");
  const status = root.querySelector<HTMLElement>("[data-valuation-brief-status]");
  const inputCount = root.querySelector<HTMLElement>("[data-valuation-brief-inputs]");
  const marker = root.querySelector<HTMLElement>("[data-valuation-brief-marker]");
  const markerLabel = root.querySelector<HTMLElement>("[data-valuation-brief-marker-label]");
  if (score) score.textContent = valuationScore(dashboard.score);
  if (state) state.textContent = dashboard.state?.toUpperCase() ?? "UNAVAILABLE";
  if (date) date.textContent = `As of ${valuationDate(dashboard.workbookUpdatedLabel)}`;
  if (status) {
    status.textContent = dashboard.status === "ready" ? "Live workbook" : dashboard.status === "partial" ? "Partial workbook" : "Feed unavailable";
    status.classList.toggle("is-unavailable", dashboard.status === "unavailable");
  }
  if (inputCount) inputCount.textContent = dashboard.indicatorCount
    ? `${dashboard.indicatorCount} verified input${dashboard.indicatorCount === 1 ? "" : "s"}`
    : "Verified inputs unavailable";
  if (marker && dashboard.score !== null) {
    const clamped = Math.min(dashboard.scaleMax, Math.max(dashboard.scaleMin, dashboard.score));
    const position = ((clamped - dashboard.scaleMin) / (dashboard.scaleMax - dashboard.scaleMin)) * 100;
    marker.style.setProperty("--valuation-position", "50%");
    requestAnimationFrame(() => requestAnimationFrame(() => marker.style.setProperty("--valuation-position", `${position.toFixed(2)}%`)));
  }
  if (markerLabel) markerLabel.textContent = valuationScore(dashboard.score);
}

function renderValuationBriefUnavailable(): void {
  const root = document.querySelector<HTMLElement>("[data-valuation-brief]");
  if (!root) return;
  root.dataset.state = "unavailable";
  const status = root.querySelector<HTMLElement>("[data-valuation-brief-status]");
  const state = root.querySelector<HTMLElement>("[data-valuation-brief-state]");
  if (status) {
    status.textContent = "Feed unavailable";
    status.classList.add("is-unavailable");
  }
  if (state) state.textContent = "NO SUBSTITUTE SCORE";
}

let workbookRefreshTimer: number | null = null;
let signalRefreshTimer: number | null = null;
let marketRefreshTimer: number | null = null;
let hasWorkbookSnapshot = false;
let lastSignalRefresh = 0;
let lastMarketRefresh = 0;

function setSignalSyncState(snapshot: WorkbookSignalSnapshot | null): void {
  const root = document.querySelector<HTMLElement>("[data-model-history-status]");
  const label = root?.querySelector<HTMLElement>("span");
  if (!root || !label) return;
  if (!snapshot || !snapshot.signals.length) {
    root.dataset.state = "unavailable";
    label.textContent = "Sheet sync delayed · latest readings retained";
    return;
  }
  const cadence = Math.max(1, Math.round(snapshot.refreshSeconds / 60));
  root.dataset.state = snapshot.status === "unavailable" ? "unavailable" : "ready";
  label.textContent = `${snapshot.signals.filter(s=>s.source==="google_sheets").length} connected models · Sheets sync every ${cadence} min`;
}

async function refreshSignalSnapshot(): Promise<void> {
  let nextRefreshMs = 60_000;
  try {
    const snapshot = await apiRequest<WorkbookSignalSnapshot>("/api/signals", {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000)
    });
    snapshot.signals.forEach(updateSignal);
    setSignalSyncState(snapshot);
    lastSignalRefresh = Date.now();
    nextRefreshMs = Math.max(60_000, snapshot.refreshSeconds * 1_000);
  } catch {
    setSignalSyncState(null);
  } finally {
    if (signalRefreshTimer !== null) window.clearTimeout(signalRefreshTimer);
    signalRefreshTimer = window.setTimeout(() => void refreshSignalSnapshot(), nextRefreshMs);
  }
}

async function refreshMarketTape(): Promise<void> {
  try {
    const dashboard = await apiRequest<MarketDashboard>("/api/markets", {
      cache: "no-store",
      signal: AbortSignal.timeout(18_000)
    });
    renderMarketTape(dashboard);
    lastMarketRefresh = Date.now();
  } catch {
    renderMarketTapeUnavailable();
  } finally {
    if (marketRefreshTimer !== null) window.clearTimeout(marketRefreshTimer);
    marketRefreshTimer = window.setTimeout(() => void refreshMarketTape(), 5 * 60_000);
  }
}

async function refreshWorkbook(): Promise<void> {
  let nextRefreshMs = 60_000;
  try {
    const dashboard = await apiRequest<WorkbookDashboard>("/api/workbook", { cache: "no-store", signal: AbortSignal.timeout(12_000) });
    renderModelHistory(dashboard);
    dashboard.signals.forEach(updateSignal);
    updatePublication(dashboard);
    updateRatios(dashboard);
    updateRotationRefresh(dashboard);
    hasWorkbookSnapshot = true;
    nextRefreshMs = Math.min(15 * 60_000, Math.max(60_000, dashboard.refreshSeconds * 1000));
  } catch {
    if (hasWorkbookSnapshot) {
      updateRotationRefresh({ status: "unavailable", provider: null, updatedAt: new Date().toISOString(), refreshSeconds: 300, signals: [], scoreSeries: [], ratioModels: [], tabs: [], warnings: [] }, true);
    } else {
      const unavailable: WorkbookDashboard = { status: "unavailable", provider: null, updatedAt: new Date().toISOString(), refreshSeconds: 300, signals: [], scoreSeries: [], ratioModels: [], tabs: [], warnings: [] };
      updatePublication(unavailable);
      updateRatios(unavailable);
      updateRotationRefresh(unavailable);
      renderModelHistoryUnavailable();
    }
  } finally {
    if (workbookRefreshTimer !== null) window.clearTimeout(workbookRefreshTimer);
    workbookRefreshTimer = window.setTimeout(() => void refreshWorkbook(), nextRefreshMs);
  }
}

export async function bootModelFeed(): Promise<void> {
  const workbookTask = refreshWorkbook();
  const signalTask = workbookTask.then(() => refreshSignalSnapshot());
  const marketTask = refreshMarketTape();

  const valuationTask = document.querySelector("[data-valuation-brief]")
    ? apiRequest<BitcoinValuationDashboard>("/api/valuation", { signal: AbortSignal.timeout(12_000) })
        .then(renderValuationBrief)
        .catch(renderValuationBriefUnavailable)
    : Promise.resolve();

  await Promise.allSettled([workbookTask, signalTask, marketTask, valuationTask]);
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (Date.now() - lastSignalRefresh >= 60_000) void refreshSignalSnapshot();
  if (Date.now() - lastMarketRefresh >= 5 * 60_000) void refreshMarketTape();
});
