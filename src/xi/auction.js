/* ================= المزاد (اللعبة 10): 100 مليون لكل فريق، 11 مزاداً، ثم المباراة. يستخدم ملعب ومباراة تشكيلة الأحلام ================= */
let AV=null;   // حالة المزاد (من AU_new ضد الكمبيوتر، أو من السيرفر أونلاين)
const auM=n=>n+' مليون';
const XI_GAVEL=`<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="agw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5713a"/><stop offset=".5" stop-color="#8a4b20"/><stop offset="1" stop-color="#54290e"/></linearGradient><linearGradient id="agg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#f0b93c"/><stop offset="1" stop-color="#a86f10"/></linearGradient></defs><g class="agb"><ellipse cx="42" cy="108" rx="36" ry="8" fill="#000" opacity=".35"/><path d="M8 96h68v7q0 6-34 6T8 103z" fill="url(#agw)"/><ellipse cx="42" cy="96" rx="34" ry="7.5" fill="#a8652f"/><ellipse cx="42" cy="95" rx="25" ry="5" fill="#c98548"/></g><g class="agh"><rect x="52" y="49" width="62" height="10" rx="5" fill="url(#agw)" transform="rotate(24 52 54)"/><g transform="rotate(24 44 50)"><rect x="29" y="22" width="30" height="58" rx="5" fill="url(#agw)"/><rect x="26" y="19" width="36" height="12" rx="4" fill="#7a3f19"/><rect x="26" y="71" width="36" height="12" rx="4" fill="#7a3f19"/><rect x="28" y="33" width="32" height="5" rx="2" fill="url(#agg)"/><rect x="28" y="64" width="32" height="5" rx="2" fill="url(#agg)"/></g></g></svg>`;
const auArt=()=>`<div class='aart'>${XI_GAVEL}<b class='aa1'>94</b><i class='aa2'>100م</i></div>`;

/* بطاقة لاعب مكشوفة: التقييم والمركز والشعار والاسم والعلم */
function auCard(k,code,cls){const p=GD[k],c=xiClub(k);return `<div class="xc auc ${xiTier(XR[k])} ${cls||''}"><span class="xr">${XR[k]}</span><span class="xpo">${XI_SS[code]}</span><span class="aub">${c?xiCrest(c,56):`<em>${xiFl(p[2])}</em>`}</span><b class="xn">${esc(xiNm(k))}</b><span class="xm"><i>${xiFl(p[2])}</i></span></div>`}

/* ---------- القائمة واللوبي ---------- */
const AU_HOW='كل فريق يبدأ بـ100 مليون. في كل مركز يُعرض <b>نجم</b> وبجانبه <b>لاعب مخفي</b>: الفائز بالمزاد يدفع ويأخذ النجم، والخاسر يأخذ المخفي مجاناً، وقد يطلع قوياً أو عادياً. بعد 11 مزاداً تُلعب المباراة.';
function auMenu(){xiStop();const head=`${logo()}<div class="xig aug"><p class="sub">المزاد: 100 مليون و11 نجماً تتنافسون عليهم</p><button class="btn alt" id="hm" style="width:auto;margin:0 auto 12px;padding:8px 22px">← الرئيسية</button>`;
 app.innerHTML=head+'<div class="card center" id="xil"><p class="sub">جارٍ تجهيز القاعة…</p></div></div>';$('#hm').onclick=hub;
 xiLoad().then(()=>{if(!$('#xil')||!$('.aug'))return;const st=LS.get('wg-a-stats',{p:0,w:0});let lv=LS.get('wg-a-lv',2);
  app.innerHTML=head+`<div class="card ahow">${XI_GAVEL}<div><b>كيف تلعب؟</b><p class="hint">${AU_HOW}</p></div></div>
  <div class="card"><b>خطة المباراة</b><p class="hint" style="text-align:start;margin:2px 0 0">الفريقان يلعبان بنفس الخطة.</p>${xiFmPick()}</div>
  <div class="card"><b>ضد الكمبيوتر</b><div class="seg" id="xlv">${Object.entries(XI_LVN).map(([k,n])=>`<button data-v="${k}" class="${+k===lv?'on':''}">${n}</button>`).join('')}</div><button class="btn" id="xso">ابدأ المزاد</button><p class="hint">لعبت ${st.p} · فزت ${st.w}</p></div>
  <div class="card"><b>مع صديق (أونلاين)</b><p class="hint" style="text-align:start;margin:4px 0">زايد على صديقك مباشرة. البقية يتفرجون.</p>
  <button class="btn" id="xmk" ${canOnline?'':'disabled'}>إنشاء غرفة خاصة</button><input id="code" maxlength="4" placeholder="رمز الغرفة" aria-label="رمز الغرفة" style="text-align:center;letter-spacing:6px;direction:ltr" ${canOnline?'':'disabled'}><button class="btn alt" id="xjn" ${canOnline?'':'disabled'}>انضم إلى غرفة</button><div class="err" id="err"></div></div></div>`;
  $('#hm').onclick=hub;xiFmBind(0);
  $('#xlv').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('#xlv').children].forEach(x=>x.classList.toggle('on',x===b));lv=+b.dataset.v;LS.set('wg-a-lv',lv)};
  $('#xso').onclick=()=>auSolo(lv);$('#xmk').onclick=()=>guard(()=>create('au'));$('#xjn').onclick=()=>guard(join)}).catch(()=>{const e=$('#xil');if(e)e.innerHTML='<p class="sub">تعذّر تحميل اللعبة. تحقق من الاتصال وحاول مرة ثانية.</p>'})}
