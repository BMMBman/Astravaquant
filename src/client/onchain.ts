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
  document.querySelectorAll<HTMLIFrameElement>("iframe[data-onchain-chart]").forEach((frame) => {
    frame.addEventListener("load", () => frame.closest(".aq-chart-card")?.classList.add("is-loaded"), { once: true });
  });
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
