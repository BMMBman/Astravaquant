import { chainInputs, delayedValue, valueBand, type ChainValue } from "../shared/chain-value.js";
import { drawSeries } from "./series-chart.js";
import { apiRequest } from "./api.js";
import "./chain-value.css";

const dateLabel=(date:string)=>new Date(date).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
const priceLabel=(amount:number)=>"$"+amount.toLocaleString("en-US",{maximumFractionDigits:0});
const scoreLabel=(value:number)=>value.toFixed(1);
const rawValue=(n:number,unit:string)=>unit==="×"?n.toFixed(3)+"×":(unit==="fraction"?n*100:n).toFixed(2)+"%";
const color=(score:number)=>score>=60?"#51d9ba":score<40?"#ff9487":"#8abbff";

function spark(values:number[]) {
  const min=Math.min(...values), range=Math.max(...values)-min;
  const path=values.map((v,i)=>(i?"L":"M")+(i*134/(values.length-1)).toFixed(2)+" "+(range?33-30*(v-min)/range:18).toFixed(2)).join("");
  return `<svg class="chain-spark" viewBox="0 0 134 36" aria-hidden="true"><path d="${path}" fill="none" stroke="#87b8f1" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
}

export function bootChainValue(){
  const root=document.querySelector<HTMLElement>("[data-chain-root]")!;
  let data:ChainValue|undefined;
  let windowSize=365;
  let busy=false;
  let lastRequest=0;
  function draw(){
    if(!data) return;
    root.querySelectorAll<HTMLButtonElement>("[data-days]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.days)===windowSize)));
    const points=data.history.slice(-windowSize);
    drawSeries(root.querySelector<HTMLElement>("[data-chain-chart]")!,points.map(p=>({date:p.date,value:p.score})),
      {title:"Bitcoin on-chain value",format:scoreLabel,extent:[0,100],bands:[40,60]});
    drawSeries(root.querySelector<HTMLElement>("[data-chain-price]")!,points.map(p=>({date:p.date,value:p.price})),
      {title:"Bitcoin close",format:priceLabel});
  }
  function render(current:ChainValue){
    const {score,history,asOf,readings}=current;
    const delta=(n:number)=>{
      const previous=history.find(row=>Date.parse(row.date)===Date.parse(asOf)-n*86400000);
      if(!previous) return "—";
      const change=score-previous.score;
      return (change>0?"+":"")+change.toFixed(1)+" pts";
    };
    const lenses=chainInputs.map(i=>i.group).filter((g,i,a)=>a.indexOf(g)===i).map(group=>{
      const members=readings.filter((_,i)=>chainInputs[i]!.group===group);
      const mean=members.reduce((sum,r)=>sum+r.score,0)/members.length;
      return `<div class="chain-lens"><span>${group}</span><b>${scoreLabel(mean)}</b><div><i style="width:${mean}%;background:${color(mean)}"></i></div></div>`;
    }).join("");
    const rows=readings.map(({value,score,trend},i)=>{
      const input=chainInputs[i]!;
      return `<article class="chain-row">
        <div><h3><a href="https://bitview.space/api/series/${input.key}/day1/table?start=-91" target="_blank" rel="noreferrer">${input.name} ↗</a></h3><p>${input.description}</p></div>
        <strong>${rawValue(value,input.unit)}</strong>
        ${spark(trend)}
        <div class="chain-rank" style="--rate:${score}%;--tone:${color(score)}"><b>${scoreLabel(score)}</b><div><i></i></div></div>
      </article>`;
    }).join("");
    root.innerHTML=`<section class="desk-box">
      <header class="desk-row"><h2>On-chain composite</h2><small role="status" data-chain-status></small></header>
      <div class="chain-overview">
        <div class="chain-hero">
          <div><strong style="color:${color(score)}">${scoreLabel(score)}</strong><span>/ 100</span><b>${valueBand(score)}</b></div>
          <div class="chain-meter"><i style="left:${score}%"></i></div>
          <div class="chain-scale"><span>Lower value</span><span>Neutral</span><span>Higher value</span></div>
          <div class="chain-stats"><span>7D <b>${delta(7)}</b></span><span>30D <b>${delta(30)}</b></span></div>
        </div>
        <div class="chain-lenses">${lenses}</div>
      </div>
      <div class="chain-meta"><span>6 of 6 inputs · Equal weights</span><span>BTC close &nbsp; ${priceLabel(history.at(-1)!.price)}</span><span>UTC day · ${dateLabel(asOf)}</span></div>
    </section>
    <section class="desk-box">
      <header class="desk-row"><h2>The evidence behind the composite</h2><a href="valuation-methodology.html">How it works ↗</a></header>
      <p class="chain-guide">Each value score shows how often the reading was higher over the previous 1,460 days. A higher score means more relative value.</p>
      <div class="chain-row chain-header"><span>On-chain metric</span><span>Reading</span><span>90-day trend</span><span>Value / 100</span></div>
      ${rows}
    </section>
    <section class="desk-box">
      <header class="desk-row"><h2>Valuation and price history</h2><div class="chain-range" role="group" aria-label="Chart period">
        <button data-days="90">90D</button><button data-days="365">1Y</button><button data-days="730">2Y</button>
      </div></header>
      <div class="chain-charts"><article><h3>On-chain value · 0–100</h3><div data-chain-chart></div></article><article><h3>Bitcoin · USD</h3><div data-chain-price></div></article></div>
    </section>
    <p class="chain-credit">Data from <a href="https://bitview.space/">Bitview (bitview.space)</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. AstravaQuant calculates ranks, composite scores and charts. Checks for completed days every five minutes.</p>`;
    root.querySelectorAll<HTMLButtonElement>("[data-days]").forEach(b=>b.onclick=()=>{windowSize=Number(b.dataset.days);draw();});
    draw();
  }
  async function refresh(){
    if(busy) return;
    busy=true;
    lastRequest=Date.now();
    try{
      const next=await apiRequest<ChainValue>("/api/onchain-valuation",{signal:AbortSignal.timeout(14000)});
      if(!data || next.asOf!==data.asOf || next.score!==data.score || JSON.stringify(next.readings)!==JSON.stringify(data.readings)){
        data=next;
        render(next);
      }
      const state=root.querySelector<HTMLElement>("[data-chain-status]")!;
      const delayed=delayedValue(next.asOf);
      state.dataset.delayed=String(delayed);
      state.textContent=(delayed?"Delayed":"Daily")+" · "+dateLabel(next.asOf);
    }catch{
      const state=root.querySelector<HTMLElement>("[data-chain-status]");
      if(state && data){
        state.dataset.delayed="true";
        state.textContent="Refresh failed · "+dateLabel(data.asOf);
      }else{
        root.innerHTML='<div class="desk-box chain-loading" role="status">On-chain data unavailable. All six inputs are required. <button>Retry</button></div>';
        root.querySelector("button")!.onclick=()=>void refresh();
      }
    }finally{busy=false;}
  }
  void refresh();
  window.setInterval(()=>{if(!document.hidden) void refresh();},300000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden && Date.now()-lastRequest>=300000) void refresh();});
}