function auLobby(){const host=net&&net.host;
 app.innerHTML=`${logo()}<div class="xig aug"><div class="card center"><p class="sub">رمز الغرفة</p><div class="code">${net.code}</div><p class="hint">أرسل الرمز أو انسخ الرابط لصديقك.</p><button class="btn alt" id="cp">نسخ الرابط</button></div>
 <div class="card ahow">${XI_GAVEL}<div><b>طريقة اللعب</b><p class="hint">${AU_HOW}</p></div></div>
 ${host?`<div class="card"><b>خطة المباراة</b><p class="hint" style="text-align:start;margin:2px 0 0">الفريقان يلعبان بنفس الخطة.</p>${xiFmPick()}</div>`:''}
 <div class="card"><ul id="lb" class="lb">${lb()}</ul>${host?'<button class="btn" id="xigo">ابدأ المزاد</button><p class="hint" id="xineed"></p>':'<p class="hint" id="xiw">بانتظار المضيف ليبدأ…</p>'}</div></div>`;
 $('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='تم النسخ'}catch(x){e.target.textContent='انسخ الرابط من شريط العنوان'}};
 if(host){xiFmBind(1);$('#xigo').onclick=()=>emit('astart',{})}xiLobbyList()}

/* ---------- قاعة المزاد ---------- */
function auScreen(){scrollTo(0,0);const m=XV.side,o=1-m,w=(s,c)=>`<div class="aw ${c}" data-w="${s}"><b>${esc(XV.names[s]||'')}</b><span class="awm"><i>${AU_B}</i> مليون</span><small></small></div>`;
 app.innerHTML=`<div class="xig aug aus">${XI_DEFS}<div id="wmsg"></div><div class="awr">${w(m,'me')}<div class="anx"><small>المزاد</small><b id="anx">1</b><small>من 11</small></div>${w(o,'op')}</div>
 <div class="astg" id="astg"><div class="acu"></div><div class="aspot"></div><b class="apos" id="apos"></b><div class="acs"><div class="amain" id="amain"></div><div class="aalt" id="aalt"></div></div><div class="ahm" id="ahm"></div></div>
 <div class="apr"><div class="apx"><b id="apr">—</b><span id="ahi" aria-live="polite"></span></div><div class="xtm" id="xtm"><span>12</span></div></div>
 ${XV.spec?'':`<div class="abt" id="abt"><button data-a="1"></button><button data-a="5"></button><button data-a="10"></button><button class="aps" data-a="0">انسحب</button></div>`}
 <div class="xvps aups">${auPitch(m)}${auPitch(o)}</div>
 <button class="btn alt xquit" id="xq">${XV.mode==='room'?'خروج':'انسحاب من اللعبة'}</button></div>`;
 $('#xq').onclick=()=>{if(XV.mode==='room'){leaveAll();hub()}else auMenu()};
 const bt=$('#abt');if(bt)bt.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=+b.dataset.a;a?auBid(AV.pr+a):auPass()}}
