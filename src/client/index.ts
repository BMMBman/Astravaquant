import type { AuthSession, PublicConfig } from "../shared/contracts.js";
import { apiRequest } from "./api.js";
import { initializeAnalytics } from "./analytics.js";
import { PortfolioController } from "./portfolio.js";
import { ResearchTerminalController } from "./research-terminal.js";
import type { WalletController } from "./wallet.js";

initializeAnalytics();

if (document.querySelector("[data-market-terminal]")) {
  void import("./terminal.js").then(({ bootTerminal }) => bootTerminal());
}

if (document.querySelector("[data-model-feed]")) {
  void import("./model-feed.js").then(({ bootModelFeed }) => bootModelFeed());
}

if (document.querySelector("[data-home-hero-snapshot]")) {
  void import("./home-overview.js").then(({ bootHomeOverview }) => bootHomeOverview());
}

if (document.querySelector("[data-model-results]")) {
  void import("./research-results.js").then(({ bootResearchResults }) => bootResearchResults());
}

if (document.querySelector("[data-net-liquidity]")) {
  void import("./net-liquidity.js").then(({ bootNetLiquidity }) => bootNetLiquidity());
}

if (document.querySelector("[data-backtesting-page]")) {
  void import("./backtesting.js").then(({ bootBacktesting }) => bootBacktesting());
}

if (document.querySelector("[data-valuation-page]")) {
  const workbookView=new URLSearchParams(location.search).get("view")==="workbook";
  document.querySelector<HTMLElement>("[data-chain-root]")!.hidden=workbookView;
  document.querySelector<HTMLElement>("[data-workbook-root]")!.hidden=!workbookView;
  const active=document.querySelector(workbookView?"[data-workbook-link]":"[data-chain-link]")!;
  active.classList.add("desk-primary");
  active.setAttribute("aria-current","page");
  if(workbookView){
    document.querySelector("[data-value-heading]")!.textContent="Workbook · 17 inputs";
    void import("./valuation.js").then(({bootValuation})=>bootValuation());
  }else void import("./chain-value.js").then(({bootChainValue})=>bootChainValue());
}

if (document.querySelector("[data-onchain-page]")) {
  void import("./onchain.js").then(({ bootOnchain }) => bootOnchain());
}

if (document.querySelector("[data-research-terminal-page], [data-strategy-detail-page]")) {
  void new ResearchTerminalController().initialize();
}

async function boot(): Promise<void> {
  const walletRoot = document.querySelector<HTMLElement>("[data-wallet-root]");
  if (!walletRoot) return;
  const root = walletRoot;

  const staticPreview = document.querySelector<HTMLElement>("[data-static-preview]");
  if (staticPreview) staticPreview.hidden = true;

  let publicConfig: PublicConfig | null = null;
  let session: AuthSession | null = null;
  let walletPromise: Promise<WalletController> | null = null;
  const portfolio = document.querySelector<HTMLElement>("[data-portfolio-page]")
    ? new PortfolioController(() => void openWallet())
    : null;
  const bootstrapPromise = Promise.all([
    apiRequest<PublicConfig>("/api/config"),
    apiRequest<AuthSession>("/api/auth/session")
  ]).then(([nextConfig, nextSession]) => {
    publicConfig = nextConfig;
    session = nextSession;
    return nextSession;
  });

  const loadWallet = (): Promise<WalletController> => {
    if (!publicConfig || !session) {
      return Promise.reject(new Error("Wallet service is not ready."));
    }
    if (!walletPromise) {
      walletPromise = import("./wallet.js").then(async ({ WalletController }) => {
        const wallet = new WalletController(root, publicConfig!, session!);
        wallet.onSessionChange((nextSession) => {
          session = nextSession;
          if (portfolio) void portfolio.updateSession(nextSession);
        });
        await wallet.initialize();
        return wallet;
      });
    }
    return walletPromise;
  };

  async function openWallet(): Promise<void> {
    const bootstrapButton = root.querySelector<HTMLButtonElement>("[data-wallet-bootstrap]");
    if (bootstrapButton) {
      bootstrapButton.disabled = true;
      bootstrapButton.textContent = "Opening wallet...";
    }
    try {
      if (!publicConfig || !session) await bootstrapPromise;
      const wallet = await loadWallet();
      wallet.openConnect();
    } catch {
      if (bootstrapButton) {
        bootstrapButton.disabled = true;
        bootstrapButton.textContent = "Wallet service offline";
      }
    }
  }

  root.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("[data-wallet-bootstrap]")) void openWallet();
  });

  try {
    session = await bootstrapPromise;
    if (portfolio) await portfolio.updateSession(session);
    if (session.authenticated) await loadWallet();
  } catch {
    root.innerHTML = '<button class="button wallet-connect-button" type="button" disabled>Wallet service offline</button>';
    const portfolioButton = document.querySelector<HTMLButtonElement>("[data-portfolio-connect]");
    if (portfolioButton) {
      portfolioButton.disabled = true;
      portfolioButton.textContent = "Wallet service offline";
    }
    const gateMessage = document.querySelector<HTMLElement>("[data-portfolio-gate-message]");
    if (gateMessage) {
      gateMessage.textContent = "The research page is ready, but wallet authentication needs the AstravaQuant application server.";
    }
  }
}

void boot();

const selection = document.querySelector<HTMLElement>("[data-current-selection]");
if (selection) void import("./selection.js").then(({bootSelection})=>bootSelection(selection));
