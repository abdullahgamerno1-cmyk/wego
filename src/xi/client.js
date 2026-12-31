/* ================= تشكيلة الأحلام (اللعبة 9): اختر الخطة وابنِ تشكيلتك من نجوم الكرة ثم شاهد المباراة ================= */
let XV={mode:'',lv:2,seed:0,t:[[],[]],n:[0,0],of:[null,null],endL:[0,0],res:null,side:0,spec:false,tm:0,ai:0,busy:false,room:null,names:['',''],t0:0,run:0,ended:false,lk:[0,0],lsel:false,f:[0,0],au:0};
const XI_BIG=['ريال مدريد','برشلونة','بايرن ميونخ','مانشستر يونايتد','ليفربول','ميلان','يوفنتوس','مانشستر سيتي','إنتر ميلان','آرسنال','تشيلسي','باريس سان جيرمان','أياكس','بوروسيا دورتموند','أتلتيكو مدريد'];
const XI_LVN={1:'سهل',2:'متوسط',3:'صعب'};
const XI_MPM=380;   // مللي ثانية لكل دقيقة مباراة (90 دقيقة ≈ 34 ثانية)
function xiLoad(){if(window.XI_sim)return Promise.resolve();return gdLoad().then(()=>{if(window.XI_sim)return;if(!xiLoad.p)xiLoad.p=new Promise((ok,no)=>{const s=document.createElement('script');s.src='/xi.js?v=5';s.onload=ok;s.onerror=()=>{xiLoad.p=null;no()};document.head.appendChild(s)});return xiLoad.p})}
function xiStop(){clearInterval(XV.tm);clearTimeout(XV.ai);XV.run++;XV.tm=0}
const xiFl=n=>GDFL[n]||(n==='صربيا والجبل الأسود'?'🇷🇸':'🏳️');
const XI_FIX={'راوول غونزاليس':'راؤول غونزاليس'};
const xiNm=k=>XI_FIX[GD[k][0]]||GD[k][0];
function xiClub(k){const cl=GD[k][5].split('|'),cr=window.GDCR||[];for(const b of XI_BIG)if(cl.includes(b)&&cr.includes(b))return b;for(let i=cl.length-1;i>=0;i--)if(cr.includes(cl[i]))return cl[i];return null}
const xiTier=r=>r>=90?'xti':r>=85?'xta':'xts';
const xiHue=k=>[...GD[k][0]].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,0);
const xiCrest=(c,z)=>c?`<img class='xcr' src='/crest/${encodeURIComponent(c)}.webp' alt='' width='${z}' height='${z}' loading='lazy' decoding='async'>`:'';
const xiFace=()=>`<span class='xq' aria-hidden='true'>?</span>`;
const XI_DEFS=`<svg width='0' height='0' style='position:absolute' aria-hidden='true'><defs><linearGradient id='xish' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#fff' stop-opacity='.22'/><stop offset='1' stop-color='#000' stop-opacity='.25'/></linearGradient></defs></svg>`;
/* الخطة المختارة تُحفظ على الجهاز، وتُرسل للغرفة عند اللعب أونلاين */
const xiF=()=>{const f=LS.get('wg-x-fm',0);return XI_FM[f]?f:0};
const xiSl=s=>XI_FM[XV.f[s]].s,xiOrd=s=>XI_FM[XV.f[s]].o;
function xiFmPick(){const c=xiF();return `<div class="xfm" id="xfm" role="radiogroup" aria-label="خطة الفريق">${XI_FM.map((F,i)=>`<button type="button" role="radio" aria-checked="${i===c}" data-f="${i}"><span class="xfp" aria-hidden="true">${F.s.map(s=>`<i class="${s[1]}" style="left:${s[2]}%;top:${s[3]}%"></i>`).join('')}</span><b>${F.n}</b><small>${F.d}</small></button>`).join('')}</div>`}
function xiFmBind(online){const el=$('#xfm');if(!el)return;if(online)emit('xform',{f:xiF()});
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;LS.set('wg-x-fm',+b.dataset.f);[...el.children].forEach(x=>x.setAttribute('aria-checked',x===b));SFX.play('pop');if(online)emit('xform',{f:+b.dataset.f})}}
/* بطاقة اللاعب: التقييم، المركز، الصورة الظلية، الاسم، العلم وشعار النادي */
function xiCard(k,slot,extra,hide){const r=XR[k],p=GD[k],c=hide?0:xiClub(k);
 return `<div class='xc ${hide?'xhd':xiTier(r)}'${hide?'':` title='${esc(p[0])}'`}>${hide?'':`<span class='xr'>${r}</span>`}<span class='xpo'>${XI_SS[slot]}</span>${xiFace()}${hide?'':`<b class='xn'>${esc(xiNm(k))}</b>`}${hide?'':`<span class='xm'><i>${xiFl(p[2])}</i>${xiCrest(c,18)}</span>`}${extra||''}</div>`}

