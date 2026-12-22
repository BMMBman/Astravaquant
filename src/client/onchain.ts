import { checkonchainCharts as charts } from "../data/checkonchain-catalog.js";
import type { FearGreedPoint, OnchainSentimentDashboard } from "../shared/contracts.js";
import { apiRequest } from "./api.js";

function signed(value: number): string {
  if (value > 0) return `+${Math.round(value)}`;
  return `${Math.round(value)}`;
}

function shortDate(timestamp: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(timestamp));
}

function pointPath(points: FearGreedPoint[]): { line: string; area: string } {
  const recent = points.slice(-31);
  if (recent.length < 2) return { line: "", area: "" };
  const width = 340;
  const height = 100;
  const step = width / (recent.length - 1);
  const coords = recent.map((point, index) => ({ x: index * step, y: height - (point.value / 100) * height + 6 }));
  const line = coords.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  return { line, area: `${line} L${width} 112 L0 112 Z` };
}

function setText(selector: string, value: string): void {
  const node = document.querySelector<HTMLElement>(selector);
  if (node) node.textContent = value;
}

function renderSentiment(dashboard: OnchainSentimentDashboard): void {
  const card = document.querySelector<HTMLElement>("[data-fng-card]");
  const status = document.querySelector<HTMLElement>("[data-fng-status]");
  const meter = document.querySelector<HTMLElement>("[data-fng-meter]");
  if (!card || !status || !meter || dashboard.status !== "ready" || !dashboard.current) {
    if (status) {
      status.dataset.state = "unavailable";
      status.textContent = "Feed delayed";
    }
    setText("[data-fng-classification]", "Temporarily unavailable");
    return;
  }

  const points = dashboard.points;
  const current = dashboard.current;
  const previous = points.at(-2);
  const week = points.at(-8);
  const movement = previous ? current.value - previous.value : 0;
  const angle = -90 + current.value * 1.8;
  meter.style.setProperty("--fng-angle", `${angle}deg`);
  meter.setAttribute("aria-label", `Fear and Greed Index ${current.value}, ${current.classification}`);
  card.dataset.sentiment = current.value < 25 ? "extreme-fear" : current.value < 45 ? "fear" : current.value < 56 ? "neutral" : current.value < 75 ? "greed" : "extreme-greed";
  status.dataset.state = "ready";
  status.textContent = "Live daily read";
  setText("[data-fng-value]", String(Math.round(current.value)));
  setText("[data-fng-classification]", current.classification);
  setText("[data-fng-change]", previous ? `${signed(movement)} pts` : "--");
  setText("[data-fng-week]", week ? `${Math.round(week.value)} · ${week.classification}` : "--");
  setText("[data-fng-date]", shortDate(current.timestamp));

  const paths = pointPath(points);
  document.querySelector<SVGPathElement>("[data-fng-line]")?.setAttribute("d", paths.line);
  document.querySelector<SVGPathElement>("[data-fng-area]")?.setAttribute("d", paths.area);
}

function bootFrames(): void {
  const featured = ["unrealised-pctsupplyinprofit-all","unrealised-sthmvrv-indicator","unrealised-nupl",
    "mining-puellmultiple","pricing-pricing-mvrv-bands","realised-sopr-zscore",
    "unrealised-supply-profitloss-ratio-sth","unrealised-sthcostbasis-delta"];
  const query = document.querySelector<HTMLInputElement>("[data-query]")!;
  const group = document.querySelector<HTMLSelectElement>("[data-group]")!;
  const select = document.querySelector<HTMLSelectElement>("[data-chart-select]")!;
  const frame = document.querySelector<HTMLIFrameElement>("[data-chart-view]")!;
  const origin = document.querySelector<HTMLAnchorElement>("[data-origin]")!;
  const star = document.querySelector<HTMLButtonElement>("[data-star]")!;
  const theme = document.querySelector<HTMLButtonElement>("[data-theme]")!;
  const notice = document.querySelector<HTMLElement>("[data-chart-notice]")!;
  const key = "aq-saved-charts";
  let saved = new Set<string>();
  try { saved = new Set(JSON.parse(localStorage.getItem(key) ?? "[]")); } catch { /* Session only */ }
  let light = false;
  let current = new URLSearchParams(location.search).get("chart") ?? featured[0]!;
  for (const label of ["All charts","Daily","Saved",...new Set(charts.map(c=>c.category))]) {
    group.add(new Option(label,label));
  }
  function show() {
    const chart = charts.find(c=>c.id===select.value);
    const external = chart?.module === "premium";
    notice.hidden = !!chart && !external;
    notice.textContent = external ? "Advanced chart · Access may require a Checkonchain account. Open at source." : "No matching charts. Try another search or category.";
    frame.parentElement!.hidden = !chart || external;
    origin.hidden = !chart;
    star.disabled = !chart;
    theme.disabled = !chart || external;
    if (!chart) { frame.removeAttribute("src"); return; }
    current = chart.id;
    history.replaceState(null,"","?chart="+encodeURIComponent(current)+location.hash);
    const url = light || external ? chart.url : chart.url.replace("_light.html","_dark.html");
    origin.href = url;
    if (external) frame.removeAttribute("src");
    else if (frame.src !== url) frame.src = url;
    frame.title = "Checkonchain · "+chart.title;
    star.textContent = saved.has(current) ? "★ Saved" : "☆ Save";
    star.setAttribute("aria-pressed",String(saved.has(current)));
  }
  function filter() {
    const words = query.value.toLowerCase().trim().split(/\s+/);
    const results = charts.filter(c=>{
      const match = group.value==="Daily" ? featured.includes(c.id) : group.value==="Saved" ? saved.has(c.id) :
        group.value==="All charts" || group.value===c.category;
      return match && words.every(word=>(c.title+" "+c.category+" "+c.id).toLowerCase().includes(word));
    }).sort((a,b)=>(featured.indexOf(a.id)+1 || 999)-(featured.indexOf(b.id)+1 || 999));
    select.replaceChildren(...results.map(c=>new Option(c.title,c.id)));
    if (results.some(c=>c.id===current)) select.value = current;
    setText("[data-count]",results.length+" of "+charts.length+" charts");
    show();
  }
  group.onchange = filter;
  select.onchange = show;
  let timer = 0;
  query.oninput = () => {
    group.value="All charts";
    clearTimeout(timer);
    timer = window.setTimeout(filter,300);
  };
  theme.onclick = () => { light=!light; theme.textContent=light?"Dark chart":"Light chart"; show(); };
  star.onclick = () => {
    if (saved.has(current)) saved.delete(current); else saved.add(current);
    try { localStorage.setItem(key,JSON.stringify([...saved])); } catch { /* Session only */ }
    filter();
  };
  const library = document.querySelector<HTMLElement>("#library")!;
  document.querySelector<HTMLButtonElement>("[data-full]")!.onclick = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (library.requestFullscreen) void library.requestFullscreen();
    else window.open(origin.href,"_blank","noopener");
  };
  filter();
}

export async function bootOnchain(): Promise<void> {
  bootFrames();
  try {
    renderSentiment(await apiRequest<OnchainSentimentDashboard>("/api/onchain"));
  } catch {
    renderSentiment({
      status: "unavailable",
      updatedAt: new Date().toISOString(),
      source: "Alternative.me",
      sourceUrl: "https://alternative.me/crypto/fear-and-greed-index/",
      message: "The public Fear & Greed feed is temporarily unavailable.",
      current: null,
      nextUpdateSeconds: null,
      points: []
    });
  }
}
