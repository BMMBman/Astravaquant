import type { FearGreedPoint, OnchainSentimentDashboard } from "../../shared/contracts.js";

interface AlternativeFearGreedRow {
  value?: string;
  value_classification?: string;
  timestamp?: string;
  time_until_update?: string;
}

interface AlternativeFearGreedResponse {
  data?: AlternativeFearGreedRow[];
}

export interface OnchainProvider {
  getDashboard(): Promise<OnchainSentimentDashboard>;
}

const sourceUrl = "https://alternative.me/crypto/fear-and-greed-index/";

function unavailable(message: string): OnchainSentimentDashboard {
  return {
    status: "unavailable",
    updatedAt: new Date().toISOString(),
    source: "Alternative.me",
    sourceUrl,
    message,
    current: null,
    nextUpdateSeconds: null,
    points: []
  };
}

function parsePoint(row: AlternativeFearGreedRow): FearGreedPoint | null {
  const value = Number(row.value);
  const seconds = Number(row.timestamp);
  if (!Number.isFinite(value) || !Number.isFinite(seconds)) return null;
  return {
    timestamp: new Date(seconds * 1_000).toISOString(),
    value: Math.max(0, Math.min(100, value)),
    classification: row.value_classification?.trim() || "Unclassified"
  };
}

export class PublicOnchainProvider implements OnchainProvider {
  private cache: { expiresAt: number; value: OnchainSentimentDashboard } | null = null;

  constructor(
    private readonly cacheMs = 15 * 60 * 1_000,
    private readonly fetcher: typeof fetch = fetch
  ) {}

  async getDashboard(): Promise<OnchainSentimentDashboard> {
    if (this.cache && this.cache.expiresAt > Date.now()) return this.cache.value;
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8_000);
      let response: Response;
      try {
        response = await this.fetcher("https://api.alternative.me/fng/?limit=365&format=json", {
          headers: { Accept: "application/json" },
          signal: controller.signal
        });
      } finally {
        clearTimeout(timeout);
      }
      if (!response.ok) throw new Error(`Alternative.me returned ${response.status}.`);
      const payload = (await response.json()) as AlternativeFearGreedResponse;
      const rows = payload.data ?? [];
      const points = rows
        .map(parsePoint)
        .filter((point): point is FearGreedPoint => point !== null)
        .sort((left, right) => left.timestamp.localeCompare(right.timestamp));
      const current = points.at(-1) ?? null;
      if (!current) throw new Error("Alternative.me returned no valid observations.");
      const latestRow = rows.find((row) => parsePoint(row)?.timestamp === current.timestamp);
      const nextUpdateSeconds = Number(latestRow?.time_until_update);
      const dashboard: OnchainSentimentDashboard = {
        status: "ready",
        updatedAt: new Date().toISOString(),
        source: "Alternative.me",
        sourceUrl,
        message: null,
        current,
        nextUpdateSeconds: Number.isFinite(nextUpdateSeconds) ? nextUpdateSeconds : null,
        points
      };
      this.cache = { expiresAt: Date.now() + this.cacheMs, value: dashboard };
      return dashboard;
    } catch {
      if (this.cache) return this.cache.value;
      return unavailable("The public Fear & Greed feed is temporarily unavailable.");
    }
  }
}