/* ---------- القائمة ---------- */
function xiMenu(){xiStop();
 app.innerHTML=`${logo()}<div class="xig"><p class="sub">تشكيلة الأحلام: اختر خطتك و11 نجماً ثم المباراة</p><button class="btn alt" id="hm" style="width:auto;margin:0 auto 12px;padding:8px 22px">← الرئيسية</button><div class="card center" id="xil"><p class="sub">جارٍ تجهيز اللاعبين…</p></div></div>`;
 $('#hm').onclick=hub;
 xiLoad().then(()=>{if(!$('#xil'))return;const st=LS.get('wg-x-stats',{p:0,w:0,l:0,best:0});let lv=LS.get('wg-x-lv',2);
  app.innerHTML=`${logo()}<div class="xig">${XI_DEFS}<p class="sub">تشكيلة الأحلام: اختر خطتك و11 نجماً ثم المباراة</p><button class="btn alt" id="hm" style="width:auto;margin:0 auto 12px;padding:8px 22px">← الرئيسية</button>
  <div class="card"><b>اختر خطتك</b>${xiFmPick()}</div>
  <div class="card"><b>ضد الكمبيوتر</b><div class="seg" id="xlv">${Object.entries(XI_LVN).map(([k,n])=>`<button data-v="${k}" class="${+k===lv?'on':''}">${n}</button>`).join('')}</div><button class="btn" id="xso">ابدأ التشكيلة</button><p class="hint">لعبت ${st.p} · فزت ${st.w} · أعلى تقييم ${st.best||'—'}</p></div>
  <div class="card"><b>مع صديق (أونلاين)</b><p class="hint" style="text-align:start;margin:4px 0">كل لاعب يبني تشكيلته في نفس الوقت، ثم تتواجه التشكيلتان. البقية يتفرجون.</p>
  <button class="btn" id="xmk" ${canOnline?'':'disabled'}>إنشاء غرفة خاصة</button><input id="code" maxlength="4" placeholder="رمز الغرفة" style="text-align:center;letter-spacing:6px;direction:ltr" ${canOnline?'':'disabled'}><button class="btn alt" id="xjn" ${canOnline?'':'disabled'}>انضم إلى غرفة</button><div class="err" id="err"></div></div>
  <div class="card xhero"><div class="xhart">${xiMiniArt()}</div><div><b>كيف تلعب؟</b><p class="hint" style="text-align:start;margin:6px 0 0">اختر خطتك أولاً. في كل مركز تظهر لك 4 بطاقات مخفية لنجوم يلعبون في هذا المركز فعلاً، اختر واحدة خلال 15 ثانية حتى تكتمل تشكيلتك. بعدها تُلعب المباراة ونعرف الفائز.</p></div></div></div>`;
  $('#hm').onclick=hub;
  xiFmBind(0);
  $('#xlv').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('#xlv').children].forEach(x=>x.classList.toggle('on',x===b));lv=+b.dataset.v;LS.set('wg-x-lv',lv)};
  $('#xso').onclick=()=>xiSolo(lv);
  $('#xmk').onclick=()=>guard(()=>create('xi'));$('#xjn').onclick=()=>guard(join)}).catch(()=>{const e=$('#xil');if(e)e.innerHTML='<p class="sub">تعذّر تحميل اللعبة. تحقق من الاتصال وحاول مرة ثانية.</p>'})}
const XI_MINI=[[50,89],[13,69],[37,73],[63,73],[87,69],[22,48],[50,52],[78,48],[17,25],[50,18],[83,25]];
function xiMiniArt(){return `<div class='xmini'>${XI_MINI.map((s,i)=>`<i style='left:${s[0]}%;top:${s[1]}%;animation-delay:${-i*.37}s'></i>`).join('')}<b class='xmc1'>94</b><b class='xmc2'>91</b></div>`}

