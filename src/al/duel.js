/* ---------- أعلى لو أقل أونلاين: نفس السؤال للاثنين، والأسرع الصحيح يأخذ نقطتين ---------- */
let ALD={room:null,spec:false,side:0,my:null,qn:-1,shown:-1,done:false,end:0,ti:0,ct:0};
const AL_HOW='نفس السؤال يظهر لكما معاً، ولكل سؤال '+AL_W/1000+' ثوانٍ.';
const alRules=()=>`<details class="hnru"><summary>قوانين المواجهة</summary><ul><li>${AL_N} أسئلة، والأسئلة تصعب مع الوقت.</li><li>جواب صحيح والأسرع: نقطتان. صحيح لكن خصمك أسرع: نقطة. غلط أو بلا جواب: صفر.</li><li>لا أحد يرى اختيار الثاني قبل أن يجاوب الاثنان أو ينتهي الوقت.</li><li>عند التعادل تستمر أسئلة حاسمة حتى يتقدم أحدكما، وأقصاها ${AL_X-AL_N}.</li></ul></details>`;
function aldStop(){clearInterval(ALD.ti);clearTimeout(ALD.ct);ALD.ti=ALD.ct=0}
function alRoute(prev,r){if(!window.AL){app.innerHTML=`<div class="gdg hng alg">${hnBar()}<div class="card center"><p class="sub">جارٍ تجهيز اللاعبين…</p></div></div>`;$('#hm').onclick=goHome;alLoad().then(()=>{if(R&&R.game==='al')alRoute(null,R)});return}
 if(r.status==='lobby'){aldStop();ALD.room=null;if(prev&&prev.status==='lobby'&&prev.game==='al'&&$('#algo,#alw'))alLobbyList();else alLobby();return}
 if(r.status==='play'&&r.al)alUpdate(r.al)}
function alLobby(){const host=net&&net.host;
 app.innerHTML=`<div class="gdg hng alg">${hnBar('غرفة خاصة')}<div class="card center"><p class="sub">رمز الغرفة</p><div class="code">${net.code}</div><p class="hint">أرسل الرمز أو انسخ الرابط لصديقك.</p><button class="btn alt" id="cp">نسخ الرابط</button></div>
 <div class="card"><b>طريقة اللعب</b><p class="hint" style="text-align:start;margin:4px 0 0">${AL_HOW}</p>${alRules()}</div>
 <div class="card"><ul id="lb" class="lb">${lb()}</ul>${host?'<button class="btn" id="algo">ابدأ المواجهة</button><p class="hint" id="gdneed"></p>':'<p class="hint" id="alw">بانتظار المضيف ليبدأ…</p>'}</div></div>`;
 $('#hm').onclick=goHome;$('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='تم النسخ'}catch(x){e.target.textContent='انسخ الرابط من شريط العنوان'}};
 if(host)$('#algo').onclick=()=>emit('alstart',{});alLobbyList()}
function alLobbyList(){const n=Object.keys(P).length,g=$('#algo');if(g)g.disabled=n<2;const t=$('#gdneed');if(t)t.textContent=n<2?'يلزم لاعبان.':n>2?'المباراة بينك وبين أول لاعب انضم، والبقية يتفرجون.':''}
const aldP=i=>P[ALD.room.p[i]]||{n:'؟'};
function aldScreen(){app.innerHTML=`<div class="gdg hng alg alplay aldu">${hnBar('<span id="aldn"></span>')}<div class="hnvs" id="aldv"></div><div class="hntb"><i id="aldb"></i></div><h2 class="alq" id="alq"></h2><div class="alcs" id="alcs"></div><p class="aldt" id="aldt" aria-live="polite"></p><div class="wmsg" id="wmsg"></div><div id="alend"></div></div>`;
 $('#hm').onclick=goHome;$('#alcs').onclick=e=>{const b=e.target.closest('.alc');if(b)aldPick(b.dataset.w)};ALD.ti=setInterval(aldTick,100);window.scrollTo(0,0)}
function aldTop(){const el=$('#aldv'),s=ALD.room;if(!el||!s)return;const m=ALD.side,one=(w,c)=>`<div class="hnp ${c}${s.ph==='q'&&s.dn[w]?' on':''}">${avt(aldP(w).av,aldP(w).n,38)}<span>${esc(aldP(w).n)}</span><b>${s.sc[w]}</b><small>${s.ph==='end'?'':s.res?(s.res.pt[w]?'+'+s.res.pt[w]+(s.res.pt[w]===2&&s.res.pt[1-w]?' الأسرع':''):s.res.pk[w]===null?'لم يجاوب':'غلط'):s.dn[w]?'جاوب':'يفكر…'}</small></div>`,h=one(m,'me')+'<i id="aldm"></i>'+one(1-m,'op');if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}
 const n=$('#aldn'),i=s.ph==='q'?s.n+1:s.n;if(n)n.textContent=i>AL_N?'سؤال حاسم':'السؤال '+i+' من '+AL_N;const z=$('#allb');if(z)z.innerHTML=aldLb();aldTick()}