function auPitch(s){return `<div class="xvp ${s===XV.side?'a':'b'} ${AV.f===2?'n5':''}" data-p="${s}">${XI_FM[AV.f].s.map((x,i)=>`<div class="aus1" data-s="${i}" style="left:${x[2]}%;top:${x[3]}%"></div>`).join('')}</div>`}
function auDraw(){const a=AV,m=XV.side,stg=$('#astg');if(!stg||!a.lot&&a.ph!=='done')return;
 const wait=a.ph==='sold'&&XV.rv!==a.seed+':'+a.n;   // لا نكشف البديل في الملعب قبل قلب بطاقته
 for(const s of [0,1]){const w=$(`.aw[data-w="${s}"]`),t=wait?a.t[s].map((k,i)=>i===a.lot[0]?-1:k):a.t[s],f=t.filter(k=>k>=0);w.querySelector('i').textContent=a.b[s];w.classList.toggle('lead',a.ph==='bid'&&a.hi===s);
  w.querySelector('small').textContent=f.length?'التقييم '+Math.round(f.reduce((x,k)=>x+XR[k],0)/f.length):'لا يوجد لاعبون بعد';
  document.querySelectorAll(`.xvp[data-p="${s}"] .aus1`).forEach(el=>{const i=+el.dataset.s,k=t[i],c=(a.ph==='bid'||wait)&&a.lot&&a.lot[0]===i,key=k+'|'+c;if(el.dataset.k===key)return;el.dataset.k=key;el.innerHTML=k>=0?`<div class="xvd ${xiTier(XR[k])}"><b>${XR[k]}</b><span>${esc(xiNm(k))}</span></div>`:`<i class="${c?'c':''}"></i>`})}
 if(a.ph==='done')return;
 const [sl,k]=a.lot,code=XI_FM[a.f].s[sl][0];
 if(+stg.dataset.n!==a.n){stg.dataset.n=a.n;$('#anx').textContent=a.n+1;$('#apos').textContent=XI_SN[code];$('#ahm').className='ahm';
  $('#amain').innerHTML=auCard(k,code);$('#aalt').innerHTML='<small>الخاسر يأخذ</small>'+`<div class="aflip">${xiCard(0,code,'',1)}</div>`;SFX.play('whoosh',120)}
 const pr=$('#apr'),hi=$('#ahi');pr.textContent=a.pr?auM(a.pr):'افتح المزاد';hi.textContent=a.hi<0?'لم يزايد أحد بعد':a.hi===m&&!XV.spec?'أنت الأعلى الآن':'الأعلى: '+XV.names[a.hi];hi.className=a.hi<0?'':a.hi===m?'me':'op';
 const bt=$('#abt');if(bt){const mine=a.hi===m,on=a.ph==='bid';[...bt.children].forEach(b=>{const n=+b.dataset.a;if(!n){b.disabled=!on||mine;return}b.disabled=!on||mine||a.pr+n>a.b[m];const h=`<b>${a.pr+n}</b><small>+${n}</small>`;if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}})}
 if(a.ph==='sold'&&+stg.dataset.x!==a.n){stg.dataset.x=a.n;auSold()}}