/* ---------- شاشة الاختيار ---------- */
function xiDraftScreen(){scrollTo(0,0);const me0=XV.side,op=1-me0;
 app.innerHTML=`<div class="xig xdr">${XI_DEFS}<div id="wmsg"></div>
 <div class="xtop"><div class="xme"><b>${esc(XV.spec?XV.names[0]:'تشكيلتك')}</b><span><em class="xff">${XI_FM[XV.f[me0]].n}</em> التقييم <i id="xovr">—</i></span></div><div class="xvb">VS</div><div class="xop"><b id="xopn">${esc(XV.names[op]||'الخصم')}</b><span class="xdots" id="xdots">${'<i></i>'.repeat(11)}</span></div></div>
 <div class="xpitch" id="xpitch"><div class="xpm"></div>${XV.spec?'':'<button class="xluck" id="xlk" disabled>🍀 بطاقة الحظ</button>'}${xiSl(me0).map((s,i)=>`<div class="xsl" data-s="${i}" style="left:${s[2]}%;top:${s[3]}%"></div>`).join('')}</div>
 <div class="xpk" id="xpk"><div class="xph"><div><small id="xpn"></small><b id="xpt"></b></div><div class="xtm" id="xtm"><span>15</span></div></div><div class="xops" id="xops"></div></div>
 ${XV.mode==='room'?'<button class="btn alt xquit" id="xq">خروج</button>':'<button class="btn alt xquit" id="xq">انسحاب</button>'}</div>`;
 $('#xq').onclick=()=>{if(XV.mode==='room'){leaveAll();hub()}else xiMenu()};
 $('#xops').onclick=e=>{const b=e.target.closest('.xopt');if(b&&!b.disabled)xiPick(+b.dataset.i)};
 const lb=$('#xlk');if(lb)lb.onclick=()=>{if(XV.lk[XV.side])return;XV.lsel=!XV.lsel;xiLuckUi();if(XV.lsel)wToast('اضغط على لاعب في تشكيلتك لتبديله')};
 $('#xpitch').addEventListener('click',e=>{const el=e.target.closest('.xsl.on');if(XV.lsel&&el)xiUseLuck(+el.dataset.s)})}
/* بطاقة الحظ: مرة واحدة، تبدّل لاعباً من تشكيلتك بلاعب عشوائي لنفس المركز */
function xiLuckUi(){const b=$('#xlk'),pt=$('#xpitch');if(!b)return;const s=XV.side,used=XV.lk[s],has=XV.t[s].some(k=>k>=0);
 if(used||!has)XV.lsel=false;b.disabled=!!used||!has;b.textContent=used?'🍀 استُخدمت':XV.lsel?'✕ إلغاء':'🍀 بطاقة الحظ';b.classList.toggle('on',XV.lsel);b.classList.toggle('used',!!used);if(pt)pt.classList.toggle('xlsel',XV.lsel)}
function xiLuckFx(s,sl,o,k,who){if(XV.spec||s!==XV.side){wToast(`🍀 ${who} استخدم بطاقة الحظ`);return}
 const el=$(`#xpitch .xsl[data-s="${sl}"]`);if(el){el.classList.remove('xlkf');void el.offsetWidth;el.classList.add('xlkf')}
 SFX.play(XR[k]>=XR[o]?'win':'bad');wToast(`🍀 خرج ${xiNm(o)} (${XR[o]}) ودخل ${xiNm(k)} (${XR[k]})`)}
function xiUseLuck(sl){const s=XV.side;if(XV.lk[s]||XV.busy||XV.spec)return;XV.lsel=false;
 if(XV.mode==='room'){emit('xluck',{sl});xiLuckUi();return}
 const o=XV.t[s][sl];if(o<0)return;const k=XI_luck(Math.random,XV.f[s],sl,xiExcl().concat(XV.of[s]||[]));if(k<0)return;
 XV.t[s][sl]=k;XV.lk[s]=1;xiDraftDraw();xiLuckFx(s,sl,o,k)}
function xiPitch(t,cur){const pt=$('#xpitch');if(!pt)return;
 pt.querySelectorAll('.xsl').forEach(el=>{const i=+el.dataset.s,k=t[i],key=k>=0?'k'+k:'e'+(i===cur?'c':'');if(el.dataset.k===key)return;el.dataset.k=key;
  el.classList.toggle('cur',i===cur);el.classList.toggle('on',k>=0);
  el.innerHTML=k>=0?`<div class="xmc ${xiTier(XR[k])}"><b>${XR[k]}</b><i>${xiFl(GD[k][2])}</i><span>${esc(xiNm(k))}</span></div>`:`<span class="xe">${XI_SS[xiSl(XV.side)[i][0]]}</span>`});
 const f=t.filter(k=>k>=0),o=$('#xovr');if(o)o.textContent=f.length?Math.round(f.reduce((s,k)=>s+XR[k],0)/f.length):'—';xiLuckUi()}
