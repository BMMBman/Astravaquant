export const chainInputs = [
  {key:"supply_in_profit_share",name:"Supply in profit",group:"Profitability",unit:"%",description:"Share of BTC last moved below the current price."},
  {key:"nupl",name:"Net unrealized profit / loss",group:"Profitability",unit:"fraction",description:"Unrealized gains minus losses as a share of market cap."},
  {key:"sth_mvrv",name:"Short-term holder MVRV",group:"Cost basis",unit:"×",description:"Price relative to the cost basis of recent holders."},
  {key:"aviv",name:"AVIV ratio",group:"Cost basis",unit:"×",description:"Active market value divided by investor value."},
  {key:"sopr_1w",name:"Spent output profit ratio · 7D",group:"Spending & mining",unit:"×",description:"Value at spending relative to acquisition. Below 1 indicates a net loss."},
  {key:"puell_multiple",name:"Puell multiple",group:"Spending & mining",unit:"×",description:"Daily issuance value relative to its trailing annual average."}
] as const;

export type ChainValue = {
  asOf:string;
  checkedAt:string;
  score:number;
  readings:{value:number;score:number;trend:number[]}[];
  history:{date:string;price:number;score:number}[];
};

export function valueBand(score:number) {
  return score>=80?"High value":score>=60?"Above neutral":score>=40?"Neutral":score>=20?"Below neutral":"Low value";
}

export function delayedValue(date:string,now=Date.now()) {
  return Date.parse(date)<Math.floor(now/86400000)*86400000-86400000;
}
