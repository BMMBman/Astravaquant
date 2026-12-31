import { delayedValue, valueBand, type ChainValue } from "../shared/chain-value.js";
import { drawStrategyHistory } from "./sniper-chart.js";
import { isNewSniper, sniperModel } from "../shared/sniper.js";
import { strategyId, strategyIds, strategies, strategyReading, marketFor, signalLabel, signalTone, type Strategy } from "./home-strategies.js";
import { renderBitcoin } from "./home-research.js";
import { publicModel, requestedModel } from "./model-links.js";
import { drawSeries } from "./series-chart.js";
import type {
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
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value.includes(":") ? value : value+" UTC";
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

function renderChart(root:HTMLElement,series:WorkbookScoreSeries):void {
  const points = series.points;
  const pressure = series.id==="mrpi";
  const observations = [...points].reverse().map(point=>`<li><time>${escapeHtml(formatDate(point.date))}</time><strong>${formatScore(point.score)}</strong></li>`).join("");
  root.innerHTML = `<div data-plot></div><div class="aq-history-legend"><span class="is-positive">${pressure?"Easing > 0":"Risk-on ≥ 0"}</span><span class="is-negative">${pressure?"Tightening < 0":"Risk-off &lt; 0"}</span><small>${points.length} observations</small></div>
    <details class="aq-history-observations"><summary>View dated observations</summary><ol>${observations}</ol></details>`;
  drawSeries(root.querySelector<HTMLElement>("[data-plot]")!,points.map(p=>({date:p.date,value:p.score})),
    {format:formatScore,title:series.label,extent:[-1,1],bands:[0,0]});
}

export async function bootHomeOverview(): Promise<void> {
  const history = document.querySelector<HTMLElement>("[data-home-history]")!;
  const snapshot = document.querySelector<HTMLElement>("[data-home-hero-snapshot]")!;
  const summary = document.querySelector<HTMLElement>("[data-home-forward-summary]")!;
  const request = <T>(path: string) => apiRequest<T>(path, {signal: AbortSignal.timeout(18000)}).catch(() => null);
  const picker = document.querySelector<HTMLSelectElement>("[data-strategy-select]")!;
  const daily = document.querySelector<HTMLElement>(".trend-live")!;
  const plot = daily.querySelector<HTMLElement>("[data-daily-history]")!;
  const modes = daily.querySelectorAll<HTMLButtonElement>("[data-mode]");
  const counts = document.querySelector<HTMLElement>("[data-strategy-counts]")!;
  let selected = strategyId(requestedModel());
  let mode = "history";
  let workbook: WorkbookDashboard | null = null;
  let markets: MarketDashboard | null = null;
  let macro: MarketDashboard | null = null;
  let valuation: ChainValue | null = null;
  let record = "";

  function showChart() {
    const {series,score,date} = strategyReading(selected,workbook);
    const model = strategies[selected];
    const metric = marketFor(selected,selected==='mrpi'?macro:markets);
    const total = selected==="sniper1d";
    const live = mode==="live";
    const canCandle=total || !!metric?.candles?.length;
    const scores = mode==="score" || (!total && !metric);
    const candles = mode==="candles" && canCandle;
    daily.querySelector("[data-strategy-title]")!.textContent = model.title;
    daily.querySelector("[data-strategy-scope]")!.textContent = model.scope;
    daily.querySelector("[data-trend-now]")!.innerHTML = `<strong class="${signalTone(selected,score)}">${signalLabel(selected,score)} · ${formatScore(score)}</strong>
      <span>${date?formatDate(date):"Date unavailable"}</span>`;
    modes.forEach(b=>{
      const key = b.dataset.mode;
      b.hidden = key==="candles" ? !canCandle : key==="history" && !total && !metric;
      b.setAttribute("aria-pressed",String((scores?"score":live?"live":candles?"candles":"history")===key));
      if (key==="history") b.textContent = total ? "TOTALES line" : selected==="mrpi"?"Yield line":"Price line";
    });
    daily.querySelector<HTMLElement>(".tradingview-widget-container")!.hidden = !live;
    daily.querySelector<HTMLElement>(".live-market-note")!.textContent = selected==="mrpi"
      ? "10-year Treasury futures are delayed by TradingView. Model signals use the separately published 10-year yield workbook."
      : "Live or delayed exchange chart. Published model signals appear in Line, Candles and Score views.";
    plot.hidden = daily.querySelector<HTMLElement>("[data-windows]")!.hidden = live;
    daily.querySelector<HTMLElement>("[data-reference]")!.hidden = !total;
    daily.querySelector<HTMLElement>("[data-open-btc]")!.hidden = selected!=="btc6d";
    const modelLink = daily.querySelector<HTMLAnchorElement>(".trend-links a")!;
    modelLink.href = "models.html?model="+publicModel(selected);
    modelLink.textContent = model.title+" ↗";
    modelLink.classList.toggle("sniper-name",!!sniperModel(selected));
    document.querySelectorAll<HTMLAnchorElement>(".trend-links a:last-child,[data-history-test],.desk-actions .desk-primary").forEach(link=>{
      link.href = "backtesting.html?model="+publicModel(selected);
    });
    if (live) {
      daily.dataset.model=selected;
      daily.dispatchEvent(new CustomEvent("show-market",{detail:selected}));
      return;
    }
    const key = JSON.stringify([selected,scores,candles,series, scores ? null : candles?metric?.candles:metric?.points]);
    if (record!==key) {
      record=key;
      drawStrategyHistory(plot,selected,series,scores,metric,candles);
    }
  }

  function pick(id:Strategy, updateUrl=true) {
    if ((id!==selected && mode!=="candles") || (updateUrl && mode==="live")) mode="history";
    selected=id;
    picker.value=id;
    if (updateUrl) {
      document.getElementById("system-0")!.click();
      const url = new URL(location.href);
      url.searchParams.set("model",publicModel(id));
      if (url.hash==="#selection" || url.hash==="#value") url.hash="";
      window.history.replaceState(null,"",url);
    }
    document.querySelectorAll<HTMLButtonElement>("[data-home-history-series]").forEach(button=>{
      const active = button.dataset.homeHistorySeries===id;
      button.classList.toggle("is-active",active);
      button.setAttribute("aria-pressed",String(active));
    });
    showChart();
    const series = strategyReading(id,workbook).series;
    if (series?.points.length) renderChart(history,series);
    else history.textContent="Published trend history is temporarily unavailable.";
  }

  function renderMonitor() {
    const readings = strategyIds.map(id=>({id,...strategyReading(id,workbook)}));
    const risk=readings.filter(r=>r.id!=="mrpi");
    const on = risk.filter(r=>r.score!==null && r.score>=0).length;
    const off = risk.filter(r=>r.score!==null && r.score<0).length;
    counts.innerHTML = `<span class="risk-positive">${on} risk-on</span><span class="risk-negative">${off} risk-off</span><small>${risk.length-on-off ? (risk.length-on-off)+" missing" : "Latest readings"}</small>`;
    const options = readings.map(({id,score})=>`<option value="${id}">${strategies[id].name} · ${signalLabel(id,score)}</option>`).join("");
    if (picker.innerHTML!==options) picker.innerHTML=options;
    picker.value=selected;
    const keep = snapshot.querySelector("button:focus")?.getAttribute("data-home-history-series");
    snapshot.innerHTML = readings.map(({id,score,date,series})=>{
      const model = strategies[id];
      const recent = isNewSniper(id,series?.points[0]?.date);
      return `<button type="button" data-home-history-series="${id}" aria-pressed="${id===selected}">
        <span><b class="${sniperModel(id)?"sniper-name":""}">${id==="sniper1d"?"TOTALES 1D Sniper":model.name}</b>${recent?'<span class="sniper-new">New</span>':""}
        <small>${formatDate(date)}</small></span><span class="${signalTone(id,score)}">${signalLabel(id,score)}<small>${formatScore(score)}</small></span></button>`;
    }).join("") + `<a href="valuation.html"><div>BTC on-chain value<small>${formatDate(valuation?.asOf)}</small></div><div>${valuation?valuation.score.toFixed(1)+"/100":"--"}<small>${valuation?delayedValue(valuation.asOf)?"Delayed":valueBand(valuation.score):"Unavailable"}</small></div></a>`;
    if (keep) snapshot.querySelector<HTMLButtonElement>(`[data-home-history-series="${keep}"]`)?.focus({preventScroll:true});
  }
  summary.innerHTML = strategyIds.map(id=>`<button type="button" data-home-history-series="${id}" class="${sniperModel(id)?"sniper-name":""}">${strategies[id].name}</button>`).join("");
  for (const root of [summary,snapshot]) root.addEventListener("click",event=>{
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-home-history-series]");
    if (!button) return;
    pick(strategyId(button.dataset.homeHistorySeries??null));
    if (root===snapshot && matchMedia("(max-width:1000px)").matches) daily.scrollIntoView({block:"center"});
  });
  picker.onchange=()=>pick(strategyId(picker.value));
  modes.forEach(b=>b.onclick=()=>{mode=b.dataset.mode!;showChart();});
  daily.querySelector<HTMLButtonElement>("[data-open-btc]")!.onclick=()=>document.getElementById("system-1")!.click();

  async function refreshSignals() {
    if (document.hidden || !workbook) return;
    const update = await request<WorkbookSignalSnapshot>("/api/signals");
    if (!update || update.updatedAt < workbook.updatedAt) return;
    workbook.signals = workbook.signals.map(previous =>
      update.signals.find(s=>s.id===previous.id && s.source==="google_sheets") ?? previous);
    workbook.updatedAt=update.updatedAt;
    renderMonitor();
    showChart();
  }
  let lastRefresh = 0;
  async function refresh() {
    lastRefresh = Date.now();
    void request<MarketDashboard>("/api/markets").then(data=>{
      macro=data;
      renderTape(data);
      if (workbook && selected==="mrpi") showChart();
    });
    void request<MarketDashboard>("/api/backtest-prices").then(data=>{
      markets=data;
      renderBitcoin(data?.metrics.find(m=>m.id==="bitcoin"));
      if (workbook) showChart();
    });
    void request<ChainValue>("/api/onchain-valuation").then(data=>{
      valuation=data;
      if (workbook) renderMonitor();
    });
    const next = await request<WorkbookDashboard>("/api/workbook");

    if (workbook && (!next || next.status==="unavailable")) return;
    if (workbook && next && next.updatedAt < workbook.updatedAt) next.signals=workbook.signals;
    workbook=next;
    renderMonitor();
    pick(selected,false);
  }
  await refresh();
  window.setInterval(refreshSignals,60000);
  document.addEventListener("visibilitychange",()=>{
    if (document.hidden) return;
    if (Date.now()-lastRefresh>=300000) void refresh();
    else void refreshSignals();
  });
  window.setInterval(()=>{if(!document.hidden) void refresh();},300000);
}
