import { chainInputs, type ChainValue } from "../../shared/chain-value.js";

const columns=["date",...chainInputs.map(i=>i.key),"price_close"];
const lookback=1460;
const day=86400000;
const url="https://bitview.space/api/series/"+columns.slice(1).join(",")+"/day1/table?start=-2192";

export function buildChainValue(table:{columns:string[];rows:unknown[][]}, now=new Date()):ChainValue {
  if(!Array.isArray(table.columns) || !Array.isArray(table.rows)) throw Error("Missing on-chain series.");
  const indices=columns.map(key=>table.columns.indexOf(key));
  if(indices.includes(-1)) throw Error("Missing on-chain inputs.");
  const today=now.toISOString().slice(0,10);
  const rows:{date:string;values:number[];price:number}[]=[];
  for(const row of table.rows) {
    const [date,...values]=indices.map(i=>row[i]);
    if(typeof date!=="string" || !/^\d{4}-\d\d-\d\d$/.test(date) || new Date(date).toISOString().slice(0,10)!==date)
      throw Error("Invalid on-chain date.");
    if(date>=today) continue;
    if(rows.length && date<=rows.at(-1)!.date) throw Error("Unordered dates.");
    const price=values.pop();
    if(typeof price!=="number" || !Number.isFinite(price) || price<=0 ||
      !values.every((v,i):v is number=> typeof v==="number" && Number.isFinite(v) && (i===0?v>=0 && v<=100:i===1?v<=1:v>0))) continue;
    rows.push({date,values,price});
  }
  const history:ChainValue["history"]=[];
  let readings:ChainValue["readings"]=[];
  for(let i=lookback;i<rows.length;i++){
    const {date,price,values}=rows[i]!;
    // Require all six metrics and exactly 1,460 preceding, consecutive UTC dates.
    if(Date.parse(date)-Date.parse(rows[i-lookback]!.date)!==lookback*day) continue;
    const scores=values.map((value,k)=>{
      let count=0;
      for(let j=i-lookback;j<i;j++){
        const past=rows[j]!.values[k]!;
        count += past>value ? 1 : past===value ? 0.5 : 0;
      }
      return 100*count/lookback;
    });
    history.push({date,price,score:scores.reduce((sum,n)=>sum+n,0)/scores.length});
    if(i===rows.length-1) readings=values.map((value,k)=>({value,score:scores[k]!,trend:rows.slice(i-89,i+1).map(r=>r.values[k]!)}));
  }
  const last=history.at(-1);
  if(!last || !readings.length) throw Error("Insufficient complete on-chain history.");
  return {asOf:last.date,checkedAt:now.toISOString(),score:last.score,history:history.slice(-730),readings};
}

export class ChainValueProvider {
  private cache?:ChainValue;
  private inflight?:Promise<ChainValue>;
  constructor(private readonly load:typeof fetch=fetch){}
  async getDashboard():Promise<ChainValue>{
    if(this.cache && Date.now()-Date.parse(this.cache.checkedAt)<300_000) return this.cache;
    if(!this.inflight) this.inflight=this.refresh().finally(()=>{this.inflight=undefined;});
    return this.inflight;
  }
  private async refresh(){
    const result=await this.load(url,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(10000)});
    if(!result.ok) throw Error("Bitview unavailable.");
    const next=buildChainValue(await result.json());
    this.cache=next;
    return next;
  }
}
