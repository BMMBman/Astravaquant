import { isNewSniper, sniperModel } from "../shared/sniper.js";
import { publicModel, requestedModel } from "./model-links.js";
import { drawSeries } from "./series-chart.js";
import type {
  MarketPoint,
  WorkbookDashboard,
  WorkbookModelSignal,
  WorkbookScoreSeries
} from "../shared/contracts.js";

type HistoryPeriod = "30D" | "90D" | "YTD" | "ALL";
type ModelFilter = "all" | "core" | "six-day" | "macro";

const periods: HistoryPeriod[] = ["30D", "90D", "YTD", "ALL"];
const modelIds = ["sniper1d", "mtpi", "liquiditytpi", "btc6d", "eth6d", "ndx6d", "ltpi", "mrpi"];
const modelSections: Record<string, string> = {
  sniper1d: "01 / Daily trend",
  mtpi: "02 / Medium-term trend",
  liquiditytpi: "03 / Global liquidity",
  btc6d: "04 / Long-term trend",
  eth6d: "05 / Long-term trend",
  ndx6d: "06 / Long-term trend",
  ltpi: "07 / Long-term trend",
  mrpi: "08 / Rates"
};
const modelPurposes: Record<string, string> = {
  mtpi: "Measures the broader crypto market trend over the medium term.",
  liquiditytpi: "Global liquidity trend model built from sovereign yields, the dollar, high-yield spreads, and central-bank balance sheets.",
  ltpi: "Long-term trend module published from LT with its own forward-test record.",
  mrpi: "Measures tightening versus easing pressure in the 10-year Treasury backdrop."
};
const modelFilters: Array<{ id: ModelFilter; label: string }> = [
  { id: "all", label: "All models" },
  { id: "core", label: "Core trend" },
  { id: "six-day", label: "6D Sniper · Long-term" },
  { id: "macro", label: "Macro & rates" }
];
const modelCategories: Record<string, Exclude<ModelFilter, "all">> = {
  sniper1d: "core",
  mtpi: "core",
  ltpi: "core",
  btc6d: "six-day",
  eth6d: "six-day",
  ndx6d: "six-day",
  liquiditytpi: "macro",
  mrpi: "macro"
};
let selectedModelId = requestedModel() ?? (modelIds.includes(location.hash.slice(1)) ? location.hash.slice(1) : "mtpi");
let selectedModelFilter: ModelFilter = "all";
const selectedPeriods = new Map<string,HistoryPeriod>();

function modelDisplayName(signal: Pick<WorkbookModelSignal, "id" | "name">): string {
  const sniper = sniperModel(signal.id);
  if (sniper) return sniper.name;
  if (signal.id === "mtpi") return "Medium Term Trend";
  if (signal.id === "liquiditytpi") return "Liquidity Trend TPI";
  if (signal.id === "ltpi") return "Long-Term Trend";
  if (signal.id === "mrpi") return "10US Treasury Module";
  return signal.name;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(value));
}

function formatScore(value: number): string {
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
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

function filterPoints(points: MarketPoint[], period: HistoryPeriod): MarketPoint[] {
  const latest = points.at(-1);
  if (!latest || period === "ALL") return points;
  const start = new Date(latest.timestamp);
  if (period === "YTD") start.setUTCMonth(0, 1);
  else start.setUTCDate(start.getUTCDate() - (period === "30D" ? 30 : 90));
  return points.filter((point) => new Date(point.timestamp) >= start);
}

function periodButtons(active: HistoryPeriod): string {
  return `<div class="history-range" aria-label="History range">
    <span>History</span>
    ${periods.map((period) => `<button type="button" data-model-history-period="${period}" class="${period === active ? "is-active" : ""}">${period === "ALL" ? "All" : period}</button>`).join("")}
  </div>`;
}

function formatUpdatedLabel(value: string | null | undefined): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : formatDate(parsed.toISOString());
}

function gaugeTitle(signal: WorkbookModelSignal): string {
  if (signal.id === "mrpi") return "Published pressure score";
  return "Published trend score";
}

