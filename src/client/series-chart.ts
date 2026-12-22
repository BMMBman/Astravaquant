export interface ChartSample { date:string; value:number; benchmark?:number }
interface ChartOptions {
  format:(value:number)=>string;
  title:string;
  extent?:[number,number];
  bands?:[number,number];
}

// Reflow visible plots when the research pane changes width.
const layouts = new WeakMap<HTMLElement,()=>void>();
let layoutTimer = 0;
window.addEventListener("resize",()=>{
  clearTimeout(layoutTimer);
  layoutTimer = window.setTimeout(()=>{
    document.querySelectorAll<HTMLElement>(".desk-plot").forEach(node=>layouts.get(node)?.());
  },140);
});

export function drawSeries(root:HTMLElement, points:ChartSample[], options:ChartOptions):void {
  root.classList.add("desk-plot");
  layouts.set(root,()=>drawSeries(root,points,options));
  if (!points.length) {
    root.textContent = "No observations in this window.";
    return;
  }
  const width = Math.max(320, root.clientWidth);
  const height = width < 600 ? 245 : 300;
  const left = 12, right = width - 72;
  const times = points.map(p => Date.parse(p.date));
  const start = times[0]!, range = times.at(-1)! - start;
  const values = points.flatMap(p=>[p.value,p.benchmark ?? p.value]);
  const max = Math.max(...values), min = Math.min(...values);
  const pad = (max-min)*.08 || 1;
  const [lo,hi] = options.extent ?? [min-pad,max+pad];
  const x = (i:number) => range ? left+(times[i]!-start)/range*(right-left) : (right+left)/2;
  const y = (v:number) => 12+(hi-v)/(hi-lo)*(height-46);
  const path = (key:"value"|"benchmark") => points.map((p,i)=>
    (i ? "L" : "M")+x(i).toFixed(2)+" "+y(p[key]!).toFixed(2)).join(" ");
  const compared = points[0]!.benchmark !== undefined;
  const bands = options.bands;
  const last = points.length-1;
  const ticks = Math.min(points.length,6,Math.max(2,Math.floor((right-left)/110)));
  const grid = Array.from({length:5},(_,i)=>{
    const v = lo+(hi-lo)*i/4;
    return `<path d="M${left} ${y(v)}H${right}" stroke="#273447"/><text x="${right+7}" y="${y(v)+4}">${options.format(v)}</text>`;
  }).join("");
  const dates = Array.from({length:last?ticks:1},(_,i)=>{
    const ratio = i/(ticks-1 || 1);
    const date = new Date(start+range*ratio).toISOString().slice(0,10);
    return `<text x="${left+(right-left)*ratio}" y="${height-7}" text-anchor="${i===0?"start":i===ticks-1?"end":"middle"}">${date}</text>`;
  }).join("");
  root.innerHTML = `<div class="desk-readout"></div>
    <svg tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="${last}" viewBox="0 0 ${width} ${height}">
    ${bands ? `<rect x="${left}" y="12" height="${Math.max(0,y(bands[1])-12)}" width="${right-left}" fill="#28d2b30e"/>
      <rect x="${left}" y="${y(bands[0])}" height="${Math.max(0,y(lo)-y(bands[0]))}" width="${right-left}" fill="#ff8c710d"/>` : ""}
    ${grid}${dates}
    ${bands?.map((v,i)=>`<path d="M${left} ${y(v)}H${right}" stroke="${i?"#36d1b4":"#fb947d"}" stroke-dasharray="4 5"/>`).join("") ?? ""}
    ${compared ? `<path d="${path("benchmark")}" fill="none" stroke="#ffb35c" stroke-width="1.8"/>` : ""}
    <path d="${path("value")}" fill="none" stroke="#83baff" stroke-linejoin="round" stroke-width="2.3"/>
    <line y1="12" y2="${y(lo)}" stroke="#b6c8e2" stroke-dasharray="3 4"/>
    <circle r="4" fill="#94caff"/>${compared?'<circle r="3" fill="#ffb35c"/>':""}</svg>`;
  const svg = root.querySelector("svg")!;
  svg.setAttribute("aria-label",options.title + ". Use arrow keys to inspect observations.");
  const line = svg.querySelector("line")!, dots = svg.querySelectorAll("circle");
  let current = last;
  const inspect = (index:number) => {
    current = Math.max(0,Math.min(last,index));
    const point = points[current]!;
    const label = point.date+"   ·   "+options.format(point.value)+(compared?"   /   "+options.format(point.benchmark!):"");
    root.querySelector("div")!.textContent = label;
    svg.setAttribute("aria-valuenow", String(current));
    svg.setAttribute("aria-valuetext", label);
    for (const attr of ["x1","x2"]) line.setAttribute(attr,String(x(current)));
    dots.forEach((dot,i)=>{
      dot.setAttribute("cx",String(x(current)));
      dot.setAttribute("cy",String(y(i?point.benchmark!:point.value)));
    });
  };
  svg.onpointerdown = svg.onpointermove = event => {
    const rect = svg.getBoundingClientRect();
    const target = (event.clientX-rect.left)*width/rect.width;
    inspect(points.reduce((n,_,i)=>Math.abs(x(i)-target)<Math.abs(x(n)-target)?i:n,0));
  };
  svg.onkeydown = event => {
    const keys:Record<string,number> = {Home:0,End:last,ArrowLeft:current-1,ArrowRight:current+1};
    if (keys[event.key] !== undefined) { event.preventDefault(); inspect(keys[event.key]!); }
  };
  inspect(last);
}
