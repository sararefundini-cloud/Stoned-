import { webkit, devices } from 'playwright';
const b=await webkit.launch(); for(const d of ['iPhone 13','iPhone 13 landscape']){ const ctx=await b.newContext({...devices[d]}); const p=await ctx.newPage(); await p.goto('file:///workspace/stoned/index.html'); await p.waitForTimeout(1500);
console.log(d, await p.evaluate(()=>({NO_WEBGL:window.NO_WEBGL, go:document.getElementById('go').textContent, soft:!!STONED && document.body.classList.contains('soft2d')}))); await ctx.close(); } await b.close();