function xiDraftDraw(){const s=XV.side,t=XV.t[s],n=XV.n[s],op=1-s;
 const cur=n<11?xiOrd(s)[n]:-1;xiPitch(t,cur);
 const dots=$('#xdots');if(dots)[...dots.children].forEach((d,i)=>d.classList.toggle('on',i<XV.n[op]));
 const on=$('#xopn');if(on)on.textContent=XV.names[op]||'الخصم';
 const pk=$('#xpk');if(!pk)return;
 if(XV.spec){pk.innerHTML=`<div class="xwait"><b>تتفرج على المواجهة</b><p class="hint">${esc(XV.names[0])} ${XV.n[0]}/11 · ${esc(XV.names[1])} ${XV.n[1]}/11</p></div>`;return}
 if(n>=11){pk.innerHTML=`<div class="xwait"><div class="xspin"></div><b>تشكيلتك جاهزة!</b><p class="hint">بانتظار ${esc(XV.names[op]||'الخصم')}… (${XV.n[op]}/11)</p></div>`;return}
 if(!$('#xops')){pk.innerHTML=`<div class="xph"><div><small id="xpn"></small><b id="xpt"></b></div><div class="xtm" id="xtm"><span>15</span></div></div><div class="xops" id="xops"></div>`;$('#xops').onclick=e=>{const b=e.target.closest('.xopt');if(b&&!b.disabled)xiPick(+b.dataset.i)}}
 const of=XV.of[s]||[],key=n+':'+of.join(',');$('#xpn').textContent='اختيار '+(n+1)+' من 11';$('#xpt').textContent='اختر '+XI_SN[xiSl(s)[cur][0]];
 const ops=$('#xops');if(ops.dataset.k===key)return;ops.dataset.k=key;
 ops.innerHTML=of.map((k,i)=>`<button class="xopt" data-i="${i}" style="animation-delay:${i*.07}s" aria-label="لاعب مجهول">${xiCard(k,xiSl(s)[cur][0],'',1)}</button>`).join('');
 SFX.play('whoosh',120)}
function xiTick(){if(!$('#xpitch')){xiStop();return}const s=XV.side,el=$('#xtm');
 if(XV.spec||XV.n[s]>=11){if(el)el.style.visibility='hidden';return}
 const left=Math.max(0,XV.endL[s]-Date.now());if(el){el.style.visibility='';el.style.setProperty('--p',left/XI_PT);el.firstChild.textContent=Math.ceil(left/1000);el.classList.toggle('low',left<5000)}
 if(left<=0&&!XV.busy&&XV.mode==='solo'){const of=XV.of[s];xiPick(Math.floor(Math.random()*of.length),1)}}
/* الاختيار: البطاقة تطير إلى مكانها في الملعب */
function xiPick(i,auto){const s=XV.side;if(XV.busy||XV.spec||XV.n[s]>=11)return;const of=XV.of[s];if(!of||!of[i]&&of[i]!==0)return;
 const k=of[i],slot=xiOrd(s)[XV.n[s]],btn=$(`#xops .xopt[data-i="${i}"]`),dst=$(`#xpitch .xsl[data-s="${slot}"]`);XV.busy=true;
 SFX.play(auto?'bad':'pop');if(auto)wToast('انتهى الوقت، اخترنا لك '+xiNm(k));
 if(btn&&dst&&btn.animate){const a=btn.getBoundingClientRect(),b=dst.getBoundingClientRect(),cl=btn.cloneNode(true);cl.classList.add('xfly');cl.style.cssText=`position:fixed;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;margin:0;z-index:60;pointer-events:none`;document.body.appendChild(cl);
  const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
  cl.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx*.5}px,${dy*.5-40}px) scale(.8) rotate(-6deg)`,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.42)`,opacity:.2}],{duration:460,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>cl.remove()}
 $('#xops').querySelectorAll('.xopt').forEach(b=>{b.disabled=true;if(b!==btn)b.classList.add('fade')});if(btn)btn.classList.add('took');
 if(XV.mode==='room'){emit('xpick',{i,n:XV.n[s]});setTimeout(()=>{XV.busy=false},3000);return}
 setTimeout(()=>{if(!$('#xpitch'))return;XV.t[s][slot]=k;XV.n[s]++;XV.busy=false;const d=$(`#xpitch .xsl[data-s="${slot}"]`);if(d){d.classList.remove('land');void d.offsetWidth;d.classList.add('land')}
  if(XV.n[s]<11)xiOffer(s);xiDraftDraw();xiCheckDone()},470)}
