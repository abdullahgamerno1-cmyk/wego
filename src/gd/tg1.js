const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const mk=async(name)=>{const c=await b.newContext({viewport:{width:400,height:860},deviceScaleFactor:1});const p=await c.newPage();
 p.on('pageerror',e=>errs.push(name+': '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(name+' console: '+m.text())});
 await p.addInitScript(n=>localStorage.setItem('wego-pf',JSON.stringify({n,av:'b1'})),name);await p.goto('http://127.0.0.1:8787/');
 if(await p.$('#okp'))await p.click('#okp');return p};
const p=await mk('سالم');await p.waitForSelector('.gc.g6');await p.waitForTimeout(800);await p.screenshot({path:'shots/gd-hub.png',fullPage:true});
await p.click('.gc.g6');await p.waitForSelector('#gdy');await p.waitForTimeout(700);await p.screenshot({path:'shots/gd-menu.png',fullPage:true});
await p.click('#gdy');await p.waitForSelector('.gdgrid');await p.waitForTimeout(1500);await p.screenshot({path:'shots/gd-grid.png',fullPage:true});
// solve 6 cells correctly, 1 wrong, using in-page data
const plan=await p.evaluate(()=>{const used=[];return GDV.g.ans.map((a,i)=>{const k=a.find(x=>!used.includes(x));used.push(k);return [i,k]})});
for(const [i,k] of plan.slice(0,5)){await p.click(`.gdx[data-i="${i}"]`);await p.waitForSelector('#gdq');await p.fill('#gdq',await p.evaluate(k=>GD[k][0],k));await p.waitForTimeout(150);
 await p.evaluate(k=>{const li=[...document.querySelectorAll('#gdsug li')].find(l=>+l.dataset.k===k);li.click()},k);await p.waitForTimeout(500)}
// hint on cell 5
await p.click('.gdx[data-i="5"]');await p.waitForSelector('#gdhb');await p.click('#gdhb');await p.waitForTimeout(600);await p.fill('#gdq','مي');await p.waitForTimeout(300);await p.screenshot({path:'shots/gd-sheet.png'});
// wrong answer: pick a player not valid
const bad=await p.evaluate(()=>GD.findIndex((x,k)=>!GDV.g.ans[5].includes(k)&&!GDV.own.includes(k)));
await p.fill('#gdq',await p.evaluate(k=>GD[k][0],bad));await p.waitForTimeout(200);await p.evaluate(k=>{const li=[...document.querySelectorAll('#gdsug li')].find(l=>+l.dataset.k===k);li.click()},bad);
await p.waitForTimeout(250);await p.screenshot({path:'shots/gd-wrong.png'});await p.waitForTimeout(800);
await p.click('#gdgv');await p.click('#my');await p.waitForTimeout(2500);await p.screenshot({path:'shots/gd-end.png',fullPage:true});
console.log('solo',await p.evaluate(()=>({own:GDV.own.filter(k=>k>=0).length,sc:gdScore(),left:GDV.left,st:GDV.st&&GDV.st.t})));
await p.click('.gdx[data-i="7"]');await p.waitForTimeout(600);await p.screenshot({path:'shots/gd-answers.png'});
await p.click('#gdrp');await p.fill('#gdrt','اختبار بلاغ');await p.click('#gdrs');await p.waitForTimeout(500);
// XO vs cpu
await p.click('#gdbk');await p.waitForSelector('#gxo');await p.click('#gxo');await p.waitForSelector('.gdgrid.xo');
for(let t=0;t<30;t++){const st=await p.evaluate(()=>GDV.xo&&{turn:GDV.xo.turn,end:GDV.xo.end});if(!st||st.end)break;
 if(st.turn==='me'){const mv=await p.evaluate(()=>{const own=GDV.xo.own;for(let i=0;i<9;i++)if(!own[i]){const f=gdFree(i);if(f.length)return[i,f[0]]}return null});if(!mv)break;
  await p.click(`.gdx[data-i="${mv[0]}"]`);await p.waitForSelector('#gdq');await p.fill('#gdq',await p.evaluate(k=>GD[k][0],mv[1]));await p.waitForTimeout(150);
  await p.evaluate(k=>{const li=[...document.querySelectorAll('#gdsug li')].find(l=>+l.dataset.k===k);li.click()},mv[1]);if(t===2)await p.screenshot({path:'shots/gd-xo.png',fullPage:true})}
 await p.waitForTimeout(1500)}
await p.waitForTimeout(800);await p.screenshot({path:'shots/gd-xo-end.png',fullPage:true});
console.log('xo',await p.evaluate(()=>({end:GDV.xo.end,own:GDV.xo.own.map(o=>o&&o.w)})));
// online
const h=await mk('مضيف');await h.click('.gc.g6');await h.waitForSelector('#gmk');await h.click('#gmk');await h.waitForSelector('.code');const code=await h.textContent('.code');
const g=await mk('ضيف');await g.click('.gc.g6');await g.waitForSelector('#gjn');await g.fill('#code',code);await g.click('#gjn');await g.waitForTimeout(1200);
await h.click('#gdgo');await h.waitForSelector('.gdgrid.xo');await g.waitForSelector('.gdgrid.xo');
for(let t=0;t<20;t++){const s=await h.evaluate(()=>GDV.room&&{turn:GDV.room.turn,ph:GDV.room.ph,p:GDV.room.p});if(!s||s.ph!=='play')break;
 const who=s.turn===s.p[0]?h:g;const mv=await who.evaluate(()=>{const own=GDV.room.own,u=own.filter(Boolean).map(o=>o.k);for(const i of [0,4,8,1,2,3,5,6,7])if(!own[i]){const f=GDV.g.ans[i].filter(k=>!u.includes(k));if(f.length)return[i,f[0]]}return null});
 await who.click(`.gdx[data-i="${mv[0]}"]`);await who.waitForSelector('#gdq');await who.fill('#gdq',await who.evaluate(k=>GD[k][0],mv[1]));await who.waitForTimeout(150);
 await who.evaluate(k=>{const li=[...document.querySelectorAll('#gdsug li')].find(l=>+l.dataset.k===k);li.click()},mv[1]);await who.waitForTimeout(700);if(t===1)await g.screenshot({path:'shots/gd-online.png',fullPage:true})}
await h.waitForTimeout(1000);await h.screenshot({path:'shots/gd-online-end.png',fullPage:true});
console.log('online',await h.evaluate(()=>({ph:GDV.room.ph,win:GDV.room.win,sc:Object.values(P).map(p=>p.sc)})));
console.log('errors',errs);await b.close()})();
