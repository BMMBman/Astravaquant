import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const sourceUrl = "https://raw.githubusercontent.com/checkmatey/checkonchain.com/main/index.html";
const outputPath = resolve("src/data/checkonchain-catalog.ts");

const moduleLabels = {
  adoption: "Network Adoption",
  capitalrotation: "Capital Rotation",
  confluence: "Signal Confluence",
  cointime: "Cointime Economics",
  demand: "Liquidity & Demand",
  derivatives: "Derivatives",
  entities: "Entities & Treasuries",
  etfs: "Spot ETFs",
  exchange: "Exchange Flows",
  fees: "Network Fees",
  lifespan: "Lifespan & Dormancy",
  macro: "Macro & Liquidity",
  macroeconomic: "Macro & TradFi",
  mining: "Mining",
  pricing: "Pricing Models",
  premium: "Advanced Models",
  realised: "Realized Behavior",
  stablecoins: "Stablecoins",
  supply: "Supply Dynamics",
  technical: "Technical & Volatility",
  tradfi: "Traditional Finance",
  urpd: "URPD",
  unrealised: "Profit & Loss"
};

function decode(value) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&raquo;|&#187;/gi, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

function titleFor(group, label) {
  if (group === "Chart" && label) return label;
  const generic = /^(view chart!?|chart|view|open)$/i.test(label);
  if (!label || generic) return group || "Checkonchain Chart";
  if (!group || group.toLowerCase().includes(label.toLowerCase())) return group || label;
  return `${group} — ${label}`;
}

const response = await fetch(sourceUrl, { headers: { Accept: "text/html" } });
if (!response.ok) throw new Error(`Checkonchain source returned ${response.status}.`);
const html = (await response.text()).replace(/<!--[\s\S]*?-->/g, "");
const tokens = html.match(/<h2\b[\s\S]*?<\/h2>|<h3\b[\s\S]*?<\/h3>|<a\b[\s\S]*?<\/a>/gi) ?? [];
let heading = "Bitcoin On-Chain";
let group = "Chart";
const charts = [];

for (const token of tokens) {
  if (/^<h2\b/i.test(token)) {
    heading = decode(token) || heading;
    continue;
  }
  if (/^<h3\b/i.test(token)) {
    group = decode(token) || group;
    continue;
  }
  const href = token.match(/href=["']([^"']+_light\.html)["']/i)?.[1];
  if (!href) continue;
  const url = new URL(href, "https://charts.checkonchain.com/");
  if (url.hostname !== "charts.checkonchain.com") continue;
  const segments = url.pathname.split("/").filter(Boolean);
  const module = segments[1] ?? "other";
  const label = decode(token);

  const slug = segments.at(-2) ?? segments.at(-1)?.replace(/_light\.html$/i, "") ?? `chart-${charts.length + 1}`;
  const featured = {
    pctsupplyinprofit_all: "Percent Supply in Profit", sthmvrv_indicator: "STH MVRV Indicator",
    nupl: "Net Unrealized Profit / Loss (NUPL)", puellmultiple: "Puell Multiple",
    pricing_mvrv_bands: "MVRV Pricing Bands", sopr_zscore: "SOPR Z-Score",
    supply_profitloss_ratio_sth: "STH Supply Profit / Loss Ratio", sthcostbasis_delta: "STH Cost Basis Delta"
  };
  const title = featured[slug] ?? titleFor(group, label);
  charts.push({
    id: `${module}-${slug}`.replace(/[^a-z0-9-]+/gi, "-").toLowerCase(),
    title,
    group,
    category: moduleLabels[module] ?? (heading.replace(/^Bitcoin\s+/i, "") || "Other"),
    module,
    url: url.href
  });
}

const unique = [...new Map(charts.map((chart) => [chart.url, chart])).values()]
  .sort((left, right) => left.category.localeCompare(right.category) || left.group.localeCompare(right.group) || left.title.localeCompare(right.title));

const titles = new Set();
for (const chart of unique) {
  if (titles.has(chart.title)) chart.title += " · " + chart.id.slice(chart.module.length+1).replaceAll("-", " ");
  titles.add(chart.title);
}
if (unique.length < 500) throw new Error(`Only ${unique.length} Checkonchain charts were discovered; refusing to publish an incomplete catalog.`);

const contents = `export interface CheckonchainChart {\n  id: string;\n  title: string;\n  group: string;\n  category: string;\n  module: string;\n  url: string;\n}\n\nexport const checkonchainSourceUrl = ${JSON.stringify(sourceUrl)};\n\nexport const checkonchainCharts: CheckonchainChart[] = ${JSON.stringify(unique, null, 2)};\n`;
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, contents, "utf8");

const categoryCounts = Object.entries(Object.groupBy(unique, (chart) => chart.category))
  .map(([category, items]) => `${category}: ${items.length}`)
  .join("\n");
process.stdout.write(`Generated ${unique.length} Checkonchain charts.\n${categoryCounts}\n`);
