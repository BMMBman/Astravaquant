import type { Strategy } from "./home-strategies.js";

// Public symbols only. Private TradingView layouts and indicators cannot be embedded.
export const liveMarkets: Record<Strategy,{symbol:string;label:string;interval:string;url:string}> = {
  sniper1d: {symbol:"CRYPTOCAP:TOTALES",label:"Crypto market cap ex-stablecoins",interval:"D",url:"https://www.tradingview.com/symbols/TOTALES/"},
  mtpi: {symbol:"CRYPTOCAP:TOTAL",label:"Total crypto market cap",interval:"D",url:"https://www.tradingview.com/symbols/TOTAL/"},
  btc6d: {symbol:"COINBASE:BTCUSD",label:"Bitcoin / USD",interval:"6D",url:"https://www.tradingview.com/symbols/BTCUSD/"},
  eth6d: {symbol:"COINBASE:ETHUSD",label:"Ethereum / USD",interval:"6D",url:"https://www.tradingview.com/symbols/ETHUSD/"},
  ndx6d: {symbol:"NASDAQ:NDX",label:"Nasdaq-100",interval:"6D",url:"https://www.tradingview.com/symbols/NDX/"},
  ltpi: {symbol:"COINBASE:BTCUSD",label:"Bitcoin / USD reference",interval:"D",url:"https://www.tradingview.com/symbols/BTCUSD/"},
  liquiditytpi: {symbol:"COINBASE:BTCUSD",label:"Bitcoin / USD reference",interval:"D",url:"https://www.tradingview.com/symbols/BTCUSD/"},
  mrpi: {symbol:"CBOT_MINI:10Y1!",label:"10-year Treasury futures",interval:"3D",url:"https://www.tradingview.com/chart/08tFg1Gd/"}
};
