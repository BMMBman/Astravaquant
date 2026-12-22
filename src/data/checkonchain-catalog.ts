export interface CheckonchainChart {
  id: string;
  title: string;
  group: string;
  category: string;
  module: string;
  url: string;
}

export const checkonchainSourceUrl = "https://raw.githubusercontent.com/checkmatey/checkonchain.com/main/index.html";

export const checkonchainCharts: CheckonchainChart[] = [
  {
    "id": "premium-price-urpd",
    "title": "(Un)Realised URPD — Price",
    "group": "(Un)Realised URPD",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/price_urpd/price_urpd_light.html"
  },
  {
    "id": "premium-hodlers-dashboard",
    "title": "Cycle Tops and Bottoms — HODLers Dashboard",
    "group": "Cycle Tops and Bottoms",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/hodlers_dashboard/hodlers_dashboard_light.html"
  },
  {
    "id": "premium-options-heatmap-calls-open-interest",
    "title": "IBIT Advanced Metrics — Call Heatmap",
    "group": "IBIT Advanced Metrics",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/options_heatmap_calls_open_interest/options_heatmap_calls_open_interest_light.html"
  },
  {
    "id": "premium-options-heatmap-calls-diff-30",
    "title": "IBIT Advanced Metrics — Calls 30d",
    "group": "IBIT Advanced Metrics",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/options_heatmap_calls_diff_30/options_heatmap_calls_diff_30_light.html"
  },
  {
    "id": "premium-options-heatmap-calls-diff-90",
    "title": "IBIT Advanced Metrics — Calls 90d",
    "group": "IBIT Advanced Metrics",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/options_heatmap_calls_diff_90/options_heatmap_calls_diff_90_light.html"
  },
  {
    "id": "premium-price-ibit-options-open-interest",
    "title": "IBIT Advanced Metrics — OI Price",
    "group": "IBIT Advanced Metrics",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/price_ibit_options_open_interest/price_ibit_options_open_interest_light.html"
  },
  {
    "id": "premium-options-heatmap-puts-open-interest",
    "title": "IBIT Advanced Metrics — Put Heatmap",
    "group": "IBIT Advanced Metrics",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/options_heatmap_puts_open_interest/options_heatmap_puts_open_interest_light.html"
  },
  {
    "id": "premium-options-heatmap-puts-diff-30",
    "title": "IBIT Advanced Metrics — Puts 30d",
    "group": "IBIT Advanced Metrics",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/options_heatmap_puts_diff_30/options_heatmap_puts_diff_30_light.html"
  },
  {
    "id": "premium-options-heatmap-puts-diff-90",
    "title": "IBIT Advanced Metrics — Puts 90d",
    "group": "IBIT Advanced Metrics",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/options_heatmap_puts_diff_90/options_heatmap_puts_diff_90_light.html"
  },
  {
    "id": "premium-urpd-heatmap-diff-14",
    "title": "URPD Heatmaps — 14d",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_diff_14/urpd_heatmap_diff_14_light.html"
  },
  {
    "id": "premium-urpd-heatmap-diff-30",
    "title": "URPD Heatmaps — 30d",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_diff_30/urpd_heatmap_diff_30_light.html"
  },
  {
    "id": "premium-urpd-heatmap-diff-7",
    "title": "URPD Heatmaps — 7d",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_diff_7/urpd_heatmap_diff_7_light.html"
  },
  {
    "id": "premium-urpd-heatmap-diff-90",
    "title": "URPD Heatmaps — 90d",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_diff_90/urpd_heatmap_diff_90_light.html"
  },
  {
    "id": "premium-urpd-heatmap-supply-lth",
    "title": "URPD Heatmaps — LTH",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_supply_lth/urpd_heatmap_supply_lth_light.html"
  },
  {
    "id": "premium-urpd-heatmap-realized-value",
    "title": "URPD Heatmaps — Realised",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_realized_value/urpd_heatmap_realized_value_light.html"
  },
  {
    "id": "premium-urpd-heatmap-supply-sth",
    "title": "URPD Heatmaps — STH",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_supply_sth/urpd_heatmap_supply_sth_light.html"
  },
  {
    "id": "premium-urpd-heatmap-supply",
    "title": "URPD Heatmaps — Supply",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_supply/urpd_heatmap_supply_light.html"
  },
  {
    "id": "premium-urpd-heatmap-unrealized-value",
    "title": "URPD Heatmaps — Unrealised PnL",
    "group": "URPD Heatmaps",
    "category": "Advanced Models",
    "module": "premium",
    "url": "https://charts.checkonchain.com/btconchain/premium/urpd_heatmap_unrealized_value/urpd_heatmap_unrealized_value_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-cagr",
    "title": "CAGR Comparison — BTC",
    "group": "CAGR Comparison",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_cagr/capitalrotation_cagr_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-cagr-tradfi",
    "title": "CAGR Comparison — TradFi",
    "group": "CAGR Comparison",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_cagr_tradfi/capitalrotation_cagr_tradfi_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-calmarratio-tradfi",
    "title": "Calmar Ratio Comparison",
    "group": "Chart",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_calmarratio_tradfi/capitalrotation_calmarratio_tradfi_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-sharpe-sortino-calmar-btc",
    "title": "Sharpe, Sortino, Calmar Ratios (1yr)",
    "group": "Chart",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_sharpe_sortino_calmar_btc/capitalrotation_sharpe_sortino_calmar_btc_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-tradfi-soundmoney-inflationrate",
    "title": "Sound Money Inflation Rates",
    "group": "Chart",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_tradfi_soundmoney_inflationrate/capitalrotation_tradfi_soundmoney_inflationrate_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-tradfi-soundmoney",
    "title": "Sound Money Market Caps",
    "group": "Chart",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_tradfi_soundmoney/capitalrotation_tradfi_soundmoney_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-tradfi-pricedinbtc",
    "title": "TradFi Priced in BTC",
    "group": "Chart",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_tradfi_pricedinbtc/capitalrotation_tradfi_pricedinbtc_light.html"
  },
  {
    "id": "capitalrotation-marketcap-divergence",
    "title": "Market Dominance Measures — Divergence",
    "group": "Market Dominance Measures",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/marketcap_divergence/marketcap_divergence_light.html"
  },
  {
    "id": "capitalrotation-marketcap-bars",
    "title": "Market Dominance Measures — Rankings",
    "group": "Market Dominance Measures",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/marketcap_bars/marketcap_bars_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-netposchange",
    "title": "Net Position Change — Major Assets",
    "group": "Net Position Change",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_netposchange/capitalrotation_netposchange_light.html"
  },
  {
    "id": "capitalrotation-sharperatio-btc",
    "title": "Sharpe and Sortino Ratio — BTC",
    "group": "Sharpe and Sortino Ratio",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/sharperatio_btc/sharperatio_btc_light.html"
  },
  {
    "id": "capitalrotation-sortinoratio-btc",
    "title": "Sharpe and Sortino Ratio — BTC · sortinoratio btc",
    "group": "Sharpe and Sortino Ratio",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/sortinoratio_btc/sortinoratio_btc_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-sharperatio-tradfi",
    "title": "Sharpe and Sortino Ratio — TradFi",
    "group": "Sharpe and Sortino Ratio",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_sharperatio_tradfi/capitalrotation_sharperatio_tradfi_light.html"
  },
  {
    "id": "capitalrotation-capitalrotation-sortinoratio-tradfi",
    "title": "Sharpe and Sortino Ratio — TradFi · capitalrotation sortinoratio tradfi",
    "group": "Sharpe and Sortino Ratio",
    "category": "Capital Rotation",
    "module": "capitalrotation",
    "url": "https://charts.checkonchain.com/btconchain/capitalrotation/capitalrotation_sortinoratio_tradfi/capitalrotation_sortinoratio_tradfi_light.html"
  },
  {
    "id": "cointime-pricing-mvrv-active-1",
    "title": "Active MVRV",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/pricing_mvrv_active_1/pricing_mvrv_active_1_light.html"
  },
  {
    "id": "cointime-pricing-mvrv-aviv-1",
    "title": "AVIV Ratio",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/pricing_mvrv_aviv_1/pricing_mvrv_aviv_1_light.html"
  },
  {
    "id": "cointime-coinblockvalue-0",
    "title": "Coinblock Value",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/coinblockvalue_0/coinblockvalue_0_light.html"
  },
  {
    "id": "cointime-coinblocks-0",
    "title": "Coinblocks",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/coinblocks_0/coinblocks_0_light.html"
  },
  {
    "id": "cointime-pricing-mvrv-cointime-0",
    "title": "Cointime MVRV",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/pricing_mvrv_cointime_0/pricing_mvrv_cointime_0_light.html"
  },
  {
    "id": "cointime-coinblocks-1",
    "title": "Cumulative Coinblocks",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/coinblocks_1/coinblocks_1_light.html"
  },
  {
    "id": "cointime-histogram-mvrv-active",
    "title": "Histogram: Active MVRV",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/histogram_mvrv_active/histogram_mvrv_active_light.html"
  },
  {
    "id": "cointime-histogram-mvrv-aviv",
    "title": "Histogram: AVIV Ratio",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/histogram_mvrv_aviv/histogram_mvrv_aviv_light.html"
  },
  {
    "id": "cointime-histogram-mvrv-cointime",
    "title": "Histogram: Cointime MVRV",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/histogram_mvrv_cointime/histogram_mvrv_cointime_light.html"
  },
  {
    "id": "cointime-histogram-nvtrvt",
    "title": "Histogram: Cointime NVT and RVT",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/histogram_nvtrvt/histogram_nvtrvt_light.html"
  },
  {
    "id": "cointime-histogram-mvrv-vaulted",
    "title": "Histogram: Vaulted MVRV",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/histogram_mvrv_vaulted/histogram_mvrv_vaulted_light.html"
  },
  {
    "id": "cointime-inflation-s2f",
    "title": "Inflation and S2F",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/inflation_s2f/inflation_s2f_light.html"
  },
  {
    "id": "cointime-liveliness",
    "title": "Liveliness and Vaultedness",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/liveliness/liveliness_light.html"
  },
  {
    "id": "cointime-livelinessderivatives-30",
    "title": "Liveliness Derivatives",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/livelinessderivatives_30/livelinessderivatives_30_light.html"
  },
  {
    "id": "cointime-velocity",
    "title": "Monetary Velocity",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/velocity/velocity_light.html"
  },
  {
    "id": "cointime-pricing-all-1",
    "title": "Pricing Models",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/pricing_all_1/pricing_all_1_light.html"
  },
  {
    "id": "cointime-supply-netposchange-30",
    "title": "Supply Net Position Change (30-day)",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/supply_netposchange_30/supply_netposchange_30_light.html"
  },
  {
    "id": "cointime-supply-netposchange-90",
    "title": "Supply Net Position Change (90-day)",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/supply_netposchange_90/supply_netposchange_90_light.html"
  },
  {
    "id": "cointime-supply-activevaulted-0",
    "title": "Supply Regions",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/supply_activevaulted_0/supply_activevaulted_0_light.html"
  },
  {
    "id": "cointime-pricing-mvrv-vaulted-1",
    "title": "Vaulted MVRV",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/pricing_mvrv_vaulted_1/pricing_mvrv_vaulted_1_light.html"
  },
  {
    "id": "cointime-vaultingrate",
    "title": "Vaulting Rate",
    "group": "Chart",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/vaultingrate/vaultingrate_light.html"
  },
  {
    "id": "cointime-cointimenvtrvt",
    "title": "Coinday NVT and RVT Ratio — Cointime",
    "group": "Coinday NVT and RVT Ratio",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/cointimenvtrvt/cointimenvtrvt_light.html"
  },
  {
    "id": "cointime-hodlernetpositionchange",
    "title": "HODLer Net Position Change — Absolute",
    "group": "HODLer Net Position Change",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/hodlernetpositionchange/hodlernetpositionchange_light.html"
  },
  {
    "id": "cointime-nupl-aviv",
    "title": "NUPL by Cohort — AVIV Cointime",
    "group": "NUPL by Cohort",
    "category": "Cointime Economics",
    "module": "cointime",
    "url": "https://charts.checkonchain.com/btconchain/cointime/nupl_aviv/nupl_aviv_light.html"
  },
  {
    "id": "derivatives-derivatives-btc-spotvolume-cvd",
    "title": "Cumulative Volume Delta",
    "group": "Chart",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_btc_spotvolume_cvd/derivatives_btc_spotvolume_cvd_light.html"
  },
  {
    "id": "derivatives-derivatives-futuresvolume-byexchange",
    "title": "Futures Volume",
    "group": "Chart",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futuresvolume_byexchange/derivatives_futuresvolume_byexchange_light.html"
  },
  {
    "id": "derivatives-etf-cashcarry",
    "title": "ETF Market Size Comparison — Cash & Carry",
    "group": "ETF Market Size Comparison",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/etf_cashcarry/etf_cashcarry_light.html"
  },
  {
    "id": "derivatives-derivatives-futures-fundingrate",
    "title": "Funding Rates",
    "group": "Funding Rates",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futures_fundingrate/derivatives_futures_fundingrate_light.html"
  },
  {
    "id": "derivatives-derivatives-futures-fundingrate-sumdays",
    "title": "Funding Rates — Excess Days",
    "group": "Funding Rates",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futures_fundingrate_sumdays/derivatives_futures_fundingrate_sumdays_light.html"
  },
  {
    "id": "derivatives-fundingrate-zscore",
    "title": "Funding Rates — Z-Score",
    "group": "Funding Rates",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/fundingrate_zscore/fundingrate_zscore_light.html"
  },
  {
    "id": "derivatives-derivatives-futures-oi-byexchange-1",
    "title": "Futures Open Interest — BTC",
    "group": "Futures Open Interest",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futures_oi_byexchange_1/derivatives_futures_oi_byexchange_1_light.html"
  },
  {
    "id": "derivatives-derivatives-futures-oi-byexchange-2",
    "title": "Futures Open Interest — Dominance",
    "group": "Futures Open Interest",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futures_oi_byexchange_2/derivatives_futures_oi_byexchange_2_light.html"
  },
  {
    "id": "derivatives-derivatives-futures-oi-byexchange-0",
    "title": "Futures Open Interest — USD",
    "group": "Futures Open Interest",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futures_oi_byexchange_0/derivatives_futures_oi_byexchange_0_light.html"
  },
  {
    "id": "derivatives-derivatives-futuresoi-vs-price-scatter",
    "title": "Futures Regime Shift — OI vs Price",
    "group": "Futures Regime Shift",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futuresoi_vs_price_scatter/derivatives_futuresoi_vs_price_scatter_light.html"
  },
  {
    "id": "derivatives-derivatives-futuresvolume",
    "title": "Futures Volume — Binance vs CME",
    "group": "Futures Volume",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futuresvolume/derivatives_futuresvolume_light.html"
  },
  {
    "id": "derivatives-derivatives-futuresvolume-byexchange-1",
    "title": "Futures Volume — BTC",
    "group": "Futures Volume",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futuresvolume_byexchange_1/derivatives_futuresvolume_byexchange_1_light.html"
  },
  {
    "id": "derivatives-derivatives-futuresvolume-byexchange-2",
    "title": "Futures Volume — Dominance",
    "group": "Futures Volume",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futuresvolume_byexchange_2/derivatives_futuresvolume_byexchange_2_light.html"
  },
  {
    "id": "derivatives-derivatives-futuresvolume-byexchange-0",
    "title": "Futures Volume — USD",
    "group": "Futures Volume",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futuresvolume_byexchange_0/derivatives_futuresvolume_byexchange_0_light.html"
  },
  {
    "id": "derivatives-options-ibit-delta-smile",
    "title": "IBIT Advanced Metrics — Delta",
    "group": "IBIT Advanced Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_delta_smile/options_ibit_delta_smile_light.html"
  },
  {
    "id": "derivatives-options-ibit-gamma-smile",
    "title": "IBIT Advanced Metrics — Gamma",
    "group": "IBIT Advanced Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_gamma_smile/options_ibit_gamma_smile_light.html"
  },
  {
    "id": "derivatives-ibit-options-delta-cones",
    "title": "IBIT Advanced Metrics — Probability Cones",
    "group": "IBIT Advanced Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_delta_cones/ibit_options_delta_cones_light.html"
  },
  {
    "id": "derivatives-options-ibit-rho-smile",
    "title": "IBIT Advanced Metrics — Rho",
    "group": "IBIT Advanced Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_rho_smile/options_ibit_rho_smile_light.html"
  },
  {
    "id": "derivatives-options-ibit-theta-smile",
    "title": "IBIT Advanced Metrics — Theta",
    "group": "IBIT Advanced Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_theta_smile/options_ibit_theta_smile_light.html"
  },
  {
    "id": "derivatives-options-ibit-vega-smile",
    "title": "IBIT Advanced Metrics — Vega",
    "group": "IBIT Advanced Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_vega_smile/options_ibit_vega_smile_light.html"
  },
  {
    "id": "derivatives-options-ibit-10deltaskew",
    "title": "IBIT Options Analysis — 10-Delta-Skew",
    "group": "IBIT Options Analysis",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_10deltaskew/options_ibit_10deltaskew_light.html"
  },
  {
    "id": "derivatives-options-ibit-25deltaskew",
    "title": "IBIT Options Analysis — 25-Delta-Skew",
    "group": "IBIT Options Analysis",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_25deltaskew/options_ibit_25deltaskew_light.html"
  },
  {
    "id": "derivatives-ibit-options-expiry-oi",
    "title": "IBIT Options Analysis — OI by Expiry",
    "group": "IBIT Options Analysis",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_expiry_oi/ibit_options_expiry_oi_light.html"
  },
  {
    "id": "derivatives-derivatives-options-oi-byexchange-2",
    "title": "IBIT Options Analysis — OI Dominance",
    "group": "IBIT Options Analysis",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_options_oi_byexchange_2/derivatives_options_oi_byexchange_2_light.html"
  },
  {
    "id": "derivatives-ibit-oi-urpd-",
    "title": "IBIT Options Analysis — OI URPD",
    "group": "IBIT Options Analysis",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_oi_urpd_/ibit_oi_urpd__light.html"
  },
  {
    "id": "derivatives-derivatives-options-volume-byexchange-2",
    "title": "IBIT Options Analysis — Vol Dominance",
    "group": "IBIT Options Analysis",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_options_volume_byexchange_2/derivatives_options_volume_byexchange_2_light.html"
  },
  {
    "id": "derivatives-options-ibit-volatilitysmile",
    "title": "IBIT Options Analysis — Volatility Smile",
    "group": "IBIT Options Analysis",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_ibit_volatilitysmile/options_ibit_volatilitysmile_light.html"
  },
  {
    "id": "derivatives-derivatives-btc-liquidations",
    "title": "Liquidations & Deleveraging",
    "group": "Liquidations & Deleveraging",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_btc_liquidations/derivatives_btc_liquidations_light.html"
  },
  {
    "id": "derivatives-derivatives-btc-longliqdominance",
    "title": "Liquidations & Deleveraging — Dominance",
    "group": "Liquidations & Deleveraging",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_btc_longliqdominance/derivatives_btc_longliqdominance_light.html"
  },
  {
    "id": "derivatives-leverageratio-1",
    "title": "Liquidations & Deleveraging — Lev Ratio [BTC]",
    "group": "Liquidations & Deleveraging",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/leverageratio_1/leverageratio_1_light.html"
  },
  {
    "id": "derivatives-leverageratio-0",
    "title": "Liquidations & Deleveraging — Lev Ratio [USD]",
    "group": "Liquidations & Deleveraging",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/leverageratio_0/leverageratio_0_light.html"
  },
  {
    "id": "derivatives-derivatives-futuresoi-1daychange",
    "title": "Liquidations & Deleveraging — OI 1-day",
    "group": "Liquidations & Deleveraging",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_futuresoi_1daychange/derivatives_futuresoi_1daychange_light.html"
  },
  {
    "id": "derivatives-options-atmimpliedvolatility",
    "title": "Options Metrics — Implied Vol",
    "group": "Options Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_atmimpliedvolatility/options_atmimpliedvolatility_light.html"
  },
  {
    "id": "derivatives-options-expiry-oi",
    "title": "Options Metrics — OI by Expiry",
    "group": "Options Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_expiry_oi/options_expiry_oi_light.html"
  },
  {
    "id": "derivatives-derivatives-options-oi-byexchange-0",
    "title": "Options Metrics — Open Interest",
    "group": "Options Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_options_oi_byexchange_0/derivatives_options_oi_byexchange_0_light.html"
  },
  {
    "id": "derivatives-options-strike-delta",
    "title": "Options Metrics — Probability",
    "group": "Options Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_delta/options_strike_delta_light.html"
  },
  {
    "id": "derivatives-options-putcallratio",
    "title": "Options Metrics — Put/Call",
    "group": "Options Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_putcallratio/options_putcallratio_light.html"
  },
  {
    "id": "derivatives-options-volatilitysmile",
    "title": "Options Metrics — Vol Smile",
    "group": "Options Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_volatilitysmile/options_volatilitysmile_light.html"
  },
  {
    "id": "derivatives-derivatives-options-volume-byexchange-0",
    "title": "Options Metrics — Volume",
    "group": "Options Metrics",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_options_volume_byexchange_0/derivatives_options_volume_byexchange_0_light.html"
  },
  {
    "id": "derivatives-options-strike-oi-0",
    "title": "Options OI by Strike — 1M",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_oi_0/options_strike_oi_0_light.html"
  },
  {
    "id": "derivatives-ibit-options-strike-oi-0",
    "title": "Options OI by Strike — 1M · ibit options strike oi 0",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_strike_oi_0/ibit_options_strike_oi_0_light.html"
  },
  {
    "id": "derivatives-options-strike-oi-1",
    "title": "Options OI by Strike — 1Q",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_oi_1/options_strike_oi_1_light.html"
  },
  {
    "id": "derivatives-ibit-options-strike-oi-1",
    "title": "Options OI by Strike — 1Q · ibit options strike oi 1",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_strike_oi_1/ibit_options_strike_oi_1_light.html"
  },
  {
    "id": "derivatives-options-strike-oi-5",
    "title": "Options OI by Strike — 1y+",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_oi_5/options_strike_oi_5_light.html"
  },
  {
    "id": "derivatives-ibit-options-strike-oi-5",
    "title": "Options OI by Strike — 1y+ · ibit options strike oi 5",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_strike_oi_5/ibit_options_strike_oi_5_light.html"
  },
  {
    "id": "derivatives-options-strike-oi-2",
    "title": "Options OI by Strike — 2Q",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_oi_2/options_strike_oi_2_light.html"
  },
  {
    "id": "derivatives-ibit-options-strike-oi-2",
    "title": "Options OI by Strike — 2Q · ibit options strike oi 2",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_strike_oi_2/ibit_options_strike_oi_2_light.html"
  },
  {
    "id": "derivatives-options-strike-oi-3",
    "title": "Options OI by Strike — 3Q",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_oi_3/options_strike_oi_3_light.html"
  },
  {
    "id": "derivatives-ibit-options-strike-oi-3",
    "title": "Options OI by Strike — 3Q · ibit options strike oi 3",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_strike_oi_3/ibit_options_strike_oi_3_light.html"
  },
  {
    "id": "derivatives-options-strike-oi-4",
    "title": "Options OI by Strike — 4Q",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_oi_4/options_strike_oi_4_light.html"
  },
  {
    "id": "derivatives-ibit-options-strike-oi-4",
    "title": "Options OI by Strike — 4Q · ibit options strike oi 4",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_strike_oi_4/ibit_options_strike_oi_4_light.html"
  },
  {
    "id": "derivatives-options-strike-oi--1",
    "title": "Options OI by Strike — Dbit",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/options_strike_oi_-1/options_strike_oi_-1_light.html"
  },
  {
    "id": "derivatives-ibit-options-strike-oi--1",
    "title": "Options OI by Strike — IBIT",
    "group": "Options OI by Strike",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/ibit_options_strike_oi_-1/ibit_options_strike_oi_-1_light.html"
  },
  {
    "id": "derivatives-derivatives-spot-volume",
    "title": "Spot Volume and CVD",
    "group": "Spot Volume and CVD",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_spot_volume/derivatives_spot_volume_light.html"
  },
  {
    "id": "derivatives-derivatives-spotvolume-cvd-1",
    "title": "Spot Volume and CVD — CVD [BTC]",
    "group": "Spot Volume and CVD",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_spotvolume_cvd_1/derivatives_spotvolume_cvd_1_light.html"
  },
  {
    "id": "derivatives-derivatives-spotvolume-cvd-0",
    "title": "Spot Volume and CVD — CVD [USD]",
    "group": "Spot Volume and CVD",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_spotvolume_cvd_0/derivatives_spotvolume_cvd_0_light.html"
  },
  {
    "id": "derivatives-derivatives-termstructure-0",
    "title": "Term Structure",
    "group": "Term Structure",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_termstructure_0/derivatives_termstructure_0_light.html"
  },
  {
    "id": "derivatives-derivatives-termstructure-1",
    "title": "Term Structure — Premium",
    "group": "Term Structure",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_termstructure_1/derivatives_termstructure_1_light.html"
  },
  {
    "id": "derivatives-derivatives-cme-prices",
    "title": "Term Structure — Prices",
    "group": "Term Structure",
    "category": "Derivatives",
    "module": "derivatives",
    "url": "https://charts.checkonchain.com/btconchain/derivatives/derivatives_cme_prices/derivatives_cme_prices_light.html"
  },
  {
    "id": "entities-mstr-accumulation",
    "title": "Bitcoin Balance & Cost Basis — BTC Balance",
    "group": "Bitcoin Balance & Cost Basis",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_accumulation/mstr_accumulation_light.html"
  },
  {
    "id": "entities-mstr-capitalraised",
    "title": "Bitcoin Balance & Cost Basis — Capital Raised",
    "group": "Bitcoin Balance & Cost Basis",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_capitalraised/mstr_capitalraised_light.html"
  },
  {
    "id": "entities-mstr-supplyinprofit",
    "title": "Bitcoin Balance & Cost Basis — Supply Profit/Loss",
    "group": "Bitcoin Balance & Cost Basis",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_supplyinprofit/mstr_supplyinprofit_light.html"
  },
  {
    "id": "entities-mstr-unrealisedinprofit",
    "title": "Bitcoin Balance & Cost Basis — Unrealised PnL",
    "group": "Bitcoin Balance & Cost Basis",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_unrealisedinprofit/mstr_unrealisedinprofit_light.html"
  },
  {
    "id": "entities-mstr-stacking-permonth-0-m",
    "title": "BTC & Yield per Share — BTC 1M",
    "group": "BTC & Yield per Share",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_stacking_permonth_0_M/mstr_stacking_permonth_0_M_light.html"
  },
  {
    "id": "entities-mstr-stacking-permonth-0-q",
    "title": "BTC & Yield per Share — BTC 1Q",
    "group": "BTC & Yield per Share",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_stacking_permonth_0_Q/mstr_stacking_permonth_0_Q_light.html"
  },
  {
    "id": "entities-mstr-yield",
    "title": "BTC & Yield per Share — BTC Yield per Share",
    "group": "BTC & Yield per Share",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_yield/mstr_yield_light.html"
  },
  {
    "id": "entities-mstr-stacking-permonth-1-m",
    "title": "BTC & Yield per Share — USD 1M",
    "group": "BTC & Yield per Share",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_stacking_permonth_1_M/mstr_stacking_permonth_1_M_light.html"
  },
  {
    "id": "entities-mstr-stacking-permonth-1-q",
    "title": "BTC & Yield per Share — USD 1Q",
    "group": "BTC & Yield per Share",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_stacking_permonth_1_Q/mstr_stacking_permonth_1_Q_light.html"
  },
  {
    "id": "entities-demandflow-comparison-30",
    "title": "ETF Market Size Comparison",
    "group": "ETF Market Size Comparison",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/demandflow_comparison_30/demandflow_comparison_30_light.html"
  },
  {
    "id": "entities-mstr-valuation-0",
    "title": "Market Cap and Valuation",
    "group": "Market Cap and Valuation",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_valuation_0/mstr_valuation_0_light.html"
  },
  {
    "id": "entities-mstr-aviv-bands",
    "title": "Market Cap and Valuation — AVIV Valuation Model",
    "group": "Market Cap and Valuation",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_aviv_bands/mstr_aviv_bands_light.html"
  },
  {
    "id": "entities-mstr-valuation-1",
    "title": "Market Cap and Valuation — Dominance",
    "group": "Market Cap and Valuation",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_valuation_1/mstr_valuation_1_light.html"
  },
  {
    "id": "entities-mstr-msty",
    "title": "Preferred Stocks and Derivatives — MSTY",
    "group": "Preferred Stocks and Derivatives",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_msty/mstr_msty_light.html"
  },
  {
    "id": "entities-msty-strk-strf-yield-msty",
    "title": "Preferred Stocks and Derivatives — MSTY Yield",
    "group": "Preferred Stocks and Derivatives",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/msty_strk_strf_yield_msty/msty_strk_strf_yield_msty_light.html"
  },
  {
    "id": "entities-preferred-prices",
    "title": "Preferred Stocks and Derivatives — Pref Prices",
    "group": "Preferred Stocks and Derivatives",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/preferred_prices/preferred_prices_light.html"
  },
  {
    "id": "entities-preferred-yields",
    "title": "Preferred Stocks and Derivatives — Pref Yields",
    "group": "Preferred Stocks and Derivatives",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/preferred_yields/preferred_yields_light.html"
  },
  {
    "id": "entities-strkfd-summary-bars",
    "title": "Preferred Stocks and Derivatives — Summary",
    "group": "Preferred Stocks and Derivatives",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/strkfd_summary_bars/strkfd_summary_bars_light.html"
  },
  {
    "id": "entities-mstr-drawdown",
    "title": "Price Performance by Year — Drawdown",
    "group": "Price Performance by Year",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_drawdown/mstr_drawdown_light.html"
  },
  {
    "id": "entities-mstr-premium-drawdown",
    "title": "Price Performance by Year — Premium Drawdown",
    "group": "Price Performance by Year",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_premium_drawdown/mstr_premium_drawdown_light.html"
  },
  {
    "id": "entities-mstr-performance-byyear-btc",
    "title": "Price Performance by Year — vs BTC",
    "group": "Price Performance by Year",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_performance_byyear_btc/mstr_performance_byyear_btc_light.html"
  },
  {
    "id": "entities-mstr-performance-byyear-usd",
    "title": "Price Performance by Year — vs USD",
    "group": "Price Performance by Year",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_performance_byyear_usd/mstr_performance_byyear_usd_light.html"
  },
  {
    "id": "entities-mstr-mvrv",
    "title": "Price, Volume, and MVRV",
    "group": "Price, Volume, and MVRV",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_mvrv/mstr_mvrv_light.html"
  },
  {
    "id": "entities-mstr-mvrv-sth-vwap",
    "title": "Price, Volume, and MVRV — 155d VWAP",
    "group": "Price, Volume, and MVRV",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_mvrv_sth_vwap/mstr_mvrv_sth_vwap_light.html"
  },
  {
    "id": "entities-mstr-price-volume-1",
    "title": "Price, Volume, and MVRV — BTC",
    "group": "Price, Volume, and MVRV",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_price_volume_1/mstr_price_volume_1_light.html"
  },
  {
    "id": "entities-mstr-price-volume-0",
    "title": "Price, Volume, and MVRV — USD",
    "group": "Price, Volume, and MVRV",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_price_volume_0/mstr_price_volume_0_light.html"
  },
  {
    "id": "entities-mstr-vsbtc-sthmvrv",
    "title": "Price, Volume, and MVRV — vs BTC",
    "group": "Price, Volume, and MVRV",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_vsbtc_sthmvrv/mstr_vsbtc_sthmvrv_light.html"
  },
  {
    "id": "entities-mstr-derivative-volatility",
    "title": "Realised Volatility — Derivs",
    "group": "Realised Volatility",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_derivative_volatility/mstr_derivative_volatility_light.html"
  },
  {
    "id": "entities-mstr-realised-volatility",
    "title": "Realised Volatility — MSTR Vol",
    "group": "Realised Volatility",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_realised_volatility/mstr_realised_volatility_light.html"
  },
  {
    "id": "entities-mstr-realised-volatility-vsbtc",
    "title": "Realised Volatility — MSTR vs BTC",
    "group": "Realised Volatility",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/mstr_realised_volatility_vsbtc/mstr_realised_volatility_vsbtc_light.html"
  },
  {
    "id": "entities-btctc-balance-0",
    "title": "Treasury Company Balances — Balance [BTC]",
    "group": "Treasury Company Balances",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_balance_0/btctc_balance_0_light.html"
  },
  {
    "id": "entities-btctc-balance-1",
    "title": "Treasury Company Balances — Balance [USD]",
    "group": "Treasury Company Balances",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_balance_1/btctc_balance_1_light.html"
  },
  {
    "id": "entities-btctc-realisedcap-1",
    "title": "Treasury Company Balances — Cost Basis",
    "group": "Treasury Company Balances",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_realisedcap_1/btctc_realisedcap_1_light.html"
  },
  {
    "id": "entities-btctc-marketcap",
    "title": "Treasury Company Balances — MCap",
    "group": "Treasury Company Balances",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_marketcap/btctc_marketcap_light.html"
  },
  {
    "id": "entities-btctc-realisedcap-0",
    "title": "Treasury Company Balances — RCap",
    "group": "Treasury Company Balances",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_realisedcap_0/btctc_realisedcap_0_light.html"
  },
  {
    "id": "entities-btctc-stackingrates-m",
    "title": "Treasury Company Balances — Stacking 1M",
    "group": "Treasury Company Balances",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_stackingrates_m/btctc_stackingrates_m_light.html"
  },
  {
    "id": "entities-btctc-stackingrates-w",
    "title": "Treasury Company Balances — Stacking 1W",
    "group": "Treasury Company Balances",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_stackingrates_w/btctc_stackingrates_w_light.html"
  },
  {
    "id": "entities-btctc-mnav-bar",
    "title": "Treasury Company mNAV & Price",
    "group": "Treasury Company mNAV & Price",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_mnav_bar/btctc_mnav_bar_light.html"
  },
  {
    "id": "entities-btctc-daystocover-bar",
    "title": "Treasury Company mNAV & Price — D2C Bars",
    "group": "Treasury Company mNAV & Price",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_daystocover_bar/btctc_daystocover_bar_light.html"
  },
  {
    "id": "entities-btctc-daystocover",
    "title": "Treasury Company mNAV & Price — Days2Cover",
    "group": "Treasury Company mNAV & Price",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_daystocover/btctc_daystocover_light.html"
  },
  {
    "id": "entities-btctc-daystoreplace",
    "title": "Treasury Company mNAV & Price — Days2Replace",
    "group": "Treasury Company mNAV & Price",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_daystoreplace/btctc_daystoreplace_light.html"
  },
  {
    "id": "entities-btctc-drawdown",
    "title": "Treasury Company mNAV & Price — Drawdown",
    "group": "Treasury Company mNAV & Price",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_drawdown/btctc_drawdown_light.html"
  },
  {
    "id": "entities-btctc-mnav",
    "title": "Treasury Company mNAV & Price — mNAV Hist",
    "group": "Treasury Company mNAV & Price",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_mnav/btctc_mnav_light.html"
  },
  {
    "id": "entities-btctc-price",
    "title": "Treasury Company mNAV & Price — Prices",
    "group": "Treasury Company mNAV & Price",
    "category": "Entities & Treasuries",
    "module": "entities",
    "url": "https://charts.checkonchain.com/btconchain/entities/btctc_price/btctc_price_light.html"
  },
  {
    "id": "lifespan-binarycdd",
    "title": "Binary Coindays Destroyed — BCDD",
    "group": "Binary Coindays Destroyed",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/binarycdd/binarycdd_light.html"
  },
  {
    "id": "lifespan-binarycdd-zscorelth",
    "title": "Binary Coindays Destroyed — LTH",
    "group": "Binary Coindays Destroyed",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/binarycdd_zscorelth/binarycdd_zscorelth_light.html"
  },
  {
    "id": "lifespan-binarycdd-zscore",
    "title": "Binary Coindays Destroyed — Market",
    "group": "Binary Coindays Destroyed",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/binarycdd_zscore/binarycdd_zscore_light.html"
  },
  {
    "id": "lifespan-binarycdd-zscoresth",
    "title": "Binary Coindays Destroyed — STH",
    "group": "Binary Coindays Destroyed",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/binarycdd_zscoresth/binarycdd_zscoresth_light.html"
  },
  {
    "id": "lifespan-coinday-nvtrvtlth",
    "title": "Coinday NVT and RVT Ratio — LTH",
    "group": "Coinday NVT and RVT Ratio",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/coinday_nvtrvtlth/coinday_nvtrvtlth_light.html"
  },
  {
    "id": "lifespan-coinday-nvtrvt",
    "title": "Coinday NVT and RVT Ratio — Market",
    "group": "Coinday NVT and RVT Ratio",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/coinday_nvtrvt/coinday_nvtrvt_light.html"
  },
  {
    "id": "lifespan-coinday-nvtrvtsth",
    "title": "Coinday NVT and RVT Ratio — STH",
    "group": "Coinday NVT and RVT Ratio",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/coinday_nvtrvtsth/coinday_nvtrvtsth_light.html"
  },
  {
    "id": "lifespan-cdd-bycohort-0",
    "title": "Coindays Destroyed — by Cohort",
    "group": "Coindays Destroyed",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/cdd_bycohort_0/cdd_bycohort_0_light.html"
  },
  {
    "id": "lifespan-cdd",
    "title": "Coindays Destroyed — CDD",
    "group": "Coindays Destroyed",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/cdd/cdd_light.html"
  },
  {
    "id": "lifespan-cdd90-lthsth",
    "title": "Coindays Destroyed — CDD-90",
    "group": "Coindays Destroyed",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/cdd90_lthsth/cdd90_lthsth_light.html"
  },
  {
    "id": "lifespan-reserverisk",
    "title": "Reserve Risk",
    "group": "Reserve Risk",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/reserverisk/reserverisk_light.html"
  },
  {
    "id": "lifespan-vddmultiple",
    "title": "Value Days Destroyed Multiple",
    "group": "Value Days Destroyed Multiple",
    "category": "Lifespan & Dormancy",
    "module": "lifespan",
    "url": "https://charts.checkonchain.com/btconchain/lifespan/vddmultiple/vddmultiple_light.html"
  },
  {
    "id": "demand-inflowcomparison-2015-01-01",
    "title": "Estimating Demand and Multipler Effects — 2015",
    "group": "Estimating Demand and Multipler Effects",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/inflowcomparison_2015-01-01/inflowcomparison_2015-01-01_light.html"
  },
  {
    "id": "demand-inflowcomparison-2024-01-01",
    "title": "Estimating Demand and Multipler Effects — 2024",
    "group": "Estimating Demand and Multipler Effects",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/inflowcomparison_2024-01-01/inflowcomparison_2024-01-01_light.html"
  },
  {
    "id": "demand-inflowcomparison-2022-11-09",
    "title": "Estimating Demand and Multipler Effects — FTX",
    "group": "Estimating Demand and Multipler Effects",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/inflowcomparison_2022-11-09/inflowcomparison_2022-11-09_light.html"
  },
  {
    "id": "demand-inflowcomparison-2020-03-12",
    "title": "Estimating Demand and Multipler Effects — Mar-2020",
    "group": "Estimating Demand and Multipler Effects",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/inflowcomparison_2020-03-12/inflowcomparison_2020-03-12_light.html"
  },
  {
    "id": "demand-multipliereffect",
    "title": "Estimating Demand and Multipler Effects — Multiplier",
    "group": "Estimating Demand and Multipler Effects",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/multipliereffect/multipliereffect_light.html"
  },
  {
    "id": "demand-capitaltovaluationratio",
    "title": "Liquidity Capital Change Ratios — Model A",
    "group": "Liquidity Capital Change Ratios",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/capitaltovaluationratio/capitaltovaluationratio_light.html"
  },
  {
    "id": "demand-marketcapgainedperdollar",
    "title": "Liquidity Capital Change Ratios — Model B",
    "group": "Liquidity Capital Change Ratios",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/marketcapgainedperdollar/marketcapgainedperdollar_light.html"
  },
  {
    "id": "demand-rcapliquiditycycle",
    "title": "Liquidity Capital Change Ratios — Model C",
    "group": "Liquidity Capital Change Ratios",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/rcapliquiditycycle/rcapliquiditycycle_light.html"
  },
  {
    "id": "demand-sold-lthspent-2018-01-01",
    "title": "Spent Supply Binary Indicator — Sold 2018+",
    "group": "Spent Supply Binary Indicator",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/sold_lthspent_2018-01-01/sold_lthspent_2018-01-01_light.html"
  },
  {
    "id": "demand-sold-lthspent-2022-11-09",
    "title": "Spent Supply Binary Indicator — Sold 2022+",
    "group": "Spent Supply Binary Indicator",
    "category": "Liquidity & Demand",
    "module": "demand",
    "url": "https://charts.checkonchain.com/btconchain/demand/sold_lthspent_2022-11-09/sold_lthspent_2022-11-09_light.html"
  },
  {
    "id": "macro-usgovernmentdebt-btc",
    "title": "US Government Debt Priced in BTC",
    "group": "Chart",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/btconchain/macro/usgovernmentdebt_btc/usgovernmentdebt_btc_light.html"
  },
  {
    "id": "macro-usdebt-to-gdp",
    "title": "Global Liquidity and Money Supply — US Debt to GDP",
    "group": "Global Liquidity and Money Supply",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/usdebt_to_gdp/usdebt_to_gdp_light.html"
  },
  {
    "id": "macro-usgov-balancesheet",
    "title": "Global Liquidity and Money Supply — US Debt, Revenue, & Interest",
    "group": "Global Liquidity and Money Supply",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/usgov_balancesheet/usgov_balancesheet_light.html"
  },
  {
    "id": "macro-usliquidity-0",
    "title": "Global Liquidity and Money Supply — US Liquidity (Total)",
    "group": "Global Liquidity and Money Supply",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/usliquidity_0/usliquidity_0_light.html"
  },
  {
    "id": "macro-usliquidity-1-30",
    "title": "Global Liquidity and Money Supply — US Liquidity Change (30d)",
    "group": "Global Liquidity and Money Supply",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/usliquidity_1_30/usliquidity_1_30_light.html"
  },
  {
    "id": "macro-usliquidity-1-90",
    "title": "Global Liquidity and Money Supply — US Liquidity Change (90d)",
    "group": "Global Liquidity and Money Supply",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/usliquidity_1_90/usliquidity_1_90_light.html"
  },
  {
    "id": "macro-ustreasury-yields",
    "title": "US Economics — US Interest Rates",
    "group": "US Economics",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/ustreasury_yields/ustreasury_yields_light.html"
  },
  {
    "id": "macro-ustreasury-yields-inversion",
    "title": "US Economics — US Rate Inversion",
    "group": "US Economics",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/ustreasury_yields_inversion/ustreasury_yields_inversion_light.html"
  },
  {
    "id": "macro-ustreasury-yield-curve",
    "title": "US Economics — US Yield Curve",
    "group": "US Economics",
    "category": "Macro & Liquidity",
    "module": "macro",
    "url": "https://charts.checkonchain.com/macroeconomic/macro/ustreasury_yield_curve/ustreasury_yield_curve_light.html"
  },
  {
    "id": "mining-difficultyadjustment",
    "title": "Difficulty Adjustment",
    "group": "Chart",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/difficultyadjustment/difficultyadjustment_light.html"
  },
  {
    "id": "mining-difficultyperissuance",
    "title": "Difficulty per Issuance Model",
    "group": "Difficulty per Issuance Model",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/difficultyperissuance/difficultyperissuance_light.html"
  },
  {
    "id": "mining-difficultyregression",
    "title": "Difficulty Regression Model",
    "group": "Difficulty Regression Model",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/difficultyregression/difficultyregression_light.html"
  },
  {
    "id": "mining-hashprice",
    "title": "Hashprice",
    "group": "Hashprice",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/hashprice/hashprice_light.html"
  },
  {
    "id": "mining-hashrate-change",
    "title": "Hashrate Ribbons — 30d Change",
    "group": "Hashrate Ribbons",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/hashrate_change/hashrate_change_light.html"
  },
  {
    "id": "mining-hashribbons",
    "title": "Hashrate Ribbons — Hash Ribbons",
    "group": "Hashrate Ribbons",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/hashribbons/hashribbons_light.html"
  },
  {
    "id": "mining-miner-revenue",
    "title": "Miner Revenue From Fees",
    "group": "Miner Revenue From Fees",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/miner_revenue/miner_revenue_light.html"
  },
  {
    "id": "mining-miningpulse",
    "title": "Mining Pulse",
    "group": "Mining Pulse",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/miningpulse/miningpulse_light.html"
  },
  {
    "id": "mining-minerprofitabledays",
    "title": "Profitable Mining Days — Profitable Days",
    "group": "Profitable Mining Days",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/minerprofitabledays/minerprofitabledays_light.html"
  },
  {
    "id": "mining-revenuevscost",
    "title": "Profitable Mining Days — Revenue vs Cost",
    "group": "Profitable Mining Days",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/revenuevscost/revenuevscost_light.html"
  },
  {
    "id": "mining-puellmultiple",
    "title": "Puell Multiple",
    "group": "Puell Multiple",
    "category": "Mining",
    "module": "mining",
    "url": "https://charts.checkonchain.com/btconchain/mining/puellmultiple/puellmultiple_light.html"
  },
  {
    "id": "adoption-actaddress-momentum",
    "title": "Active Address Momentum",
    "group": "Active Address Momentum",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/actaddress_momentum/actaddress_momentum_light.html"
  },
  {
    "id": "adoption-addresscounts",
    "title": "Address Count by Cohort",
    "group": "Address Count by Cohort",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/addresscounts/addresscounts_light.html"
  },
  {
    "id": "adoption-exchinflow-momentum",
    "title": "Exchange Inflow Momentum",
    "group": "Chart",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/exchinflow_momentum/exchinflow_momentum_light.html"
  },
  {
    "id": "adoption-coinblockvaluedestroyed-momentum",
    "title": "Coinday Value Destroyed Momentum",
    "group": "Coinday Value Destroyed Momentum",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/coinblockvaluedestroyed_momentum/coinblockvaluedestroyed_momentum_light.html"
  },
  {
    "id": "adoption-feerevenue-zscore",
    "title": "Fee Revenue Ribbon",
    "group": "Fee Revenue Ribbon",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/feerevenue_zscore/feerevenue_zscore_light.html"
  },
  {
    "id": "adoption-inscriptions-size-0",
    "title": "Inscription Blockspace Demand — Absolute",
    "group": "Inscription Blockspace Demand",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_size_0/inscriptions_size_0_light.html"
  },
  {
    "id": "adoption-inscriptions-size-2",
    "title": "Inscription Blockspace Demand — Cumulative",
    "group": "Inscription Blockspace Demand",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_size_2/inscriptions_size_2_light.html"
  },
  {
    "id": "adoption-inscriptions-size-1",
    "title": "Inscription Blockspace Demand — Relative",
    "group": "Inscription Blockspace Demand",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_size_1/inscriptions_size_1_light.html"
  },
  {
    "id": "adoption-inscriptions-tx-0",
    "title": "Inscription Counts — Absolute",
    "group": "Inscription Counts",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_tx_0/inscriptions_tx_0_light.html"
  },
  {
    "id": "adoption-inscriptions-tx-2",
    "title": "Inscription Counts — Cumulative",
    "group": "Inscription Counts",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_tx_2/inscriptions_tx_2_light.html"
  },
  {
    "id": "adoption-inscriptions-vs-addresses",
    "title": "Inscription Counts — Impact On Addresses",
    "group": "Inscription Counts",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_vs_addresses/inscriptions_vs_addresses_light.html"
  },
  {
    "id": "adoption-inscriptions-tx-1",
    "title": "Inscription Counts — Relative",
    "group": "Inscription Counts",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_tx_1/inscriptions_tx_1_light.html"
  },
  {
    "id": "adoption-inscriptions-fee-0",
    "title": "Inscription Fees — Absolute",
    "group": "Inscription Fees",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_fee_0/inscriptions_fee_0_light.html"
  },
  {
    "id": "adoption-inscriptions-fee-2",
    "title": "Inscription Fees — Cumulative",
    "group": "Inscription Fees",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_fee_2/inscriptions_fee_2_light.html"
  },
  {
    "id": "adoption-inscriptions-fee-1",
    "title": "Inscription Fees — Relative",
    "group": "Inscription Fees",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/inscriptions_fee_1/inscriptions_fee_1_light.html"
  },
  {
    "id": "adoption-feestotal-btc",
    "title": "Miner Fee Revenue — BTC",
    "group": "Miner Fee Revenue",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/feestotal_btc/feestotal_btc_light.html"
  },
  {
    "id": "adoption-feestotal-usd",
    "title": "Miner Fee Revenue — USD",
    "group": "Miner Fee Revenue",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/feestotal_usd/feestotal_usd_light.html"
  },
  {
    "id": "adoption-txcount-momentum",
    "title": "Transaction Momentum",
    "group": "Transaction Momentum",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/txcount_momentum/txcount_momentum_light.html"
  },
  {
    "id": "adoption-transfervolume-momentum",
    "title": "Transfer Volume Momentum — BTC",
    "group": "Transfer Volume Momentum",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/transfervolume_momentum/transfervolume_momentum_light.html"
  },
  {
    "id": "adoption-transfervolume-momentum-usd",
    "title": "Transfer Volume Momentum — USD",
    "group": "Transfer Volume Momentum",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/transfervolume_momentum_usd/transfervolume_momentum_usd_light.html"
  },
  {
    "id": "adoption-transfer-volumes-btc",
    "title": "Transfer Volumes — BTC",
    "group": "Transfer Volumes",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/transfer_volumes_btc/transfer_volumes_btc_light.html"
  },
  {
    "id": "adoption-transfer-volumes-usd",
    "title": "Transfer Volumes — USD",
    "group": "Transfer Volumes",
    "category": "Network Adoption",
    "module": "adoption",
    "url": "https://charts.checkonchain.com/btconchain/adoption/transfer_volumes_usd/transfer_volumes_usd_light.html"
  },
  {
    "id": "pricing-pricing-magiclines",
    "title": "Bitcoin's Magic Lines",
    "group": "Bitcoin's Magic Lines",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_magiclines/pricing_magiclines_light.html"
  },
  {
    "id": "pricing-pricing-investortool",
    "title": "Bitcoin's Magic Lines — Investor Tool",
    "group": "Bitcoin's Magic Lines",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_investortool/pricing_investortool_light.html"
  },
  {
    "id": "pricing-pricing-picycleindicator",
    "title": "Bitcoin's Magic Lines — Pi Cycle Top",
    "group": "Bitcoin's Magic Lines",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_picycleindicator/pricing_picycleindicator_light.html"
  },
  {
    "id": "pricing-consecutivedays-mvrv",
    "title": "Consecutive Days Above Threshold — MVRV",
    "group": "Consecutive Days Above Threshold",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/consecutivedays_mvrv/consecutivedays_mvrv_light.html"
  },
  {
    "id": "pricing-consecutivedays-sopr",
    "title": "Consecutive Days Above Threshold — SOPR",
    "group": "Consecutive Days Above Threshold",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/consecutivedays_sopr/consecutivedays_sopr_light.html"
  },
  {
    "id": "pricing-consecutivedays-mvrv-sth",
    "title": "Consecutive Days Above Threshold — STH-MVRV",
    "group": "Consecutive Days Above Threshold",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/consecutivedays_mvrv_sth/consecutivedays_mvrv_sth_light.html"
  },
  {
    "id": "pricing-consecutivedays-sopr-sth",
    "title": "Consecutive Days Above Threshold — STH-SOPR",
    "group": "Consecutive Days Above Threshold",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/consecutivedays_sopr_sth/consecutivedays_sopr_sth_light.html"
  },
  {
    "id": "pricing-pricing-price-fibs-2019",
    "title": "Fibonacci Key Levels — 2019",
    "group": "Fibonacci Key Levels",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_price_fibs_2019/pricing_price_fibs_2019_light.html"
  },
  {
    "id": "pricing-pricing-price-fibs-2021-rally",
    "title": "Fibonacci Key Levels — 2021",
    "group": "Fibonacci Key Levels",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_price_fibs_2021_rally/pricing_price_fibs_2021_rally_light.html"
  },
  {
    "id": "pricing-pricing-price-fibs-2022-bear",
    "title": "Fibonacci Key Levels — 2022",
    "group": "Fibonacci Key Levels",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_price_fibs_2022_bear/pricing_price_fibs_2022_bear_light.html"
  },
  {
    "id": "pricing-pricing-price-fibs-2024-chop",
    "title": "Fibonacci Key Levels — 2024-Chop",
    "group": "Fibonacci Key Levels",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_price_fibs_2024_chop/pricing_price_fibs_2024_chop_light.html"
  },
  {
    "id": "pricing-pricing-price-fibs-2023-24",
    "title": "Fibonacci Key Levels — FTX",
    "group": "Fibonacci Key Levels",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_price_fibs_2023_24/pricing_price_fibs_2023_24_light.html"
  },
  {
    "id": "pricing-pricing-price-fibs-2021-22",
    "title": "Fibonacci Key Levels — Mar-20",
    "group": "Fibonacci Key Levels",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_price_fibs_2021_22/pricing_price_fibs_2021_22_light.html"
  },
  {
    "id": "pricing-pricing-price-fibs-today",
    "title": "Fibonacci Key Levels — Now",
    "group": "Fibonacci Key Levels",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_price_fibs_today/pricing_price_fibs_today_light.html"
  },
  {
    "id": "pricing-price-infadj-1",
    "title": "Inflation Adjusted Price — 2010",
    "group": "Inflation Adjusted Price",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/price_infadj_1/price_infadj_1_light.html"
  },
  {
    "id": "pricing-price-infadj-2",
    "title": "Inflation Adjusted Price — 2020",
    "group": "Inflation Adjusted Price",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/price_infadj_2/price_infadj_2_light.html"
  },
  {
    "id": "pricing-drawdown-infadj",
    "title": "Inflation Adjusted Price — Drawdown",
    "group": "Inflation Adjusted Price",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/drawdown_infadj/drawdown_infadj_light.html"
  },
  {
    "id": "pricing-price-infadj-0",
    "title": "Inflation Adjusted Price — Today",
    "group": "Inflation Adjusted Price",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/price_infadj_0/price_infadj_0_light.html"
  },
  {
    "id": "pricing-production-premium",
    "title": "Monetary Premium",
    "group": "Monetary Premium",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/production_premium/production_premium_light.html"
  },
  {
    "id": "pricing-pricing-nvtprice",
    "title": "NVT Price Model",
    "group": "NVT Price Model",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_nvtprice/pricing_nvtprice_light.html"
  },
  {
    "id": "pricing-btmmodels",
    "title": "Onchain Originals — Bear Floors",
    "group": "Onchain Originals",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/btmmodels/btmmodels_light.html"
  },
  {
    "id": "pricing-pricediscovery",
    "title": "Onchain Originals — Discovery",
    "group": "Onchain Originals",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricediscovery/pricediscovery_light.html"
  },
  {
    "id": "pricing-price-drawdown",
    "title": "Onchain Originals — Drawdown",
    "group": "Onchain Originals",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/price_drawdown/price_drawdown_light.html"
  },
  {
    "id": "pricing-pricing-costbasisoriginals",
    "title": "Onchain Originals — Key Cost Basis!",
    "group": "Onchain Originals",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_costbasisoriginals/pricing_costbasisoriginals_light.html"
  },
  {
    "id": "pricing-pricing-onchainoriginals",
    "title": "Onchain Originals — Originals!",
    "group": "Onchain Originals",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_onchainoriginals/pricing_onchainoriginals_light.html"
  },
  {
    "id": "pricing-price-log",
    "title": "Onchain Originals — Price",
    "group": "Onchain Originals",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/price_log/price_log_light.html"
  },
  {
    "id": "pricing-topmodels",
    "title": "Onchain Originals — Topping",
    "group": "Onchain Originals",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/topmodels/topmodels_light.html"
  },
  {
    "id": "pricing-pricing-powerlaw-porkopolis",
    "title": "Power Law Model",
    "group": "Power Law Model",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_powerlaw_porkopolis/pricing_powerlaw_porkopolis_light.html"
  },
  {
    "id": "pricing-quantiles-powerlaw",
    "title": "Power Law Model — Quantiles",
    "group": "Power Law Model",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/quantiles_powerlaw/quantiles_powerlaw_light.html"
  },
  {
    "id": "pricing-ism-pmi-bitcoin",
    "title": "Power Law Model — vs PMIs",
    "group": "Power Law Model",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/ism_pmi_bitcoin/ism_pmi_bitcoin_light.html"
  },
  {
    "id": "pricing-pricing-mvrv-bands",
    "title": "MVRV Pricing Bands",
    "group": "Realized Price and MVRV",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_mvrv_bands/pricing_mvrv_bands_light.html"
  },
  {
    "id": "pricing-quantiles-realizedprice",
    "title": "Realized Price and MVRV — Quantiles",
    "group": "Realized Price and MVRV",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/quantiles_realizedprice/quantiles_realizedprice_light.html"
  },
  {
    "id": "pricing-quantiles-realizedprice-sth",
    "title": "STH-MVRV and Cost Basis — Quantiles",
    "group": "STH-MVRV and Cost Basis",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/quantiles_realizedprice_sth/quantiles_realizedprice_sth_light.html"
  },
  {
    "id": "pricing-pricing-euphoriazone",
    "title": "The Euphoria Zone",
    "group": "The Euphoria Zone",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_euphoriazone/pricing_euphoriazone_light.html"
  },
  {
    "id": "pricing-topping-bands-aviv-730",
    "title": "The Euphoria Zone — AVIV",
    "group": "The Euphoria Zone",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/topping_bands_aviv_730/topping_bands_aviv_730_light.html"
  },
  {
    "id": "pricing-topping-bands-mayer-730",
    "title": "The Euphoria Zone — Mayer",
    "group": "The Euphoria Zone",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/topping_bands_mayer_730/topping_bands_mayer_730_light.html"
  },
  {
    "id": "pricing-topping-bands-mvrv-730",
    "title": "The Euphoria Zone — MVRV",
    "group": "The Euphoria Zone",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/topping_bands_mvrv_730/topping_bands_mvrv_730_light.html"
  },
  {
    "id": "pricing-topping-bands-mvrv-sth-730",
    "title": "The Euphoria Zone — STH-MVRV",
    "group": "The Euphoria Zone",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/topping_bands_mvrv_sth_730/topping_bands_mvrv_sth_730_light.html"
  },
  {
    "id": "pricing-quantiles-200dma",
    "title": "The Mayer Multiple — 200D Quantiles",
    "group": "The Mayer Multiple",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/quantiles_200dma/quantiles_200dma_light.html"
  },
  {
    "id": "pricing-quantiles-200wma",
    "title": "The Mayer Multiple — 200W Quantiles",
    "group": "The Mayer Multiple",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/quantiles_200wma/quantiles_200wma_light.html"
  },
  {
    "id": "pricing-histogram-mayermultiple",
    "title": "The Mayer Multiple — Hist",
    "group": "The Mayer Multiple",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/histogram_mayermultiple/histogram_mayermultiple_light.html"
  },
  {
    "id": "pricing-histogram-mvrv-zscore-bullbear-mayer",
    "title": "The Mayer Multiple — Histogram",
    "group": "The Mayer Multiple",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/histogram_mvrv_zscore_bullbear_Mayer/histogram_mvrv_zscore_bullbear_Mayer_light.html"
  },
  {
    "id": "pricing-pricing-mayermultiple",
    "title": "The Mayer Multiple — Metric",
    "group": "The Mayer Multiple",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_mayermultiple/pricing_mayermultiple_light.html"
  },
  {
    "id": "pricing-pricing-mayermultiple-zscore",
    "title": "The Mayer Multiple — Z-Score",
    "group": "The Mayer Multiple",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_mayermultiple_zscore/pricing_mayermultiple_zscore_light.html"
  },
  {
    "id": "pricing-pricing-realisedcap",
    "title": "The Realised Cap — RCap",
    "group": "The Realised Cap",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_realisedcap/pricing_realisedcap_light.html"
  },
  {
    "id": "pricing-quantiles-pricetruemean",
    "title": "True Market Mean and AVIV Ratio — Quantiles",
    "group": "True Market Mean and AVIV Ratio",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/quantiles_pricetruemean/quantiles_pricetruemean_light.html"
  },
  {
    "id": "pricing-pricing-yearlycostbasis",
    "title": "Yearly Cost Basis Models",
    "group": "Yearly Cost Basis Models",
    "category": "Pricing Models",
    "module": "pricing",
    "url": "https://charts.checkonchain.com/btconchain/pricing/pricing_yearlycostbasis/pricing_yearlycostbasis_light.html"
  },
  {
    "id": "unrealised-aviv-gradient-180",
    "title": "AVIV Gradient Oscillators — 180D",
    "group": "AVIV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/aviv_gradient_180/aviv_gradient_180_light.html"
  },
  {
    "id": "unrealised-aviv-gradient-30",
    "title": "AVIV Gradient Oscillators — 30D",
    "group": "AVIV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/aviv_gradient_30/aviv_gradient_30_light.html"
  },
  {
    "id": "unrealised-aviv-gradient-360",
    "title": "AVIV Gradient Oscillators — 360D",
    "group": "AVIV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/aviv_gradient_360/aviv_gradient_360_light.html"
  },
  {
    "id": "unrealised-aviv-gradient-90",
    "title": "AVIV Gradient Oscillators — 90D",
    "group": "AVIV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/aviv_gradient_90/aviv_gradient_90_light.html"
  },
  {
    "id": "unrealised-aviv-gradient-all",
    "title": "AVIV Gradient Oscillators — All",
    "group": "AVIV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/aviv_gradient_all/aviv_gradient_all_light.html"
  },
  {
    "id": "unrealised-histogram-mvrv",
    "title": "Histogram: MVRV by Cohort",
    "group": "Chart",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/histogram_mvrv/histogram_mvrv_light.html"
  },
  {
    "id": "unrealised-aviv-lth-zscore",
    "title": "Long-Term Holder Indicators — AVIV Z-Score",
    "group": "Long-Term Holder Indicators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/aviv_lth_zscore/aviv_lth_zscore_light.html"
  },
  {
    "id": "unrealised-mvrv-lth",
    "title": "Long-Term Holder Indicators — MVRV",
    "group": "Long-Term Holder Indicators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_lth/mvrv_lth_light.html"
  },
  {
    "id": "unrealised-mvrv-lth-zscore",
    "title": "Long-Term Holder Indicators — MVRV Z-Score",
    "group": "Long-Term Holder Indicators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_lth_zscore/mvrv_lth_zscore_light.html"
  },
  {
    "id": "unrealised-mvrv-gradient-180",
    "title": "MVRV Gradient Oscillators — 180D",
    "group": "MVRV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_gradient_180/mvrv_gradient_180_light.html"
  },
  {
    "id": "unrealised-mvrv-gradient-30",
    "title": "MVRV Gradient Oscillators — 30D",
    "group": "MVRV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_gradient_30/mvrv_gradient_30_light.html"
  },
  {
    "id": "unrealised-mvrv-gradient-360",
    "title": "MVRV Gradient Oscillators — 360D",
    "group": "MVRV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_gradient_360/mvrv_gradient_360_light.html"
  },
  {
    "id": "unrealised-mvrv-gradient-90",
    "title": "MVRV Gradient Oscillators — 90D",
    "group": "MVRV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_gradient_90/mvrv_gradient_90_light.html"
  },
  {
    "id": "unrealised-mvrv-gradient-all",
    "title": "MVRV Gradient Oscillators — All",
    "group": "MVRV Gradient Oscillators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_gradient_all/mvrv_gradient_all_light.html"
  },
  {
    "id": "unrealised-histogram-bullbear-mvrv-lth-zscore",
    "title": "MVRV Ratio — Hist-LTH",
    "group": "MVRV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/histogram_bullbear_mvrv_lth_zscore/histogram_bullbear_mvrv_lth_zscore_light.html"
  },
  {
    "id": "unrealised-histogram-bullbear-mvrv-sth-zscore",
    "title": "MVRV Ratio — Hist-STH",
    "group": "MVRV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/histogram_bullbear_mvrv_sth_zscore/histogram_bullbear_mvrv_sth_zscore_light.html"
  },
  {
    "id": "unrealised-histogram-bullbear-mvrv-zscore",
    "title": "MVRV Ratio — Histogram",
    "group": "MVRV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/histogram_bullbear_mvrv_zscore/histogram_bullbear_mvrv_zscore_light.html"
  },
  {
    "id": "unrealised-mvrv-all-zscore",
    "title": "MVRV Ratio — Market",
    "group": "MVRV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_all_zscore/mvrv_all_zscore_light.html"
  },
  {
    "id": "unrealised-sthmvrv-indicator",
    "title": "STH MVRV Indicator",
    "group": "MVRV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/sthmvrv_indicator/sthmvrv_indicator_light.html"
  },
  {
    "id": "unrealised-nupl",
    "title": "Net Unrealized Profit / Loss (NUPL)",
    "group": "NUPL by Cohort",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/nupl/nupl_light.html"
  },
  {
    "id": "unrealised-nupl-bycohort",
    "title": "NUPL by Cohort",
    "group": "NUPL by Cohort",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/nupl_bycohort/nupl_bycohort_light.html"
  },
  {
    "id": "unrealised-histogram-nupl",
    "title": "NUPL by Cohort — Histogram",
    "group": "NUPL by Cohort",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/histogram_nupl/histogram_nupl_light.html"
  },
  {
    "id": "unrealised-nupl-bycohort-zscore",
    "title": "NUPL by Cohort — Z-Score",
    "group": "NUPL by Cohort",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/nupl_bycohort_zscore/nupl_bycohort_zscore_light.html"
  },
  {
    "id": "unrealised-mvrv-momentum-lth",
    "title": "Profit/Loss Momentum Signals — MVRV-LTH",
    "group": "Profit/Loss Momentum Signals",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_momentum_lth/mvrv_momentum_lth_light.html"
  },
  {
    "id": "unrealised-mvrv-momentum",
    "title": "Profit/Loss Momentum Signals — MVRV-Market",
    "group": "Profit/Loss Momentum Signals",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_momentum/mvrv_momentum_light.html"
  },
  {
    "id": "unrealised-mvrv-momentum-sth",
    "title": "Profit/Loss Momentum Signals — MVRV-STH",
    "group": "Profit/Loss Momentum Signals",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_momentum_sth/mvrv_momentum_sth_light.html"
  },
  {
    "id": "unrealised-seller-exhaustion-constant-supply",
    "title": "Seller Exhaustion Constant",
    "group": "Seller Exhaustion Constant",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/seller_exhaustion_constant_supply/seller_exhaustion_constant_supply_light.html"
  },
  {
    "id": "unrealised-sthmvrv-bollingerbands",
    "title": "Short-Term Holder Indicators — Bollinger",
    "group": "Short-Term Holder Indicators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/sthmvrv_bollingerbands/sthmvrv_bollingerbands_light.html"
  },
  {
    "id": "unrealised-sthsoprmvrv-indicator",
    "title": "Short-Term Holder Indicators — The STH Indicator",
    "group": "Short-Term Holder Indicators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/sthsoprmvrv_indicator/sthsoprmvrv_indicator_light.html"
  },
  {
    "id": "unrealised-sthcostbasis-delta",
    "title": "STH Cost Basis Delta",
    "group": "Short-Term Holder Indicators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/sthcostbasis_delta/sthcostbasis_delta_light.html"
  },
  {
    "id": "unrealised-supply-profitloss-ratio-sth",
    "title": "STH Supply Profit / Loss Ratio",
    "group": "Short-Term Holder Indicators",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/supply_profitloss_ratio_sth/supply_profitloss_ratio_sth_light.html"
  },
  {
    "id": "unrealised-mvrv-sth",
    "title": "STH-MVRV and Cost Basis — Metric",
    "group": "STH-MVRV and Cost Basis",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_sth/mvrv_sth_light.html"
  },
  {
    "id": "unrealised-mvrv-sth-zscore",
    "title": "STH-MVRV and Cost Basis — Z-Score",
    "group": "STH-MVRV and Cost Basis",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_sth_zscore/mvrv_sth_zscore_light.html"
  },
  {
    "id": "unrealised-pctsupplyinprofit-all",
    "title": "Percent Supply in Profit",
    "group": "Supply in Profit and Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/pctsupplyinprofit_all/pctsupplyinprofit_all_light.html"
  },
  {
    "id": "unrealised-pctsupplyinprofit-lth",
    "title": "Supply in Profit and Loss — LTH",
    "group": "Supply in Profit and Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/pctsupplyinprofit_lth/pctsupplyinprofit_lth_light.html"
  },
  {
    "id": "unrealised-pctsupplyinprofit-sth",
    "title": "Supply in Profit and Loss — STH",
    "group": "Supply in Profit and Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/pctsupplyinprofit_sth/pctsupplyinprofit_sth_light.html"
  },
  {
    "id": "unrealised-mvrv-all",
    "title": "The Realised Cap — MVRV",
    "group": "The Realised Cap",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_all/mvrv_all_light.html"
  },
  {
    "id": "unrealised-topheavy-drawdowns-bull-pctsupplyinprofit",
    "title": "Tracking Top Heavy Markets — Drawdowns",
    "group": "Tracking Top Heavy Markets",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/topheavy_drawdowns_bull_pctsupplyinprofit/topheavy_drawdowns_bull_pctsupplyinprofit_light.html"
  },
  {
    "id": "unrealised-topheavy-supplyinloss-lth",
    "title": "Tracking Top Heavy Markets — LTH in Loss",
    "group": "Tracking Top Heavy Markets",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/topheavy_supplyinloss_lth/topheavy_supplyinloss_lth_light.html"
  },
  {
    "id": "unrealised-topheavy-supplyinloss-sth",
    "title": "Tracking Top Heavy Markets — STH in Loss",
    "group": "Tracking Top Heavy Markets",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/topheavy_supplyinloss_sth/topheavy_supplyinloss_sth_light.html"
  },
  {
    "id": "unrealised-topheavy-unrealisedloss-lth",
    "title": "Tracking Top Heavy Markets — URL LTH",
    "group": "Tracking Top Heavy Markets",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/topheavy_unrealisedloss_lth/topheavy_unrealisedloss_lth_light.html"
  },
  {
    "id": "unrealised-topheavy-unrealisedloss",
    "title": "Tracking Top Heavy Markets — URL Market",
    "group": "Tracking Top Heavy Markets",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/topheavy_unrealisedloss/topheavy_unrealisedloss_light.html"
  },
  {
    "id": "unrealised-topheavy-unrealisedloss-sth",
    "title": "Tracking Top Heavy Markets — URL STH",
    "group": "Tracking Top Heavy Markets",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/topheavy_unrealisedloss_sth/topheavy_unrealisedloss_sth_light.html"
  },
  {
    "id": "unrealised-histogram-mvrv-bullbear-aviv",
    "title": "True Market Mean and AVIV Ratio — Hist",
    "group": "True Market Mean and AVIV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/histogram_mvrv_bullbear_aviv/histogram_mvrv_bullbear_aviv_light.html"
  },
  {
    "id": "unrealised-histogram-bullbear-aviv-zscore",
    "title": "True Market Mean and AVIV Ratio — Hist Z",
    "group": "True Market Mean and AVIV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/histogram_bullbear_aviv_zscore/histogram_bullbear_aviv_zscore_light.html"
  },
  {
    "id": "unrealised-mvrv-aviv-1",
    "title": "True Market Mean and AVIV Ratio — Metric",
    "group": "True Market Mean and AVIV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_aviv_1/mvrv_aviv_1_light.html"
  },
  {
    "id": "unrealised-mvrv-aviv-zscore",
    "title": "True Market Mean and AVIV Ratio — Z-Score",
    "group": "True Market Mean and AVIV Ratio",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/mvrv_aviv_zscore/mvrv_aviv_zscore_light.html"
  },
  {
    "id": "unrealised-pctunrealisedprofit-lth",
    "title": "Unrealised Profit/Loss — % LTH",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/pctunrealisedprofit_lth/pctunrealisedprofit_lth_light.html"
  },
  {
    "id": "unrealised-pctunrealisedprofit-all",
    "title": "Unrealised Profit/Loss — % Market",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/pctunrealisedprofit_all/pctunrealisedprofit_all_light.html"
  },
  {
    "id": "unrealised-pctunrealisedprofit-sth",
    "title": "Unrealised Profit/Loss — % STH",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/pctunrealisedprofit_sth/pctunrealisedprofit_sth_light.html"
  },
  {
    "id": "unrealised-unrealised-profitloss-0",
    "title": "Unrealised Profit/Loss — Absolute",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/unrealised_profitloss_0/unrealised_profitloss_0_light.html"
  },
  {
    "id": "unrealised-unrealised-profitloss-ratio-lth",
    "title": "Unrealised Profit/Loss — LTH",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/unrealised_profitloss_ratio_lth/unrealised_profitloss_ratio_lth_light.html"
  },
  {
    "id": "unrealised-unrealised-profitloss-ratio-all",
    "title": "Unrealised Profit/Loss — Market",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/unrealised_profitloss_ratio_all/unrealised_profitloss_ratio_all_light.html"
  },
  {
    "id": "unrealised-unrealised-profitloss-1",
    "title": "Unrealised Profit/Loss — Relative",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/unrealised_profitloss_1/unrealised_profitloss_1_light.html"
  },
  {
    "id": "unrealised-unrealised-profitloss-ratio-sth",
    "title": "Unrealised Profit/Loss — STH",
    "group": "Unrealised Profit/Loss",
    "category": "Profit & Loss",
    "module": "unrealised",
    "url": "https://charts.checkonchain.com/btconchain/unrealised/unrealised_profitloss_ratio_sth/unrealised_profitloss_ratio_sth_light.html"
  },
  {
    "id": "realised-histogram-sopr",
    "title": "Histogram: SOPR",
    "group": "Chart",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/histogram_sopr/histogram_sopr_light.html"
  },
  {
    "id": "realised-netrealisedpnl-",
    "title": "Net Realized Profit/Ratio",
    "group": "Chart",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/netrealisedpnl_/netrealisedpnl__light.html"
  },
  {
    "id": "realised-sopr-fundingrate",
    "title": "Funding Rates — FR vs SOPR",
    "group": "Funding Rates",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sopr_fundingrate/sopr_fundingrate_light.html"
  },
  {
    "id": "realised-netrealisedpnl-btc",
    "title": "Net Realised Profit/Loss — BTC",
    "group": "Net Realised Profit/Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/netrealisedpnl_btc/netrealisedpnl_btc_light.html"
  },
  {
    "id": "realised-netrealisedpnl",
    "title": "Net Realised Profit/Loss — Relative",
    "group": "Net Realised Profit/Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/netrealisedpnl/netrealisedpnl_light.html"
  },
  {
    "id": "realised-netrealisedpnl-usd",
    "title": "Net Realised Profit/Loss — USD",
    "group": "Net Realised Profit/Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/netrealisedpnl_usd/netrealisedpnl_usd_light.html"
  },
  {
    "id": "realised-sellsideriskratio-all-impliedvol",
    "title": "Options Metrics — Sell-side Risk vs Implied Vol",
    "group": "Options Metrics",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sellsideriskratio_all_impliedvol/sellsideriskratio_all_impliedvol_light.html"
  },
  {
    "id": "realised-realisedpnl-ratio-lth",
    "title": "P/L Ratio — LTH",
    "group": "P/L Ratio",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_ratio_lth/realisedpnl_ratio_lth_light.html"
  },
  {
    "id": "realised-realisedpnl-ratio-all",
    "title": "P/L Ratio — Market",
    "group": "P/L Ratio",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_ratio_all/realisedpnl_ratio_all_light.html"
  },
  {
    "id": "realised-realisedpnl-ratio-sth",
    "title": "P/L Ratio — STH",
    "group": "P/L Ratio",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_ratio_sth/realisedpnl_ratio_sth_light.html"
  },
  {
    "id": "realised-signal-realisedpnl-momentum-all",
    "title": "Profit/Loss Momentum Signals — Market Signal",
    "group": "Profit/Loss Momentum Signals",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/signal_realisedpnl_momentum_all/signal_realisedpnl_momentum_all_light.html"
  },
  {
    "id": "realised-signal-realisedpnl-momentum-lth",
    "title": "Profit/Loss Momentum Signals — Sig-LTH",
    "group": "Profit/Loss Momentum Signals",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/signal_realisedpnl_momentum_lth/signal_realisedpnl_momentum_lth_light.html"
  },
  {
    "id": "realised-signal-realisedpnl-momentum-sth",
    "title": "Profit/Loss Momentum Signals — Sig-STH",
    "group": "Profit/Loss Momentum Signals",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/signal_realisedpnl_momentum_sth/signal_realisedpnl_momentum_sth_light.html"
  },
  {
    "id": "realised-realisedpnl-bycohort-0",
    "title": "Realised Profit and Loss",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_bycohort_0/realisedpnl_bycohort_0_light.html"
  },
  {
    "id": "realised-realisedpnl-bycohort-1",
    "title": "Realised Profit and Loss · realisedpnl bycohort 1",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_bycohort_1/realisedpnl_bycohort_1_light.html"
  },
  {
    "id": "realised-realisedpnl-2",
    "title": "Realised Profit and Loss — Both",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_2/realisedpnl_2_light.html"
  },
  {
    "id": "realised-realisedpnl-1",
    "title": "Realised Profit and Loss — BTC",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_1/realisedpnl_1_light.html"
  },
  {
    "id": "realised-realisedpnl-bycohort-2",
    "title": "Realised Profit and Loss — Cohort",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_bycohort_2/realisedpnl_bycohort_2_light.html"
  },
  {
    "id": "realised-realisedpnl-bycohort-bands-lth",
    "title": "Realised Profit and Loss — LTH",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_bycohort_bands_lth/realisedpnl_bycohort_bands_lth_light.html"
  },
  {
    "id": "realised-realisedpnl-bycohort-bands",
    "title": "Realised Profit and Loss — Market",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_bycohort_bands/realisedpnl_bycohort_bands_light.html"
  },
  {
    "id": "realised-realisedpnl-bycohort-bands-sth",
    "title": "Realised Profit and Loss — STH",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_bycohort_bands_sth/realisedpnl_bycohort_bands_sth_light.html"
  },
  {
    "id": "realised-realisedpnl-0",
    "title": "Realised Profit and Loss — USD",
    "group": "Realised Profit and Loss",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/realisedpnl_0/realisedpnl_0_light.html"
  },
  {
    "id": "realised-sellsideriskratio-lth",
    "title": "Sell-side Risk Ratio — LTH",
    "group": "Sell-side Risk Ratio",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sellsideriskratio_lth/sellsideriskratio_lth_light.html"
  },
  {
    "id": "realised-sellsideriskratio-all",
    "title": "Sell-side Risk Ratio — Market",
    "group": "Sell-side Risk Ratio",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sellsideriskratio_all/sellsideriskratio_all_light.html"
  },
  {
    "id": "realised-sellsideriskratio-sth",
    "title": "Sell-side Risk Ratio — STH",
    "group": "Sell-side Risk Ratio",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sellsideriskratio_sth/sellsideriskratio_sth_light.html"
  },
  {
    "id": "realised-sopr-zscore",
    "title": "SOPR Z-Score",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sopr_zscore/sopr_zscore_light.html"
  },
  {
    "id": "realised-sopr",
    "title": "Spent Output Profit Ratio (SOPR)",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sopr/sopr_light.html"
  },
  {
    "id": "realised-histogram-sopr-bullbear-sopr-z",
    "title": "Spent Output Profit Ratio (SOPR) — Histogram",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/histogram_sopr_bullbear_sopr_z/histogram_sopr_bullbear_sopr_z_light.html"
  },
  {
    "id": "realised-histogram-sopr-bullbear-sopr-lth-z",
    "title": "Spent Output Profit Ratio (SOPR) — LTH-Hist",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/histogram_sopr_bullbear_sopr_lth_z/histogram_sopr_bullbear_sopr_lth_z_light.html"
  },
  {
    "id": "realised-lthsopr-indicator",
    "title": "Spent Output Profit Ratio (SOPR) — LTH-SOPR",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/lthsopr_indicator/lthsopr_indicator_light.html"
  },
  {
    "id": "realised-histogram-sopr-bullbear-sopr-sth-z",
    "title": "Spent Output Profit Ratio (SOPR) — STH-Hist",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/histogram_sopr_bullbear_sopr_sth_z/histogram_sopr_bullbear_sopr_sth_z_light.html"
  },
  {
    "id": "realised-sthsopr-indicator",
    "title": "Spent Output Profit Ratio (SOPR) — STH-SOPR",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sthsopr_indicator/sthsopr_indicator_light.html"
  },
  {
    "id": "realised-sopr-sth-zscore",
    "title": "Spent Output Profit Ratio (SOPR) — Z-Score",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sopr_sth_zscore/sopr_sth_zscore_light.html"
  },
  {
    "id": "realised-sopr-lth-zscore",
    "title": "Spent Output Profit Ratio (SOPR) — Z-Score · sopr lth zscore",
    "group": "Spent Output Profit Ratio (SOPR)",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/sopr_lth_zscore/sopr_lth_zscore_light.html"
  },
  {
    "id": "realised-rcapnetposchange",
    "title": "The Realised Cap — 30d Change",
    "group": "The Realised Cap",
    "category": "Realized Behavior",
    "module": "realised",
    "url": "https://charts.checkonchain.com/btconchain/realised/rcapnetposchange/rcapnetposchange_light.html"
  },
  {
    "id": "confluence-confluence-onchainactivity",
    "title": "Onchain Activity Strength",
    "group": "Chart",
    "category": "Signal Confluence",
    "module": "confluence",
    "url": "https://charts.checkonchain.com/btconchain/confluence/confluence_onchainactivity/confluence_onchainactivity_light.html"
  },
  {
    "id": "confluence-confluence-cycleextremeoscillators-0",
    "title": "Cycle Tops and Bottoms — Oscillators",
    "group": "Cycle Tops and Bottoms",
    "category": "Signal Confluence",
    "module": "confluence",
    "url": "https://charts.checkonchain.com/btconchain/confluence/confluence_cycleextremeoscillators_0/confluence_cycleextremeoscillators_0_light.html"
  },
  {
    "id": "confluence-cycleextreme-v2-0",
    "title": "Cycle Tops and Bottoms — Oscillators V2",
    "group": "Cycle Tops and Bottoms",
    "category": "Signal Confluence",
    "module": "confluence",
    "url": "https://charts.checkonchain.com/btconchain/confluence/cycleextreme_v2_0/cycleextreme_v2_0_light.html"
  },
  {
    "id": "confluence-confluence-cycleextremeoscillators-1",
    "title": "Cycle Tops and Bottoms — Signal",
    "group": "Cycle Tops and Bottoms",
    "category": "Signal Confluence",
    "module": "confluence",
    "url": "https://charts.checkonchain.com/btconchain/confluence/confluence_cycleextremeoscillators_1/confluence_cycleextremeoscillators_1_light.html"
  },
  {
    "id": "confluence-cycleextreme-v2-1",
    "title": "Cycle Tops and Bottoms — Signal V2",
    "group": "Cycle Tops and Bottoms",
    "category": "Signal Confluence",
    "module": "confluence",
    "url": "https://charts.checkonchain.com/btconchain/confluence/cycleextreme_v2_1/cycleextreme_v2_1_light.html"
  },
  {
    "id": "etfs-aggregate-volume",
    "title": "Aggregate Market Volume — Agg Volume",
    "group": "Aggregate Market Volume",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/aggregate_volume/aggregate_volume_light.html"
  },
  {
    "id": "etfs-aggregate-volume-stacked",
    "title": "Aggregate Market Volume — Stacked",
    "group": "Aggregate Market Volume",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/aggregate_volume_stacked/aggregate_volume_stacked_light.html"
  },
  {
    "id": "etfs-etf-pricevolume",
    "title": "ETF Price and Volume [USD]",
    "group": "Chart",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_pricevolume/etf_pricevolume_light.html"
  },
  {
    "id": "etfs-monochrome",
    "title": "ETF AUM Balances — 🇦🇺Monochrome IBTC",
    "group": "ETF AUM Balances",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/monochrome/monochrome_light.html"
  },
  {
    "id": "etfs-etf-balance-0",
    "title": "ETF AUM Balances — BTC",
    "group": "ETF AUM Balances",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_balance_0/etf_balance_0_light.html"
  },
  {
    "id": "etfs-etf-balance-2",
    "title": "ETF AUM Balances — Dominance",
    "group": "ETF AUM Balances",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_balance_2/etf_balance_2_light.html"
  },
  {
    "id": "etfs-etf-balance-1",
    "title": "ETF AUM Balances — USD",
    "group": "ETF AUM Balances",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_balance_1/etf_balance_1_light.html"
  },
  {
    "id": "etfs-etf-flows-0",
    "title": "ETF Inflow/Outflow — 1d BTC",
    "group": "ETF Inflow/Outflow",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_flows_0/etf_flows_0_light.html"
  },
  {
    "id": "etfs-etf-flows-profitloss-1-1d",
    "title": "ETF Inflow/Outflow — 1d PnL",
    "group": "ETF Inflow/Outflow",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_flows_profitloss_1_1d/etf_flows_profitloss_1_1d_light.html"
  },
  {
    "id": "etfs-etf-flows-1",
    "title": "ETF Inflow/Outflow — 1d USD",
    "group": "ETF Inflow/Outflow",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_flows_1/etf_flows_1_light.html"
  },
  {
    "id": "etfs-etf-flows-0-1w",
    "title": "ETF Inflow/Outflow — 1w BTC",
    "group": "ETF Inflow/Outflow",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_flows_0_1w/etf_flows_0_1w_light.html"
  },
  {
    "id": "etfs-etf-flows-profitloss-1-1w",
    "title": "ETF Inflow/Outflow — 1w PnL",
    "group": "ETF Inflow/Outflow",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_flows_profitloss_1_1w/etf_flows_profitloss_1_1w_light.html"
  },
  {
    "id": "etfs-etf-flows-1-1w",
    "title": "ETF Inflow/Outflow — 1w USD",
    "group": "ETF Inflow/Outflow",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_flows_1_1w/etf_flows_1_1w_light.html"
  },
  {
    "id": "etfs-etf-cumflows",
    "title": "ETF Inflow/Outflow — Cumulative",
    "group": "ETF Inflow/Outflow",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_cumflows/etf_cumflows_light.html"
  },
  {
    "id": "etfs-etf-mvrv",
    "title": "ETF Price, Volume, MVRV",
    "group": "ETF Price, Volume, MVRV",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_mvrv/etf_mvrv_light.html"
  },
  {
    "id": "etfs-etf-volume",
    "title": "ETF Price, Volume, MVRV — 1d Volume",
    "group": "ETF Price, Volume, MVRV",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_volume/etf_volume_light.html"
  },
  {
    "id": "etfs-etf-volume-1w",
    "title": "ETF Price, Volume, MVRV — 1w Volume",
    "group": "ETF Price, Volume, MVRV",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/etf_volume_1w/etf_volume_1w_light.html"
  },
  {
    "id": "etfs-scatter-etf-flows-vsprice",
    "title": "ETF Weekly Flows vs Price Performance",
    "group": "ETF Weekly Flows vs Price Performance",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/scatter_etf_flows_vsprice/scatter_etf_flows_vsprice_light.html"
  },
  {
    "id": "etfs-ibit-balance-vs-options",
    "title": "IBIT Options Analysis — AUM vs Options OI",
    "group": "IBIT Options Analysis",
    "category": "Spot ETFs",
    "module": "etfs",
    "url": "https://charts.checkonchain.com/btconchain/etfs/ibit_balance_vs_options/ibit_balance_vs_options_light.html"
  },
  {
    "id": "stablecoins-stablecoin-dominance-supply-0",
    "title": "Aggregate Supply — Absolute",
    "group": "Aggregate Supply",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoin_dominance_supply_0/stablecoin_dominance_supply_0_light.html"
  },
  {
    "id": "stablecoins-stablecoin-dominance-supply-1",
    "title": "Aggregate Supply — Relative",
    "group": "Aggregate Supply",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoin_dominance_supply_1/stablecoin_dominance_supply_1_light.html"
  },
  {
    "id": "stablecoins-stablecoin-netposchange-30",
    "title": "Net Position Change — Stablecoins",
    "group": "Net Position Change",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoin_netposchange_30/stablecoin_netposchange_30_light.html"
  },
  {
    "id": "stablecoins-stablecoins-ssr-oscillator",
    "title": "Stablecoin Supply Ratio — Oscillator",
    "group": "Stablecoin Supply Ratio",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoins_ssr_oscillator/stablecoins_ssr_oscillator_light.html"
  },
  {
    "id": "stablecoins-stablecoins-ssr-channel",
    "title": "Stablecoin Supply Ratio — RSI Channel",
    "group": "Stablecoin Supply Ratio",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoins_ssr_channel/stablecoins_ssr_channel_light.html"
  },
  {
    "id": "stablecoins-stablecoins-ssr",
    "title": "Stablecoin Supply Ratio — SSR",
    "group": "Stablecoin Supply Ratio",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoins_ssr/stablecoins_ssr_light.html"
  },
  {
    "id": "stablecoins-stablecoin-dominance-txcnt-0",
    "title": "Transaction Dominance — Absolute",
    "group": "Transaction Dominance",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoin_dominance_txcnt_0/stablecoin_dominance_txcnt_0_light.html"
  },
  {
    "id": "stablecoins-stablecoin-dominance-txcnt-1",
    "title": "Transaction Dominance — Relative",
    "group": "Transaction Dominance",
    "category": "Stablecoins",
    "module": "stablecoins",
    "url": "https://charts.checkonchain.com/btconchain/stablecoins/stablecoin_dominance_txcnt_1/stablecoin_dominance_txcnt_1_light.html"
  },
  {
    "id": "supply-distribution-absorptionrate-30",
    "title": "Absorption Rates (30-day)",
    "group": "Chart",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_absorptionrate_30/distribution_absorptionrate_30_light.html"
  },
  {
    "id": "supply-distribution-absorptionrate-365",
    "title": "Absorption Rates (365-day)",
    "group": "Chart",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_absorptionrate_365/distribution_absorptionrate_365_light.html"
  },
  {
    "id": "supply-breakdown-age-1",
    "title": "Supply Breakdown",
    "group": "Chart",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/breakdown_age_1/breakdown_age_1_light.html"
  },
  {
    "id": "supply-distribution-netposchange-30",
    "title": "Wallet Net Position Change (30-day)",
    "group": "Chart",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_netposchange_30/distribution_netposchange_30_light.html"
  },
  {
    "id": "supply-distribution-netposchange-365",
    "title": "Wallet Net Position Change (365-day)",
    "group": "Chart",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_netposchange_365/distribution_netposchange_365_light.html"
  },
  {
    "id": "supply-circulating",
    "title": "Circulating Supply — Circ Supply",
    "group": "Circulating Supply",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/circulating/circulating_light.html"
  },
  {
    "id": "supply-circulating-volume",
    "title": "Circulating Supply — Vs Volume",
    "group": "Circulating Supply",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/circulating_volume/circulating_volume_light.html"
  },
  {
    "id": "supply-circulating-issuance",
    "title": "Issuance",
    "group": "Issuance",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/circulating_issuance/circulating_issuance_light.html"
  },
  {
    "id": "supply-breakdown-lthsth-0",
    "title": "Long/Short-Term Holder Supply",
    "group": "Long/Short-Term Holder Supply",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/breakdown_lthsth_0/breakdown_lthsth_0_light.html"
  },
  {
    "id": "supply-lthnetposchange-1",
    "title": "Long/Short-Term Holder Supply — 30d [%]",
    "group": "Long/Short-Term Holder Supply",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/lthnetposchange_1/lthnetposchange_1_light.html"
  },
  {
    "id": "supply-lthnetposchange-0",
    "title": "Long/Short-Term Holder Supply — 30d [BTC]",
    "group": "Long/Short-Term Holder Supply",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/lthnetposchange_0/lthnetposchange_0_light.html"
  },
  {
    "id": "supply-breakdown-lthsth-1",
    "title": "Long/Short-Term Holder Supply — Relative",
    "group": "Long/Short-Term Holder Supply",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/breakdown_lthsth_1/breakdown_lthsth_1_light.html"
  },
  {
    "id": "supply-breakdown-lthsth-pnl-0",
    "title": "LTH and STH Supply in Profit/Loss — Absolute",
    "group": "LTH and STH Supply in Profit/Loss",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/breakdown_lthsth_pnl_0/breakdown_lthsth_pnl_0_light.html"
  },
  {
    "id": "supply-breakdown-lthsth-pnl-1",
    "title": "LTH and STH Supply in Profit/Loss — Relative",
    "group": "LTH and STH Supply in Profit/Loss",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/breakdown_lthsth_pnl_1/breakdown_lthsth_pnl_1_light.html"
  },
  {
    "id": "supply-revived-supply-2-loss",
    "title": "Realised Profit and Loss — Loss by Age",
    "group": "Realised Profit and Loss",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_2_loss/revived_supply_2_loss_light.html"
  },
  {
    "id": "supply-revived-supply-2-profit",
    "title": "Realised Profit and Loss — Profit by Age",
    "group": "Realised Profit and Loss",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_2_profit/revived_supply_2_profit_light.html"
  },
  {
    "id": "supply-revived-supply-year-2-loss",
    "title": "Realised Value by Year — Loss",
    "group": "Realised Value by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_year_2_loss/revived_supply_year_2_loss_light.html"
  },
  {
    "id": "supply-revived-supply-year-2-costvalue",
    "title": "Realised Value by Year — Net Realised [USD]",
    "group": "Realised Value by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_year_2_costvalue/revived_supply_year_2_costvalue_light.html"
  },
  {
    "id": "supply-revived-supply-year-2-profit",
    "title": "Realised Value by Year — Profit",
    "group": "Realised Value by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_year_2_profit/revived_supply_year_2_profit_light.html"
  },
  {
    "id": "supply-revived-supply-year-2-realized",
    "title": "Realised Value by Year — Realised [USD]",
    "group": "Realised Value by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_year_2_realized/revived_supply_year_2_realized_light.html"
  },
  {
    "id": "supply-revived-supply-0-supply",
    "title": "Revived Supply 6m+",
    "group": "Revived Supply 6m+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_0_supply/revived_supply_0_supply_light.html"
  },
  {
    "id": "supply-revived-supply-2-supply",
    "title": "Revived Supply 6m+ — Absolute",
    "group": "Revived Supply 6m+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_2_supply/revived_supply_2_supply_light.html"
  },
  {
    "id": "supply-revived-supply-1-supply",
    "title": "Revived Supply 6m+ — Age Dominance",
    "group": "Revived Supply 6m+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_1_supply/revived_supply_1_supply_light.html"
  },
  {
    "id": "supply-revived-supply-0-costvalue",
    "title": "Revived Supply 6m+ — Net PnL",
    "group": "Revived Supply 6m+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_0_costvalue/revived_supply_0_costvalue_light.html"
  },
  {
    "id": "supply-revived-supply-0-realized",
    "title": "Revived Supply 6m+ — Realised",
    "group": "Revived Supply 6m+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_0_realized/revived_supply_0_realized_light.html"
  },
  {
    "id": "supply-revived-supply-age-byyear-0",
    "title": "Revived Supply 6m+ — Year BTC",
    "group": "Revived Supply 6m+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_age_byyear_0/revived_supply_age_byyear_0_light.html"
  },
  {
    "id": "supply-revived-supply-age-byyear-1",
    "title": "Revived Supply 6m+ — Year USD",
    "group": "Revived Supply 6m+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_age_byyear_1/revived_supply_age_byyear_1_light.html"
  },
  {
    "id": "supply-rhodl",
    "title": "RHODL Ratio",
    "group": "RHODL Ratio",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/rhodl/rhodl_light.html"
  },
  {
    "id": "supply-address-count-bytxtype-0",
    "title": "Script Type Breakdowns — Addr",
    "group": "Script Type Breakdowns",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/address_count_bytxtype_0/address_count_bytxtype_0_light.html"
  },
  {
    "id": "supply-address-count-bytxtype-1",
    "title": "Script Type Breakdowns — Addr %",
    "group": "Script Type Breakdowns",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/address_count_bytxtype_1/address_count_bytxtype_1_light.html"
  },
  {
    "id": "supply-supply-bytxtype",
    "title": "Script Type Breakdowns — Supply",
    "group": "Script Type Breakdowns",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/supply_bytxtype/supply_bytxtype_light.html"
  },
  {
    "id": "supply-utxo-count-bytxtype-0",
    "title": "Script Type Breakdowns — UTXO",
    "group": "Script Type Breakdowns",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/utxo_count_bytxtype_0/utxo_count_bytxtype_0_light.html"
  },
  {
    "id": "supply-utxo-count-bytxtype-1",
    "title": "Script Type Breakdowns — UTXO %",
    "group": "Script Type Breakdowns",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/utxo_count_bytxtype_1/utxo_count_bytxtype_1_light.html"
  },
  {
    "id": "supply-volume-bytxtype-1",
    "title": "Script Type Breakdowns — Vol %",
    "group": "Script Type Breakdowns",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/volume_bytxtype_1/volume_bytxtype_1_light.html"
  },
  {
    "id": "supply-volume-bytxtype-0",
    "title": "Script Type Breakdowns — Vol USD",
    "group": "Script Type Breakdowns",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/volume_bytxtype_0/volume_bytxtype_0_light.html"
  },
  {
    "id": "supply-binaryspending-indicator",
    "title": "Spent Supply Binary Indicator — Absolute",
    "group": "Spent Supply Binary Indicator",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/binaryspending_indicator/binaryspending_indicator_light.html"
  },
  {
    "id": "supply-spent-volume-agebands-0",
    "title": "Spent Volume Age Bands — Absolute",
    "group": "Spent Volume Age Bands",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/spent_volume_agebands_0/spent_volume_agebands_0_light.html"
  },
  {
    "id": "supply-spent-volume-agebands-1",
    "title": "Spent Volume Age Bands — Relative",
    "group": "Spent Volume Age Bands",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/spent_volume_agebands_1/spent_volume_agebands_1_light.html"
  },
  {
    "id": "supply-year-waves-0",
    "title": "Supply Breakdown by Year — Absolute",
    "group": "Supply Breakdown by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/year_waves_0/year_waves_0_light.html"
  },
  {
    "id": "supply-year-waves-1",
    "title": "Supply Breakdown by Year — Relative",
    "group": "Supply Breakdown by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/year_waves_1/year_waves_1_light.html"
  },
  {
    "id": "supply-rcapyear-waves-1",
    "title": "Supply Breakdown by Year — Year % RCap",
    "group": "Supply Breakdown by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/rcapyear_waves_1/rcapyear_waves_1_light.html"
  },
  {
    "id": "supply-rcapyear-waves-0",
    "title": "Supply Breakdown by Year — Year RCap",
    "group": "Supply Breakdown by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/rcapyear_waves_0/rcapyear_waves_0_light.html"
  },
  {
    "id": "supply-revived-supply-year-byyear-0",
    "title": "Supply Breakdown by Year — Year Revived BTC",
    "group": "Supply Breakdown by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_year_byyear_0/revived_supply_year_byyear_0_light.html"
  },
  {
    "id": "supply-revived-supply-year-byyear-1",
    "title": "Supply Breakdown by Year — Year Revived USD",
    "group": "Supply Breakdown by Year",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/revived_supply_year_byyear_1/revived_supply_year_byyear_1_light.html"
  },
  {
    "id": "supply-breakdown-pnl",
    "title": "Supply in Profit and Loss — Abs",
    "group": "Supply in Profit and Loss",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/breakdown_pnl/breakdown_pnl_light.html"
  },
  {
    "id": "supply-older6m-0",
    "title": "Supply Older than 1yr+ — Absolute",
    "group": "Supply Older than 1yr+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/older6m_0/older6m_0_light.html"
  },
  {
    "id": "supply-older6m-1",
    "title": "Supply Older than 1yr+ — Relative",
    "group": "Supply Older than 1yr+",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/older6m_1/older6m_1_light.html"
  },
  {
    "id": "supply-rcap-hodlwave-bycohort",
    "title": "The HODL Waves — LTH/STH",
    "group": "The HODL Waves",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/rcap_hodlwave_bycohort/rcap_hodlwave_bycohort_light.html"
  },
  {
    "id": "supply-rcaphodl-waves-1",
    "title": "The HODL Waves — RCap (%)",
    "group": "The HODL Waves",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/rcaphodl_waves_1/rcaphodl_waves_1_light.html"
  },
  {
    "id": "supply-rcaphodl-waves-0",
    "title": "The HODL Waves — RCap (USD)",
    "group": "The HODL Waves",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/rcaphodl_waves_0/rcaphodl_waves_0_light.html"
  },
  {
    "id": "supply-hodl-waves-1",
    "title": "The HODL Waves — Supply (%)",
    "group": "The HODL Waves",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/hodl_waves_1/hodl_waves_1_light.html"
  },
  {
    "id": "supply-hodl-waves-0",
    "title": "The HODL Waves — Supply (BTC)",
    "group": "The HODL Waves",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/hodl_waves_0/hodl_waves_0_light.html"
  },
  {
    "id": "supply-volume-size-2-supply",
    "title": "Volume Breakdown by Size",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/volume_size_2_supply/volume_size_2_supply_light.html"
  },
  {
    "id": "supply-distribution-shrimpcrabfish-30",
    "title": "Volume Breakdown by Size — 30-day",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_shrimpcrabfish_30/distribution_shrimpcrabfish_30_light.html"
  },
  {
    "id": "supply-distribution-fishshark-30",
    "title": "Volume Breakdown by Size — 30-day · distribution fishshark 30",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_fishshark_30/distribution_fishshark_30_light.html"
  },
  {
    "id": "supply-distribution-sharkwhalexchange-30",
    "title": "Volume Breakdown by Size — 30-day · distribution sharkwhalexchange 30",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_sharkwhalexchange_30/distribution_sharkwhalexchange_30_light.html"
  },
  {
    "id": "supply-distribution-whalexchange-30",
    "title": "Volume Breakdown by Size — 30-day · distribution whalexchange 30",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_whalexchange_30/distribution_whalexchange_30_light.html"
  },
  {
    "id": "supply-distribution-shrimpcrabfish-90",
    "title": "Volume Breakdown by Size — 90-day",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_shrimpcrabfish_90/distribution_shrimpcrabfish_90_light.html"
  },
  {
    "id": "supply-distribution-fishshark-90",
    "title": "Volume Breakdown by Size — 90-day · distribution fishshark 90",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_fishshark_90/distribution_fishshark_90_light.html"
  },
  {
    "id": "supply-distribution-sharkwhalexchange-90",
    "title": "Volume Breakdown by Size — 90-day · distribution sharkwhalexchange 90",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_sharkwhalexchange_90/distribution_sharkwhalexchange_90_light.html"
  },
  {
    "id": "supply-distribution-whalexchange-90",
    "title": "Volume Breakdown by Size — 90-day · distribution whalexchange 90",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_whalexchange_90/distribution_whalexchange_90_light.html"
  },
  {
    "id": "supply-volume-size-1-realized",
    "title": "Volume Breakdown by Size — BTC Dominance",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/volume_size_1_realized/volume_size_1_realized_light.html"
  },
  {
    "id": "supply-volume-size-0-costvalue",
    "title": "Volume Breakdown by Size — Net PnL",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/volume_size_0_costvalue/volume_size_0_costvalue_light.html"
  },
  {
    "id": "supply-volume-size-2-realized",
    "title": "Volume Breakdown by Size — Realised",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/volume_size_2_realized/volume_size_2_realized_light.html"
  },
  {
    "id": "supply-volume-bysize-usd",
    "title": "Volume Breakdown by Size — USD Dominance",
    "group": "Volume Breakdown by Size",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/volume_bysize_usd/volume_bysize_usd_light.html"
  },
  {
    "id": "supply-distribution-waves-0",
    "title": "Wallet Waves — Absolute",
    "group": "Wallet Waves",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_waves_0/distribution_waves_0_light.html"
  },
  {
    "id": "supply-distribution-waves-1",
    "title": "Wallet Waves — Relative",
    "group": "Wallet Waves",
    "category": "Supply Dynamics",
    "module": "supply",
    "url": "https://charts.checkonchain.com/btconchain/supply/distribution_waves_1/distribution_waves_1_light.html"
  },
  {
    "id": "technical-technical-bollingerbands-20",
    "title": "Bollinger Bands — Daily",
    "group": "Bollinger Bands",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_bollingerbands_20/technical_bollingerbands_20_light.html"
  },
  {
    "id": "technical-technical-bollingerbands-140",
    "title": "Bollinger Bands — Weekly",
    "group": "Bollinger Bands",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_bollingerbands_140/technical_bollingerbands_140_light.html"
  },
  {
    "id": "technical-technical-bollingerbands",
    "title": "Bollinger Bands",
    "group": "Chart",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_bollingerbands/technical_bollingerbands_light.html"
  },
  {
    "id": "technical-technical-rsi14",
    "title": "RSI-14",
    "group": "Chart",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_rsi14/technical_rsi14_light.html"
  },
  {
    "id": "technical-technical-choppinessindex",
    "title": "Choppiness Index",
    "group": "Choppiness Index",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_choppinessindex/technical_choppinessindex_light.html"
  },
  {
    "id": "technical-technical-epochcycle-price-0",
    "title": "Cycle Performance vs Halvings, Tops and Bottoms",
    "group": "Cycle Performance vs Halvings, Tops and Bottoms",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_epochcycle_price_0/technical_epochcycle_price_0_light.html"
  },
  {
    "id": "technical-technical-epochcycle-price--1",
    "title": "Cycle Performance vs Halvings, Tops and Bottoms — Cycle Low",
    "group": "Cycle Performance vs Halvings, Tops and Bottoms",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_epochcycle_price_-1/technical_epochcycle_price_-1_light.html"
  },
  {
    "id": "technical-technical-epochcycle-price-1",
    "title": "Cycle Performance vs Halvings, Tops and Bottoms — Cycle Top",
    "group": "Cycle Performance vs Halvings, Tops and Bottoms",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_epochcycle_price_1/technical_epochcycle_price_1_light.html"
  },
  {
    "id": "technical-technical-drawdowns-0",
    "title": "Drawdowns Corrections and Rally Strength — % ATH",
    "group": "Drawdowns Corrections and Rally Strength",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_drawdowns_0/technical_drawdowns_0_light.html"
  },
  {
    "id": "technical-technical-drawdowns-1",
    "title": "Drawdowns Corrections and Rally Strength — $ ATH",
    "group": "Drawdowns Corrections and Rally Strength",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_drawdowns_1/technical_drawdowns_1_light.html"
  },
  {
    "id": "technical-technical-drawdowns-bear",
    "title": "Drawdowns Corrections and Rally Strength — Bear Rallies",
    "group": "Drawdowns Corrections and Rally Strength",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_drawdowns_bear/technical_drawdowns_bear_light.html"
  },
  {
    "id": "technical-technical-drawdowns-bull",
    "title": "Drawdowns Corrections and Rally Strength — Bull Dips",
    "group": "Drawdowns Corrections and Rally Strength",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_drawdowns_bull/technical_drawdowns_bull_light.html"
  },
  {
    "id": "technical-technical-macd",
    "title": "MACD",
    "group": "MACD",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_macd/technical_macd_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1d-0",
    "title": "Price Performance Bars — 1D",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1d_0/technical_dailypriceperformance_1d_0_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1d-1",
    "title": "Price Performance Bars — 1D · technical dailypriceperformance 1d 1",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1d_1/technical_dailypriceperformance_1d_1_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1m-0",
    "title": "Price Performance Bars — 1M",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1m_0/technical_dailypriceperformance_1m_0_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1m-1",
    "title": "Price Performance Bars — 1M · technical dailypriceperformance 1m 1",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1m_1/technical_dailypriceperformance_1m_1_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1w-0",
    "title": "Price Performance Bars — 1W",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1w_0/technical_dailypriceperformance_1w_0_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1w-1",
    "title": "Price Performance Bars — 1W · technical dailypriceperformance 1w 1",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1w_1/technical_dailypriceperformance_1w_1_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1y-0",
    "title": "Price Performance Bars — 1Y",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1y_0/technical_dailypriceperformance_1y_0_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-1y-1",
    "title": "Price Performance Bars — 1Y · technical dailypriceperformance 1y 1",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_1y_1/technical_dailypriceperformance_1y_1_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-3m-0",
    "title": "Price Performance Bars — 3M",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_3m_0/technical_dailypriceperformance_3m_0_light.html"
  },
  {
    "id": "technical-technical-dailypriceperformance-3m-1",
    "title": "Price Performance Bars — 3M · technical dailypriceperformance 3m 1",
    "group": "Price Performance Bars",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_dailypriceperformance_3m_1/technical_dailypriceperformance_3m_1_light.html"
  },
  {
    "id": "technical-technical-pricehighlowrange-30",
    "title": "Price Range Low/High — 30-day",
    "group": "Price Range Low/High",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_pricehighlowrange_30/technical_pricehighlowrange_30_light.html"
  },
  {
    "id": "technical-technical-pricehighlowrange-7",
    "title": "Price Range Low/High — 7-day",
    "group": "Price Range Low/High",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_pricehighlowrange_7/technical_pricehighlowrange_7_light.html"
  },
  {
    "id": "technical-technical-pricehighlowrange-90",
    "title": "Price Range Low/High — 90-day",
    "group": "Price Range Low/High",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_pricehighlowrange_90/technical_pricehighlowrange_90_light.html"
  },
  {
    "id": "technical-technical-profitabledays",
    "title": "Profitable Trading Days",
    "group": "Profitable Trading Days",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_profitabledays/technical_profitabledays_light.html"
  },
  {
    "id": "technical-technical-quarterlymonthlyweeklyroi",
    "title": "Quarterly, Monthly, and Weekly ROI — 1W to 1Q",
    "group": "Quarterly, Monthly, and Weekly ROI",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_quarterlymonthlyweeklyroi/technical_quarterlymonthlyweeklyroi_light.html"
  },
  {
    "id": "technical-technical-intradaypriceperformance-1",
    "title": "Quarterly, Monthly, and Weekly ROI — Intra [%]",
    "group": "Quarterly, Monthly, and Weekly ROI",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_intradaypriceperformance_1/technical_intradaypriceperformance_1_light.html"
  },
  {
    "id": "technical-technical-intradaypriceperformance-0",
    "title": "Quarterly, Monthly, and Weekly ROI — Intra [USD]",
    "group": "Quarterly, Monthly, and Weekly ROI",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_intradaypriceperformance_0/technical_intradaypriceperformance_0_light.html"
  },
  {
    "id": "technical-market-cap",
    "title": "Quarterly, Monthly, and Weekly ROI — Market Cap",
    "group": "Quarterly, Monthly, and Weekly ROI",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/market_cap/market_cap_light.html"
  },
  {
    "id": "technical-yoy-performance",
    "title": "Quarterly, Monthly, and Weekly ROI — YoY Perf",
    "group": "Quarterly, Monthly, and Weekly ROI",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/yoy_performance/yoy_performance_light.html"
  },
  {
    "id": "technical-technical-realizedvolatility",
    "title": "Realized Volatility",
    "group": "Realized Volatility",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_realizedvolatility/technical_realizedvolatility_light.html"
  },
  {
    "id": "technical-technical-rsi14-1d",
    "title": "Relative Strength Index 14 — 1-day",
    "group": "Relative Strength Index 14",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_rsi14_1d/technical_rsi14_1d_light.html"
  },
  {
    "id": "technical-technical-rsi14-1m",
    "title": "Relative Strength Index 14 — 1-month",
    "group": "Relative Strength Index 14",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_rsi14_1m/technical_rsi14_1m_light.html"
  },
  {
    "id": "technical-technical-rsi14-1w",
    "title": "Relative Strength Index 14 — 1-week",
    "group": "Relative Strength Index 14",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_rsi14_1w/technical_rsi14_1w_light.html"
  },
  {
    "id": "technical-technical-table-monthlyperf-price",
    "title": "Seasonal Performance",
    "group": "Seasonal Performance",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_table_monthlyperf_price/technical_table_monthlyperf_price_light.html"
  },
  {
    "id": "technical-seasonality-bymonth-bars-btc",
    "title": "Seasonal Performance — BTC By Month",
    "group": "Seasonal Performance",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/seasonality_bymonth_bars_btc/seasonality_bymonth_bars_btc_light.html"
  },
  {
    "id": "technical-technical-stochasticoscillator",
    "title": "Stochastic Oscillator",
    "group": "Stochastic Oscillator",
    "category": "Technical & Volatility",
    "module": "technical",
    "url": "https://charts.checkonchain.com/btconchain/technical/technical_stochasticoscillator/technical_stochasticoscillator_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-mag7-sortino1825",
    "title": "Bitcoin Performance vs The Mag 7 — 5yr Sortino",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs_mag7_sortino1825/tradfi_btc_vs_mag7_sortino1825_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-mag7-price-byyear",
    "title": "Bitcoin Performance vs The Mag 7 — By Year",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs_mag7_price_byyear/tradfi_btc_vs_mag7_price_byyear_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-20tradfi-drawdown-365",
    "title": "Bitcoin Performance vs The Mag 7 — Drawdown (365d)",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs%20tradfi_drawdown_365/tradfi_btc_vs%20tradfi_drawdown_365_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-20tradfi-drawdown-0",
    "title": "Bitcoin Performance vs The Mag 7 — Drawdown (ATH)",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs%20tradfi_drawdown_0/tradfi_btc_vs%20tradfi_drawdown_0_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-tradfi-rollingperformance365",
    "title": "Bitcoin Performance vs The Mag 7 — Performance (365d)",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs_tradfi_rollingperformance365/tradfi_btc_vs_tradfi_rollingperformance365_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-tradfi-rollingperformance90",
    "title": "Bitcoin Performance vs The Mag 7 — Performance (90d)",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs_tradfi_rollingperformance90/tradfi_btc_vs_tradfi_rollingperformance90_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-mag7-price-sincedate-2020-01-01",
    "title": "Bitcoin Performance vs The Mag 7 — Since 2020",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs_mag7_price_sincedate_2020-01-01/tradfi_btc_vs_mag7_price_sincedate_2020-01-01_light.html"
  },
  {
    "id": "tradfi-tradfi-btc-vs-mag7-volatility90",
    "title": "Bitcoin Performance vs The Mag 7 — Volatility",
    "group": "Bitcoin Performance vs The Mag 7",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_btc_vs_mag7_volatility90/tradfi_btc_vs_mag7_volatility90_light.html"
  },
  {
    "id": "tradfi-tradfi-aussiehousepricesbtc-abs",
    "title": "Avg Australian House by State",
    "group": "Chart",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_aussiehousepricesbtc_abs/tradfi_aussiehousepricesbtc_abs_light.html"
  },
  {
    "id": "tradfi-tradfi-aussiehousepricesbtc-statista",
    "title": "Avg Australian House Price",
    "group": "Chart",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_aussiehousepricesbtc_statista/tradfi_aussiehousepricesbtc_statista_light.html"
  },
  {
    "id": "tradfi-gold-30",
    "title": "Consecutive Days Without a Drawdown — Gold 30",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/gold_30/gold_30_light.html"
  },
  {
    "id": "tradfi-gold-90",
    "title": "Consecutive Days Without a Drawdown — Gold 90",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/gold_90/gold_90_light.html"
  },
  {
    "id": "tradfi-gold-0",
    "title": "Consecutive Days Without a Drawdown — Gold ATH",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/gold_0/gold_0_light.html"
  },
  {
    "id": "tradfi-ndq-30",
    "title": "Consecutive Days Without a Drawdown — NDQ 30",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/ndq_30/ndq_30_light.html"
  },
  {
    "id": "tradfi-ndq-90",
    "title": "Consecutive Days Without a Drawdown — NDQ 90",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/ndq_90/ndq_90_light.html"
  },
  {
    "id": "tradfi-ndq-0",
    "title": "Consecutive Days Without a Drawdown — NDQ ATH",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/ndq_0/ndq_0_light.html"
  },
  {
    "id": "tradfi-spx-30",
    "title": "Consecutive Days Without a Drawdown — SPX 30",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/spx_30/spx_30_light.html"
  },
  {
    "id": "tradfi-spx-90",
    "title": "Consecutive Days Without a Drawdown — SPX 90",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/spx_90/spx_90_light.html"
  },
  {
    "id": "tradfi-spx-0",
    "title": "Consecutive Days Without a Drawdown — SPX ATH",
    "group": "Consecutive Days Without a Drawdown",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/consecutivedays_drawdown/spx_0/spx_0_light.html"
  },
  {
    "id": "tradfi-correlations-btc-30",
    "title": "Correlations — 30d",
    "group": "Correlations",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/correlations_btc_30/correlations_btc_30_light.html"
  },
  {
    "id": "tradfi-correlations-btc-365",
    "title": "Correlations — 365d",
    "group": "Correlations",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/correlations_btc_365/correlations_btc_365_light.html"
  },
  {
    "id": "tradfi-correlations-btc-90",
    "title": "Correlations — 90d",
    "group": "Correlations",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/correlations_btc_90/correlations_btc_90_light.html"
  },
  {
    "id": "tradfi-gold-etfs-0",
    "title": "Gold ETF Holdings — ETF Balance",
    "group": "Gold ETF Holdings",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_etfs_0/gold_etfs_0_light.html"
  },
  {
    "id": "tradfi-gold-etfs-1",
    "title": "Gold ETF Holdings — ETF Flows",
    "group": "Gold ETF Holdings",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_etfs_1/gold_etfs_1_light.html"
  },
  {
    "id": "tradfi-gold-regional-0",
    "title": "Gold ETF Holdings — Regional Balance",
    "group": "Gold ETF Holdings",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_regional_0/gold_regional_0_light.html"
  },
  {
    "id": "tradfi-gold-regional-1",
    "title": "Gold ETF Holdings — Regional Flows",
    "group": "Gold ETF Holdings",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_regional_1/gold_regional_1_light.html"
  },
  {
    "id": "tradfi-gold-drawdowns-bull",
    "title": "Gold Price Performance — Drawdowns",
    "group": "Gold Price Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_drawdowns_bull/gold_drawdowns_bull_light.html"
  },
  {
    "id": "tradfi-gold-mayermultiple",
    "title": "Gold Price Performance — Mayer Multiple",
    "group": "Gold Price Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_mayermultiple/gold_mayermultiple_light.html"
  },
  {
    "id": "tradfi-gold-yields-dxy",
    "title": "Gold Relative Performance — DXY & 10y",
    "group": "Gold Relative Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_yields_dxy/gold_yields_dxy_light.html"
  },
  {
    "id": "tradfi-goldstrength",
    "title": "Gold Relative Performance — vs Assets",
    "group": "Gold Relative Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/goldstrength/goldstrength_light.html"
  },
  {
    "id": "tradfi-forexpricedingold",
    "title": "Gold Relative Performance — vs Fiat",
    "group": "Gold Relative Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/forexpricedingold/forexpricedingold_light.html"
  },
  {
    "id": "tradfi-gold-priced-spx",
    "title": "Gold Relative Performance — vs SPX",
    "group": "Gold Relative Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/gold_priced_spx/gold_priced_spx_light.html"
  },
  {
    "id": "tradfi-performancebyyear-bitcoin",
    "title": "Seasonal Performance — BTC",
    "group": "Seasonal Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/performancebyyear_Bitcoin/performancebyyear_Bitcoin_light.html"
  },
  {
    "id": "tradfi-performancebyyear-dxy",
    "title": "Seasonal Performance — DXY",
    "group": "Seasonal Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/performancebyyear_DXY/performancebyyear_DXY_light.html"
  },
  {
    "id": "tradfi-performancebyyear-gold",
    "title": "Seasonal Performance — Gold",
    "group": "Seasonal Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/performancebyyear_GOLD/performancebyyear_GOLD_light.html"
  },
  {
    "id": "tradfi-performancebyyear-ndq",
    "title": "Seasonal Performance — NDQ",
    "group": "Seasonal Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/performancebyyear_NDQ/performancebyyear_NDQ_light.html"
  },
  {
    "id": "tradfi-performancebyyear-spx",
    "title": "Seasonal Performance — SPX",
    "group": "Seasonal Performance",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/performancebyyear_SPX/performancebyyear_SPX_light.html"
  },
  {
    "id": "tradfi-tradfi-bxy-indexexchangerate-btc",
    "title": "The BXY Exchange Rate Index — BXY Index!",
    "group": "The BXY Exchange Rate Index",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/tradfi_bxy_indexexchangerate_btc/tradfi_bxy_indexexchangerate_btc_light.html"
  },
  {
    "id": "tradfi-relativestrength",
    "title": "US Economics — Asset",
    "group": "US Economics",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/relativestrength/relativestrength_light.html"
  },
  {
    "id": "tradfi-forexpricedinusd",
    "title": "US Economics — Forex",
    "group": "US Economics",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/forexpricedinusd/forexpricedinusd_light.html"
  },
  {
    "id": "tradfi-usdollarstrength",
    "title": "US Economics — USD",
    "group": "US Economics",
    "category": "Traditional Finance",
    "module": "tradfi",
    "url": "https://charts.checkonchain.com/btconchain/tradfi/usdollarstrength/usdollarstrength_light.html"
  },
  {
    "id": "urpd-urpd-realised-cohort",
    "title": "(Un)Realised URPD — LTH/STH",
    "group": "(Un)Realised URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_realised_cohort/urpd_realised_cohort_light.html"
  },
  {
    "id": "urpd-urpd-unrealised-cohort",
    "title": "(Un)Realised URPD — LTH/STH · urpd unrealised cohort",
    "group": "(Un)Realised URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_unrealised_cohort/urpd_unrealised_cohort_light.html"
  },
  {
    "id": "urpd-urpd-unrealised",
    "title": "(Un)Realised URPD — Unrealised PnL",
    "group": "(Un)Realised URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_unrealised/urpd_unrealised_light.html"
  },
  {
    "id": "urpd-urpd-realised",
    "title": "(Un)Realised URPD — USD Invested",
    "group": "(Un)Realised URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_realised/urpd_realised_light.html"
  },
  {
    "id": "urpd-urpd",
    "title": "URPD",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd/urpd_light.html"
  },
  {
    "id": "urpd-urpd-diff-180",
    "title": "URPD — 180d",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_diff_180/urpd_diff_180_light.html"
  },
  {
    "id": "urpd-urpd-diff-30",
    "title": "URPD — 30d",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_diff_30/urpd_diff_30_light.html"
  },
  {
    "id": "urpd-urpd-diff-365",
    "title": "URPD — 365d",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_diff_365/urpd_diff_365_light.html"
  },
  {
    "id": "urpd-urpd-diff-90",
    "title": "URPD — 90d",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_diff_90/urpd_diff_90_light.html"
  },
  {
    "id": "urpd-urpd-diff-2025-03-01",
    "title": "URPD — Diff Mar-25",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_diff_2025-03-01/urpd_diff_2025-03-01_light.html"
  },
  {
    "id": "urpd-urpd-diff-2024-11-01",
    "title": "URPD — Diff Nov-24",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_diff_2024-11-01/urpd_diff_2024-11-01_light.html"
  },
  {
    "id": "urpd-urpd-cohort",
    "title": "URPD — LTH/STH",
    "group": "URPD",
    "category": "URPD",
    "module": "urpd",
    "url": "https://charts.checkonchain.com/btconchain/urpd/urpd_cohort/urpd_cohort_light.html"
  }
];
