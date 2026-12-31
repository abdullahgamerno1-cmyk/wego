/* ---------- لعبة سلسلة اللاعبين: كل لاعب لعب لنادٍ لعب له السابق، و15 ثانية للدور ---------- */
let LKV={mode:'',a:null,side:0,spec:false,names:['',''],avs:['',''],cl:2,end:0,done:false,room:null,hints:0,ti:0,ct:0,busy:false,L:[]};
const LK_HOW='اكتب لاعباً لعب في أحد أندية اللاعب الظاهر. بعدها على خصمك أن يكمل من لاعبك أنت.';
function lkLoad(){return hnLoad().then(()=>{if(window.LK_ready)return;if(!lkLoad.p)lkLoad.p=new Promise((ok,no)=>{const s=document.createElement('script');s.src='/lk.js?v=1';s.onload=()=>{window.LK_ready=1;ok()};s.onerror=()=>{lkLoad.p=null;no()};document.head.appendChild(s)});return lkLoad.p})}
function lkStop(){clearInterval(LKV.ti);clearTimeout(LKV.ct);LKV.ti=LKV.ct=0;if(LKV.un)LKV.un();LKV.un=null}
/* رسمة اللعبة: حلقات سلسلة، في كل حلقة نجم */
const lkArt=()=>{const c=(x,y,r,a,h)=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle r="${r}" fill="none" class="ks" stroke-width="17"/><circle r="${r}" fill="none" stroke="url(#${h})" stroke-width="11"/><path d="M${-r*.72} ${-r*.72}a${r*1.02} ${r*1.02} 0 0 1 ${r*.6} ${-r*.34}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/></g>`,sh=(x,y,s,f,t,n)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13-18l-13 7 5 12 6-2v21h30v-21l6 2 5-12-13-7c-3 6-23 6-26 0z" fill="${f}" class="ks" stroke-width="2"/><text y="13" fill="${t}" style="font-size:18px">${n}</text></g>`;
 return `<svg class="hnart" viewBox="0 0 220 178" aria-hidden="true"><defs><linearGradient id="lka" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="g1"/><stop offset="1" class="g2"/></linearGradient><linearGradient id="lkb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe59a"/><stop offset="1" stop-color="#ffb938"/></linearGradient></defs>
${c(56,54,37,0,'lka')}${c(164,124,37,0,'lka')}${c(110,89,37,0,'lkb')}<path d="M89 58A37 37 0 0 1 93 57" fill="none"/><path d="M92.4 47.6A37 37 0 0 1 90.6 67" fill="none" stroke="url(#lka)" stroke-width="11"/><path d="M127.6 130.4A37 37 0 0 1 129.4 111" fill="none" stroke="url(#lka)" stroke-width="11"/>
${sh(56,55,.95,'#fff','#1b1033','10')}${sh(110,90,.95,'#1b1033','#ffd25a','30')}${sh(164,125,.95,'#fff','#1b1033','4')}</svg>`};
const lkChip=(c,n,on)=>`<span class="lkc${n>=LK_U?' x':''}${on?' on':''}" title="${esc(c)}">${(window.GDCR||[]).includes(c)?`<img src="${gdCrestUrl(c)}" alt="">`:''}<b>${esc(c)}</b>${n&&n<LK_U?'<i>مرة أخيرة</i>':n?'<i>احترق</i>':''}</span>`;
const lkRules=()=>`<details class="hnru"><summary>قوانين اللعبة</summary><ul><li>مثال: نيمار، بعده ميسي (برشلونة)، بعده راموس (باريس سان جيرمان).</li><li>لك 15 ثانية في كل دور، ومن ينتهي وقته يخسر.</li><li>اللاعب لا يتكرر. إذا كان جوابك خطأ جرّب غيره ما دام الوقت باقياً.</li><li>كل نادٍ ينفع مرتين في المباراة، ثم يحترق.</li><li>لا يشترط أن يكونا لعبا في نفس الفترة.</li></ul></details>`;
const lkSt=()=>LS.get('wg-l-stats',{w:0,l:0,best:0});
function lkMenu(){lkStop();const wrap=x=>`<div class="gdg hng lkg hnmenu">${hnBar('','الرئيسية')}${x}</div>`;
 app.innerHTML=wrap('<div class="card center" id="lkl"><p class="sub">جارٍ تجهيز السلسلة…</p></div>');$('#hm').onclick=hub;
 lkLoad().then(()=>{if(!$('#lkl'))return;const st=lkSt();let cl=LS.get('wg-l-cpu',2);
  app.innerHTML=wrap(`<div class="hnhero">${lkArt()}<h2>سلسلة <i>اللاعبين</i></h2><p>${LK_HOW}</p></div>
  <div class="card">${hnHd('c','ضد الكمبيوتر','اختر مستوى خصمك')}<div class="seg" id="lcl">${Object.entries(LK_CPU).map(([k,x])=>`<button data-v="${k}" class="${+k===cl?'on':''}">${x.n}</button>`).join('')}</div><button class="btn" id="lcp">ابدأ السلسلة</button><div class="hnst3"><span><b>${st.w}</b>فوز</span><span><b>${st.l}</b>خسارة</span><span><b>${st.best}</b>أطول سلسلة</span></div>${lkRules()}</div>
  <div class="card">${hnHd('o','مع صديق أونلاين','واحد ضد واحد، والبقية يتفرجون')}<button class="btn" id="lmk" ${canOnline?'':'disabled'}>إنشاء غرفة خاصة</button><input id="code" maxlength="4" aria-label="رمز الغرفة" placeholder="رمز الغرفة" style="text-align:center;letter-spacing:4px;direction:ltr;margin-top:14px" ${canOnline?'':'disabled'}><button class="btn alt" id="ljn" ${canOnline?'':'disabled'}>انضم إلى غرفة</button><div class="err" id="err"></div></div>`);
  $('#lcl').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('#lcl').children].forEach(x=>x.classList.toggle('on',x===b));cl=+b.dataset.v;LS.set('wg-l-cpu',cl)};
  $('#hm').onclick=hub;$('#lcp').onclick=()=>lkCpu(cl);$('#lmk').onclick=()=>guard(()=>create('lk'));$('#ljn').onclick=()=>guard(join)}).catch(()=>{const e=$('#lkl');if(e)e.innerHTML='<p class="sub">تعذّر تحميل اللعبة. تحقق من الاتصال وحاول مرة ثانية.</p>'})}
/* ---------- الشاشة: ارتفاعها الجزء الظاهر فوق لوحة المفاتيح، وحقل الكتابة لا يُعاد بناؤه حتى تبقى اللوحة مفتوحة ---------- */
function lkScreen(){
 app.innerHTML=`<div class="hng lkg lkplay"><div class="lkin">${hnBar('<span id="lkn"></span>')}<div class="lkvs hnvs" id="lkvs"></div><div class="hntb"><i id="lktb"></i></div>
 <div class="card lkcur" id="lkcur"></div><div id="lkend"></div><div class="lkq" id="lkq"><input id="lki" aria-label="اسم اللاعب" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">${LKV.spec?'':'<button class="lkhb" id="lkh" type="button"></button>'}</div>
 <div class="wmsg" id="wmsg"></div><div class="lkarea"><ul class="gdsug" id="lks" role="listbox"></ul><ol id="lkch"></ol></div></div></div>`;
 $('#hm').onclick=lkBack;const q=$('#lki'),h=$('#lkh');if(LKV.spec)q.parentNode.hidden=true;
 q.oninput=lkSug;q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(LKV.L.length)lkPick(LKV.L[0])}};
 const s=$('#lks');s.onpointerdown=e=>e.preventDefault();s.onclick=e=>{const l=e.target.closest('li');if(l)lkPick(+l.dataset.k)};
 if(h){h.onpointerdown=e=>e.preventDefault();h.onclick=lkHint}
 const el=$('.lkplay'),v=window.visualViewport,f=()=>{if(!el.isConnected)return;const H=v?v.height:innerHeight;el.style.top=(v?v.offsetTop:0)+'px';el.style.height=H+'px';el.classList.toggle('kb',H<520)};
 if(v){v.addEventListener('resize',f);v.addEventListener('scroll',f)}addEventListener('resize',f);LKV.un=()=>{if(v){v.removeEventListener('resize',f);v.removeEventListener('scroll',f)}removeEventListener('resize',f)};f();window.scrollTo(0,0);
 LKV.ti=setInterval(lkTick,200);lkDraw(true)}
function lkBack(){if(LKV.mode==='room')return goHome();const go=()=>{lkStop();lkMenu()};LKV.done?go():sure('تخرج من المباراة؟ ستنتهي السلسلة.',go,'نعم، اخرج','أكمل اللعب')}
const lkLb=()=>LKV.room.p.map(id=>{const p=P[id]||{n:'؟'};return `<li>${avt(p.av,p.n,34)}<span>${esc(p.n)}</span><i>${p.sc||0}</i></li>`}).join('');
const lkMine=()=>!LKV.done&&!LKV.spec&&LKV.a.turn===LKV.side;
function lkTop(){const el=$('#lkvs'),a=LKV.a;if(!el||!a)return;if(LKV.room){LKV.names=LKV.room.p.map(id=>(P[id]||{n:'؟'}).n);LKV.avs=LKV.room.p.map(id=>(P[id]||{}).av)}
 const m=LKV.side,one=(w,c)=>`<div class="hnp ${c}${!LKV.done&&a.turn===w?' on':''}">${avt(LKV.avs[w],LKV.names[w],38)}<span>${esc(LKV.names[w])}</span><small>${LKV.done?(a.win===w?'الفائز':'انتهى وقته'):a.turn===w?(w===m&&!LKV.spec?'دورك الآن':'يفكر…'):'ينتظر'}</small></div>`;
 const h=one(m,'me')+'<i id="lktm"></i>'+one(1-m,'op');if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}const z=$('#lklb');if(z)z.innerHTML=lkLb();const n=$('#lkn');if(n)n.textContent=a.n?'الحلقة '+a.n:'البداية';lkTick()}
function lkTick(){if(!LKV.a)return;const l=LKV.done?0:Math.max(0,LKV.end-Date.now()),s=Math.min(15,Math.ceil(l/1000)),t=$('#lktm'),b=$('#lktb');if(t){t.textContent=LKV.done?'':s;t.className=s<=5?'low':''}if(b){b.style.transform='scaleX('+Math.min(1,l/LK_T).toFixed(3)+')';b.className=s<=5?'low':''}
 if(!LKV.done&&s<=5&&s>0&&s!==LKV.bp&&lkMine()){SFX.play('pop')}LKV.bp=s;
 if(LKV.mode==='cpu'&&!LKV.done&&l<=0){LK_miss(LKV.a);lkEnd()}}
/* اللاعب الحالي، والسلسلة من الأحدث */
function lkDraw(first){const a=LKV.a,cur=$('#lkcur');if(!cur)return;lkTop();const k=a.cur,last=a.log[a.log.length-1],key=k+'/'+a.log.length,isN=cur.dataset.k!==key;
 if(isN){cur.dataset.k=key;cur.className='card lkcur'+(last.w<0?'':last.w===LKV.side?' me':' op');cur.innerHTML=`<small>${last.w<0?(a.n?'لا أحد يكمل من السابق! نبدأ من لاعب جديد':'نبدأ من'):last.w===LKV.side&&!LKV.spec?'لاعبك، وعلى خصمك أن يكمل منه':LKV.spec||last.w!==LKV.side?'لاعب '+esc(LKV.names[last.w])+(LKV.spec?'':'، أكمل منه'):''}</small><div class="lknm">${gdAvatar(k)}<strong>${esc(GD[k][0])}</strong></div><div class="lkcs">${LK_c(k).map(c=>lkChip(c,a.u[c]||0)).join('')}</div>`;
  if(MO.on())gsap.fromTo(cur,{y:first?14:-26,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.38,ease:'back.out(1.6)',clearProps:'transform,opacity'})}
 const ch=$('#lkch'),li=l=>`<li class="${l.w<0?'st':l.w===LKV.side?'me':'op'}">${l.c?`<i>${(window.GDCR||[]).includes(l.c)?`<img src="${gdCrestUrl(l.c)}" alt="">`:''}</i>`:'<i class="s"></i>'}<div><b>${esc(GD[l.k][0])}</b><small>${l.c?esc(l.c):'لاعب البداية'}</small></div>${l.w<0?'':avt(LKV.avs[l.w],LKV.names[l.w],28)}</li>`;
 if(ch.childElementCount!==a.log.length){const add=!first&&ch.childElementCount===a.log.length-1;if(add){ch.insertAdjacentHTML('afterbegin',li(last));if(MO.on())gsap.from(ch.firstElementChild,{y:-18,opacity:0,duration:.35,ease:'power3.out',clearProps:'transform,opacity'})}else ch.innerHTML=a.log.slice().reverse().map(li).join('')}
 const q=$('#lki'),h=$('#lkh');if(q)q.placeholder=lkMine()?'اكتب اسم لاعب…':'دور خصمك، جهّز جوابك…';$('#lkq').classList.toggle('on',lkMine());
 if(h){h.innerHTML=`${gdEm('💡')}<b>${LKV.hints}</b>`;h.disabled=!LKV.hints||!lkMine();h.setAttribute('aria-label','تلميح، بقي '+LKV.hints)}}
/* القائمة لا تقول هل اللاعب صحيح، فقط إن كان مستخدماً */
function lkSug(){const q=$('#lki'),u=$('#lks');LKV.L=gpNorm(q.value).length<3?[]:gdSearch(q.value).slice(0,6);u.innerHTML=LKV.L.map((k,j)=>{const x=LKV.a.used.includes(k);return `<li role="option" data-k="${k}" class="${j?'':'on'}${x?' used':''}"><span>${gdMark(GD[k][0],q.value)}</span>${x?'<small>مستخدم</small>':''}</li>`}).join('')}
function lkClr(){const q=$('#lki');if(q)q.value='';LKV.L=[];const u=$('#lks');if(u)u.innerHTML=''}
function lkNo(m){SFX.play('bad');gdBuzz([30,40,30]);wToast(m);const q=$('#lkq');if(q&&MO.on())gsap.fromTo(q,{x:-9},{x:0,duration:.5,ease:'elastic.out(1,.25)',clearProps:'x'})}
function lkBad(k,c,cur){lkClr();lkNo(c?'نادي '+c+' احترق، اربط بنادٍ غيره':GD[k][0]+' لم يلعب لنادٍ لعب له '+GD[cur][0])}
function lkPick(k){if(LKV.done||LKV.busy)return;if(!lkMine()){wToast('انتظر دورك');return}if(LKV.a.used.includes(k)){lkNo('هذا اللاعب مستخدم');return}const cur=LKV.a.cur;
 if(LKV.mode==='room'){LKV.busy=true;emitP('lmove',{k}).then(r=>{LKV.busy=false;if(!r||!r.ok)lkNo((r&&r.why)||'تعذّر الإرسال');else if(r.r==='bad')lkBad(k,r.c,cur);else lkClr()});return}
 const r=LK_move(LKV.a,0,k,Math.random);if(!r.ok)return lkNo(r.why);if(r.r==='bad')return lkBad(k,r.c,cur);lkClr();lkGood(true);lkTurn()}
function lkGood(mine){SFX.play(mine?'ok':'coin');if(mine)gdBuzz(18)}
/* التلميح: حروف أشهر جواب والنادي الذي يربطه */
function lkHint(){if(!lkMine()||!LKV.hints)return;const a=LKV.a,k=LK_top(a,1)[0];if(k==null)return;LKV.hints--;const w=GD[k][0].split(' ');SFX.play('coin');$('#lks').innerHTML=`<li class="lkht"><span>${w.map(x=>esc(x.slice(0,x.length>3?2:1))+'•'.repeat(Math.max(1,x.length-2))).join(' ')}</span><small>لعب في ${esc(LK_via(a,a.cur,k))}</small></li>`;const h=$('#lkh');h.innerHTML=`${gdEm('💡')}<b>${LKV.hints}</b>`;h.disabled=!LKV.hints}
/* ---------- ضد الكمبيوتر ---------- */
function lkCpu(cl){lkStop();Object.assign(LKV,{mode:'cpu',cl,side:0,spec:false,room:null,names:[PF.n,'الكمبيوتر'],avs:[PF.av,'bot'],done:false,busy:false,hints:LK_H,a:LK_new()});LKV.a.turn=Math.random()<.5?0:1;LK_start(LKV.a,Math.random);LKV.end=Date.now()+LK_T+3000;lkScreen();lkCpuGo(2600)}
function lkTurn(){LKV.end=Date.now()+LK_T;lkDraw();lkCpuGo(0)}
function lkCpuGo(more){if(LKV.done||LKV.a.turn!==1)return;const k=LK_cpu(LKV.a,LKV.cl,Math.random);if(k<0)return;   // لا يعرف: ينتهي وقته
 LKV.ct=setTimeout(()=>{if(LKV.done||LKV.a.turn!==1)return;LK_move(LKV.a,1,k,Math.random);lkGood();lkTurn()},more+1800+Math.random()*(LKV.cl===3?2600:4600))}
/* ---------- النهاية ---------- */
function lkEnd(quiet){LKV.done=true;clearInterval(LKV.ti);clearTimeout(LKV.ct);lkClr();const q=$('#lki');if(q)q.blur();const a=LKV.a,won=!LKV.spec&&a.win===LKV.side,s=lkSt(),rec=a.n>s.best&&!LKV.spec;
 if(!quiet){if(!LKV.spec){if(LKV.mode==='cpu')s[won?'w':'l']++;s.best=Math.max(s.best,a.n);LS.set('wg-l-stats',s)}if(won){SND.win();wConfetti()}else SND.lose()}
 lkDraw();$('.lkplay').classList.add('done');$('#lkq').hidden=true;const t=LK_top(a,3),host=net&&net.host;
 $('#lkend').innerHTML=`<div class="card gdend ${won||LKV.spec?'':'bad'}"><span class="tag">${rec?'رقم قياسي جديد!':'انقطعت السلسلة'}</span><h2>${LKV.spec?'الفائز: '+esc(LKV.names[a.win]):won?'فزت!':'فاز '+esc(LKV.names[a.win])}</h2><div class="gdbig">${a.n}</div><p class="hint">${a.n===1?'حلقة واحدة':a.n===2?'حلقتان':a.n>2&&a.n<11?'حلقات في السلسلة':'حلقة في السلسلة'}</p>${t.length?`<div class="lkan"><b>كان ممكن بعد ${esc(GD[a.cur][0])}:</b>${t.map(k=>`<span>${esc(GD[k][0])} <small>${esc(LK_via(a,a.cur,k))}</small></span>`).join('')}</div>`:''}
 ${LKV.mode==='cpu'?'<button class="btn" id="lag">سلسلة جديدة</button><button class="btn alt" id="lbk">رجوع</button>':`<ul class="lb" id="lklb">${lkLb()}</ul>${host?'<button class="btn" id="lag">مباراة جديدة</button>':'<p class="hint">بانتظار المضيف…</p>'}`}</div>`;
 const g=$('#lag'),b=$('#lbk');if(g)g.onclick=()=>LKV.mode==='cpu'?lkCpu(LKV.cl):emit('lstart',{});if(b)b.onclick=lkMenu;$('.lkin').scrollTop=0;
 if(MO.on())gsap.from('#lkend .card',{scale:.85,opacity:0,duration:.45,ease:'back.out(1.7)',clearProps:'transform,opacity'})}
/* ---------- أونلاين ---------- */
function lkRoute(prev,r){if(!window.LK_ready){app.innerHTML=`<div class="gdg hng lkg">${hnBar()}<div class="card center"><p class="sub">جارٍ تجهيز السلسلة…</p></div></div>`;$('#hm').onclick=goHome;lkLoad().then(()=>{if(R&&R.game==='lk')lkRoute(null,R)});return}
 if(r.status==='lobby'){lkStop();LKV.room=null;if(prev&&prev.status==='lobby'&&prev.game==='lk'&&$('#lkgo,#lkw'))lkLobbyList();else lkLobby();return}
 if(r.status==='play'&&r.lk)lkUpdate(r.lk)}
function lkLobby(){const host=net&&net.host;
 app.innerHTML=`<div class="gdg hng lkg">${hnBar('غرفة خاصة')}<div class="card center"><p class="sub">رمز الغرفة</p><div class="code">${net.code}</div><p class="hint">أرسل الرمز أو انسخ الرابط لصديقك.</p><button class="btn alt" id="cp">نسخ الرابط</button></div>
 <div class="card"><b>طريقة اللعب</b><p class="hint" style="text-align:start;margin:4px 0 0">${LK_HOW}</p>${lkRules()}</div>
 <div class="card"><ul id="lb" class="lb">${lb()}</ul>${host?'<button class="btn" id="lkgo">ابدأ السلسلة</button><p class="hint" id="gdneed"></p>':'<p class="hint" id="lkw">بانتظار المضيف ليبدأ…</p>'}</div></div>`;
 $('#hm').onclick=goHome;$('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='تم النسخ'}catch(x){e.target.textContent='انسخ الرابط من شريط العنوان'}};
 if(host)$('#lkgo').onclick=()=>emit('lstart',{});lkLobbyList()}
function lkLobbyList(){const n=Object.keys(P).length,g=$('#lkgo');if(g)g.disabled=n<2;const t=$('#gdneed');if(t)t.textContent=n<2?'يلزم لاعبان.':n>2?'المباراة بينك وبين أول لاعب انضم، والبقية يتفرجون.':''}
function lkUpdate(s){const prev=LKV.room,fresh=!prev||prev.id!==s.id||!$('.lkplay'),side=s.p.indexOf(me.id),n=LKV.a?LKV.a.n:0;
 if(fresh){lkStop();Object.assign(LKV,{mode:'room',busy:false,hints:LK_H,done:false})}
 LKV.room=s;LKV.a=s.a;LKV.side=side<0?0:side;LKV.spec=side<0;LKV.end=s.end+Date.now()-s.sv;LKV.names=s.p.map(id=>(P[id]||{n:'؟'}).n);LKV.avs=s.p.map(id=>(P[id]||{}).av);
 if(fresh)lkScreen();else{if(s.a.n>n)lkGood(s.a.turn!==LKV.side&&!LKV.spec);lkDraw()}
 if(s.ph==='end'){if(!LKV.done)lkEnd(fresh)}}
