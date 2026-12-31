// خلية النجوم أونلاين: مضيف وصديق ومتفرج
const {chromium,devices}=require('playwright');setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},110000).unref();const U=process.argv[2]||'http://127.0.0.1:8787/';(async()=>{const b=await chromium.launch(),D=__dirname+'/ex/o_';
const mk=async n=>{const c=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:+(process.argv[3]||1)});await c.addInitScript(n=>localStorage.setItem('wego-pf',JSON.stringify({n,av:'b1'})),n);const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(U);await p.click('#okp');await p.waitForSelector('.gc.g13');await p.click('.gc.g13');await p.waitForSelector('#xmk');return p};
const [A,B,C]=await Promise.all(['سالم','فهد','نورة'].map(mk)),ALL=[A,B,C];await A.click('#xmk');await A.waitForSelector('.code');const code=(await A.textContent('.code')).trim();for(const p of [B,C]){await p.fill('#code',code);await p.click('#xjn');await p.waitForSelector('#xw')}
await A.waitForTimeout(400);const th=await C.evaluate(()=>document.body.dataset.p);await A.screenshot({path:D+'lobby.png',fullPage:true});await A.click('#xgo');await Promise.all(ALL.map(p=>p.waitForSelector('.hxplay')));
const cur=async()=>(await A.evaluate(()=>hxMine()))?[A,B]:[B,A];let [X,Y]=await cur();const good=(p,j)=>p.evaluate(j=>{const L=HX_best(HXV.a).filter(e=>gdSearch(GD[e.k][0]).slice(0,5).includes(e.k));return(L[j]||L[0]||HX_best(HXV.a)[0]).k},j||0);
const mv=(p,k)=>p.evaluate(k=>emitP('cmove',{k}).then(r=>r&&[r.ok,r.r,r.why].filter(x=>x!=null).join('/')),k);
// رفض غير صاحب الدور والمتفرج والقيم الغريبة، بلا تغيير الدور
const rej=[],m0=await good(X);for(const p of [Y,C])rej.push(await mv(p,m0));for(const k of [-4,'x',null,1e9,1.5,'__proto__'])rej.push(await mv(X,k));const n0=await A.evaluate(()=>HXV.a.n);
const wait=n=>Promise.all(ALL.map(p=>p.waitForFunction(n=>HXV.a.n>n||HXV.done,n)));let same=true;const eq=async()=>{if(new Set(await Promise.all(ALL.map(p=>p.evaluate(()=>JSON.stringify([HXV.a.own,HXV.a.turn,HXV.a.sc,HXV.a.log]))))).size!==1)same=false};
// جواب خاطئ ينقل الدور بلا نقاط
const w=await X.evaluate(()=>{const k=GD.findIndex((q,k)=>q[5]&&!HXV.a.g.some(c=>HX_ST(c).has(k)));return emitP('cmove',{k}).then(r=>r.r+r.p)});await wait(0);await eq();
for(let i=1;i<4;i++){[X,Y]=await cur();const k=await good(X,i);await X.fill('#hxi',await X.evaluate(k=>GD[k][0],k));await X.click(`#hxs li[data-k="${k}"]`);await wait(i);await eq()}
await A.waitForTimeout(700);await Promise.all(ALL.map((p,i)=>p.screenshot({path:D+'abc'[i]+'.png'})));const n3=await A.evaluate(()=>HXV.a.n);
// ينتهي وقت الدور عند السيرفر
const t0=Date.now();await Promise.all(ALL.map(p=>p.waitForFunction(n=>HXV.a.n>n,n3,{timeout:55000})));const sec=((Date.now()-t0)/1000).toFixed(1);await eq();
for(let i=0;i<14;i++){if(await A.evaluate(()=>HXV.done))break;[X,Y]=await cur();const n=await A.evaluate(()=>HXV.a.n);await mv(X,await good(X));await wait(n)}
await Promise.all(ALL.map(p=>p.waitForSelector('.gdend',{timeout:9000})));await A.waitForTimeout(700);const res=await Promise.all(ALL.map(p=>p.evaluate(()=>[$('.gdend h2').textContent,$('.gdbig').textContent,HXV.a.n,[...document.querySelectorAll('.gdend .lb i')].map(e=>e.textContent).join('-')].join(' '))));await C.screenshot({path:D+'end.png'});
// مباراة ثانية ثم مغادرة
await A.click('#xag');await Promise.all(ALL.map(p=>p.waitForFunction(()=>!HXV.done&&HXV.a.n===0&&!$('.gdend'))));await B.evaluate(()=>{leaveAll();hub()});await A.waitForSelector('.gdend',{timeout:9000});const left=await A.$eval('.gdend h2',e=>e.textContent);
console.log(JSON.stringify({th,rej,n0,w,same,sec,res,left}),A.errs,B.errs,C.errs);await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
