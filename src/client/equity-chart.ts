import { formatCapital, STARTING_CAPITAL, type SimulationRow } from "../shared/simulation.js";

export type CurveView = "equity" | "return" | "drawdown";

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0, minimumFractionDigits: 0
});
const detailed = new Intl.NumberFormat("en-US", { style:"currency", currency:"USD" });
const small = new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", maximumFractionDigits:6 });
const compact = new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", notation:"compact", maximumSignificantDigits:4 });
export const percent = (value: number) => (value * 100).toFixed(2) + "%";
const shortMonth = new Intl.DateTimeFormat("en-US", { month:"short", year:"2-digit", timeZone:"UTC" });
const shortDay = new Intl.DateTimeFormat("en-US", { month:"short", day:"numeric", timeZone:"UTC" });

function scale(min: number, max: number, view: CurveView, capital: number) {
  const base = view === "equity" ? capital : 0;
  const padding = Math.max((max - min) * .06, view === "equity" ? capital * .0005 : .0005);
  const low = Math.min(min,base) - padding;
  const high = view === "drawdown" ? 0 : Math.max(max,base) + padding;
  const rough = (high - low) / 5;
  const exponent = Math.floor(Math.log10(rough));
  const unit = 10 ** exponent;
  const multiple = [1,2,2.5,5,10].find(n=>unit*n >= rough)!;
  const step = multiple * unit;
  const precision = Math.max(0, (multiple === 2.5 ? 1 : multiple === 10 ? -1 : 0) - exponent);
  const bottom = view==="equity" && min>=0 ? Math.max(0,Math.floor(low/step)) : Math.floor(low/step);
  const top = Math.ceil(high/step);
  return { base, precision, min:bottom*step, max:top*step,
    ticks: Array.from({length:top-bottom+1},(_,i)=>(bottom+i)*step) };
}

