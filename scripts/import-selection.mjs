// Run with Node 24. The saved 1D layout must have the crypto pane first.
// The two plots have identical headers. Never infer table wins from equity.
import {readFileSync, writeFileSync} from "node:fs";
import {parseSelectionCsv, validateSelection} from "../src/shared/selection.ts";

const [, , file, tables]=process.argv;
if(!file) throw Error("Usage: node scripts/import-selection.mjs <1D-export.csv> [dated-matrices.json]");
const path=new URL("../public/selection.json",import.meta.url);
const previous=validateSelection(JSON.parse(readFileSync(path,"utf8")));
const {date,crypto,equities}=tables ? JSON.parse(readFileSync(tables,"utf8")) : previous;
const rows=parseSelectionCsv(readFileSync(file,"utf8"));
const start=rows.find(p=>p.crypto && p.equities);
if(!start || rows.at(-1).date < (previous.history.at(-1)?.date??"") || date<previous.date)
  throw Error("Incomplete or older data. Check the layout and capture date.");
// Rebase both plots so no raw price, account data or other indicators are published.
const history=rows.filter(p=>p.date>=start.date).map(p=>({
  date:p.date,
  crypto:p.crypto?+(p.crypto/start.crypto).toFixed(10):null,
  equities:p.equities?+(p.equities/start.equities).toFixed(10):null
}));
const data=validateSelection({date, crypto, equities, history});
writeFileSync(path,JSON.stringify({...data,history:[]},null,2).replace('"history": []','"history": [\n    '+history.map(p=>JSON.stringify(p)).join(',\n    ')+'\n  ]')+'\n');
console.log("Tables",date,"·",history.length,"closed daily rows",start.date,"through",history.at(-1).date);
