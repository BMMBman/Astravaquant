import { createEquityChart, percent } from "./equity-chart.js";
import { loadPrices } from "./comparison-prices.js";
import { STARTING_CAPITAL } from "../shared/simulation.js";
import { compareSelection, ranks, universes, validateSelection, type Universe, type Selection } from "../shared/selection.js";
import "./selection.css";

export async function loadSelection():Promise<Selection> {
  const res=await fetch("/selection.json",{cache:"no-store",signal:AbortSignal.timeout(12000)});
  if (!res.ok) throw Error("Selection unavailable.");
  return validateSelection(await res.json());
}

export function bootSelection(root:HTMLElement) {
  let selected:Universe="crypto";
  let data:Selection|undefined;
  root.innerHTML=`<div class="allocation-bar">
    <div role="group" aria-label="Selection universe"><button type="button" data-universe="crypto">Crypto</button><button type="button" data-universe="equities">Equities</button></div>
    <div role="group" aria-label="Selection view"><button type="button" data-result-view="ranks">Rankings</button><button type="button" data-result-view="curve">Equity curve</button></div>
  </div><div class="allocation-meta"><small role="status">Loading chart snapshot…</small><a href="https://www.tradingview.com/chart/d5PvFm1c/" target="_blank" rel="noopener noreferrer">Source chart ↗</a></div><div class="allocation-body"></div>
  <div class="allocation-chart" hidden><div></div><div data-equity></div><div class="allocation-foot"></div></div>`;
  const chart=root.querySelector<HTMLElement>(".allocation-chart")!;
  const plot=createEquityChart(chart.querySelector<HTMLElement>("[data-equity]")!);
  const views=root.querySelectorAll<HTMLButtonElement>("[data-result-view]");
  let curve=false;
  let prices:Awaited<ReturnType<typeof loadPrices>>|undefined;
  let pending=false;
  const body=root.querySelector<HTMLElement>(".allocation-body")!;
  const status=root.querySelector<HTMLElement>(".allocation-meta small")!;
  const buttons=root.querySelectorAll<HTMLButtonElement>("[data-universe]");
  function render() {
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.universe===selected)));
    views.forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.resultView==="curve")===curve)));
    body.hidden=curve;
    chart.hidden=!curve;
    if (!data) return;
    const modelLink=document.querySelector<HTMLAnchorElement>("#rotation .aq-section-head a");
    if(modelLink) modelLink.href="backtesting.html?model=selection-"+selected;
    if (curve) {
      const {name,benchmark}=universes[selected];
      const metric=prices?.metrics.find(m=>m.id===benchmark);
      const today=new Date().toISOString().slice(0,10);
      const matched=compareSelection(data.history,selected,metric?.points.filter(p=>p.timestamp.slice(0,10)<today)??[],STARTING_CAPITAL,"ALL");
      const last=matched.at(-1);
      const hold=selected==="crypto"?"Bitcoin":"Nasdaq-100";
      chart.firstElementChild!.innerHTML=last && matched.length>1 ?
        `<div class="allocation-summary"><div>${name} selection<b>${percent(last.equity/STARTING_CAPITAL-1)}</b></div><div>Hold ${hold}<b>${percent(last.benchmark/STARTING_CAPITAL-1)}</b></div>
        <small>${matched[0]!.date} → ${last.date}</small></div>` :
        (prices===undefined?"Matching chart dates…":"Benchmark comparison unavailable.");
      plot(matched,"equity",STARTING_CAPITAL);
      chart.lastElementChild!.innerHTML=`<span>Study export through ${data.history.at(-1)?.date??"—"} · Hypothetical · Costs unverified${selected==="equities"?" · Includes off-hours moves":""} · <a href="terms.html#performance">Simulation risks</a></span><a href="backtesting.html?model=selection-${selected}">Customize backtest ↗</a>`;
      if(prices===undefined && !pending) {
        pending=true;
        void loadPrices().then(result=>{pending=false;prices=result;render();});
      }
      return;
    }
    const {symbols,name}=universes[selected];
    const rows=ranks(selected,data[selected]);
    const best=rows.filter(r=>r.wins===rows[0]!.wins);
    body.innerHTML=`<div class="allocation-title"><div><small>${name} · Most wins</small>
      <h3>${best.map(r=>r.symbol).join(" · ")}</h3></div><b>${rows[0]!.wins} <span>/ 6 wins</span></b></div>
      <div class="allocation-grid"><table aria-label="${name} pairwise wins"><thead><tr><th>Rank</th>${symbols.map(s=>"<th>"+s+"</th>").join("")}<th>Wins</th></tr></thead>
      <tbody>${rows.map(({symbol,row,wins},i)=>`<tr>
        <th scope="row"><span>${rows.findIndex(r=>r.wins===wins)+1}</span> ${symbol}</th>
        ${[...row].map((v,j)=>`<td data-result="${v}" title="${symbol} vs ${symbols[j]}">${v==="-"?"·":v}</td>`).join("")}
        <td><b style="--wins:${wins/6*100}%">${rows[i]!.wins}</b></td></tr>`).join("")}</tbody></table></div>
      <div class="allocation-foot"><span>Pairwise relative strength · 1 = win · 0 = loss</span><a href="backtesting.html?model=selection-${selected}">Compare with buy &amp; hold ↗</a></div>`;
  }
  views.forEach(b=>b.onclick=()=>{
    curve=b.dataset.resultView==="curve";
    if(prices===null) prices=undefined;
    render();
  });
  buttons.forEach(b=>b.onclick=()=>{selected=b.dataset.universe as Universe;render();});
  async function refresh() {
    try {
      const next=await loadSelection();
      const stamp=new Date(next.date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
      const today=new Date().toISOString().slice(0,10);
      status.textContent=`Chart capture · ${stamp}${next.date===today?" · Intraday":""} · Equity history through ${next.history.at(-1)?.date??"—"}`;
      if (JSON.stringify(next)!==JSON.stringify(data)) {data=next;prices=undefined;render();}
    } catch {
      status.textContent=data?"Refresh failed · Showing "+data.date:"Chart snapshot unavailable";
    }
  }
  render();
  void refresh();
  window.setInterval(()=>{if(!document.hidden) void refresh();},300000);
}
