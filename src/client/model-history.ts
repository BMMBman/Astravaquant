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
  btc6d: "04 / Bitcoin trend",
  eth6d: "05 / Ethereum trend",
  ndx6d: "06 / Nasdaq-100 trend",
  ltpi: "07 / Long-term trend",
  mrpi: "08 / Rates"
};
const modelPurposes: Record<string, string> = {
  sniper1d: "Daily Total ES model published from 1D SNIPER V1 with its own forward-test record.",
  mtpi: "Medium-term total-market module published from MTPI with a separate dated forward test.",
  liquiditytpi: "Global liquidity trend model built from sovereign yields, the dollar, high-yield spreads, and central-bank balance sheets.",
  btc6d: "Bitcoin six-day Sniper V1 model with an independently dated forward-test record.",
  eth6d: "Ethereum six-day Sniper V1 model with an independently dated forward-test record.",
  ndx6d: "Nasdaq-100 six-day Sniper V1 model with an independently dated forward-test record.",
  ltpi: "Long-term trend module published from LT with its own forward-test record.",
  mrpi: "Measures tightening versus easing pressure in the 10-year Treasury backdrop."
};
const scaleThresholds = [-0.75, -0.25, 0.25, 0.75];
const modelFilters: Array<{ id: ModelFilter; label: string }> = [
  { id: "all", label: "All models" },
  { id: "core", label: "Core trend" },
  { id: "six-day", label: "6D Sniper" },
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
let selectedModelId = "sniper1d";
let selectedModelFilter: ModelFilter = "all";

function modelDisplayName(signal: Pick<WorkbookModelSignal, "id" | "name">): string {
  if (signal.id === "sniper1d") return "Total ES 1D";
  if (signal.id === "mtpi") return "MTPI Total";
  if (signal.id === "liquiditytpi") return "Liquidity Trend TPI";
  if (signal.id === "btc6d") return "BTC 6D Sniper V1";
  if (signal.id === "eth6d") return "ETH 6D Sniper V1";
  if (signal.id === "ndx6d") return "NDX 6D Sniper V1";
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

function periodLabel(period: HistoryPeriod): string {
  return period === "ALL" ? "Full history" : period;
}

function filterPoints(points: MarketPoint[], period: HistoryPeriod): MarketPoint[] {
  const latest = points.at(-1);
  if (!latest || period === "ALL") return points;
  const start = new Date(latest.timestamp);
  if (period === "YTD") start.setUTCMonth(0, 1);
  else start.setUTCDate(start.getUTCDate() - (period === "30D" ? 30 : 90));
  return points.filter((point) => new Date(point.timestamp) >= start);
}

function defaultPeriod(points: MarketPoint[]): HistoryPeriod {
  return periods.find((period) => period !== "ALL" && filterPoints(points, period).length > 1) ?? "ALL";
}

function periodButtons(active: HistoryPeriod): string {
  return `<div class="history-range" aria-label="History range">
    <span>History</span>
    ${periods.map((period) => `<button type="button" data-model-history-period="${period}" class="${period === active ? "is-active" : ""}">${period === "ALL" ? "All" : period}</button>`).join("")}
  </div>`;
}

function renderChart(
  container: HTMLElement,
  points: MarketPoint[],
  chartId: string,
  thresholds: number[]
): void {
  if (points.length < 2) {
    container.innerHTML = "<span>Not enough verified observations in this window.</span>";
    container.classList.add("is-unavailable");
    return;
  }
  container.classList.remove("is-unavailable");
  const width = 760;
  const height = 236;
  const padding = { top: 22, right: 18, bottom: 34, left: 18 };
  const x = (index: number) => padding.left + (index / (points.length - 1)) * (width - padding.left - padding.right);
  const y = (value: number) => padding.top + ((1 - value) / 2) * (height - padding.top - padding.bottom);
  const line = points.map((point, index) => `${index ? "L" : "M"}${x(index).toFixed(1)} ${y(point.value).toFixed(1)}`).join(" ");
  const area = `${line} L${x(points.length - 1).toFixed(1)} ${height - padding.bottom} L${x(0).toFixed(1)} ${height - padding.bottom} Z`;
  const gradientId = `model-history-fill-${chartId}`;
  const lastIndex = points.length - 1;
  const gridLines = [0.25, 0.5, 0.75].map((ratio) => {
    const gridY = padding.top + ratio * (height - padding.top - padding.bottom);
    return `<path d="M${padding.left} ${gridY}H${width - padding.right}" class="market-chart-gridline"/>`;
  }).join("");
  const thresholdPaths = thresholds
    .map((threshold) => `<path d="M${padding.left} ${y(threshold).toFixed(1)}H${width - padding.right}" class="market-chart-threshold"/>`)
    .join("");
  container.innerHTML = `
    <div class="terminal-chart-readout" data-model-chart-readout><time>${escapeHtml(formatDate(points[lastIndex]!.timestamp))}</time><strong>${formatScore(points[lastIndex]!.value)}</strong></div>
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Dated historical model chart">
      <defs><linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc8f4" stop-opacity=".28"/><stop offset="1" stop-color="#8fc8f4" stop-opacity="0"/></linearGradient></defs>
      ${gridLines}
      ${thresholdPaths}
      <path d="${area}" fill="url(#${gradientId})"/>
      <path d="${line}" class="market-chart-line" pathLength="1"/>
      <line x1="${x(lastIndex)}" x2="${x(lastIndex)}" y1="${padding.top}" y2="${height - padding.bottom}" class="chart-hover-guide" data-model-chart-guide/>
      <circle cx="${x(lastIndex)}" cy="${y(points[lastIndex]!.value)}" r="5" class="market-chart-current" data-model-chart-dot/>
      <text x="${padding.left}" y="${height - 10}" class="market-chart-date">${escapeHtml(formatDate(points[0]!.timestamp))}</text>
      <text x="${width - padding.right}" y="${height - 10}" text-anchor="end" class="market-chart-date">${escapeHtml(formatDate(points[lastIndex]!.timestamp))}</text>
    </svg>`;

  const svg = container.querySelector<SVGElement>("svg")!;
  const guide = svg.querySelector<SVGLineElement>("[data-model-chart-guide]");
  const dot = svg.querySelector<SVGCircleElement>("[data-model-chart-dot]");
  const readout = container.querySelector<HTMLElement>("[data-model-chart-readout]");
  const inspect = (index: number) => {
    const point = points[index]!;
    const pointX = x(index);
    guide?.setAttribute("x1", pointX.toFixed(1));
    guide?.setAttribute("x2", pointX.toFixed(1));
    dot?.setAttribute("cx", pointX.toFixed(1));
    dot?.setAttribute("cy", y(point.value).toFixed(1));
    const date = readout?.querySelector("time");
    const value = readout?.querySelector("strong");
    if (date) date.textContent = formatDate(point.timestamp);
    if (value) value.textContent = formatScore(point.value);
  };
  svg.addEventListener("pointermove", (event) => {
    const rect = svg.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    inspect(Math.round(ratio * lastIndex));
  });
  svg.addEventListener("pointerleave", () => inspect(lastIndex));
}

function formatUpdatedLabel(value: string | null | undefined): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : formatDate(parsed.toISOString());
}

function sourceLabel(signal: WorkbookModelSignal, series: WorkbookScoreSeries | undefined): string {
  return series?.sourceTab ?? signal.sourceTab ?? "Published model reading";
}

function classificationNote(signal: WorkbookModelSignal): string {
  if (signal.id === "mrpi") return "Five-band tightening versus easing scale.";
  return signal.regime === signal.state ? "Published regime label." : `Regime translation: ${signal.regime}.`;
}

function gaugeTitle(signal: WorkbookModelSignal): string {
  if (signal.id === "mrpi") return "Published pressure score";
  return "Published trend score";
}

function gaugeDescription(signal: WorkbookModelSignal): string {
  if (signal.id === "mrpi") return "Standardized from -1.00 tightening to +1.00 easing.";
  return "Standardized from -1.00 defensive to +1.00 long.";
}

function gaugeAxis(signal: WorkbookModelSignal): [string, string, string] {
  if (signal.id === "mrpi") return ["-1.00", "0.00", "+1.00"];
  return ["-1.00", "0.00", "+1.00"];
}

function gaugeAriaLabel(signal: WorkbookModelSignal): string {
  return `${modelDisplayName(signal)} published standardized score is ${formatScore(signal.value)} with classification ${signal.state}.`;
}

function panelMarkup(signal: WorkbookModelSignal, series: WorkbookScoreSeries | undefined, period: HistoryPeriod): string {
  const latestDate = series?.points.at(-1)?.date;
  const updated = formatUpdatedLabel(signal.updatedLabel) ?? (latestDate ? formatDate(`${latestDate}T00:00:00.000Z`) : "Current published state");
  const classificationTone = tone(signal);
  const [leftAxis, middleAxis, rightAxis] = gaugeAxis(signal);
  return `<article id="${escapeHtml(signal.id)}" class="aq-model-card" data-model-id="${escapeHtml(signal.id)}" data-model-history-card="${escapeHtml(signal.id)}">
    <header class="aq-model-head">
      <div>
        <p class="aq-section-label">${escapeHtml(modelSections[signal.id] ?? "Model")}</p>
        <h3>${escapeHtml(modelDisplayName(signal))}</h3>
        <p>${escapeHtml(modelPurposes[signal.id] ?? signal.scope)}</p>
      </div>
    </header>
    <div class="aq-model-body">
      <section class="aq-model-gauge-panel">
        <div class="aq-model-gauge-copy">
          <div class="aq-model-gauge-heading">
            <span>${escapeHtml(gaugeTitle(signal))}</span>
            <em><i></i> Live signal</em>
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
          <span>Model scale</span>
          <strong>${signal.id === "mrpi" ? "Tightening / neutral / easing" : "Defensive / neutral / long"}</strong>
        </div>
      </section>
      <div class="aq-model-meta">
        <div class="aq-meta-box">
          <span>Standardized score</span>
          <strong data-model-value>${formatScore(signal.value)}</strong>
          <p>Published on a -1.00 to +1.00 scale.</p>
        </div>
        <div class="aq-meta-box">
          <span>Published classification</span>
          <strong class="status-${classificationTone}" data-model-state>${escapeHtml(signal.state)}</strong>
          <p>${escapeHtml(classificationNote(signal))}</p>
        </div>
        <div class="aq-meta-box">
          <span>Latest publication</span>
          <strong data-model-updated>${escapeHtml(updated)}</strong>
          <p data-model-source>${escapeHtml(sourceLabel(signal, series))}</p>
        </div>
      </div>
    </div>
    <details class="aq-model-history-details" ${series && series.points.length > 1 ? "open" : ""}>
      <summary><span>Forward-test history</span><strong>${series?.points.length ? `${series.points.length} observation${series.points.length === 1 ? "" : "s"} · ${series.points.length === 1 ? "testing started" : escapeHtml(series.sourceTab)}` : "Unavailable"}</strong></summary>
      <div class="aq-model-chart-wrap">
        ${series && series.points.length > 1 ? periodButtons(period) : ""}
        <div class="terminal-chart aq-chart-panel" data-model-history-chart="${escapeHtml(signal.id)}"><span>${escapeHtml(series?.message ?? "Historical series unavailable.")}</span></div>
        <div class="aq-chart-foot">
          <span data-model-history-range>${escapeHtml(series?.sourceTab ?? signal.sourceTab ?? "Historical range pending")}</span>
          <span>${escapeHtml(periodLabel(period))}</span>
        </div>
      </div>
    </details>
  </article>`;
}

function selectorMarkup(signal: WorkbookModelSignal, series: WorkbookScoreSeries | undefined): string {
  const selected = signal.id === selectedModelId;
  const observationCount = series?.points.length ?? 0;
  const latest = series?.points.at(-1)?.date;
  return `<button
    type="button"
    class="aq-model-selector-card${selected ? " is-selected" : ""}"
    data-model-selector-id="${escapeHtml(signal.id)}"
    data-model-id="${escapeHtml(signal.id)}"
    data-tone="${tone(signal)}"
    role="tab"
    aria-selected="${selected}"
    aria-controls="active-model-panel"
    tabindex="${selected ? "0" : "-1"}"
  >
    <span class="aq-model-selector-top"><small>${escapeHtml(modelSections[signal.id]?.split(" / ")[0] ?? "Model")}</small><em><i></i><span data-model-state>${escapeHtml(signal.state)}</span></em></span>
    <strong>${escapeHtml(modelDisplayName(signal))}</strong>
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
  const selectedPeriods = new Map(panels.map(({ signal, series }) => {
    const points = (series?.points ?? []).map((point) => ({ timestamp: `${point.date}T00:00:00.000Z`, value: point.score }));
    return [signal.id, defaultPeriod(points)];
  }));
  if (!panels.some(({ signal }) => signal.id === selectedModelId)) selectedModelId = panels[0]?.signal.id ?? "sniper1d";

  root.innerHTML = `<div class="aq-model-explorer">
    <div class="aq-model-explorer-head">
      <div><span>Model directory</span><strong>Choose a signal to inspect</strong></div>
      <p>One focused workspace. Switch models without scrolling through every chart.</p>
    </div>
    <div class="aq-model-filter" role="group" aria-label="Filter model directory">
      ${modelFilters.map(({ id, label }) => `<button type="button" data-model-filter="${id}" class="${id === selectedModelFilter ? "is-active" : ""}" aria-pressed="${id === selectedModelFilter}">${label}</button>`).join("")}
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
        renderChart(chart, points, `${signal.id}-${period}`, scaleThresholds);
        const range = panel.querySelector<HTMLElement>("[data-model-history-range]");
        if (range) range.textContent = points.length > 1
          ? `${formatDate(points[0]!.timestamp)} - ${formatDate(points.at(-1)!.timestamp)}`
          : series.message ?? sourceLabel(signal, series);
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
    tabs.forEach((button, index) => {
      const select = () => {
        selectedModelId = button.dataset.modelSelectorId!;
        renderSelector();
        renderActive();
      };
      button.addEventListener("click", select);
      button.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const targetIndex = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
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
      renderActive();
    });
  });

  renderSelector();
  renderActive();

  const state = document.querySelector<HTMLElement>("[data-model-history-status]");
  if (state) {
    state.dataset.state = panels.some(({ series }) => series?.points.length) ? "ready" : "unavailable";
    const label = state.querySelector("span");
    if (label) label.textContent = panels.some(({ series }) => series?.points.length) ? `${panels.length} live models · focused view` : "History unavailable";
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
