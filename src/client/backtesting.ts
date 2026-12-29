import { isNewSniper, sniperModel } from "../shared/sniper.js";
import { publicModel, requestedModel } from "./model-links.js";
import { comparison, formatCapital, parseCapital, STARTING_CAPITAL, simulate, type SimulationRow } from "../shared/simulation.js";
import { createEquityChart, percent, type CurveView } from "./equity-chart.js";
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

type BacktestPeriod = "30D" | "90D" | "1Y" | "YTD" | "ALL";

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
    label: isMrpi ? "10US Treasury Module" : sniperModel(series.id)?.name ?? series.label,
    extent: [-1, 1],
    defaultThresholds: [-0.25, 0.25],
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
  else if (period === "1Y") start.setUTCFullYear(start.getUTCFullYear()-1);
  else start.setUTCDate(start.getUTCDate() - Number.parseInt(period, 10));
  const startDate = start.toISOString().slice(0, 10);
  return { ...series, points: series.points.filter((point) => point.date >= startDate) };
}

const signedPercent = (value: number) => (value > 0 ? "+" : "") + percent(value);
const money = new Intl.NumberFormat("en-US", {style:"currency", currency:"USD"});

const tone = (v: number) => v > 0 ? "up" : v < 0 ? "down" : "";

interface Run {
  series: BacktestSeries;
  asset: string;
  source: string;
  entry: number;
  exit: number;
  capital: number;
  cost: number;
  rows: SimulationRow[];
}