function xiExcl(){return XV.t[0].concat(XV.t[1]).filter(k=>k>=0)}
function xiOffer(s){XV.of[s]=XI_offers(XI_sd(XV.seed,s,XV.n[s]),XV.f[s],xiOrd(s)[XV.n[s]],xiExcl());XV.endL[s]=Date.now()+XI_PT}
/* اختيار الكمبيوتر حسب المستوى */
function xiCpu(){const run=XV.run;XV.ai=setTimeout(()=>{if(run!==XV.run||!$('#xpitch'))return;const s=1;if(XV.n[s]>=11)return;
  const slot=xiOrd(s)[XV.n[s]],of=XI_offers(XI_sd(XV.seed,s,XV.n[s]),XV.f[s],slot,xiExcl().concat(XV.of[0]||[])),lv=XV.lv;
  const sc=k=>XR[k]+Math.random()*(lv===1?17:lv===2?10:5);
  const k=of.reduce((a,b)=>sc(b)>sc(a)?b:a);XV.t[s][slot]=k;XV.n[s]++;
  if(!XV.lk[1]&&XV.n[1]>=5&&(Math.random()<.25||XV.n[1]>=11)){const t=XV.t[1],sl=t.reduce((a,x,i)=>x>=0&&(a<0||XR[x]<XR[t[a]])?i:a,-1),nk=XI_luck(Math.random,XV.f[1],sl,xiExcl().concat(XV.of[0]||[]));if(nk>=0){t[sl]=nk;XV.lk[1]=1;wToast('🍀 الكمبيوتر استخدم بطاقة الحظ')}}
  xiDraftDraw();xiCheckDone();if(XV.n[s]<11)xiCpu()},1500+Math.random()*1900)}
function xiCheckDone(){if(XV.mode!=='solo'||XV.n[0]<11||XV.n[1]<11)return;xiStop();
 XV.res=XI_sim(XV.seed,XV.t[0],XV.t[1],XV.f[0],XV.f[1]);setTimeout(()=>xiVs(Date.now()+6000),700)}
function xiSolo(lv){xiStop();XV=Object.assign(XV,{mode:'solo',au:0,lv,f:[xiF(),Math.floor(Math.random()*XI_FM.length)],seed:(Math.random()*4294967296)>>>0,t:[Array(11).fill(-1),Array(11).fill(-1)],n:[0,0],of:[null,null],endL:[0,0],res:null,side:0,spec:false,busy:false,room:null,names:[PF.n||'أنت','الكمبيوتر'],ended:false,lk:[0,0],lsel:false});
 xiDraftScreen();xiOffer(0);xiDraftDraw();XV.tm=setInterval(xiTick,200);xiCpu()}

/* ---------- قبل المباراة: التشكيلتان وجهاً لوجه ---------- */
function xiMiniPitch(t,side){return `<div class="xvp ${side?'b':'a'} ${XV.f[side]===2?'n5':''}">${xiSl(side).map((s,i)=>`<div class="xvd ${xiTier(XR[t[i]])}" style="left:${s[2]}%;top:${s[3]}%"><b>${XR[t[i]]}</b><span>${esc(xiNm(t[i]))}</span></div>`).join('')}</div>`}
function xiVs(t0){xiStop();scrollTo(0,0);XV.t0=t0;XV.ended=false;const T=XV.res.T,run=XV.run,nm=XV.names;
 const bar=(l,a,b)=>{const d=a-b,w=Math.max(8,Math.min(92,50+d*4));return `<div class="xbar"><i>${Math.round(a)}</i><div><span style="width:${w}%"></span></div><i>${Math.round(b)}</i><small>${l}</small></div>`};
 app.innerHTML=`<div class="xig xvs">${XI_DEFS}<p class="sub">التشكيلتان جاهزتان</p>
 <div class="xvsh"><div><b>${esc(nm[0])}</b><em class="xff">${XI_FM[XV.f[0]].n}</em><span class="xovr ${xiTier(T[0].ovr)}">${T[0].ovr}</span></div><em>VS</em><div><b>${esc(nm[1])}</b><em class="xff">${XI_FM[XV.f[1]].n}</em><span class="xovr ${xiTier(T[1].ovr)}">${T[1].ovr}</span></div></div>
 <div class="xvps">${xiMiniPitch(XV.t[0],0)}${xiMiniPitch(XV.t[1],1)}</div>
 <div class="card xcmp">${bar('الهجوم',T[0].att,T[1].att)}${bar('الوسط',T[0].mid,T[1].mid)}${bar('الدفاع',T[0].def,T[1].def)}${bar('الحارس',T[0].gk,T[1].gk)}</div>
 <div class="xko"><b id="xkc">6</b><span>صافرة البداية</span></div>${XV.mode==='solo'?'<button class="btn" id="xgo">ابدأ المباراة الآن</button>':''}</div>`;
 const go=$('#xgo');if(go)go.onclick=()=>{XV.t0=Date.now();xiMatch()};
 SFX.play('stamp');
 XV.tm=setInterval(()=>{if(run!==XV.run)return;const l=XV.t0-Date.now(),c=$('#xkc');if(c)c.textContent=Math.max(0,Math.ceil(l/1000));if(l<=0)xiMatch()},200)}