// Keep both curves on the same linear scale, including the pre-cost baseline.
type PlotRow = Pick<SimulationRow,"date"|"equity"|"benchmark"|"drawdown"|"benchmarkDrawdown"> & Partial<Pick<SimulationRow,"action"|"invested">>;
export function createEquityChart(root: HTMLElement) {
  let rows: PlotRow[] = [];
  let capital = STARTING_CAPITAL;
  let view: CurveView = "equity";
  let selected = 0;
  let previousWidth = 0;
  function render() {
    if (rows.length < 2 || !root.clientWidth) return;
    previousWidth = root.clientWidth;
    const width = Math.max(285, root.clientWidth);
    const mobile = width < 570;
    const height = document.fullscreenElement ? Math.max(270,innerHeight-335) : mobile ? 280 : 337;
    const left = mobile ? 5 : 12, right = width - (mobile ? 55 : 76);
    const top = 14, bottom = height - 55;
    const last = rows.length-1;
    const times = rows.map(row=>Date.parse(row.date));
    const start = times[0]!, duration = times[last]! - start;
    const x = (i:number) => left+(times[i]!-start)/duration*(right-left);
    const project = (equity:number,drawdown:number) =>
      view === "equity" ? equity : view === "return" ? equity/capital-1 : drawdown;
    const strategy = rows.map(r=>project(r.equity,r.drawdown));
    const market = rows.map(r=>project(r.benchmark,r.benchmarkDrawdown));
    const limits = scale(Math.min(...strategy,...market),Math.max(...strategy,...market),view,capital);
    const y = (v:number)=>top+(limits.max-v)/(limits.max-limits.min)*(bottom-top);
    const { precision } = limits;
    const axis = limits.max >= 1e6 ? compact : precision === 0 ? dollars :
      new Intl.NumberFormat("en-US", { style:"currency", currency:"USD", minimumFractionDigits:precision, maximumFractionDigits:precision });
    const fmt = view === "equity" ? axis.format : percent;
    const readValue = view === "equity" ? (capital < 10 ? small : detailed).format : percent;
    const path = (values:number[]) => values.map((v,i)=>
      (i?"L":"M")+x(i).toFixed(2)+" "+y(v).toFixed(2)).join(" ");
    const line = path(strategy);
    const tickCount = Math.min(rows.length, Math.max(2,Math.min(8,Math.floor((right-left)/80))));
    const dateFormat = duration > 240*86400000 ? shortMonth : shortDay;
    const dates = Array.from({length:tickCount},(_,i)=>{
      const t = i/(tickCount-1);
      const anchor = i===0 ? "start" : i===tickCount-1 ? "end" : "middle";
      return `<text x="${left+t*(right-left)}" y="${height-6}" text-anchor="${anchor}">${dateFormat.format(start+t*duration)}</text>`;
    }).join("");
    const grid = limits.ticks.map(value=>`
      <path d="M${left} ${y(value)}H${right}" stroke="#223145"/>
      <text x="${right+8}" y="${y(value)+4}">${fmt(value)}</text>`).join("");
    let strip = "", from = 0;
    for (let i=1;rows[0]!.invested!==undefined && i<=last;i++) {
      if (i!==last && rows[i]!.invested === rows[from]!.invested) continue;
      strip += `<rect x="${x(from)}" y="${bottom+15}" width="${x(i)-x(from)}" height="7" rx="1" fill="${rows[from]!.invested?"#45d5bc":"#41536d"}"/>`;
      from = i;
    }
    root.innerHTML = `<div class="lab-cursor"><time></time><span></span><span></span><b></b></div>
      <svg role="slider" tabindex="0" aria-label="Portfolio comparison. Use arrow keys to inspect each date" aria-valuemin="0" aria-valuemax="${last}" viewBox="0 0 ${width} ${height}">
        <defs><linearGradient id="equity-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#69acff" stop-opacity=".19"/><stop offset="1" stop-color="#69acff" stop-opacity="0"/></linearGradient></defs>
        ${grid}
        <path d="${line} L${right} ${bottom} H${left}Z" fill="url(#equity-fill)"/>
        <path stroke="#8ea1bc" opacity=".8" stroke-dasharray="4 5" d="M${left} ${y(limits.base)}H${right}"/>
        <path class="curve market" fill="none" stroke="#ffb35c" stroke-width="1.8" stroke-linejoin="round" d="${path(market)}"/>
        <path class="curve strategy" fill="none" stroke="#83baff" stroke-width="2.1" stroke-linejoin="round" d="${line}"/>
        ${strip}${dates}
        <line stroke="#b0bdd1" opacity=".85" stroke-dasharray="3 4" y1="${top}" y2="${bottom+24}"/>
        <circle fill="#ffb35c" r="5" stroke="#101928" stroke-width="2"/>
        <circle fill="#83baff" r="5" stroke="#101928" stroke-width="2"/>
      </svg>
      <div class="position-key">${strip?"<span>Invested</span><span>Cash</span>":""}<span>Starting ${view==="equity"?"balance $"+formatCapital(capital):"level 0%"}</span></div>`;
    const svg = root.querySelector("svg")!;
    const guide = svg.querySelector("line")!;
    const dots = svg.querySelectorAll("circle");
    const readout = root.querySelector(".lab-cursor")!;
    function inspect(index:number) {
      selected = Math.max(0, Math.min(last,index));
      const row = rows[selected]!;
      const state = row.action === "Hold" ? row.invested ? "Invested" : "Cash" : row.action ?? "";
      const labels = [row.date, "Strategy "+readValue(strategy[selected]!), "Hold "+readValue(market[selected]!), state];
      labels.forEach((label,i)=>{ readout.children[i]!.textContent = label; });
      svg.setAttribute("aria-valuenow", String(selected));
      svg.setAttribute("aria-valuetext",labels.filter(Boolean).join(", "));
      const px = String(x(selected));
      guide.setAttribute("x1",px);
      guide.setAttribute("x2",px);
      dots.forEach((dot,i)=>{
        dot.setAttribute("cx",px);
        dot.setAttribute("cy",String(y((i?strategy:market)[selected]!)));
      });
    }
    svg.onpointermove = svg.onpointerdown = event => {
      const rect = svg.getBoundingClientRect();
      const target = (event.clientX-rect.left)*width/rect.width;
      let lo=0, hi=last;
      while (lo<hi) {
        const middle = (lo+hi)>>1;
        if (x(middle)<target) lo=middle+1; else hi=middle;
      }
      inspect(lo && target-x(lo-1)<x(lo)-target ? lo-1 : lo);
    };
    svg.onpointerleave = event => { if (event.pointerType === "mouse") inspect(last); };
    svg.onkeydown = event => {
      const keys:Record<string,number> = {Home:0,End:last,ArrowLeft:selected-1,ArrowRight:selected+1};
      if (keys[event.key] !== undefined) { event.preventDefault(); inspect(keys[event.key]!); }
    };
    inspect(selected);
  }
  new ResizeObserver(()=>{if (root.clientWidth !== previousWidth) render();}).observe(root);
  document.addEventListener("fullscreenchange",render);
  return (next:PlotRow[], mode:CurveView, startingAmount:number) => {
    capital = startingAmount;
    rows = next;
    view = mode;
    selected = rows.length-1;
    if (selected < 1) root.replaceChildren();
    else render();
  };
}
