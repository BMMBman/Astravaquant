import type { MarketMetric, MarketPoint } from "../shared/contracts.js";

const day = 86400000;
const windowSize = 73;
const stamp = (s:string) => new Date(s).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
const dollars = (p:number) => "$"+p.toLocaleString("en-US",{maximumFractionDigits:0});
const sigma = (v:number) => (v>0?"+":"")+v.toFixed(2)+"σ";

// Crypto 6D bars restart at Jan 1 UTC, including a shorter final bar each year.
// Only the most recent bar may use an unfinished close.
export function bitcoinStudy(points:MarketPoint[]) {
  const closes = new Map(points.map(p=>[Date.parse(p.timestamp.slice(0,10)),p.value]));
  const dates = [...closes.keys()].sort((a,b)=>a-b);
  if (!dates.length) return [];
  const result: {start:number; end:number; price:number; z:number}[] = [];
  const window:number[] = [];
  const last = dates.at(-1)!;
  for (let start=Date.UTC(new Date(dates[0]!).getUTCFullYear(),0,1); start<=last;) {
    const next = Math.min(Date.UTC(new Date(start).getUTCFullYear()+1,0,1),start+day*6);
    const end = Math.min(next-day,last);
    const price = closes.get(end);
    if (price===undefined || !Number.isFinite(price) || price<=0) window.length=0;
    else {
      window.push(price);
      if (window.length>windowSize) window.shift();
      if (window.length===windowSize) {
        const mean=window.reduce((sum,x)=>sum+x,0)/windowSize;
        const sd=Math.sqrt(window.reduce((sum,x)=>sum+(x-mean)**2,0)/windowSize);
        if (sd) result.push({start,end,price,z:(price-mean)/sd});
      }
    }
    start=next;
  }
  return result;
}

const zones = [
  ["Buy","0–25%","−1σ and below","#44cbff"],
  ["Accumulate","25–50%","−1σ to 0","#51e8ab"],
  ["Trim","50–75%","0 to +1σ","#efca63"],
  ["Sell","75–100%","+1σ and above","#ff846f"]
] as const;
export function zoneIndex(z:number) {
  return z<=-1 ? 0 : z<0 ? 1 : z<1 ? 2 : 3;
}