function gaugeDescription(signal: WorkbookModelSignal): string {
  if (signal.id === "mrpi") return "Standardized from -1.00 tightening to +1.00 easing.";
  return "−1.00 risk-off to +1.00 risk-on.";
}

function gaugeAxis(signal: WorkbookModelSignal): [string, string, string] {
  if (signal.id === "mrpi") return ["-1.00", "0.00", "+1.00"];
  return ["-1.00", "0.00", "+1.00"];
}

function gaugeAriaLabel(signal: WorkbookModelSignal): string {
  return `${modelDisplayName(signal)} published standardized score is ${formatScore(signal.value)} with classification ${signal.state}.`;
}

function panelMarkup(signal: WorkbookModelSignal, series: WorkbookScoreSeries | undefined, period: HistoryPeriod): string {
  const sniper = sniperModel(signal.id);
  const start = series?.points[0]?.date;
  const latestDate = series?.points.at(-1)?.date;
  const updated = formatUpdatedLabel(signal.updatedLabel) ?? (latestDate ? formatDate(`${latestDate}T00:00:00.000Z`) : "Current published state");
  const classificationTone = tone(signal);
  const [leftAxis, middleAxis, rightAxis] = gaugeAxis(signal);
  return `<article id="${escapeHtml(signal.id)}" class="aq-model-card" data-model-id="${escapeHtml(signal.id)}" data-model-history-card="${escapeHtml(signal.id)}">
    <header class="aq-model-head">
      <div class="model-intro">
        <p class="aq-section-label">${escapeHtml(modelSections[signal.id] ?? "Model")}${isNewSniper(signal.id, start) ? '<span class="sniper-new">New model</span>' : ""}</p>
        <h3${sniper ? ' class="sniper-name"' : ""}>${escapeHtml(modelDisplayName(signal))}</h3>
        <p>${escapeHtml(sniper?.description ?? modelPurposes[signal.id] ?? signal.scope)}</p>
      </div>
      <a class="desk-btn" href="backtesting.html?model=${publicModel(signal.id)}">Run backtest ↗</a>
    </header>
    <div class="aq-model-body">
      <section class="aq-model-gauge-panel">
        <div class="aq-model-gauge-copy">
          <div class="aq-model-gauge-heading">
            <span>${escapeHtml(gaugeTitle(signal))}</span>
            <em data-feed-mode><i></i> ${signal.source === "google_sheets" ? "Sheets" : "Fallback"}</em>
          </div>
          <p>${escapeHtml(gaugeDescription(signal))}</p>
        </div>
        <div
          class="dial dial-compact aq-model-dial"
          data-dial-value="${signal.value.toFixed(4)}"
          data-dial-tone="${classificationTone}"
          role="img"
          aria-label="${escapeHtml(gaugeAriaLabel(signal))}"
        >
          <svg class="dial-svg" viewBox="0 0 360 190" aria-hidden="true"></svg>
          <div class="dial-center">
            <strong data-model-value>${formatScore(signal.value)}</strong>
            <span data-model-state>${escapeHtml(signal.state)}</span>
          </div>
          <div class="dial-axis" aria-hidden="true">
            <span>${escapeHtml(leftAxis)}</span>
            <span>${escapeHtml(middleAxis)}</span>
            <span>${escapeHtml(rightAxis)}</span>
          </div>
        </div>
        <div class="aq-model-scale-note">
          <span>Updated</span><strong data-model-updated>${escapeHtml(updated)}</strong>
        </div>
      </section>
      <div class="aq-model-chart-wrap">
        <div class="model-record"><strong>Forward test</strong><span>${series?.points.length ?? 0} observations</span>${start ? `<span>Since ${formatDate(start)}</span>` : ""}</div>
        ${series && series.points.length > 1 ? periodButtons(period) : ""}
        <div class="desk-plot" data-model-history-chart="${escapeHtml(signal.id)}"><span>${escapeHtml(series?.message ?? "Historical series unavailable.")}</span></div>
        <div class="aq-chart-foot">
          <span data-model-history-range>${escapeHtml(series?.sourceTab ?? signal.sourceTab ?? "Historical range pending")}</span>

        </div>
      </div>
    </div>
  </article>`;
}

