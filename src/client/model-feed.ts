import type { BitcoinValuationDashboard, WorkbookDashboard, WorkbookModelSignal, WorkbookRatioModel } from "../shared/contracts.js";
import { apiRequest } from "./api.js";
import { renderModelHistory, renderModelHistoryUnavailable } from "./model-history.js";

function signed(value: number): string {
  if (value > 0) return `+${value.toFixed(2)}`;
  return value.toFixed(2);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);
}

function tone(signal: WorkbookModelSignal): "good" | "warn" | "bad" | "neutral" {
  if (signal.id === "mrpi") {
    if (signal.value <= -0.75) return "bad";
    if (signal.value < -0.25) return "warn";
    if (signal.value <= 0.25) return "neutral";
    return "good";
  }
  if (signal.value <= -0.75) return "bad";
  if (signal.value < -0.25) return "warn";
  if (signal.value <= 0.25) return "neutral";
  return "good";
}

function updateSignal(signal: WorkbookModelSignal): void {
  const signalTone = tone(signal);
  document.querySelectorAll<HTMLElement>(`[data-model-id="${signal.id}"]`).forEach((root) => {
    root.querySelectorAll<HTMLElement>("[data-model-value]").forEach((node) => {
      node.textContent = signed(signal.value);
    });
    root.querySelectorAll<HTMLElement>("[data-model-state]").forEach((node) => {
      node.textContent = signal.state;
      node.classList.remove("status-good", "status-warn", "status-bad", "status-neutral");
      node.classList.add(`status-${signalTone}`);
    });
    root.querySelectorAll<HTMLElement>("[data-model-regime]").forEach((node) => {
      node.textContent = signal.id === "mrpi" ? signal.state : signal.regime;
    });
    root.querySelectorAll<HTMLElement>("[data-model-source]").forEach((node) => {
      node.textContent = signal.source === "google_sheets"
        ? `${signal.sourceTab} / ${signal.updatedLabel ?? "live workbook"}`
        : "Manual fallback";
    });
    root.querySelectorAll<HTMLElement>("[data-model-updated]").forEach((node) => {
      if (signal.updatedLabel) node.textContent = signal.updatedLabel;
      else if (signal.source !== "google_sheets") node.textContent = "Manual fallback";
    });
    const dial = root.querySelector<HTMLElement>("[data-dial-value]");
    if (dial) {
      dial.dataset.dialValue = String(signal.value);
      dial.dataset.dialTone = signalTone;
      window.dispatchEvent(new CustomEvent("astrava:model-updated", { detail: { element: dial } }));
    }
  });
}

function updatePublication(dashboard: WorkbookDashboard): void {
  document.querySelectorAll<HTMLElement>("[data-model-publication]").forEach((root) => {
    const title = root.querySelector<HTMLElement>("[data-publication-title]");
    const message = root.querySelector<HTMLElement>("[data-publication-message]");
    const status = root.querySelector<HTMLElement>("[data-publication-status]");
    if (dashboard.status === "ready" || dashboard.status === "partial") {
      if (title) title.textContent = dashboard.status === "ready" ? "Live Google Sheets feed" : "Live feed / partial coverage";
      const mrpiLive = dashboard.mrpiSystem?.status === "ready" || dashboard.mrpiSystem?.status === "partial";
      if (message) message.textContent = mrpiLive
        ? `Crypto and 10US Treasury Module workbooks validated every ${dashboard.refreshSeconds / 60} minutes.`
        : `Crypto workbook validated every ${dashboard.refreshSeconds / 60} minutes. 10US Treasury Module feed delayed.`;
      if (status) status.textContent = `${dashboard.tabs.filter((tab) => tab.status === "ready").length} / ${dashboard.tabs.length} research tabs online`;
      root.dataset.state = dashboard.status;
    } else {
      if (title) title.textContent = "Manual fallback snapshot";
      if (message) message.textContent = "The research workbook connection is pending; existing published values remain visible.";
      if (status) status.textContent = "Workbook offline";
      root.dataset.state = "unavailable";
    }
  });
}

function rotationTone(model: WorkbookRatioModel): "positive" | "negative" | "neutral" {
  if (model.score > 0.25) return "positive";
  if (model.score < -0.25) return "negative";
  return "neutral";
}

let selectedSmpsAsset: string | null = null;

function ratioAssets(models: WorkbookRatioModel[]): string[] {
  return [...new Set(models.flatMap((model) => model.label.split(" / ").map((asset) => asset.trim()).filter(Boolean)))].sort();
}

function perspective(model: WorkbookRatioModel, asset: string): { score: number; peer: string } | null {
  const [numerator, denominator] = model.label.split(" / ").map((value) => value.trim());
  if (!numerator || !denominator) return null;
  if (asset === numerator) return { score: model.score, peer: denominator };
  if (asset === denominator) return { score: -model.score, peer: numerator };
  return null;
}

function strengthState(score: number): string {
  if (score > 0.25) return "LEADING";
  if (score < -0.25) return "LAGGING";
  return "NEUTRAL";
}