export function renderBitcoin(metric?:MarketMetric) {
  const root=document.querySelector<HTMLElement>("[data-btc-study]")!;
  const bars=bitcoinStudy(metric?.points ?? []);
  const last=bars.at(-1);
  if (!metric || !last || bars.length<2 || last.end!==Date.parse(metric.points.at(-1)!.timestamp.slice(0,10))) {
    root.textContent="Not enough consecutive BTC closes for the 73-bar Z-score.";
    return;
  }
  const low=Math.min(...bars.map(b=>b.price));
  const high=Math.max(...bars.map(b=>b.price));
  const limit=Math.max(2.5,...bars.map(b=>Math.abs(b.z)+.2));
  const x=(i:number)=>i*100/(bars.length-1);
  const priceY=(p:number)=>5+90*(high-p)/(high-low||1);
  const zY=(z:number)=>50-45*z/limit;
  const pane=(z:boolean)=>{
    const path=bars.map((b,i)=>(i?"L":"M")+x(i)+","+(z?zY(b.z):priceY(b.price))).join("");
    const ticks=z?[2,1,0,-1,-2]:[high,(high+low)/2,low];
    const color=z?"url(#btc-spectrum)":"#83bbff";
    const bands=[100,zY(-1),50,zY(1),0];
    const backdrop=zones.map((zone,i)=>`<rect y="${bands[i+1]}" width="100" height="${bands[i]!-bands[i+1]!}" fill="${zone[3]}" opacity=".095"/>`).join("");
    const gradient=`<defs><linearGradient id="btc-spectrum" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${zY(2)}" y2="${zY(-2)}">
      <stop stop-color="#ff584f"/><stop offset=".25" stop-color="#f1ab42"/><stop offset=".5" stop-color="#8fe662"/><stop offset=".75" stop-color="#2df69b"/><stop offset="1" stop-color="#18cfff"/>
      </linearGradient></defs>`;
    return `<div class="btc-pane">${ticks.map(t=>`<div class="sniper-grid" style="top:${z?zY(t):priceY(t)}%"><span>${z?t+"σ":dollars(t)}</span></div>`).join("")}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${z ? gradient+backdrop : `<defs><linearGradient id="btc-fade" x2="0" y2="1"><stop stop-color="#76baff" stop-opacity=".26"/><stop offset="1" stop-color="#76baff" stop-opacity="0"/></linearGradient></defs><path d="${path} V100 H0 Z" fill="url(#btc-fade)"/>`}
      <path d="${path}" fill="none" stroke="${color}" stroke-width="2.3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><i></i></div>`;
  };
  root.innerHTML=`<header class="trend-heading"><div><h3>Bitcoin · 6D</h3><span>BTC / USD · Price Z-score</span></div>
    <div class="study-now"><b>${sigma(last.z)}</b><span>${dollars(last.price)} · ${stamp(new Date(last.end).toISOString())}</span></div></header>
    <div class="sniper-readout"></div><div class="value-layout">
    <div class="btc-stack" role="slider" tabindex="0" aria-label="Bitcoin 6D price and Z-score" aria-valuemin="0" aria-valuemax="${bars.length-1}">
      ${pane(false)}<div class="btc-caption">Z-score · 73 closes</div>${pane(true)}
      <div class="sniper-ticks">${[0,.5,1].map(n=>`<span style="left:${n*100}%">${stamp(new Date(bars[Math.round(n*(bars.length-1))]!.end).toISOString())}</span>`).join("")}</div>
    </div>
    <aside class="value-zones">
      <div><span>Valuation zone</span><b data-zone-caption>Current</b></div>
      ${zones.map(([label,range,threshold,color])=>`<div class="zone-item" style="--zone:${color}"><div><b>${label}</b><small>${threshold}</small></div><span>${range}</span></div>`).join("")}
      <p>Zone bands use a −2σ to +2σ scale. The labels describe the model.</p>
    </aside></div>
    <div class="sniper-source"></div>`;
  const slider=root.querySelector<HTMLElement>(".btc-stack")!;
  const readout=root.querySelector<HTMLElement>(".sniper-readout")!;
  root.querySelector(".sniper-source")!.textContent = metric.source+" · 6D closes · Latest bar can change · Refreshes every 5 min · Checked "+new Date().toISOString().slice(11,16)+" UTC";
  let index=bars.length-1;
  function inspect(i:number) {
    index=Math.min(bars.length-1,Math.max(0,i));
    const b=bars[index]!;
    const zone=zoneIndex(b.z);
    const label=stamp(new Date(b.end).toISOString())+"  ·  "+dollars(b.price)+"  ·  "+sigma(b.z)+"  ·  "+zones[zone]![0];
    root.querySelector("[data-zone-caption]")!.textContent=index===bars.length-1?"Current":"Selected";
    root.querySelectorAll(".zone-item").forEach((row,k)=>row.classList.toggle("active",k===zone));
    readout.textContent=label;
    slider.setAttribute("aria-valuenow",String(index));
    slider.setAttribute("aria-valuetext",label);
    slider.style.setProperty("--cursor",x(index)+"%");
    slider.querySelectorAll<HTMLElement>("i").forEach((dot,j)=>dot.style.top=(j?zY(b.z):priceY(b.price))+"%");
  }
  slider.onpointerdown=slider.onpointermove=e=>{
    const box=slider.getBoundingClientRect();
    inspect(Math.round((e.clientX-box.left)/box.width*(bars.length-1)));
  };
  slider.onpointerleave=e=>{if(e.pointerType==="mouse") inspect(bars.length-1);};
  slider.onkeydown=e=>{
    const positions:Record<string,number>={Home:0,End:bars.length-1,ArrowLeft:index-1,ArrowRight:index+1,ArrowUp:index+1,ArrowDown:index-1};
    if (positions[e.key]!==undefined) {e.preventDefault();inspect(positions[e.key]!);}
  };
  inspect(index);
}
