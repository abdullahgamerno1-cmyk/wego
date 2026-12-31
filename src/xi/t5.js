const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});
await c.addInitScript(()=>{localStorage.setItem('wego-pf',JSON.stringify({n:'سالم',av:'b1'}))});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const D=__dirname+'/ex/';
await p.goto('http://127.0.0.1:8787/');await p.waitForTimeout(800);if(await p.$('#okp'))await p.click('#okp');await p.waitForSelector('.gc.g8');await p.evaluate(()=>xiMenu());await p.waitForSelector('#xso');await p.evaluate(()=>xiSolo(3));
const dis0=await p.$eval('#xlk',b=>b.disabled);
for(let i=0;i<4;i++){await p.waitForSelector('#xops .xopt:not([disabled])');await p.waitForTimeout(300);await p.evaluate(i=>xiPick(i%4),i);await p.waitForTimeout(700)}
await p.evaluate(()=>scrollTo(0,0));await p.click('#xlk');await p.waitForTimeout(600);await p.screenshot({path:D+'l1.png'});
const before=await p.evaluate(()=>XV.t[0].slice());await p.click('#xpitch .xsl[data-s="2"]');await p.waitForTimeout(350);await p.screenshot({path:D+'l2.png'});
const after=await p.evaluate(()=>XV.t[0].slice());const txt=await p.$eval('#xlk',b=>[b.textContent,b.disabled]);
const toast=await p.$eval('#wmsg',e=>e.textContent);
console.log(JSON.stringify({dis0,ch:before.map((k,i)=>k!==after[i]?i:-1).filter(i=>i>=0),txt,toast}),errs);await b.close()})();