function selectorMarkup(signal: WorkbookModelSignal, series: WorkbookScoreSeries | undefined): string {
  const selected = signal.id === selectedModelId;
  const sniper = sniperModel(signal.id);
  const recent = isNewSniper(signal.id, series?.points[0]?.date);
  const observationCount = series?.points.length ?? 0;
  const latest = series?.points.at(-1)?.date;
  return `<button
    type="button"
    class="aq-model-selector-card${sniper ? " sniper-tab" : ""}${selected ? " is-selected" : ""}"
    data-model-selector-id="${escapeHtml(signal.id)}"
    data-model-id="${escapeHtml(signal.id)}"
    data-tone="${tone(signal)}"
    role="tab"
    aria-selected="${selected}"
    aria-controls="active-model-panel"
    tabindex="${selected ? "0" : "-1"}"
  >
    <span class="aq-model-selector-top">${sniper ? `<span class="sniper-horizon">${sniper.horizon}</span>` : ""}<em><i></i><span data-model-state>${escapeHtml(signal.state)}</span></em></span>
    <strong><span>${escapeHtml(modelDisplayName(signal))}</span>${recent ? '<span class="sniper-new">New</span>' : ""}</strong>
    <span class="aq-model-selector-bottom"><b data-model-value>${formatScore(signal.value)}</b><small>${observationCount ? `${observationCount} obs` : "No history"}${latest ? ` · ${escapeHtml(formatDate(`${latest}T00:00:00.000Z`))}` : ""}</small></span>
  </button>`;
}