/* ---------- المباراة ---------- */
function xiTx(e){const tm=XV.t,n=(s,i)=>`<b>${esc(xiNm(tm[s][i]))}</b>`,v=e.m%3;
 switch(e.t){case 'goal':return n(e.s,e.k)+' '+(['يسجّل هدفاً رائعاً','يهزّ الشباك','يضعها في الزاوية'][v])+(e.as>=0?' <small>بتمريرة من '+esc(xiNm(tm[e.s][e.as]))+'</small>':'');
  case 'save':return 'تسديدة من '+n(e.s,e.k)+' و'+n(1-e.s,0)+' يتصدّى ببراعة';
  case 'post':return n(e.s,e.k)+' يسدد… <b>القائم!</b>';
  case 'miss':return n(e.s,e.k)+(['  يسدد بجانب المرمى',' يسدد فوق العارضة',' يضيّع فرصة محققة'][v]);
  case 'card':return '🟨 بطاقة صفراء لـ'+n(e.s,e.k);
  case 'ht':return 'نهاية الشوط الأول <b>'+e.g[0]+' - '+e.g[1]+'</b>';
  case 'ft':return 'صافرة النهاية <b>'+e.g[0]+' - '+e.g[1]+'</b>'}return ''}
function xiMatch(){xiStop();scrollTo(0,0);const r=XV.res,nm=XV.names,run=XV.run;
 app.innerHTML=`<div class="xig xmt">${XI_DEFS}<div id="wmsg"></div>
 <div class="xsb"><div class="xsbt a"><b>${esc(nm[0])}</b><i>${r.T[0].ovr}</i></div><div class="xsc"><b id="xg0">0</b><span id="xclk">0'</span><b id="xg1">0</b></div><div class="xsbt b"><b>${esc(nm[1])}</b><i>${r.T[1].ovr}</i></div></div>
 <div class="xmp" id="xmp"><div class="xpm h"></div><i class="xball" id="xball"></i><div class="xgoal" id="xgl"></div></div>
 <div class="xprog"><span id="xprog"></span></div>
 <div class="card xstat"><div class="xsr"><i id="xpa">${r.pos[0]}%</i><div class="xpb"><span style="width:${r.pos[0]}%"></span></div><i id="xpb">${r.pos[1]}%</i><small>الاستحواذ</small></div><div class="xsr2"><span>تسديدات <b id="xs0">0</b> - <b id="xs1">0</b></span><span>على المرمى <b id="xo0">0</b> - <b id="xo1">0</b></span></div></div>
 <div id="xpen"></div><ul class="xfeed" id="xfeed"></ul><button class="btn alt" id="xsk">تخطَّ إلى النتيجة</button><div id="xres"></div></div>`;
 $('#xsk').onclick=()=>{XV.t0=Date.now()-91*XI_MPM-99999};
 let shown=0,sh=[0,0],on=[0,0],tgt={x:50,y:50},lastB=0;
 const ball=$('#xball'),feed=$('#xfeed'),evs=r.ev;
 const moveBall=(x,y)=>{tgt={x,y};ball.style.left=x+'%';ball.style.top=y+'%'};
 const step=()=>{if(run!==XV.run||!$('#xfeed'))return;const el=Date.now()-XV.t0,min=Math.min(90,Math.max(0,Math.floor(el/XI_MPM)));
  $('#xclk').textContent=min+"'";$('#xprog').style.width=(min/90*100)+'%';
  let goal=false;
  while(shown<evs.length&&evs[shown].m<=min&&(evs[shown].t!=='ft'||el>=90*XI_MPM)){const e=evs[shown++];
   if(e.t==='goal'||e.t==='save'||e.t==='post'||e.t==='miss'){sh[e.s]++;$('#xs'+e.s).textContent=sh[e.s]}
   if(e.t==='goal'||e.t==='save'){on[e.s]++;$('#xo'+e.s).textContent=on[e.s]}
   const li=document.createElement('li');li.className='e'+e.t+(e.s!=null?' s'+e.s:'');li.innerHTML=`<i>${e.m}'</i><span>${e.t==='goal'?'⚽ ':''}${xiTx(e)}</span>`;feed.prepend(li);
   if(e.t==='goal'){goal=true;$('#xg'+e.s).textContent=e.g[e.s];const g=$('#xg'+e.s);g.classList.remove('bump');void g.offsetWidth;g.classList.add('bump');moveBall(e.s?96:4,50);
    const gl=$('#xgl');gl.innerHTML=`<b>هدف!</b><span>${esc(xiNm(XV.t[e.s][e.k]))}</span>`;gl.className='xgoal show s'+e.s;setTimeout(()=>{if(gl.isConnected)gl.className='xgoal'},1800);
    if(XV.mode==='solo'||XV.side===e.s&&!XV.spec)SFX.play('win');else SFX.play('bad');if(navigator.vibrate)try{navigator.vibrate(60)}catch(x){}}
   else if(e.t==='post'||e.t==='save')SFX.play('hit');else if(e.t==='ht'||e.t==='ft')SFX.play('stamp');
   if(e.t==='ft'){setTimeout(()=>xiPens(run),900);return}}
  if(!goal&&Date.now()-lastB>650){lastB=Date.now();const nx=evs[shown];let x,y=22+Math.random()*56;
   if(nx&&nx.s!=null&&nx.m-min<=1&&nx.t!=='card')x=nx.s?78+Math.random()*12:10+Math.random()*12;else x=50+(Math.random()-.5)*44+(r.pos[0]-50)*.5;moveBall(x,y)}
  requestAnimationFrame(step)};
 requestAnimationFrame(step)}
