// يلعب مباراة كاملة ضد الكمبيوتر بكل خطة، ويتحقق من مركز كل لاعب وعدم التكرار
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const D=__dirname+'/ex/';
const run=async f=>{const c=await b.newContext({...devices['iPhone 13']});await c.addInitScript(()=>localStorage.setItem('wego-pf',JSON.stringify({n:'سالم',av:'b1'})));const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('C:'+m.text())});
await p.goto('http://127.0.0.1:8787/');await p.waitForTimeout(700);if(await p.$('#okp'))await p.click('#okp');await p.waitForSelector('.gc.g8');await p.click('.gc.g8');await p.waitForSelector('#xfm');await p.click(`#xfm [data-f="${f}"]`);await p.waitForTimeout(500);
if(f===2)await p.screenshot({path:D+'f_menu.png',fullPage:true});
await p.click('#xso');let leak=0;for(let i=0;i<11;i++){await p.waitForSelector('#xops .xopt:not([disabled])');await p.waitForTimeout(350);leak+=await p.$$eval('#xops .xopt',a=>a.filter(x=>x.querySelector('.xn,.xr,.xcr')||!x.querySelector('.xhd')).length);if(i===6)await p.screenshot({path:D+`f${f}_a.png`});await p.click(`#xops .xopt[data-i="${i%4}"]`);await p.waitForTimeout(600)}
await p.waitForTimeout(300);if(await p.$('#xpitch'))await p.screenshot({path:D+`f${f}_b.png`});
await p.waitForSelector('.xvs',{timeout:40000});await p.waitForTimeout(1100);await p.screenshot({path:D+`f${f}_vs.png`});
const r=await p.evaluate(()=>{const bad=[];for(const s of [0,1])XV.t[s].forEach((k,i)=>{const c=XI_FM[XV.f[s]].s[i][0];if(![...XI_RL[c]].some(x=>XP[k].includes(x)))bad.push(c+k)});return{f:XV.f,uniq:new Set(XV.t.flat()).size,bad,T:XV.res.T}});
await p.click('#xgo');await p.waitForTimeout(500);await p.click('#xsk');await p.waitForSelector('.xend',{timeout:40000});await p.waitForTimeout(900);if(f===1)await p.screenshot({path:D+'f_end.png',fullPage:true});
await p.click('#xfm [data-f="0"]');await p.click('#xag');await p.waitForSelector('#xops .xopt');const nf=await p.evaluate(()=>[XV.f[0],$('.xff').textContent,document.documentElement.scrollWidth-innerWidth]);
console.log(f,JSON.stringify(r),'leak',leak,'next',nf.join(),errs);await c.close()};
await Promise.all([0,1].map(run));await Promise.all([2,3].map(run));await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
