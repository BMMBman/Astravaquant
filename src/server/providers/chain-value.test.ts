import { it, expect } from "vitest";
import { chainInputs, delayedValue } from "../../shared/chain-value.js";
import { buildChainValue, ChainValueProvider } from "./chain-value.js";

const stamp=(i:number)=>new Date(Date.UTC(2020,0,1+i));
const table=()=>({
  columns:["date",...chainInputs.map(m=>m.key),"price_close"],
  rows:Array.from({length:1463},(_,i)=>[stamp(i).toISOString().slice(0,10),50,0.1,1,1,1,1,1234])
});

it("scores the six BTC metrics against prior days only, weighting ties half",()=>{
  const data=table();
  data.rows[1460]![1]=10;
  data.rows[1461]![2]=-.03;
  const result=buildChainValue(data,stamp(1462));
  expect(result.history).toHaveLength(2);
  expect(result.history[0]!.score).toBeCloseTo(350/6);
  expect(result.readings[1]).toMatchObject({value:-.03,score:100});
  expect(result.readings[0]!.score).toBeCloseTo(50*1459/1460);
  expect(result.asOf).toBe(data.rows[1461]![0]);
  expect(delayedValue(result.asOf,+stamp(1462))).toBe(false);
});
it("never substitutes invalid inputs or silently changes weights",()=>{
  const data=table();
  data.rows[1461]![1]=101;
  const last=buildChainValue(data,stamp(1462));
  expect(last.asOf).toBe(data.rows[1460]![0]);
  expect(delayedValue(last.asOf,+stamp(1462))).toBe(true);
  data.rows.splice(120,1);
  expect(()=>buildChainValue(data,stamp(1462))).toThrow();
  expect(()=>buildChainValue({...data,columns:["date"]})).toThrow();
});
it("coalesces parallel requests and retries after a failed fetch",async()=>{
  let calls=0;
  const provider=new ChainValueProvider(async()=>++calls===1?new Response(null,{status:503}):Response.json(table()));
  await expect(provider.getDashboard()).rejects.toThrow();
  const [left,right]=await Promise.all([provider.getDashboard(),provider.getDashboard()]);
  expect(left).toBe(right);
  expect(calls).toBe(2);
});
