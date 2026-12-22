import { publicModel, requestedModel } from "./model-links.js";
import { simulate, type SimulationRow } from "../shared/simulation.js";
import { drawSeries } from "./series-chart.js";
import type {
  BitcoinValuationDashboard,
  MarketDashboard,
  WorkbookDashboard,
  WorkbookScorePoint,
  WorkbookScoreSeries,
  WorkbookTabCategory
} from "../shared/contracts.js";
import { analyzeScoreSeries, type BacktestRegime } from "../shared/backtesting.js";
import { apiRequest } from "./api.js";

const coreRegimeLabels: Record<BacktestRegime, string> = {
  risk_off: "Risk-off",
  neutral: "Neutral",
  risk_on: "Risk-on"
};

interface BacktestSeries {
  id: string;
  label: string;
  sourceTab: string;
  status: "ready" | "unavailable";
  message: string | null;
  points: WorkbookScorePoint[];
  extent: [number, number];
  defaultThresholds: [number, number];
  thresholdStep: number;
  regimeLabels: Record<BacktestRegime, string>;
  scoreSuffix: string;
}

const categoryLabels: Record<WorkbookTabCategory, string> = {
  allocation: "Allocation",
  relative_strength: "Relative strength",
  core_model: "Core model",
  forward_test: "Forward test",
  asset_model: "Asset model",
  breadth: "Breadth",
  selection: "Selection"
};

type BacktestPeriod = "30D" | "90D" | "YTD" | "ALL";