function updateRatios(dashboard: WorkbookDashboard): void {
  const root = document.querySelector<HTMLElement>("[data-rotation-board]");
  const leaderRoot = document.querySelector<HTMLElement>("[data-rotation-leader]");
  const pickerRoot = document.querySelector<HTMLElement>("[data-smps-asset-picker]");
  if (!root) return;
  const models = [...new Map(dashboard.ratioModels.map((model) => [model.id, model])).values()]
    .sort((left, right) => right.score - left.score);
  if (!models.length) {
    root.innerHTML = '<p class="aq-disclosure aq-ratio-unavailable">The live Major Rotational Vector feed is temporarily unavailable. No substitute scores are shown.</p>';
    if (pickerRoot) pickerRoot.innerHTML = "<span>Assets unavailable</span>";
    if (leaderRoot) leaderRoot.innerHTML = "<span>Current leader</span><strong>Unavailable</strong>";
    return;
  }

  const assets = ratioAssets(models);
  if (!selectedSmpsAsset || !assets.includes(selectedSmpsAsset)) selectedSmpsAsset = assets.includes("BTC") ? "BTC" : assets[0]!;

  const render = () => {
    const selected = selectedSmpsAsset!;
    const filtered = models
      .map((model) => ({ model, perspective: perspective(model, selected) }))
      .filter((entry): entry is { model: WorkbookRatioModel; perspective: { score: number; peer: string } } => entry.perspective !== null)
      .sort((left, right) => right.perspective.score - left.perspective.score);

    if (pickerRoot) {
      pickerRoot.innerHTML = assets.map((asset) => `<button type="button" class="${asset === selected ? "is-active" : ""}" data-smps-asset="${escapeHtml(asset)}" aria-pressed="${asset === selected}">${escapeHtml(asset)}</button>`).join("");
      pickerRoot.querySelectorAll<HTMLButtonElement>("[data-smps-asset]").forEach((button) => {
        button.addEventListener("click", () => {
          selectedSmpsAsset = button.dataset.smpsAsset ?? selected;
          render();
        });
      });
    }

    root.innerHTML = filtered.map(({ model, perspective: selectedPerspective }, index) => {
      const position = Math.min(100, Math.max(0, ((selectedPerspective.score + 1) / 2) * 100));
      const tone = rotationTone({ ...model, score: selectedPerspective.score });
      const state = strengthState(selectedPerspective.score);
      return `<article class="aq-grid-card aq-ratio-card" data-tone="${tone}">
        <div class="aq-ratio-head"><span>${String(index + 1).padStart(2, "0")} / Major Rotational Vector</span><b>${state}</b></div>
        <h3>${escapeHtml(selected)} <span>vs ${escapeHtml(selectedPerspective.peer)}</span></h3>
        <div class="aq-ratio-reading"><strong>${signed(selectedPerspective.score)}</strong><span>${escapeHtml(selected)} relative-strength score</span></div>
        <div class="aq-ratio-rail" aria-label="${escapeHtml(selected)} relative strength versus ${escapeHtml(selectedPerspective.peer)} ${signed(selectedPerspective.score)}"><i></i><b style="left:${position.toFixed(1)}%"></b></div>
        <footer class="aq-ratio-scale"><span>Lagging</span><span>Neutral</span><span>Leading</span></footer>
      </article>`;
    }).join("") || `<p class="aq-disclosure aq-ratio-unavailable">No published Major Rotational Vector relationships include ${escapeHtml(selected)}.</p>`;

    const leader = filtered[0];
    if (leaderRoot) leaderRoot.innerHTML = leader
      ? `<span>${escapeHtml(selected)} strongest relationship</span><strong>vs ${escapeHtml(leader.perspective.peer)} <b>${signed(leader.perspective.score)}</b></strong>`
      : `<span>Selected asset</span><strong>${escapeHtml(selected)} unavailable</strong>`;
  };

  render();
}

function updateRotationRefresh(dashboard: WorkbookDashboard, delayed = false): void {
  const node = document.querySelector<HTMLElement>("[data-rotation-refresh]");
  if (!node) return;
  if (delayed) {
    node.textContent = "Latest published readings retained · automatic refresh temporarily delayed";
    node.dataset.state = "delayed";
    return;
  }
  if (!dashboard.ratioModels.length) {
    node.textContent = "Relative-strength publication feed unavailable";
    node.dataset.state = "unavailable";
    return;
  }
  const sourceDates = [...new Set(dashboard.ratioModels.map((model) => model.updatedLabel).filter((value): value is string => Boolean(value)))];
  const syncedAt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(dashboard.updatedAt));
  const cadence = Math.max(1, Math.round(dashboard.refreshSeconds / 60));
  const sourceText = sourceDates.length ? ` · source ${sourceDates.join(" / ")}` : "";
  node.textContent = `${dashboard.ratioModels.length} published relationships${sourceText} · refreshes every ${cadence} min · synced ${syncedAt}`;
  node.dataset.state = "ready";
}

