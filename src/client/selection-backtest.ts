import type { MarketDashboard } from "../shared/contracts.js";
import { compareSelection, universes, type Universe } from "../shared/selection.js";
import { formatCapital, parseCapital, STARTING_CAPITAL } from "../shared/simulation.js";
import { percent, type CurveView, type createEquityChart } from "./equity-chart.js";
import { loadSelection } from "./selection.js";

const el = <T extends HTMLElement=HTMLElement>(selector:string) => document.querySelector<T>(selector)!;
const signed = (x:number) => (x>0?"+":"")+percent(x);
const stamp = (s:string) => new Date(s).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});

export async function bootSelectionTest(key:Universe, priceTask:Promise<MarketDashboard|null>, plot:ReturnType<typeof createEquityChart>) {
  const series=el<HTMLSelectElement>("[data-series-select]");
  const asset=el<HTMLSelectElement>("[data-underlying]");
  const amount=el<HTMLInputElement>("[data-capital]");
  const error=el("#capital-error");
  const wait=el("[data-loading]");
  const state=el("[data-backtest-status]");
  const download=el<HTMLButtonElement>("[data-download]");
  const back=el<HTMLAnchorElement>("[data-switch-lab]");
  back.href="backtesting.html";
  back.textContent="Signal strategies ↗";
  el(".lab .desk-label").textContent="Optimal asset selection  /  Hypothetical returns";
  el("#validation").remove();
  document.querySelectorAll(".lab > .aq-page-section").forEach(node=>node.remove());
  series.parentElement!.firstChild!.textContent="Selection strategy";
  series.setAttribute("aria-label","Selection strategy");
  series.innerHTML='<option value="crypto">Optimal · Crypto</option><option value="equities">Optimal · Equities</option>';
  series.value=key;
  asset.parentElement!.firstChild!.textContent="Buy & hold benchmark";
  asset.setAttribute("aria-label","Buy and hold benchmark");
  asset.value=universes[key].benchmark;
  el(".lab-filters div > span").textContent="Comparison window";
  el("[data-backtest-periods]").setAttribute("aria-label","Comparison window");
  el("[data-settings]").textContent="Methodology";
  el("#assumptions").innerHTML=`<p>Both lines start at the same balance on the first shared date. The strategy tracks the relative change in TylerCole’s Best Asset Equity plot on the daily TOTALES chart. Buy &amp; hold tracks the selected asset’s closing price. Only completed dates common to both series are included. Index returns exclude dividends. The study’s internal costs and execution rules are unverified. No extra fees are applied. This is a historical model comparison, not a record of trades or an independent forward test.</p>`;
  el(".lab-record").innerHTML='<h2>Data notes</h2><div data-proof></div><a href="models.html#rotation">View selection tables ↗</a>';
  wait.textContent="Matching the chart export with benchmark prices…";
  let capital=STARTING_CAPITAL;
  let period="ALL";
  let view:CurveView="equity";
  let rows:ReturnType<typeof compareSelection>=[];
  const [data,markets]=await Promise.all([loadSelection().catch(()=>null),priceTask]);
  // Controls can be edited while the price request is in flight.
  if (series.value!==key) {
    key=series.value==="crypto"?"crypto":"equities";
    history.replaceState(null,"","?model=selection-"+key);
    asset.value=universes[key].benchmark;
  }
  function render(){
    const metric=markets?.metrics.find(m=>m.id===asset.value);
    const today=new Date().toISOString().slice(0,10);
    rows=compareSelection(data?.history??[],key,metric?.points.filter(p=>p.timestamp.slice(0,10)<today)??[],capital,period);
    const ready=rows.length>=2;
    el("[data-results]").hidden=!ready;
    wait.hidden=ready;
    download.disabled=!ready;
    state.dataset.state=ready?"ready":"unavailable";
    el("[data-backtest-status] span").textContent=ready?"Historical export":"No comparison";
    plot(rows,view,capital);
    if(!ready || !data || !metric) {
      wait.textContent=!data?"Selection history unavailable. Refresh to retry.":!metric?.points.length?"Benchmark unavailable. Try another asset.":"Fewer than two dates overlap. Try All or another benchmark.";
      return;
    }
    const last=rows.at(-1)!;
    const usd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:capital<10?6:2});
    const balance=(x:number)=>usd.format(x);
    const gap=last.equity-last.benchmark;
    const name=universes[key].name;
    const hold=asset.selectedOptions[0]!.textContent!.split(" · ")[0]!;
    const cell=(label:string,value:number,detail:string)=>`<div><span>${label}</span><strong ${balance(value).length>11?"data-long":""}>${balance(value)}</strong><small>${detail}</small></div>`;
    el("[data-performance]").innerHTML=cell(name+" selection",last.equity,signed(last.equity/capital-1)+" return")
      +cell("Hold "+hold,last.benchmark,signed(last.benchmark/capital-1)+" return")
      +cell("Strategy − hold",gap,(gap/capital*100).toFixed(2)+" percentage points");
    el("[data-verdict]").textContent="Starting with $"+formatCapital(capital)+", "+name+" selection finished "+(Math.abs(gap)<.005?"level with":balance(Math.abs(gap))+(gap>0?" ahead of":" behind"))+" holding "+hold+".";
    el("[data-test-range]").textContent=stamp(rows[0]!.date)+" – "+stamp(last.date)+" · "+rows.length+" shared dates";
    el("[data-source]").textContent="TradingView study · "+metric.source;
    const stats=[
      ["Total return",signed(last.equity/capital-1),signed(last.benchmark/capital-1)],
      ["Max drawdown",percent(Math.min(...rows.map(r=>r.drawdown))),percent(Math.min(...rows.map(r=>r.benchmarkDrawdown)))],
      ["Growth",(last.equity/capital).toFixed(2)+"×",(last.benchmark/capital).toFixed(2)+"×"]
    ];
    el("[data-risk]").innerHTML=`<table><thead><tr><th></th><th>Strategy</th><th>Hold</th></tr></thead><tbody>
      ${stats.map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${a}</td><td>${b}</td></tr>`).join("")}
      </tbody></table><p>Drawdown measures the largest drop from a previous peak on shared dates.</p>`;
    el("[data-proof]").innerHTML=`<p>${key==="crypto"?"Optimal Asset Selection":"Crypto Stock Selection"} · TylerCole</p>
      <p>Chart history through ${stamp(data.history.at(-1)!.date)}. ${key==="equities"?"This study moves on weekends. Its returns may include changes outside stock market hours.":"Flat periods in the study are preserved."}</p><p>Model results only. Costs and fills are unverified.</p>`;
  }
  series.onchange=()=>{
    key=series.value==="crypto"?"crypto":"equities";
    history.replaceState(null,"","?model=selection-"+key);
    asset.value=universes[key].benchmark;
    render();
  };
  asset.onchange=render;
  amount.oninput=()=>{
    const value=parseCapital(amount.value);
    amount.setAttribute("aria-invalid",String(value===null));
    error.hidden=value!==null;
    if(value===null){
      error.textContent="Enter a positive USD amount with up to two decimal places. Results still use $"+formatCapital(capital)+".";
      return;
    }
    capital=value;
    el("[data-start-value]").textContent="$"+formatCapital(capital);
    render();
  };
  amount.onfocus=()=>{if(parseCapital(amount.value)!==null) amount.value=String(capital);amount.select();};
  amount.onblur=()=>{if(error.hidden) amount.value=formatCapital(capital);};
  amount.onkeydown=e=>{
    if(e.key==="Escape"){amount.value=formatCapital(capital);amount.dispatchEvent(new Event("input"));amount.blur();}
    if(e.key==="Enter" && error.hidden) amount.blur();
  };
  for(const selector of ["[data-view]","[data-backtest-period]"]){
    const group=document.querySelectorAll<HTMLButtonElement>(selector);
    group.forEach(b=>b.onclick=()=>{
      group.forEach(item=>item.setAttribute("aria-pressed",String(item===b)));
      if(b.dataset.view) view=b.dataset.view as CurveView;
      else period=b.dataset.backtestPeriod!;
      render();
    });
  }
  download.onclick=()=>{
    const csv=["date,selection_usd,hold_"+asset.value+"_usd,selection_drawdown,hold_drawdown",...rows.map(r=>[r.date,r.equity,r.benchmark,r.drawdown,r.benchmarkDrawdown].join(","))].join("\n");
    const link=document.createElement("a");
    link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
    link.download="selection-"+key+"-"+asset.value+"-"+period+".csv";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  };
  amount.dispatchEvent(new Event("input"));
  if(!error.hidden) render();
}
