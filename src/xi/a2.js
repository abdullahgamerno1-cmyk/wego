// المزاد أونلاين: مضيف وصديق ومتفرج، مزايدة متزامنة، مغادرة لاعب
const {chromium,devices}=require('playwright');const U=process.argv[2]||'http://127.0.0.1:8787/';(async()=>{const b=await chromium.launch();const D=__dirname+'/ex/';
const mk=async n=>{const c=await b.newContext({...devices['iPhone 13']});await c.addInitScript(n=>localStorage.setItem('wego-pf',JSON.stringify({n,av:'b1'})),n);const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(U);await p.waitForTimeout(700);if(await p.$('#okp'))await p.click('#okp');await p.waitForSelector('.gc.g9');await p.click('.gc.g9');await p.waitForSelector('#xmk');return p};
const [A,B,C]=await Promise.all(['سالم','فهد','نورة'].map(mk));await A.click('#xmk');await A.waitForSelector('.code');const code=(await A.textContent('.code')).trim();
for(const p of [B,C]){await p.fill('#code',code);await p.click('#xjn');await p.waitForSelector('#xiw')}
await A.click('#xfm [data-f="2"]');await A.waitForTimeout(500);await A.screenshot({path:D+'ao_lobby.png',fullPage:true});await A.click('#xigo');await Promise.all([A,B,C].map(p=>p.waitForSelector('#astg')));
const spec=await C.evaluate(()=>[XV.spec,!!$('#abt')].join());
// مزايدة متزامنة بنفس المبلغ: واحد فقط يُقبل
await Promise.all([A,B].map(p=>p.evaluate(()=>auBid(5))));await A.waitForTimeout(700);const hid=await Promise.all([A,B,C].map(p=>p.evaluate(()=>R.au.lot[2]+':'+(R.au.lots?1:0))));const race=await Promise.all([A,B,C].map(p=>p.evaluate(()=>[AV.pr,AV.hi].join(':'))));
const bad=await A.evaluate(()=>new Promise(r=>{emit('abid',{n:AV.n,v:500});emit('abid',{n:AV.n,v:1});emit('abid',{n:9,v:50});setTimeout(()=>r(AV.pr),500)}));
const lim=[0,0];let t0=Date.now();
const play=async(p,k)=>{while(await p.$('#astg')){const s=await p.evaluate(()=>({ph:AV.ph,hi:AV.hi,pr:AV.pr,n:AV.n,b:AV.b[XV.side],sd:XV.side}));if(s.ph==='bid'&&s.hi!==s.sd){const m=s.b/(11-s.n)*k;if(s.pr<m&&s.pr<s.b)await p.evaluate(()=>auBid(AV.pr+Math.min(3,AV.b[XV.side]-AV.pr)));else await p.evaluate(()=>auPass())}await p.waitForTimeout(250);if(Date.now()-t0>88000)break}};
setTimeout(()=>B.screenshot({path:D+'ao_b.png'}).catch(()=>{}),9000);await Promise.all([play(A,1),play(B,1.2)]);
await Promise.all([A,B,C].map(p=>p.waitForSelector('.xvs')));const res=await Promise.all([A,B,C].map(p=>p.evaluate(()=>JSON.stringify([XV.res.g,XV.res.w,XV.t.flat().length,new Set(XV.t.flat()).size]))));
await A.waitForSelector('.xmt',{timeout:15000});await Promise.all([A,B].map(async p=>{await p.waitForSelector('#xsk');await p.click('#xsk');await p.waitForSelector('.xend',{timeout:40000})}));
const pick=[!!(await A.$('.xend #xfm')),!!(await B.$('.xend #xfm'))];await A.click('#xag');await B.waitForSelector('#astg');
// فهد يغادر: يستمر المزاد لسالم بدون تعليق
await B.evaluate(()=>{leaveAll();hub()});await A.waitForTimeout(9000);const gone=await A.evaluate(()=>[AV.n,AV.b.join('/')]);
console.log(JSON.stringify({spec,hid,race,bad,same:new Set(res).size===1,res:res[0],pick,gone}),A.errs,B.errs,C.errs);await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
