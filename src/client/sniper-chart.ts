import type { MarketMetric, WorkbookScoreSeries } from "../shared/contracts.js";
import {signalLabel, signalTone, strategies, type Strategy} from "./home-strategies.js";
import { calendarDays, dayAt, trendDays } from "./totales-history.js";

const dateLabel = new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});
const short = (day:string) => dateLabel.format(Date.parse(day));
const cap = (n:number) => "$" + (n/1e12).toFixed(2) + "T";

export function drawStrategyHistory(root:HTMLElement, id:Strategy, series:WorkbookScoreSeries|undefined, scores:boolean, metric?:MarketMetric, candles=false) {
  const pressure=id==="mrpi";
  const state=(v:number|null)=>signalLabel(id,v);
  const tone=(v:number|null)=>signalTone(id,v);
  const total = id==="sniper1d" && !scores;
  const prices = new Map<string,number>();
  if (!scores && metric) {
    for (const {timestamp,value} of metric.points) prices.set(timestamp.slice(0,10),value);
  }
  const bars=new Map((candles && metric?.candles || []).map(b=>[b.date,{...b,up:b.close>=b.open,approximate:false}]));
  const all = total ? trendDays(series) : calendarDays(series?.points ?? [],prices,bars);
  if(total && !candles) for(const d of all) d.price=d.candle?.close;
  const format = (n:number) => scores ? (n>0?"+":"")+n.toFixed(2) : total ? cap(n) : pressure ? n.toFixed(2)+"%"
    : (metric?.unit==="index"?"":"$")+n.toLocaleString("en-US",{maximumFractionDigits:0});
  if (!all.length) {
    root.textContent = "Dated history is unavailable for this strategy.";
    document.querySelectorAll<HTMLButtonElement>("[data-windows] button").forEach(b=>b.onclick=null);
    return;
  }
  const ranges = document.querySelectorAll<HTMLButtonElement>("[data-windows] button");
  const first = all.find(d=>d.score !== null);
  const last = all.findLast(d=>d.candle || d.price!==undefined);
  function render(button:HTMLButtonElement) {
    ranges.forEach(b=>b.setAttribute("aria-pressed", String(b===button)));
    const days = all.slice(-Number(button.dataset.days));
    const count = days.length;
    const values = days.flatMap(d=>candles && d.candle ? [d.candle.high,d.candle.low] : d.price ?? []);
    const max = scores ? 1 : values.length ? Math.max(...values) : 1;
    const min = scores ? -1 : values.length ? Math.min(...values) : 0;
    const span = Math.max(max-min, max*.02);
    const y = (n:number) => 7 + (max-n)/span * 86;
    const center = (i:number) => (i+.5)/count*100;
    const start = days.findIndex(d=>d===first);
    const marker = start >= 0 ? `<div class="sniper-start ${tone(first!.score)}" style="left:${center(start)}%"><span class="${start>=count/2?"align-left":""}">${short(first!.date)} · First ${state(first!.score).toLowerCase()} record</span></div>` : "";
    const grid = scores || values.length ? Array.from({length:5},(_,i)=>{
      const val = max - span*i/4;
      return `<div class="sniper-grid" style="top:${y(val)}%"><span>${format(val)}</span></div>`;
    }).join("") : '<div class="sniper-missing">Price history unavailable for this range.</div>';
    let line = "";
    const cells = days.map(({score,candle,price},i)=>{
      if (!candles && price !== undefined) line += (line?"L":"M")+(i+.5)+" "+y(price);
      const bar = scores && score!==null ?
        `<rect x="${i+.06}" y="${Math.min(y(score),y(0))}" width=".88" height="${Math.max(.6,Math.abs(y(score)-y(0)))}" fill="currentColor" opacity=".78"/>` : "";
      const candleSvg = candles && candle ? `<g fill="${candle.up?"#26b9aa":"#fa646e"}">
        <rect x="${i+.45}" y="${y(candle.high)}" width=".1" height="${y(candle.low)-y(candle.high)}"/>
        <rect x="${i+.15}" y="${y(Math.max(candle.open,candle.close))}" width=".7" height="${Math.max(.35,Math.abs(y(candle.open)-y(candle.close)))}"/></g>` : "";
      return `<g class="${tone(score)}"><rect x="${i}" width="1" height="100" fill="currentColor" opacity="${score===null?0:.065}"/>
        <rect x="${i+.04}" y="102" width=".92" height="3.7" fill="currentColor"/>${candleSvg}${bar}</g>`;
    }).join("");
    const ticks = (count===1?[0]:count<5?[0,1]:[0,.25,.5,.75,1]).map(fraction=>{
      const index = Math.round(fraction*(count-1));
      return `<span style="left:${center(index)}%">${short(days[index]!.date)}${count>365?" ’"+days[index]!.date.slice(2,4):""}</span>`;
    }).join("");
    const approx = days.some(d=>d.candle?.approximate);
    const latest = days.findLastIndex(d => d.score !== null);
    let since = latest;
    while (since > 0 && tone(days[since-1]!.score) === tone(days[latest]!.score)) since--;
    const run = latest < 0 ? (first ? "No scores in this range" : "Signal history unavailable")
      : state(days[latest]!.score) + " · " + short(days[since]!.date)
        + (latest > since ? " – " + short(days[latest]!.date) + " · " + (latest-since+1) + " days" : "");
    root.innerHTML = `<div class="sniper-readout"><time></time><strong></strong><span></span></div>
      <div class="sniper-plot" role="slider" aria-label="Inspect ${strategies[id].title} by date" aria-valuemin="0" aria-valuemax="${count-1}" tabindex="0">
        <div class="sniper-field">${grid}${marker}</div>
        <svg viewBox="0 0 ${count} 106" preserveAspectRatio="none" aria-hidden="true">${cells}<path d="${line}" stroke="#8ac4ff" stroke-width="2" vector-effect="non-scaling-stroke" fill="none" stroke-linejoin="round"/></svg>
        <div class="sniper-cursor"><i></i></div>
        <div class="sniper-ticks">${ticks}</div>
      </div>
      <div class="trend-labels"><span class="risk-positive">${pressure?"Easing":"Risk-on"}</span><span class="risk-negative">${pressure?"Tightening":"Risk-off"}</span>${pressure?'<span class="pressure-neutral">Neutral</span>':""}<span class="risk-empty">No signal</span>
        <small>${run}</small></div>
      <div class="sniper-source">${scores ? (pressure?"Pressure score · Tightening below −0.25 · Easing above +0.25":"Published scores · Risk-on ≥ 0 · Risk-off < 0") : !total ? (pressure?"10-year Treasury yield":"Daily "+(candles?"candles":"closes"))+" · Signals on recorded dates only" : approx ? 'Approximate TOTALES from a <a href="https://www.tradingview.com/symbols/TOTALES/" target="_blank" rel="noopener noreferrer">TradingView snapshot ↗</a> · Dec 29, 2026' : 'Daily TOTALES · USD'}${last && last.date < days.at(-1)!.date ? " · Last quote " + short(last.date) : ""}</div>`;
    if (!total && !scores && metric) root.querySelector(".sniper-source")!.append(" · "+metric.source);
    const plot = root.querySelector<HTMLElement>(".sniper-plot")!;
    const cursor = plot.querySelector<HTMLElement>(".sniper-cursor")!;
    const readout = root.querySelector<HTMLElement>(".sniper-readout")!;
    let selected = count-1;
    let pinned = selected;
    function inspect(i:number) {
      selected = Math.max(0,Math.min(count-1,i));
      const {date,score,candle,price:quote} = days[selected]!;
      const label = short(date)+", "+date.slice(0,4);
      const risk = state(score) + (score === null ? "" : " · "+(score>0?"+":"")+score.toFixed(2));
      const close=quote??candle?.close;
      const prefix=total?"TOTALES ":pressure?"10Y ":"";
      let price=scores?"Model score":close!==undefined?prefix+(candle?.approximate?"≈ ":"")+format(close):"No quote";
      if(!scores && close===undefined){
        const prior=days.slice(0,selected).findLast(d=>d.price!==undefined || d.candle);
        if(prior) price="Prior · "+short(prior.date)+" · "+prefix+(prior.candle?.approximate?"≈ ":"")+format(prior.price??prior.candle!.close);
      }
      const value = readout.querySelector("strong")!;
      value.className = tone(score);
      value.textContent = risk;
      readout.querySelector("time")!.textContent = label;
      readout.querySelector("span")!.textContent = price;
      plot.setAttribute("aria-valuenow",String(selected));
      plot.setAttribute("aria-valuetext",[label,risk,price].join(", "));
      cursor.style.left = center(selected)+"%";
      const dot = cursor.querySelector("i")!;
      const dotValue = scores ? score : quote ?? candle?.close;
      dot.hidden = dotValue == null;
      if (dotValue != null) dot.style.top = y(dotValue)+"%";
    }
    function point(event:PointerEvent) {
      const box = plot.getBoundingClientRect();
      inspect(dayAt((event.clientX-box.left)/box.width,count));
    }
    plot.onpointerdown = event => {
      plot.setPointerCapture(event.pointerId);
      point(event);
      pinned = selected;
    };
    plot.onpointermove = event => {
      point(event);
      if (plot.hasPointerCapture(event.pointerId)) pinned = selected;
    };
    plot.onpointerleave = () => inspect(pinned);
    plot.onkeydown = event => {
      const keys: Record<string,number> = {ArrowLeft:selected-1, ArrowDown:selected-1, ArrowRight:selected+1, ArrowUp:selected+1, Home:0, End:count-1};
      if (keys[event.key] === undefined) return;
      event.preventDefault();
      inspect(keys[event.key]!);
      pinned = selected;
    };
    pinned = latest >= 0 ? latest : selected;
    inspect(pinned);
  }
  ranges.forEach(b=>b.onclick = ()=>render(b));
  render([...ranges].find(b=>b.getAttribute("aria-pressed")==="true")!);
}