function renderSimulation(run: Run): void {
  const { series, asset, source, entry, exit, cost, capital, rows } = run;
  const forward = /forward test/i.test(series.sourceTab);
  setText(".lab-record h2", forward ? "Forward-test record" : "Signal record");
  setText("[data-pane=signals]", forward ? "Forward test" : "Signal history");
  const summary = comparison(rows, capital);
  const wait = document.querySelector<HTMLElement>("[data-loading]")!;
  const log = document.querySelector<HTMLElement>("[data-trades]")!;
  const months = document.querySelector<HTMLElement>("[data-months]")!;
  const download = document.querySelector<HTMLButtonElement>("[data-download]")!;
  document.querySelector<HTMLElement>("[data-results]")!.hidden = !summary;
  wait.hidden = !!summary;
  download.disabled = !summary;
  download.onclick = null;
  if (!summary) {
    wait.textContent = !series.points.length ? "No signal history is available for this model. Refresh or choose another model."
      : !source ? "Price history is unavailable. Choose a different asset or retry later."
      : "Fewer than two daily prices overlap this signal window. Try All or select another model.";
    log.textContent = months.textContent = "No portfolio comparison available.";
    setText("[data-trade-count]", "");
    setText("[data-evidence-note]", "Dated workbook scores are independent of price availability.");
    return;
  }
  const { last, trades, periods, gap, strategyReturn, marketReturn, drawdown, benchmarkDrawdown, exposure, signalCount } = summary;
  const startDate = formatDate(rows[0]!.date);
  const endDate = formatDate(last.date);
  const delta = (Math.abs(gap/capital) < 1e-12 ? 0 : gap/capital*100).toFixed(2);
  const dollars = capital < 10 ? new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", maximumFractionDigits:6 }) : money;
  const tolerance = Math.max(capital * 1e-12, capital < 10 ? .0000005 : .005);
  const signedMoney = (value: number) => (value >= tolerance ? "+" : "") + dollars.format(Math.abs(value) < tolerance ? 0 : value);
  const balance = (text: string, color = "") => `<strong class="${color}"${text.length > 11 ? " data-long" : ""}>${text}</strong>`;
  const gapLabel = Math.abs(gap)<tolerance ? "No difference" : gap>0 ? "Strategy ahead" : "Strategy behind";
  document.querySelector<HTMLElement>("[data-performance]")!.innerHTML = `
    <div><span>Strategy</span>${balance(dollars.format(last.equity))}<small>${signedPercent(strategyReturn)} return</small></div>
    <div><span>Buy &amp; hold</span>${balance(dollars.format(last.benchmark))}<small>${signedPercent(marketReturn)} return</small></div>
    <div><span>${gapLabel}</span>${balance(signedMoney(gap), tone(gap))}<small>${Number(delta)>0?"+":""}${delta} percentage points</small></div>`;
  const profit = (v:number) => Math.abs(v-capital)<tolerance ? "broke even"
    : (v>capital?"gained ":"lost ")+dollars.format(Math.abs(v-capital));
  const identical = rows.every(row => Math.abs(row.equity - row.benchmark) < tolerance);
  setText("[data-verdict]", identical
    ? "Both portfolios "+profit(last.equity)+" on "+asset+" after costs. The curves overlap."
    : "On "+asset+", the strategy "+profit(last.equity)+" and buy & hold "+profit(last.benchmark)+", after costs.");
  setText("[data-test-range]", startDate+" – "+endDate+" · "+rows.length+" prices");
  setText("[data-source]", source+" · "+cost+" bps per order");

  const riskRows = [
    ["Net profit", signedMoney(last.equity-capital), signedMoney(last.benchmark-capital)],
    ["Max drawdown", percent(drawdown), percent(benchmarkDrawdown)],
    ["Time invested", percent(exposure), "100%"],
    ["Orders", String(trades.length), "1"]
  ];
  document.querySelector<HTMLElement>("[data-risk]")!.innerHTML = `
    <table><thead><tr><th></th><th>Strategy</th><th>Hold</th></tr></thead><tbody>
    ${riskRows.map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`).join("")}
    </tbody></table>
    <p>Max drawdown is the largest loss from a previous high.</p>`;

  const first = series.points[0]!;
  const latest = series.points.at(-1)!;
  const action = trades.at(-1);
  const proof = document.querySelector<HTMLElement>("[data-proof]")!;
  proof.innerHTML = `<div class="lab-count"><strong>${series.points.length}</strong> dated scores</div>
    <small>${formatDate(first.date)} – ${formatDate(latest.date)}</small>
    <p>${signalCount} signal dates informed the backtest. Trades and returns are simulated.</p>
    <div class="lab-last">${action ? `Last ${action.action.toLowerCase()}<b>${formatDate(action.date)}</b>` : "No orders · stayed in cash"}</div>`;
  setText("[data-evidence-note]", "The workbook supplies the dated scores below. Each simulated order uses the latest score from an earlier date. "
    +signalCount+" of "+series.points.length+" scores were used. Only dates with price coverage count. Multiple scores can fall between prices, and the last score needs a later price.");
  setText("[data-trade-count]",String(trades.length));
  log.innerHTML = trades.length ? `<table><thead><tr><th>Signal date</th><th>Score</th><th>Trade date</th><th>Order</th><th>Price / index</th><th>Strategy</th><th>Buy &amp; hold</th></tr></thead>
    <tbody>${[...trades].reverse().map(r=>`<tr><td>${formatDate(r.signalDate)}</td><td>${formatScore(r.score,series.scoreSuffix)}</td><td>${formatDate(r.date)}</td>
    <td class="${r.action === "Buy"?"up":"down"}">${r.action}</td><td>${r.price.toFixed(2)}</td><td>${dollars.format(r.equity)}</td><td>${dollars.format(r.benchmark)}</td></tr>`).join("")}</tbody></table>`
    : "No trades triggered. The strategy stayed in cash.";
  months.innerHTML = `<table><thead><tr><th>Month</th><th>Strategy</th><th>Buy &amp; hold</th><th>Difference</th></tr></thead><tbody>
    ${[...periods].reverse().map(m=>`<tr><td>${m.month}</td><td class="${tone(m.strategyReturn)}">${signedPercent(m.strategyReturn)}</td>
      <td class="${tone(m.marketReturn)}">${signedPercent(m.marketReturn)}</td><td>${(m.difference*100).toFixed(2)} pp</td></tr>`).join("")}</tbody></table>`;
  download.onclick = () => {
    const assumptions = [publicModel(series.id), asset, source, capital, entry, exit, cost];
    const csv = [
      ["model","asset","prices","capital","entryAbove","exitBelow","costBps",...Object.keys(last),"difference"],
      ...rows.map(r=>[...assumptions,...Object.values(r),r.equity-r.benchmark])
    ].map(line=>line.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"}));
    link.download = `astravaquant-hypothetical-${publicModel(series.id)}-${asset}-${last.date}.csv`;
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

async function loadPrices(): Promise<MarketDashboard | null> {
  const load = (path: string) => apiRequest<MarketDashboard>(path, {signal:AbortSignal.timeout(14000)}).catch(()=>null);
  const daily = await load("/api/backtest-prices");
  if (daily?.status === "ready") return daily;
  const fallback = await load("/api/markets");
  if (!daily) return fallback;
  // Never splice prices from two different sources into the same simulation.
  for (const metric of fallback?.metrics ?? []) {
    if (!daily.metrics.some(m=>m.id===metric.id)) daily.metrics.push(metric);
  }
  return daily;
}

export async function bootBacktesting(): Promise<void> {
  const state = document.querySelector<HTMLElement>("[data-backtest-status]");
  const seriesSelect = document.querySelector<HTMLSelectElement>("[data-series-select]");
  const negativeInput = document.querySelector<HTMLInputElement>("[data-negative-threshold]");
  const positiveInput = document.querySelector<HTMLInputElement>("[data-positive-threshold]");
  if (!seriesSelect || !negativeInput || !positiveInput) return;

  const asset = document.querySelector<HTMLSelectElement>("[data-underlying]")!;
  const cost = document.querySelector<HTMLInputElement>("[data-cost]")!;
  const amount = document.querySelector<HTMLInputElement>("[data-capital]")!;
  const error = document.getElementById("capital-error")!;
  let capital = STARTING_CAPITAL;
  const priceTask = loadPrices();
  let markets: MarketDashboard | null | undefined = undefined;
  let view: CurveView = "equity";
  let rows: SimulationRow[] = [];
  const plot = createEquityChart(document.querySelector<HTMLElement>("[data-equity]")!);
  const settings = document.querySelector<HTMLButtonElement>("[data-settings]")!;
  settings.onclick = () => {
    const control = document.getElementById("assumptions")!;
    control.hidden = !control.hidden;
    settings.setAttribute("aria-expanded",String(!control.hidden));
  };
  const expand = document.querySelector<HTMLButtonElement>("[data-expand]")!;
  const stage = document.querySelector<HTMLElement>(".lab-stage")!;
  if (!document.fullscreenEnabled) expand.hidden = true;
  expand.onclick = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void stage.requestFullscreen();
  };
  document.addEventListener("fullscreenchange",()=>{
    const title = document.fullscreenElement ? "Exit fullscreen" : "Expand chart";
    expand.title = title;
    expand.setAttribute("aria-label",title);
  });
  const choosePane = (name:string) => {
    document.querySelectorAll<HTMLElement>("[data-panel]").forEach(panel=>panel.hidden=panel.dataset.panel!==name);
    document.querySelectorAll<HTMLElement>("[data-pane]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.pane===name)));
    if (name==="signals") window.dispatchEvent(new Event("resize"));
  };
  document.querySelectorAll<HTMLButtonElement>("[data-pane]").forEach(button=>button.onclick=()=>choosePane(button.dataset.pane!));
  document.querySelector<HTMLElement>("[data-review]")!.onclick = () => choosePane("signals");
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
    document.getElementById("validation")!.hidden = true;
    if (state) {
      state.dataset.state = "unavailable";
      state.querySelector("span")!.textContent = "Research APIs unavailable";
    }
    setText("[data-loading]", "No scores available. Please retry when the workbook reconnects.");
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

  seriesSelect.innerHTML = series.map(candidate => {
    const model = sniperModel(candidate.id);
    const label = model ? model.name + " · " + model.horizon : candidate.label;
    const recent = isNewSniper(candidate.id, candidate.points[0]?.date);
    return `<option value="${escapeHtml(candidate.id)}">${escapeHtml(label)}${recent ? " · New" : ""}</option>`;
  }).join("");
  const mediumTermTrend = series.find((candidate) => candidate.id === "mtpi" && candidate.status === "ready");
  const valuation = series.find((candidate) => candidate.id === "bitcoin-valuation" && candidate.points.length > 0);
  const requested = requestedModel();
  seriesSelect.value = (series.find(s=>s.id === requested) ?? mediumTermTrend ?? valuation ?? series[0])!.id;
  const matchAsset = () => {
    asset.value = seriesSelect.value === "ndx6d" ? "nasdaq" : seriesSelect.value === "eth6d" ? "ethereum" : "bitcoin";
  };
  matchAsset();

  let period: BacktestPeriod = "ALL";
  const compactMobile = window.matchMedia("(max-width: 640px)").matches;
  const observationBatch = compactMobile ? 6 : 12;
  const transitionLimit = compactMobile ? 4 : 8;
  let observationLimit = observationBatch;
  const thresholds = new Map(series.map((candidate) => [candidate.id, candidate.defaultThresholds]));
  const selectedSeries = () => series.find((candidate) => candidate.id === seriesSelect.value) ?? series[0]!;
  const syncControls = () => {
    const active = selectedSeries();
    const sniper = sniperModel(active.id);
    seriesSelect.classList.toggle("sniper-choice", !!sniper);
    seriesSelect.title = sniper ? sniper.name + " · " + sniper.horizon : active.label;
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
    setText("[data-negative-threshold-label]", "Exit below");
    setText("[data-positive-threshold-label]", "Enter above");
  };
  const updateAmount = () => {
    const value = parseCapital(amount.value);
    error.hidden = value !== null;
    amount.setAttribute("aria-invalid", String(value === null));
    if (value === null) {
      error.textContent = "Enter a positive USD amount with up to two decimal places. Results still use $" + formatCapital(capital) + ".";
      return false;
    }
    capital = value;
    document.querySelectorAll("[data-start-value]").forEach(node => node.textContent = "$" + formatCapital(capital));
    return true;
  };
  const rerender = (resetObservations = false, capitalOnly = false) => {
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
      if (markets !== undefined) {
        const today = new Date().toISOString().slice(0,10);
        const prices = metric?.points.filter(p=>p.timestamp.slice(0,10)<today) ?? [];
        rows = simulate(visibleSeries.points,prices,negative,positive,Number(cost.value),capital);
        renderSimulation({series:visibleSeries, asset:metric?.label ?? asset.value, source:metric?.source ?? "",
          entry:positive, exit:negative, cost:Number(cost.value), capital, rows});
        plot(rows, view, capital);
      }
      if (capitalOnly) return;
      renderSeries(visibleSeries, fullSeries.points.length, negative, positive, observationLimit, transitionLimit);
      document.querySelector<HTMLButtonElement>("[data-show-more-observations]")?.addEventListener("click", () => {
        observationLimit += observationBatch;
        rerender();
      });
    }
  };
  amount.onfocus = () => {
    if (parseCapital(amount.value) !== null) amount.value = String(capital);
    amount.select();
  };
  amount.oninput = () => { if (updateAmount()) rerender(false, true); };
  amount.onblur = () => {
    if (parseCapital(amount.value) !== null) amount.value = formatCapital(capital);
  };
  amount.onkeydown = event => {
    if (event.key === "Escape") {
      amount.value = formatCapital(capital);
      updateAmount();
      amount.blur();
    } else if (event.key === "Enter" && !error.hidden) amount.select();
    else if (event.key === "Enter") amount.blur();
  };
  document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach(button=>button.onclick = () => {
    view = button.dataset.view as CurveView;
    document.querySelectorAll("[data-view]").forEach(node=>node.setAttribute("aria-pressed",String(node===button)));
    plot(rows, view, capital);
  });
  document.querySelector<HTMLButtonElement>("[data-reset]")!.onclick = () => {
    thresholds.set(selectedSeries().id,selectedSeries().defaultThresholds);
    cost.value = "10";
    amount.value = formatCapital(STARTING_CAPITAL);
    updateAmount();
    matchAsset();
    syncControls();
    document.querySelector<HTMLButtonElement>('[data-backtest-period="ALL"]')!.click();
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
        candidate.setAttribute("aria-pressed", String(candidate === button));
      });
      rerender(true);
    });
  });
  syncControls();
  updateAmount();
  rerender();
  markets = await priceTask;
  rerender();
}