/* ركلات الترجيح عند التعادل */
function xiPens(run){const r=XV.res;if(run!==XV.run)return;if(!r.pen)return xiEnd();
 const box=$('#xpen');box.innerHTML=`<div class="card xpens"><b>ركلات الترجيح</b><div class="xpr"><span>${esc(XV.names[0])}</span><div id="xpr0"></div></div><div class="xpr"><span>${esc(XV.names[1])}</span><div id="xpr1"></div></div></div>`;
 let i=0;const sk=()=>Date.now()-XV.t0>95*XI_MPM+60000;
 const nx=()=>{if(run!==XV.run||!$('#xpen'))return;if(i>=r.pen.k.length)return xiEnd();const p=r.pen.k[i++],d=document.createElement('i');d.className=p.ok?'ok':'no';d.title=xiNm(XV.t[p.s][p.k]);$('#xpr'+p.s).appendChild(d);SFX.play(p.ok?'coin':'bad');
  const li=document.createElement('li');li.className='epen s'+p.s;li.innerHTML=`<i>ج</i><span>${p.ok?'✅':'❌'} <b>${esc(xiNm(XV.t[p.s][p.k]))}</b> ${p.ok?'يسجّل ركلته':'يضيّع ركلته'}</span>`;$('#xfeed').prepend(li);
  setTimeout(nx,sk()?60:1100)};
 setTimeout(nx,500)}
function xiEnd(){if(XV.ended)return;XV.ended=true;const r=XV.res,w=r.w,me0=XV.spec?-1:XV.side,nm=XV.names,sk=$('#xsk');if(sk)sk.remove();
 const won=w===me0,mv=XV.t[w][r.mv];
 if(me0>=0){if(won){SND.win();wConfetti()}else SND.lose()}
 if(XV.mode==='solo'){const sk=XV.au?'wg-a-stats':'wg-x-stats',st=LS.get(sk,{p:0,w:0,l:0,best:0});st.p++;if(won)st.w++;else st.l++;st.best=Math.max(st.best||0,r.T[0].ovr);LS.set(sk,st)}
 const title=me0<0?'الفائز: '+esc(nm[w]):won?'فزت بالمباراة!':'خسرت المباراة';
 const host=XV.mode==='room'&&net&&net.host;
 $('#xres').innerHTML=`<div class="card xend ${me0>=0&&!won?'bad':''}"><span class="tag">صافرة النهاية</span><h2>${title}</h2><div class="xfs"><span>${esc(nm[0])}</span><b>${r.g[0]} - ${r.g[1]}</b><span>${esc(nm[1])}</span></div>${r.pen?`<p class="hint">ركلات الترجيح ${r.pen.g[0]} - ${r.pen.g[1]}</p>`:''}
 <div class="xmvp"><div>${xiCard(mv,xiSl(w)[r.mv][0])}</div><div><small>رجل المباراة</small><b>${esc(GD[mv][0])}</b><span>${esc(nm[w])}</span></div></div>
 ${me0>=0&&(!XV.au||host||XV.mode==='solo')?`<p class="hint">${XV.au?'خطة':'خطتك'} للمباراة القادمة</p>${xiFmPick()}`:''}
 ${XV.mode==='solo'?'<button class="btn" id="xag">مباراة جديدة</button><button class="btn alt" id="xbk">القائمة</button>':(host?'<button class="btn" id="xag">مباراة جديدة</button>':'<p class="hint">بانتظار المضيف ليبدأ مباراة جديدة…</p>')+'<button class="btn alt" id="xbk">خروج</button>'}</div>`;
 xiFmBind(XV.mode==='room');const ag=$('#xag');if(ag)ag.onclick=()=>XV.mode==='solo'?(XV.au?auSolo:xiSolo)(XV.lv):emit(XV.au?'astart':'xstart',{});
 $('#xbk').onclick=()=>{if(XV.mode==='room'){leaveAll();hub()}else XV.au?auMenu():xiMenu()};
 const el=$('#xres');if(el.scrollIntoView)setTimeout(()=>el.scrollIntoView({behavior:'smooth'}),250)}

