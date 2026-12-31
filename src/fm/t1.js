// حفظ سحابي: جهاز أ يلعب ويحفظ، جهاز ب يستعيد بالرمز
const {chromium,devices}=require('playwright');const B='http://127.0.0.1:8787/';
(async()=>{const b=await chromium.launch();const errs=[];
 const mk=async()=>{const c=await b.newContext({...devices['Pixel 7']});await c.addInitScript(()=>localStorage.setItem('wego-pf',JSON.stringify({n:'سالم',av:'b1'})));const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});await p.goto(B);if(await p.$('#okp'))await p.click('#okp');await p.waitForSelector('.gc.g7');await p.waitForTimeout(600);await p.click('.gc.g7');await p.waitForTimeout(1500);return p};
 const A=await mk();console.log('A ok');
 const st1=await A.evaluate(()=>FM.cst);
 await A.evaluate(()=>{FM.s.coins=777;FM.s.lv=5;fmSave()});
 await A.click('#fmcl');await A.waitForTimeout(300);await A.click('#fmsvn');await A.waitForTimeout(1500);
 const code=await A.textContent('#fmcode'),st2=await A.evaluate(()=>FM.cst),txt=await A.textContent('#fmclst');
 const Bp=await mk();console.log('B ok');const before=await Bp.evaluate(()=>FM.s.coins);
 await Bp.click('#fmcl');await Bp.waitForTimeout(300);await Bp.fill('#fmin','bad');await Bp.click('#fmrs');await Bp.waitForTimeout(300);const er=await Bp.textContent('#fmine');
 await Bp.fill('#fmin',code);await Bp.click('#fmrs');await Bp.waitForTimeout(800);await Bp.click('#fmyes');await Bp.waitForTimeout(500);
 const after=await Bp.evaluate(()=>({c:FM.s.coins,lv:FM.s.lv,acc:LS.get('wg-farm-acc')}));
 // إعادة الفتح على ب: يجب أن تبقى المزرعة المستعادة
 await Bp.reload();await Bp.waitForTimeout(800);if(await Bp.$('#okp'))await Bp.click('#okp');await Bp.waitForSelector('.gc.g7');await Bp.waitForTimeout(600);await Bp.click('.gc.g7');await Bp.waitForTimeout(1500);console.log('reload ok');const re=await Bp.evaluate(()=>({c:FM.s.coins,cst:FM.cst}));
 // التقدم على أ أحدث: يجب أن يصل لـ ب عند الفتح
 await A.evaluate(()=>{FM.s.coins=999;fmSave();fmCloudPush()});await A.waitForTimeout(1200);
 await Bp.click('#fmex');await Bp.waitForSelector('.gc.g7');await Bp.waitForTimeout(600);await Bp.click('.gc.g7');await Bp.waitForTimeout(1500);const sync=await Bp.evaluate(()=>FM.s.coins);
 console.log(JSON.stringify({st1,st2,txt,code,before,er,after,re,sync}),errs);await b.close()})();