export function renderModelHistory(dashboard: WorkbookDashboard): void {
  const root = document.querySelector<HTMLElement>("[data-model-history]");
  if (!root) return;
  const signalById = new Map(dashboard.signals.map((signal) => [signal.id, signal]));
  const seriesById = new Map(dashboard.scoreSeries.map((series) => [series.id, series]));
  const panels = modelIds.map((id) => ({ signal: signalById.get(id), series: seriesById.get(id as WorkbookScoreSeries["id"]) })).filter(
    (panel): panel is { signal: WorkbookModelSignal; series: WorkbookScoreSeries | undefined } => Boolean(panel.signal)
  );
  for (const {signal,series} of panels) {
    if (!selectedPeriods.has(signal.id)) selectedPeriods.set(signal.id,(series?.points.length ?? 0) > 100 ? "90D" : "ALL");
  }
  if (!panels.some(({ signal }) => signal.id === selectedModelId)) selectedModelId = panels[0]?.signal.id ?? "sniper1d";

  root.innerHTML = `<div class="aq-model-explorer">
    <div class="aq-model-filter" role="group" aria-label="Filter model directory">
      ${modelFilters.map(({ id, label }) => `<button type="button" data-model-filter="${id}" class="${id === "six-day" ? "sniper-name " : ""}${id === selectedModelFilter ? "is-active" : ""}" aria-pressed="${id === selectedModelFilter}">${label}</button>`).join("")}
    </div>
    <div class="aq-model-selector" role="tablist" aria-label="Published models"></div>
    <div id="active-model-panel" class="aq-model-active" role="tabpanel"></div>
  </div>`;

  const selector = root.querySelector<HTMLElement>(".aq-model-selector")!;
  const activePanel = root.querySelector<HTMLElement>(".aq-model-active")!;

  const visiblePanels = () => panels.filter(({ signal }) => selectedModelFilter === "all" || modelCategories[signal.id] === selectedModelFilter);

  const renderActive = () => {
    const active = panels.find(({ signal }) => signal.id === selectedModelId) ?? panels[0];
    if (!active) return;
    const { signal, series } = active;
    activePanel.innerHTML = panelMarkup(signal, series, selectedPeriods.get(signal.id)!);
    const panel = activePanel.querySelector<HTMLElement>(`[data-model-history-card="${signal.id}"]`)!;
    if (series?.points.length) {
      const allPoints = series.points.map((point) => ({ timestamp: `${point.date}T00:00:00.000Z`, value: point.score }));
      const renderChartPeriod = () => {
        const period = selectedPeriods.get(signal.id)!;
        const points = filterPoints(allPoints, period);
        const chart = panel.querySelector<HTMLElement>(`[data-model-history-chart="${signal.id}"]`)!;
        drawSeries(chart, points.map(p=>({date:p.timestamp.slice(0,10),value:p.value})), {format:formatScore,extent:[-1,1],bands:[0,0],title:modelDisplayName(signal)});
        const range = panel.querySelector<HTMLElement>("[data-model-history-range]");
        if (range) range.textContent = points.length > 1
          ? `${formatDate(points[0]!.timestamp)} - ${formatDate(points.at(-1)!.timestamp)}`
          : series.message ?? series.sourceTab;
      };
      panel.querySelectorAll<HTMLButtonElement>("[data-model-history-period]").forEach((button) => {
        button.addEventListener("click", () => {
          selectedPeriods.set(signal.id, button.dataset.modelHistoryPeriod as HistoryPeriod);
          panel.querySelectorAll<HTMLButtonElement>("[data-model-history-period]").forEach((candidate) => candidate.classList.toggle("is-active", candidate === button));
          renderChartPeriod();
        });
      });
      renderChartPeriod();
    }
    const dial = panel.querySelector<HTMLElement>("[data-dial-value]");
    if (dial) requestAnimationFrame(() => window.dispatchEvent(new CustomEvent("astrava:model-updated", { detail: { element: dial } })));
  };

  const renderSelector = () => {
    const visible = visiblePanels();
    if (!visible.some(({ signal }) => signal.id === selectedModelId)) selectedModelId = visible[0]?.signal.id ?? panels[0]?.signal.id ?? selectedModelId;
    selector.innerHTML = visible.map(({ signal, series }) => selectorMarkup(signal, series)).join("");
    const tabs = [...selector.querySelectorAll<HTMLButtonElement>("[data-model-selector-id]")];
    const chosen = tabs.find(tab=>tab.getAttribute("aria-selected") === "true");
    if (chosen && selector.scrollWidth > selector.clientWidth) {
      selector.scrollLeft = chosen.offsetLeft - (selector.clientWidth - chosen.clientWidth)/2;
    }
    tabs.forEach((button, index) => {
      const select = () => {
        selectedModelId = button.dataset.modelSelectorId!;
        history.replaceState(null,"","?model="+publicModel(selectedModelId));
        renderSelector();
        renderActive();
        selector.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus({preventScroll:true});
      };
      button.addEventListener("click", select);
      button.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const targetIndex = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (["ArrowRight","ArrowDown"].includes(event.key) ? 1 : -1) + tabs.length) % tabs.length;
        tabs[targetIndex]?.focus();
        tabs[targetIndex]?.click();
      });
    });
  };

  root.querySelectorAll<HTMLButtonElement>("[data-model-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedModelFilter = button.dataset.modelFilter as ModelFilter;
      root.querySelectorAll<HTMLButtonElement>("[data-model-filter]").forEach((candidate) => {
        const isActive = candidate === button;
        candidate.classList.toggle("is-active", isActive);
        candidate.setAttribute("aria-pressed", String(isActive));
      });
      renderSelector();
      history.replaceState(null,"","?model="+publicModel(selectedModelId));
      renderActive();
    });
  });

  renderSelector();
  renderActive();

  const state = document.querySelector<HTMLElement>("[data-model-history-status]");
  if (state) {
    state.dataset.state = panels.some(({ series }) => series?.points.length) ? "ready" : "unavailable";
    const label = state.querySelector("span");
    if (label) label.textContent = panels.some(({ series }) => series?.points.length) ? `${panels.filter(p=>p.signal.source === "google_sheets").length} connected models` : "History unavailable";
  }
}

export function renderModelHistoryUnavailable(): void {
  const root = document.querySelector<HTMLElement>("[data-model-history]");
  if (root) {
    root.innerHTML = '<p class="terminal-loading-copy">Model history is temporarily unavailable. No substitute series is shown.</p>';
  }
  const state = document.querySelector<HTMLElement>("[data-model-history-status]");
  if (state) {
    state.dataset.state = "unavailable";
    const label = state.querySelector("span");
    if (label) label.textContent = "History unavailable";
  }
}