/* المطرقة، ثم تنقلب بطاقة البديل المخفي، ثم تطير البطاقتان: النجم للفائز والبديل للخاسر */
function auSold(){const a=AV,s=a.sold,n=a.n,won=!XV.spec&&s.w===XV.side,h=$('#ahm'),run=XV.run;
 h.innerHTML=`${XI_GAVEL}<b>${s.free?'القرعة!':'بيعت!'}</b><span>${won?'النجم لك':'النجم لـ'+esc(XV.names[s.w])}${s.pr?' بـ'+auM(s.pr):' مجاناً'}</span>`;h.className='ahm on '+(won?'w':'l');
 SFX.play('stamp');setTimeout(()=>{if(run===XV.run)SFX.play(won?'win':'coin')},260);if(won&&navigator.vibrate)try{navigator.vibrate(40)}catch(e){}
 const fly=(from,side)=>{const el=$(from+' .xc'),d=$(`.xvp[data-p="${side}"] .aus1[data-s="${a.lot[0]}"]`);if(!el||!d||!el.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const p=el.getBoundingClientRect(),q=d.getBoundingClientRect(),c=el.cloneNode(true);
  c.style.cssText=`position:fixed;left:${p.left}px;top:${p.top}px;width:${p.width}px;height:${p.height}px;margin:0;z-index:60;pointer-events:none`;($('.aus')||document.body).appendChild(c);el.style.visibility='hidden';
  c.animate([{transform:'none'},{transform:`translate(${q.left-p.left-p.width/2+q.width/2}px,${q.top-p.top-p.height/2+q.height/2}px) scale(.3)`,opacity:.3}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>c.remove()};
 const ok=()=>run===XV.run&&AV.n===n&&AV.ph==='sold'&&$('#astg'),at=(ms,f)=>setTimeout(()=>{if(ok())f()},ms),[sl,k,z]=a.lot;
 at(1350,()=>{const el=$('#aalt'),d=XR[z]-XR[k],good=d>=0||XR[z]>=87;el.innerHTML=`<small class="${good?'g':''}">${d>0?'أقوى من النجم!':good?'طلع نجم!':XR[z]>=83?'لاعب جيد':'لاعب عادي'}</small><div class="aflip on">${auCard(z,XI_FM[a.f].s[sl][0],'sm')}</div>`;SFX.play(good?'coin':'whoosh')});
 at(2850,()=>{fly('#amain',s.w);fly('#aalt',1-s.w)});
 at(3400,()=>{XV.rv=a.seed+':'+n;auDraw()})}
function auTm(){const el=$('#xtm'),a=AV;if(!$('#astg')){xiStop();return}if(!el)return;const on=a.ph==='bid';el.style.visibility=on?'':'hidden';if(!on)return;
 const l=Math.max(0,a.end-Date.now()),full=a.hi<0?12000:7000;el.style.setProperty('--p',Math.min(1,l/full));el.firstChild.textContent=Math.min(12,Math.ceil(l/1000));el.classList.toggle('low',l<3500)}
function auBid(v){if(XV.mode==='room'){emit('abid',{n:AV.n,v});return}
 if(AU_bid(AV,0,v,Date.now())){SFX.play('coin');auDraw();auCpu()}}
function auPass(){if(XV.mode==='room'){emit('apass',{n:AV.n});return}
 if(AU_pass(AV,0,Date.now())){auDraw();auCpu()}}

/* ---------- ضد الكمبيوتر ---------- */
function auSolo(lv){xiStop();const f=xiF(),seed=(Math.random()*4294967296)>>>0;AV=AU_new(seed,f);
 XV=Object.assign(XV,{mode:'solo',au:1,lv,f:[f,f],seed,t:AV.t,res:null,side:0,spec:false,busy:false,room:null,names:[PF.n||'أنت','الكمبيوتر'],ended:false});
 AU_next(AV,Date.now()+700);auScreen();auDraw();auCpu();
 XV.tm=setInterval(()=>{if(AV.ph!=='done'&&AU_tick(AV,Date.now())){auDraw();auCpu();
  if(AV.ph==='done'){xiStop();XV.res=XI_sim(seed,AV.t[0],AV.t[1],f,f);const run=XV.run;setTimeout(()=>{if(run===XV.run&&$('#astg'))xiVs(Date.now()+6000)},900);return}}auTm()},200)}
/* الكمبيوتر يحدد أقصى مبلغ لكل مزاد ثم يزايد حتى يصل إليه */
function auCpu(){clearTimeout(XV.ai);const a=AV;if(a.ph!=='bid'||a.hi===1)return;if(a.vn!==a.n){a.vn=a.n;a.v=AU_val(a,1,XV.lv,Math.random)}
 const run=XV.run,n=a.n;XV.ai=setTimeout(()=>{if(run!==XV.run||AV!==a||a.n!==n||!$('#astg')||a.ph!=='bid'||a.hi===1)return;const left=Math.min(a.v,a.b[1])-a.pr;
  if(left<1){if(a.b[1]>0||a.hi===0){if(AU_pass(a,1,Date.now())){wToast('الكمبيوتر انسحب');auDraw()}}return}
  const st=left>=18&&Math.random()<.45?10:left>=6&&Math.random()<.5?5:1+Math.floor(Math.random()*Math.min(3,left));if(AU_bid(a,1,a.pr+st,Date.now())){SFX.play('pop');auDraw()}},(a.pr?900:2000)+Math.random()*1700)}

/* ---------- أونلاين ---------- */
function auRoute(prev,r){if(!window.XI_sim){app.innerHTML=`${logo()}<div class="card center xig aug"><p class="sub">جارٍ تجهيز القاعة…</p></div>`;xiLoad().then(()=>{if(R&&R.game==='au')auRoute(null,R)});return}
 if(r.status==='lobby'){xiStop();XV.room=null;if(prev&&prev.status==='lobby'&&prev.game==='au'&&$('#xigo,#xiw'))xiLobbyList();else auLobby();return}
 if(r.status==='play'&&r.au)auUpdate(r.au)}
function auUpdate(s){const prev=XV.room,side=s.p.indexOf(me.id),off=Date.now()-s.sv;XV.room=s;XV.mode='room';XV.au=1;XV.side=side<0?0:side;XV.spec=side<0;XV.seed=s.seed;XV.f=[s.f,s.f];XV.names=s.p.map(id=>(P[id]||{n:'؟'}).n);
 const fresh=!prev||prev.seed!==s.seed;
 if(s.ph==='done'){if(s.res&&(fresh||!prev.res)){AV=s;XV.t=s.t;XV.res=s.res;if($('#astg')){auDraw()}xiVs(s.t0+off)}return}
 AV=Object.assign({},s,{end:s.end+off});XV.t=AV.t;
 if(fresh||!$('#astg')){xiStop();XV.ended=false;auScreen();XV.tm=setInterval(auTm,200)}
 else if(prev.n===s.n&&s.pr>prev.pr&&s.ph==='bid')SFX.play(s.hi===XV.side&&!XV.spec?'coin':'pop');
 auDraw()}
function auNames(){const s=XV.room;if(!s)return;XV.names=s.p.map(id=>(P[id]||{n:'؟'}).n);[0,1].forEach(i=>{const e=$(`.aw[data-w="${i}"]>b`);if(e)e.textContent=XV.names[i]})}