/* ---------- أونلاين ---------- */
function xiRoute(prev,r){if(!window.XI_sim){app.innerHTML=`${logo()}<div class="card center xig"><p class="sub">جارٍ تجهيز اللاعبين…</p></div>`;xiLoad().then(()=>{if(R&&R.game==='xi')xiRoute(null,R)});return}
 if(r.status==='lobby'){xiStop();XV.room=null;if(prev&&prev.status==='lobby'&&prev.game==='xi'&&$('#xigo,#xiw'))xiLobbyList();else xiLobby();return}
 if(r.status==='play'&&r.xi)xiUpdate(r.xi)}
function xiLobby(){const host=net&&net.host;
 app.innerHTML=`${logo()}<div class="xig"><div class="card center"><p class="sub">رمز الغرفة</p><div class="code">${net.code}</div><p class="hint">أرسل الرمز أو انسخ الرابط لصديقك.</p><button class="btn alt" id="cp">نسخ الرابط</button></div>
 <div class="card"><b>طريقة اللعب</b><p class="hint" style="text-align:start">كل لاعب يختار خطته ويبني تشكيلته في نفس الوقت: لكل مركز 4 نجوم و15 ثانية للاختيار. بعد اكتمال التشكيلتين تُلعب المباراة ويظهر الفائز.</p></div>
 <div class="card"><b>اختر خطتك</b>${xiFmPick()}</div>
 <div class="card"><ul id="lb" class="lb">${lb()}</ul>${host?'<button class="btn" id="xigo">ابدأ التشكيلة</button><p class="hint" id="xineed"></p>':'<p class="hint" id="xiw">بانتظار المضيف ليبدأ…</p>'}</div></div>`;
 $('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='تم النسخ'}catch(x){e.target.textContent='انسخ الرابط من شريط العنوان'}};
 xiFmBind(1);if(host)$('#xigo').onclick=()=>emit('xstart',{});xiLobbyList()}
function xiLobbyList(){const n=Object.keys(P).length,g=$('#xigo');if(g)g.disabled=n<2;const t=$('#xineed');if(t)t.textContent=n<2?'يلزم لاعبان.':n>2?'المواجهة بينك وبين أول لاعب انضم، والبقية يتفرجون.':''}
function xiNames(){const s=XV.room;if(!s)return;XV.names=s.p.map(id=>(P[id]||{n:'؟'}).n);const o=$('#xopn');if(o)o.textContent=XV.names[1-XV.side]}
function xiUpdate(s){const prev=XV.room;XV.room=s;XV.mode='room';XV.au=0;const side=s.p.indexOf(me.id);XV.side=side<0?0:side;XV.spec=side<0;XV.seed=s.seed;XV.f=s.f||[0,0];
 XV.names=s.p.map(id=>(P[id]||{n:'؟'}).n);
 if(s.ph==='draft'){if(!prev||prev.seed!==s.seed||prev.ph!=='draft'||!$('#xpitch')){xiStop();XV.ended=false;xiDraftScreen();XV.tm=setInterval(xiTick,200)}
  XV.t=s.t.map(a=>a.slice());XV.n=s.n.slice();XV.of=s.of;XV.endL=[0,1].map(i=>s.end[i]-s.sv+Date.now());XV.busy=false;XV.lk=(s.lk||[0,0]).slice();xiDraftDraw();
  if(prev&&prev.seed===s.seed&&s.lx)s.lx.forEach((x,i)=>{if(x&&!(prev.lx&&prev.lx[i]))xiLuckFx(XV.spec?-1:i,x.sl,x.o,x.k,XV.names[i])});return}
 if(s.ph==='match'&&(!prev||prev.ph!=='match'||prev.seed!==s.seed)){XV.t=s.t.map(a=>a.slice());XV.res=s.res;xiVs(s.t0-s.sv+Date.now())}}
