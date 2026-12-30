import type { WorkbookScoreSeries } from "../shared/contracts.js";
import { dayAt, trendDays } from "./totales-history.js";

const dateLabel = new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"});
const short = (day:string) => dateLabel.format(Date.parse(day));
const tone = (v:number|null) => v === null ? "risk-empty" : v < 0 ? "risk-negative" : "risk-positive";
const state = (v:number|null) => v === null ? "No signal" : v < 0 ? "Risk-off" : "Risk-on";
const cap = (n:number) => "$" + (n/1e12).toFixed(2) + "T";

export function drawSniperHistory(root:HTMLElement, series?:WorkbookScoreSeries) {
  const all = trendDays(series);
  const ranges = document.querySelectorAll<HTMLButtonElement>("[data-windows] button");
  const first = all.find(d=>d.score !== null);
  const last = all.findLast(d=>d.candle);
  function render(button:HTMLButtonElement) {
    ranges.forEach(b=>b.setAttribute("aria-pressed", String(b===button)));
    const days = all.slice(-Number(button.dataset.days));
    const count = days.length;
    const bars = days.flatMap(d=>d.candle ?? []);
    const max = bars.length ? Math.max(...bars.map(b=>b.high)) : 1;
    const min = bars.length ? Math.min(...bars.map(b=>b.low)) : 0;
    const span = Math.max(max-min, max*.02);
    const y = (n:number) => 7 + (max-n)/span * 86;
    const center = (i:number) => (i+.5)/count*100;
    const start = days.findIndex(d=>d===first);
    const marker = start >= 0 ? `<div class="sniper-start ${tone(first!.score)}" style="left:${center(start)}%"><span class="${start>=count/2?"align-left":""}">${short(first!.date)} · First ${state(first!.score).toLowerCase()} record</span></div>` : "";
    const grid = bars.length ? Array.from({length:5},(_,i)=>{
      const val = max - span*i/4;
      return `<div class="sniper-grid" style="top:${y(val)}%"><span>${cap(val)}</span></div>`;
    }).join("") : '<div class="sniper-missing">No TOTALES candles for this range. See Live TOTALES.</div>';
    const cells = days.map(({score,candle},i)=>{
      const candleSvg = candle ? `<g fill="${candle.up?"#26b9aa":"#fa646e"}">
        <rect x="${i+.45}" y="${y(candle.high)}" width=".1" height="${y(candle.low)-y(candle.high)}"/>
        <rect x="${i+.15}" y="${y(Math.max(candle.open,candle.close))}" width=".7" height="${Math.max(.35,Math.abs(y(candle.open)-y(candle.close)))}"/></g>` : "";
      return `<g class="${tone(score)}"><rect x="${i}" width="1" height="100" fill="currentColor" opacity="${score===null?0:.065}"/>
        <rect x="${i+.04}" y="102" width=".92" height="3.7" fill="currentColor"/>${candleSvg}</g>`;
    }).join("");
    const ticks = [0,.25,.5,.75,1].map(fraction=>{
      const index = Math.round(fraction*(count-1));
      return `<span style="left:${center(index)}%">${short(days[index]!.date)}</span>`;
    }).join("");
    const approx = bars.some(b=>b.approximate);
    const latest = days.findLastIndex(d => d.score !== null);
    let since = latest;
    while (since > 0 && tone(days[since-1]!.score) === tone(days[latest]!.score)) since--;
    const run = latest < 0 ? (first ? "No scores in this range" : "Signal history unavailable")
      : state(days[latest]!.score) + " · " + short(days[since]!.date)
        + (latest > since ? " – " + short(days[latest]!.date) + " · " + (latest-since+1) + " days" : "");
    root.innerHTML = `<div class="sniper-readout"><time></time><strong></strong><span></span></div>
      <div class="sniper-plot" role="slider" aria-label="Inspect TOTALES and 1D Sniper by date" aria-valuemin="0" aria-valuemax="${count-1}" tabindex="0">
        <div class="sniper-field">${grid}${marker}</div>
        <svg viewBox="0 0 ${count} 106" preserveAspectRatio="none" aria-hidden="true">${cells}</svg>
        <div class="sniper-cursor"><i></i></div>
        <div class="sniper-ticks">${ticks}</div>
      </div>
      <div class="trend-labels"><span class="risk-positive">Risk-on</span><span class="risk-negative">Risk-off</span><span class="risk-empty">No signal</span>
        <small>${run}</small></div>
      <div class="sniper-source">${approx ? 'Approximate candles from a <a href="https://www.tradingview.com/symbols/TOTALES/" target="_blank" rel="noopener noreferrer">TradingView snapshot ↗</a> · Dec 29, 2026' : 'Daily TOTALES · USD'}${last && last.date < days.at(-1)!.date ? " · Last candle " + short(last.date) : ""}</div>`;
    const plot = root.querySelector<HTMLElement>(".sniper-plot")!;
    const cursor = plot.querySelector<HTMLElement>(".sniper-cursor")!;
    const readout = root.querySelector<HTMLElement>(".sniper-readout")!;
    let selected = count-1;
    let pinned = selected;
    function inspect(i:number) {
      selected = Math.max(0,Math.min(count-1,i));
      const {date,score,candle} = days[selected]!;
      const label = short(date)+", "+date.slice(0,4);
      const risk = state(score) + (score === null ? "" : " · "+(score>0?"+":"")+score.toFixed(2));
      const price = candle ? "TOTALES "+(candle.approximate?"≈ ":"")+cap(candle.close) : "No candle";
      const value = readout.querySelector("strong")!;
      value.className = tone(score);
      value.textContent = risk;
      readout.querySelector("time")!.textContent = label;
      readout.querySelector("span")!.textContent = price;
      plot.setAttribute("aria-valuenow",String(selected));
      plot.setAttribute("aria-valuetext",[label,risk,price].join(", "));
      cursor.style.left = center(selected)+"%";
      const dot = cursor.querySelector("i")!;
      dot.hidden = !candle;
      if (candle) dot.style.top = y(candle.close)+"%";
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
    inspect(selected);
  }
  ranges.forEach(b=>b.onclick = ()=>render(b));
  render([...ranges].find(b=>b.getAttribute("aria-pressed")==="true")!);
}