function formatScore(value: number | null, suffix = ""): string {
  if (value === null) return "--";
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}${suffix}`;
}

function formatDate(value: string | null): string {
  if (!value) return "--";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);
}

function setText(selector: string, value: string): void {
  const node = document.querySelector<HTMLElement>(selector);
  if (node) node.textContent = value;
}

function classificationFor(
  series: BacktestSeries,
  score: number | null,
  regime: BacktestRegime | null
): { label: string; tone: "good" | "warn" | "bad" | "neutral" } {
  if (score === null || regime === null) return { label: "Unavailable", tone: "neutral" };
  if (series.id === "mrpi" || series.id === "bitcoin-valuation") {
    return { label: series.regimeLabels[regime], tone: regime === "risk_on" ? "good" : regime === "risk_off" ? "bad" : "neutral" };
  }
  return { label: regime === "risk_on" ? "Risk-on" : regime === "risk_off" ? "Risk-off" : "Neutral", tone: regime === "risk_on" ? "good" : regime === "risk_off" ? "bad" : "neutral" };
}

function coreSeries(series: WorkbookScoreSeries): BacktestSeries {
  const isMrpi = series.id === "mrpi";
  return {
    ...series,
    label: isMrpi ? "10US Treasury Module" : series.id === "sniper1d" ? "Total ES 1D Sniper" : series.label,
    extent: [-1, 1],
    defaultThresholds: isMrpi ? [-0.25, 0.25] : [-0.25, 0.25],
    thresholdStep: 0.05,
    regimeLabels: isMrpi
      ? { risk_off: "Tightening", neutral: "Neutral", risk_on: "Easing" }
      : coreRegimeLabels,
    scoreSuffix: ""
  };
}

function valuationSeries(dashboard: BitcoinValuationDashboard): BacktestSeries {
  return {
    id: "bitcoin-valuation",
    label: "Bitcoin Valuation",
    sourceTab: "BTC SDCA / Forward Testing",
    status: dashboard.history.length ? "ready" : "unavailable",
    message: dashboard.historyMessage,
    points: dashboard.history,
    extent: [dashboard.scaleMin, dashboard.scaleMax],
    defaultThresholds: [-0.5, 0.5],
    thresholdStep: 0.1,
    regimeLabels: { risk_off: "No value", neutral: "Neutral", risk_on: "High value" },
    scoreSuffix: "\u03c3"
  };
}

function windowSeries(series: BacktestSeries, period: BacktestPeriod): BacktestSeries {
  const latest = series.points.at(-1);
  if (!latest || period === "ALL") return series;
  const end = new Date(`${latest.date}T00:00:00Z`);
  const start = new Date(end);
  if (period === "YTD") start.setUTCMonth(0, 1);
  else start.setUTCDate(start.getUTCDate() - Number.parseInt(period, 10));
  const startDate = start.toISOString().slice(0, 10);
  return { ...series, points: series.points.filter((point) => point.date >= startDate) };
}

const currency = (value:number) => "$"+value.toLocaleString("en-US",{maximumFractionDigits:0});
const percent = (value:number) => (value*100).toFixed(2)+"%";

function renderSimulation(rows:SimulationRow[], drawdown:boolean):void {
  const target = document.querySelector<HTMLElement>("[data-equity]")!;
  const metrics = document.querySelector<HTMLElement>("[data-performance]")!;
  const log = document.querySelector<HTMLElement>("[data-trades]")!;
  const download = document.querySelector<HTMLButtonElement>("[data-download]")!;
  download.disabled = rows.length < 2;
  if (download.disabled) {
    target.classList.remove("desk-plot");
    target.textContent = "Insufficient overlapping prices and signals. Try a longer window or another asset.";
    metrics.replaceChildren();
    log.textContent = "No trades available.";
    setText("[data-trade-count]", "");
    return;
  }
  const last = rows.at(-1)!;
  const trades = rows.filter(r=>r.action !== "Hold");
  const values = [
    ["Ending value",currency(last.equity)], ["Model return",percent(last.equity/10000-1)],
    ["Buy & hold",percent(last.benchmark/10000-1)], ["Max drawdown",percent(Math.min(...rows.map(r=>r.drawdown)))]
  ];
  metrics.innerHTML = values.map(([name,value])=>`<div>${name}<strong>${value}</strong></div>`).join("");
  drawSeries(target,rows.map(r=>({date:r.date,value:drawdown?r.drawdown:r.equity,
    benchmark:drawdown?r.benchmarkDrawdown:r.benchmark})),{format:drawdown?percent:currency,title:drawdown?"Drawdown":"Equity", extent:drawdown ? [Math.min(-.01,...rows.flatMap(r=>[r.drawdown,r.benchmarkDrawdown]))*1.05,0] : undefined});
  setText("[data-trade-count]", trades.length+" trades");
  log.innerHTML = trades.length ? `<table><thead><tr><th>Signal date</th><th>Score</th><th>Trade date</th><th>Order</th><th>Price / index</th><th>Portfolio</th></tr></thead>
    <tbody>${trades.reverse().map(r=>`<tr><td>${escapeHtml(r.signalDate)}</td><td>${formatScore(r.score)}</td><td>${escapeHtml(r.date)}</td>
    <td class="${r.action === "Buy"?"up":"down"}">${r.action}</td><td>${r.price.toFixed(2)}</td><td>${currency(r.equity)}</td></tr>`).join("")}</tbody></table>`
    : "No trades triggered. The model stayed in cash.";
  download.onclick = () => {
    const csv = [Object.keys(last).join(","), ...rows.map(r=>Object.values(r).join(","))].join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"}));
    const model = document.querySelector<HTMLSelectElement>("[data-series-select]")!.value;
    const asset = document.querySelector<HTMLSelectElement>("[data-underlying]")!.value;
    link.download = `astravaquant-hypothetical-${publicModel(model)}-${asset}-${last.date}.csv`;
    link.click();
    setTimeout(()=> URL.revokeObjectURL(link.href),1000);
  };
}

function renderCoverage(dashboard: WorkbookDashboard): void {
  const root = document.querySelector<HTMLElement>("[data-workbook-tabs]");
  if (!root) return;
  root.innerHTML = dashboard.tabs.map((tab) => `
    <article class="workbook-tab ${tab.status === "ready" ? "is-ready" : ""}">
      <div><span>${escapeHtml(categoryLabels[tab.category])}</span><i>${tab.status === "ready" ? "Online" : "Offline"}</i></div>
      <h3>${escapeHtml(tab.name)}</h3>
      <p>${escapeHtml(tab.description)}</p>
      <footer>
        <span>${tab.rowCount ? `${tab.rowCount} populated rows` : "Waiting for connection"}</span>
        ${tab.latestScore === null ? "" : `<strong>${formatScore(tab.latestScore)} ${escapeHtml(tab.latestState ?? "")}</strong>`}
      </footer>
      ${tab.formulaErrorCount ? `<small>${tab.formulaErrorCount} formula error${tab.formulaErrorCount === 1 ? "" : "s"} excluded</small>` : ""}
    </article>
  `).join("");

  const ratioRoot = document.querySelector<HTMLElement>("[data-ratio-models]");
  if (ratioRoot) {
    ratioRoot.innerHTML = dashboard.ratioModels.length
      ? dashboard.ratioModels.map((model) => `<div><span>${escapeHtml(model.label)}</span><strong>${formatScore(model.score)}</strong><b>${escapeHtml(model.state)}</b><small>${escapeHtml(model.sourceTab)}</small></div>`).join("")
      : '<p class="backtest-empty-copy">Relative-strength summaries will appear when the research workbook feed is connected.</p>';
  }

  const warningRoot = document.querySelector<HTMLElement>("[data-workbook-warnings]");
  if (warningRoot) warningRoot.innerHTML = dashboard.warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("");
}

function renderSeries(
  series: BacktestSeries,
  totalObservations: number,
  negativeThreshold: number,
  positiveThreshold: number,
  observationLimit: number,
  transitionLimit: number
): void {
  const analysis = analyzeScoreSeries(series.points, negativeThreshold, positiveThreshold);
  const empty = document.querySelector<HTMLElement>("[data-backtest-empty]");
  drawSeries(document.querySelector<HTMLElement>("[data-score-chart]")!,
    series.points.map(p=>({date:p.date,value:p.score})),{title:series.label,extent:series.extent,
      format:v=>formatScore(v,series.scoreSuffix),bands:[negativeThreshold,positiveThreshold]});
  if (empty) {
    empty.hidden = analysis.observations > 0;
    empty.textContent = series.message ?? "No valid dated observations are available.";
  }

  setText("[data-kpi-observations]", String(analysis.observations));
  setText("[data-kpi-current]", formatScore(analysis.currentScore, series.scoreSuffix));
  setText("[data-kpi-latest-date]", formatDate(analysis.endDate));
  setText("[data-kpi-transitions]", String(analysis.transitions.length));
  setText("[data-kpi-streak]", analysis.currentRegime ? `${analysis.currentStreak} observation${analysis.currentStreak === 1 ? "" : "s"}` : "--");
  setText("[data-kpi-range]", analysis.startDate === analysis.endDate ? formatDate(analysis.startDate) : analysis.startDate ? `${formatDate(analysis.startDate)} - ${formatDate(analysis.endDate)}` : "--");
  setText("[data-series-source]", `${series.sourceTab} / ${analysis.observations} of ${totalObservations} dated observations${series.message ? ` / ${series.message}` : ""}`);
  const classification = classificationFor(series, analysis.currentScore, analysis.currentRegime);
  const classificationNode = document.querySelector<HTMLElement>("[data-kpi-classification]");
  if (classificationNode) {
    classificationNode.textContent = classification.label;
    classificationNode.classList.remove("status-good", "status-warn", "status-bad", "status-neutral");
    classificationNode.classList.add(`status-${classification.tone}`);
  }

  const transitions = document.querySelector<HTMLElement>("[data-transition-list]");
  if (transitions) {
    transitions.innerHTML = analysis.transitions.length
      ? analysis.transitions.slice(-transitionLimit).reverse().map((transition) => `
          <div><time>${escapeHtml(formatDate(transition.date))}</time><span>${series.regimeLabels[transition.from]} to ${series.regimeLabels[transition.to]}</span><strong>${formatScore(transition.score, series.scoreSuffix)}</strong></div>
        `).join("")
      : '<p class="backtest-empty-copy">No regime transitions under the selected thresholds.</p>';
  }


  const observations = document.querySelector<HTMLElement>("[data-observation-list]");
  if (observations) {
    const newestFirst = [...series.points].reverse();
    const displayed = newestFirst.slice(0, observationLimit);
    observations.innerHTML = newestFirst.length
      ? `${displayed.map((point) => `
          <div><time datetime="${escapeHtml(point.date)}">${escapeHtml(formatDate(point.date))}</time><strong>${formatScore(point.score, series.scoreSuffix)}</strong></div>
        `).join("")}${newestFirst.length > displayed.length
          ? `<button class="button" type="button" data-show-more-observations>Show more (${newestFirst.length - displayed.length} remaining)</button>`
          : ""}`
      : '<p class="backtest-empty-copy">No dated observations in this history window.</p>';
  }
}

export async function bootBacktesting(): Promise<void> {
  const state = document.querySelector<HTMLElement>("[data-backtest-status]");
  const seriesSelect = document.querySelector<HTMLSelectElement>("[data-series-select]");
  const negativeInput = document.querySelector<HTMLInputElement>("[data-negative-threshold]");
  const positiveInput = document.querySelector<HTMLInputElement>("[data-positive-threshold]");
  if (!seriesSelect || !negativeInput || !positiveInput) return;

  const asset = document.querySelector<HTMLSelectElement>("[data-underlying]")!;
  const cost = document.querySelector<HTMLInputElement>("[data-cost]")!;
  const priceTask = apiRequest<MarketDashboard>("/api/markets", {signal:AbortSignal.timeout(20000)}).catch(()=>null);
  let markets: MarketDashboard | null | undefined;
  let drawdown = false;
  const [workbookResult, valuationResult] = await Promise.allSettled([
    apiRequest<WorkbookDashboard>("/api/workbook", { signal: AbortSignal.timeout(15_000) }),
    apiRequest<BitcoinValuationDashboard>("/api/valuation", { signal: AbortSignal.timeout(15_000) })
  ]);

  const series: BacktestSeries[] = [];
  if (valuationResult.status === "fulfilled") series.push(valuationSeries(valuationResult.value));
  if (workbookResult.status === "fulfilled") {
    const dashboard = workbookResult.value;
    renderCoverage(dashboard);
    series.push(...dashboard.scoreSeries.map(coreSeries));
  }

  if (!series.length) {
    if (state) {
      state.dataset.state = "unavailable";
      state.querySelector("span")!.textContent = "Research APIs unavailable";
    }
    setText("[data-backtest-empty]", "The research APIs could not be reached. No historical output has been substituted.");
    return;
  }

  if (state) {
    const workbookLive = workbookResult.status === "fulfilled" && (workbookResult.value.status === "ready" || workbookResult.value.status === "partial");
    const valuationLive = valuationResult.status === "fulfilled" && valuationResult.value.status !== "unavailable";
    state.dataset.state = workbookLive || valuationLive ? "ready" : "unavailable";
    state.querySelector("span")!.textContent = workbookLive && valuationLive
      ? "Model and valuation feeds live"
      : valuationLive
        ? "Valuation feed live"
        : workbookLive
          ? "Model feed live"
          : "Research feeds unavailable";
  }

  seriesSelect.innerHTML = series.map((candidate) => `<option value="${escapeHtml(candidate.id)}">${escapeHtml(candidate.label)}</option>`).join("");
  const mediumTermTrend = series.find((candidate) => candidate.id === "mtpi" && candidate.status === "ready");
  const valuation = series.find((candidate) => candidate.id === "bitcoin-valuation" && candidate.points.length > 0);
  const requested = requestedModel();
  seriesSelect.value = (series.find(s=>s.id === requested) ?? mediumTermTrend ?? valuation ?? series[0])!.id;
  const matchAsset = () => {
    asset.value = seriesSelect.value === "ndx6d" ? "nasdaq" : seriesSelect.value === "eth6d" ? "ethereum" : "bitcoin";
  };
  matchAsset();

  let period: BacktestPeriod = "90D";
  const compactMobile = window.matchMedia("(max-width: 640px)").matches;
  const observationBatch = compactMobile ? 6 : 12;
  const transitionLimit = compactMobile ? 4 : 8;
  let observationLimit = observationBatch;
  const thresholds = new Map(series.map((candidate) => [candidate.id, candidate.defaultThresholds]));
  const selectedSeries = () => series.find((candidate) => candidate.id === seriesSelect.value) ?? series[0]!;
  const syncControls = () => {
    const active = selectedSeries();
    const [minimum, maximum] = active.extent;
    const [negative, positive] = thresholds.get(active.id) ?? active.defaultThresholds;
    negativeInput.min = String(minimum);
    negativeInput.max = "0";
    negativeInput.step = String(active.thresholdStep);
    negativeInput.value = String(negative);
    positiveInput.min = "0";
    positiveInput.max = String(maximum);
    positiveInput.step = String(active.thresholdStep);
    positiveInput.value = String(positive);
    setText("[data-negative-threshold-label]", `${active.regimeLabels.risk_off} below`);
    setText("[data-positive-threshold-label]", `${active.regimeLabels.risk_on} above`);
  };
  const rerender = (resetObservations = false) => {
    if (resetObservations) observationLimit = observationBatch;
    const fullSeries = selectedSeries();
    if (+negativeInput.value === 0 && +positiveInput.value === 0) {
      if (document.activeElement === negativeInput) positiveInput.value = positiveInput.step;
      else negativeInput.value = "-" + negativeInput.step;
    }
    const negative = Number(negativeInput.value);
    const positive = Number(positiveInput.value);
    thresholds.set(fullSeries.id, [negative, positive]);
    setText("[data-negative-value]", formatScore(negative, fullSeries.scoreSuffix));
    setText("[data-positive-value]", formatScore(positive, fullSeries.scoreSuffix));
    const visibleSeries = windowSeries(fullSeries, period);
    if (negative < positive) {
      setText("[data-fees]",cost.value+" bps");
      const metric = markets?.metrics.find(m=>m.id===asset.value);
      const rows = simulate(visibleSeries.points,metric?.points ?? [],negative,positive,Number(cost.value));
      if (markets !== undefined) {
        renderSimulation(rows,drawdown);
        setText("[data-test-range]",rows.length
          ? metric!.label+" · "+metric!.source+" · "+rows[0]!.date+" — "+rows.at(-1)!.date+" · "+rows.length+" prices"
          : "No overlapping market history");
      }
      renderSeries(visibleSeries, fullSeries.points.length, negative, positive, observationLimit, transitionLimit);
      document.querySelector<HTMLButtonElement>("[data-show-more-observations]")?.addEventListener("click", () => {
        observationLimit += observationBatch;
        rerender();
      });
    }
  };
  document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach(button=>button.onclick = () => {
    drawdown = button.dataset.view === "drawdown";
    document.querySelectorAll("[data-view]").forEach(node=>node.setAttribute("aria-pressed",String(node===button)));
    rerender();
  });
  document.querySelector<HTMLButtonElement>("[data-reset]")!.onclick = () => {
    thresholds.set(selectedSeries().id,selectedSeries().defaultThresholds);
    cost.value = "10";
    matchAsset();
    syncControls();
    document.querySelector<HTMLButtonElement>('[data-backtest-period="90D"]')!.click();
    document.querySelector<HTMLButtonElement>('[data-view="equity"]')!.click();
  };
  asset.onchange = cost.oninput = () => rerender();
  seriesSelect.addEventListener("change", () => {
    matchAsset();
    history.replaceState(null,"","?model="+publicModel(seriesSelect.value));
    syncControls();
    rerender(true);
  });
  negativeInput.addEventListener("input", () => rerender());
  positiveInput.addEventListener("input", () => rerender());
  document.querySelectorAll<HTMLButtonElement>("[data-backtest-period]").forEach((button) => {
    button.addEventListener("click", () => {
      period = button.dataset.backtestPeriod as BacktestPeriod;
      document.querySelectorAll<HTMLButtonElement>("[data-backtest-period]").forEach((candidate) => {
        candidate.classList.toggle("is-active", candidate === button);
      });
      rerender(true);
    });
  });
  syncControls();
  rerender();
  markets = await priceTask;
  rerender();
}