function valuationScore(value: number | null): string {
  if (value === null) return "--";
  return `${signed(value)}\u03c3`;
}

function valuationDate(value: string | null): string {
  if (!value) return "Verified dates only";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date);
}

function renderValuationBrief(dashboard: BitcoinValuationDashboard): void {
  const root = document.querySelector<HTMLElement>("[data-valuation-brief]");
  if (!root) return;
  root.dataset.state = dashboard.status;
  const score = root.querySelector<HTMLElement>("[data-valuation-brief-score]");
  const state = root.querySelector<HTMLElement>("[data-valuation-brief-state]");
  const date = root.querySelector<HTMLElement>("[data-valuation-brief-date]");
  const status = root.querySelector<HTMLElement>("[data-valuation-brief-status]");
  const inputCount = root.querySelector<HTMLElement>("[data-valuation-brief-inputs]");
  const marker = root.querySelector<HTMLElement>("[data-valuation-brief-marker]");
  const markerLabel = root.querySelector<HTMLElement>("[data-valuation-brief-marker-label]");
  if (score) score.textContent = valuationScore(dashboard.score);
  if (state) state.textContent = dashboard.state?.toUpperCase() ?? "UNAVAILABLE";
  if (date) date.textContent = `As of ${valuationDate(dashboard.workbookUpdatedLabel)}`;
  if (status) {
    status.textContent = dashboard.status === "ready" ? "Live workbook" : dashboard.status === "partial" ? "Partial workbook" : "Feed unavailable";
    status.classList.toggle("is-unavailable", dashboard.status === "unavailable");
  }
  if (inputCount) inputCount.textContent = dashboard.indicatorCount
    ? `${dashboard.indicatorCount} verified input${dashboard.indicatorCount === 1 ? "" : "s"}`
    : "Verified inputs unavailable";
  if (marker && dashboard.score !== null) {
    const clamped = Math.min(dashboard.scaleMax, Math.max(dashboard.scaleMin, dashboard.score));
    const position = ((clamped - dashboard.scaleMin) / (dashboard.scaleMax - dashboard.scaleMin)) * 100;
    marker.style.setProperty("--valuation-position", "50%");
    requestAnimationFrame(() => requestAnimationFrame(() => marker.style.setProperty("--valuation-position", `${position.toFixed(2)}%`)));
  }
  if (markerLabel) markerLabel.textContent = valuationScore(dashboard.score);
}

function renderValuationBriefUnavailable(): void {
  const root = document.querySelector<HTMLElement>("[data-valuation-brief]");
  if (!root) return;
  root.dataset.state = "unavailable";
  const status = root.querySelector<HTMLElement>("[data-valuation-brief-status]");
  const state = root.querySelector<HTMLElement>("[data-valuation-brief-state]");
  if (status) {
    status.textContent = "Feed unavailable";
    status.classList.add("is-unavailable");
  }
  if (state) state.textContent = "NO SUBSTITUTE SCORE";
}

let workbookRefreshTimer: number | null = null;
let hasWorkbookSnapshot = false;

async function refreshWorkbook(): Promise<void> {
  let nextRefreshMs = 60_000;
  try {
    const dashboard = await apiRequest<WorkbookDashboard>("/api/workbook", { cache: "no-store", signal: AbortSignal.timeout(12_000) });
    renderModelHistory(dashboard);
    dashboard.signals.forEach(updateSignal);
    updatePublication(dashboard);
    updateRatios(dashboard);
    updateRotationRefresh(dashboard);
    hasWorkbookSnapshot = true;
    nextRefreshMs = Math.min(15 * 60_000, Math.max(60_000, dashboard.refreshSeconds * 1000));
  } catch {
    if (hasWorkbookSnapshot) {
      updateRotationRefresh({ status: "unavailable", provider: null, updatedAt: new Date().toISOString(), refreshSeconds: 300, signals: [], scoreSeries: [], ratioModels: [], tabs: [], warnings: [] }, true);
    } else {
      const unavailable: WorkbookDashboard = { status: "unavailable", provider: null, updatedAt: new Date().toISOString(), refreshSeconds: 300, signals: [], scoreSeries: [], ratioModels: [], tabs: [], warnings: [] };
      updatePublication(unavailable);
      updateRatios(unavailable);
      updateRotationRefresh(unavailable);
      renderModelHistoryUnavailable();
    }
  } finally {
    if (workbookRefreshTimer !== null) window.clearTimeout(workbookRefreshTimer);
    workbookRefreshTimer = window.setTimeout(() => void refreshWorkbook(), nextRefreshMs);
  }
}

export async function bootModelFeed(): Promise<void> {
  const workbookTask = refreshWorkbook();

  const valuationTask = document.querySelector("[data-valuation-brief]")
    ? apiRequest<BitcoinValuationDashboard>("/api/valuation", { signal: AbortSignal.timeout(12_000) })
        .then(renderValuationBrief)
        .catch(renderValuationBriefUnavailable)
    : Promise.resolve();

  await Promise.allSettled([workbookTask, valuationTask]);
}