function aldTick(){const s=ALD.room;if(!s)return;const q=s.ph==='q',l=q?Math.max(0,ALD.end-Date.now()):0,c=Math.min(AL_W/1000,Math.ceil(l/1000)),t=$('#aldm'),b=$('#aldb');if(t){t.textContent=q?c:'';t.className=q&&c<=3?'low':''}if(b){b.style.transform='scaleX('+Math.min(1,l/AL_W).toFixed(3)+')';b.className=c<=3?'low':''}}
/* اختياري يُقفل فوراً، والنتيجة تأتي من السيرفر */
function aldPick(w){const s=ALD.room;if(!s||s.ph!=='q')return;if(ALD.spec){wToast('أنت متفرج في هذه المباراة');return}if(s.dn[ALD.side]||ALD.my)return;ALD.my=w;SFX.play('tap');gdBuzz(12);aldMark();const n=s.n;emitP('alpick',{n,w}).then(r=>{if(!(r&&r.ok)&&ALD.room&&ALD.room.ph==='q'&&ALD.room.n===n){ALD.my=null;aldMark();wToast('تعذّر الإرسال، حاول مرة ثانية')}})}
function aldMark(){const s=ALD.room;for(const c of app.querySelectorAll('.alc'))c.classList.toggle('pick',c.dataset.w===ALD.my);const t=$('#aldt');if(t)t.textContent=s.ph!=='q'?'':ALD.spec?'أنت متفرج':ALD.my||s.dn[ALD.side]?'اخترت، بانتظار '+aldP(1-ALD.side).n+'…':s.dn[1-ALD.side]?aldP(1-ALD.side).n+' جاوب! أسرع':'اضغط على الجواب'}
function alUpdate(s){const prev=ALD.room,side=s.p.indexOf(me.id),fresh=!prev||prev.id!==s.id||!$('.aldu');ALD.room=s;ALD.side=side<0?0:side;ALD.spec=side<0;ALD.end=s.end+Date.now()-s.sv;if(fresh){aldStop();Object.assign(ALD,{my:null,qn:-1,shown:-1,done:false});aldScreen()}
 const i=s.ph==='q'?s.n:s.n-1;
 if(i!==ALD.qn){const same=ALD.qn>=0&&prev&&prev.q.b===s.q.a;ALD.qn=i;ALD.my=null;Object.assign(ALV,{a:s.q.a,b:s.q.b,t:s.q.t,n:s.n});alDraw(same)}
 aldTop();aldMark();if(s.res&&ALD.shown!==i){ALD.shown=i;aldShow(s)}
 if(s.ph==='end'&&!ALD.done){ALD.done=true;aldEnd(fresh)}}
function aldShow(s){const r=s.res,T=AL_T[s.q.t],me0=ALD.side,mine=!ALD.spec&&r.pt[me0];
 for(const c of app.querySelectorAll('.alc')){const x=c.dataset.w,by=[me0,1-me0].filter(w=>r.pk[w]===x);c.classList.remove('pick');c.classList.add(x===r.win?'ok':by.length?'no':'dim');c.disabled=true;const e=c.querySelector('em');e.textContent=T.f(T.v(alRow(s.q[x])));
  c.insertAdjacentHTML('beforeend',`<span class="aldw">${by.map(w=>avt(aldP(w).av,aldP(w).n,30)).join('')}</span>`);if(MO.on())gsap.from([e,...c.querySelectorAll('.aldw>*')],{scale:.4,opacity:0,duration:.35,stagger:.08,ease:'back.out(2.2)',clearProps:'transform,opacity'})}
 const t=$('#aldt');if(t)t.textContent=ALD.spec?'':mine===2?(r.pk[1-me0]===r.win?'صح، وأنت الأسرع! +2':'صح! +2'):mine?'صح، لكن '+aldP(1-me0).n+' أسرع +1':r.pk[me0]===null?'انتهى الوقت!':'غلط!';SFX.play(ALD.spec?'pop':mine?'ok':'bad');if(!ALD.spec)gdBuzz(mine?18:[30,40,30])}
const aldLb=()=>ALD.room.p.map(id=>{const p=P[id]||{n:'؟'};return `<li>${avt(p.av,p.n,34)}<span>${esc(p.n)}</span><i>${p.sc||0}</i></li>`}).join('');
function aldEnd(again){aldStop();const s=ALD.room,m=ALD.side,w=s.win==null?0:s.win===s.p[m]?1:-1,host=net&&net.host;if(!again){if(w>0&&!ALD.spec){SND.win();wConfetti()}else SND.lose()}aldTop();$('#aldt').textContent='';
 $('#alend').innerHTML=`<div class="card gdend ${w<0&&!ALD.spec?'bad':''}"><span class="tag">صافرة النهاية</span><h2>${ALD.spec?(w?'الفائز: '+esc(aldP(w>0?m:1-m).n):'تعادل!'):w>0?'فزت!':w<0?'فاز '+esc(aldP(1-m).n):'تعادل!'}</h2><div class="gdbig">${s.sc[m]} − ${s.sc[1-m]}</div><ul class="lb" id="allb">${aldLb()}</ul>${host?'<button class="btn" id="alre">مواجهة جديدة</button>':'<p class="hint">بانتظار المضيف…</p>'}</div>`;
 if(host)$('#alre').onclick=()=>emit('alstart',{});if(MO.on())gsap.from('#alend .card',{y:40,opacity:0,duration:.4,ease:'back.out(1.5)',clearProps:'transform,opacity'});$('#alend').scrollIntoView({behavior:MO.on()?'smooth':'auto',block:'nearest'})}
