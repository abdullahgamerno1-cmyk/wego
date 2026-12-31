/* ---------- لعبة خلية النجوم: اكتب لاعباً فتتلون كل خلية تنطبق عليه ---------- */
let HXV={mode:'',a:null,L:[],un:null,side:0,spec:false,names:['',''],avs:['',''],cl:2,lv:2,hints:0,end:0,dur:0,done:false,daily:false,room:null,ti:0,ct:0,busy:false};
const HX_HOW='اكتب اسم لاعب، فتتلوّن كل الخلايا التي تنطبق عليه. كلما زادت الخلايا بجواب واحد زادت نقاطك.';
const HX_AN={W:['بطل كأس العالم','كأس العالم'],C:['بطل دوري الأبطال','دوري الأبطال'],B:['فاز بالكرة الذهبية','الكرة الذهبية'],E:['بطل اليورو','بطل اليورو'],A:['بطل كوبا أمريكا','كوبا أمريكا'],N:['بطل كأس أفريقيا','كأس أفريقيا'],S:['بطل كأس آسيا','كأس آسيا']},HX_RN={A:['منتخب عربي','لاعب عربي'],S:['منتخب من أمريكا الجنوبية','أمريكا الجنوبية'],F:['منتخب أفريقي','لاعب أفريقي']};
/* s=1 اسم قصير داخل الخلية */
const hxLab=(c,s)=>c[0]==='a'?HX_AN[c[2]][s?1:0]:c[0]==='r'?HX_RN[c[2]][s?1:0]:c[0]==='l'&&s?GD_LG[c[2]][0]:c[0]==='y'&&s?{b:'مواليد الثمانينات',c:'مواليد التسعينات',d:'مواليد الألفينات'}[c[2]]:GD_lab(c);
const hxCup=(a,b,x)=>`<svg viewBox="0 0 40 40" class="hxi" aria-hidden="true">${x||`<path d="M10 6h20v9c0 7-4 11-10 11S10 22 10 15z" fill="${a}"/><path d="M10 9H4c0 7 3 10 8 10M30 9h6c0 7-3 10-8 10" fill="none" stroke="${b}" stroke-width="3"/><path d="M18 25h4v6h-4z" fill="${b}"/><path d="M12 31h16v5H12z" fill="${b}"/><path d="M14 9v7c0 3 1 5 3 6" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/>`}</svg>`;
const HX_IC={W:hxCup(0,0,'<path d="M13 35h14l-2-6H15z" fill="#1d8a4a"/><path d="M16 29c-1-6-5-8-5-14a9 9 0 0 1 18 0c0 6-4 8-5 14z" fill="#f0a800"/><circle cx="20" cy="13" r="8.5" fill="#ffc933"/><path d="M13 10c4 2 8 2 13-1M14 17c4-2 8-1 12 1" stroke="#c98500" stroke-width="1.8" fill="none"/>'),C:hxCup(0,0,'<circle cx="20" cy="20" r="19.5" fill="#173a9e"/><path d="M14 8h12c1 8-1 12-3 14v5h-6v-5c-2-2-4-6-3-14z" fill="#fff"/><path d="M14 10c-7-1-7 9 2 11M26 10c7-1 7 9-2 11" fill="none" stroke="#cdd8f5" stroke-width="2.6"/><path d="M14 27h12v5H14z" fill="#cdd8f5"/>'),B:hxCup(0,0,'<path d="M12 36h16l-3-7H15z" fill="#8a5a00"/><circle cx="20" cy="17" r="13" fill="#ffc21f"/><path d="M20 10l6 4-2 7h-8l-2-7zM20 4v6M32 14l-6 0M29 27l-5-6M11 27l5-6M8 14l6 0" fill="none" stroke="#a86f00" stroke-width="1.8" stroke-linejoin="round"/>'),E:hxCup('#c3cddb','#5f7089'),A:hxCup('#cfd8e3','#7a4a22'),N:hxCup('#ffc933','#1d8a4a'),S:hxCup('#ffc933','#c23a3a')};
const HX_RI={A:'<path d="M9 13l6 2 5-1 3 3 4 1 5 4 2 5-5 4-6-2-4-5-3-2-6 0-4-4z" fill="#fff"/>',S:'<path d="M15 6l7 1 5 5 3 3-2 7-5 4-2 6-2 4-3-1 0-8-3-6-3-6 2-5z" fill="#fff"/>',F:'<path d="M12 7l8 0 6 2 3 7 5 2-4 6-3 4-2 5-4 2-3-2-2-7 0-5-5-1-4-4 1-5z" fill="#fff"/>'},HX_RC={A:'#1d8a4a',S:'#2f7de0',F:'#e0762a'};
const hxIcon=c=>c[0]==='a'?HX_IC[c[2]]:c[0]==='r'?`<svg viewBox="0 0 40 40" class="hxi" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="${HX_RC[c[2]]}"/>${HX_RI[c[2]]}</svg>`:gdIcon(c);
function hxLoad(){return hnLoad().then(()=>{if(window.HX_ready)return;if(!hxLoad.p)hxLoad.p=new Promise((ok,no)=>{const s=document.createElement('script');s.src='/hx.js?v=2';s.onload=()=>{window.HX_ready=1;ok()};s.onerror=()=>{hxLoad.p=null;no()};document.head.appendChild(s)});return hxLoad.p})}
function hxStop(){clearInterval(HXV.ti);clearTimeout(HXV.ct);HXV.ti=HXV.ct=0;if(HXV.un){HXV.un();HXV.un=null}}
const HX_D='M50 9L89 31.5V84.5L50 107L11 84.5V31.5Z';
const hxHex=()=>`<svg class="hxs" viewBox="0 0 100 116" aria-hidden="true"><path class="s" d="${HX_D}" transform="translate(0 4)"/><path class="f" d="${HX_D}"/></svg>`;
/* رسمة اللعبة: خلية نحل فيها نجمة وكرة */
const hxArt=()=>{const h=(x,y,k,t)=>`<g transform="translate(${x} ${y}) scale(.56)"><path d="${HX_D}" transform="translate(-50 -51)" fill="${k[1]}" stroke="${k[1]}" stroke-width="10" stroke-linejoin="round"/><path d="${HX_D}" transform="translate(-50 -58)" fill="${k[0]}" stroke="${k[0]}" stroke-width="10" stroke-linejoin="round"/>${t}</g>`,I=['#fffaf0','#c9bfae'],Y=['#ffbf2e','#b97800'],T=['#19d3b0','#0b7d68'];
 return `<svg class="hnart" viewBox="0 0 220 178" aria-hidden="true">${h(82,42,I,'<path d="M-17-26h34v14c0 13-7 20-17 20s-17-7-17-20zM-4 8h8v10h-8zM-13 18h26v8h-26z" fill="#f0a800"/>')}${h(138,42,Y,'<path d="M0-30l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="#fff"/>')}${h(54,91,Y,'<path d="M0-30l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="#fff"/>')}${h(110,91,Y,'<text y="14" fill="#241600" style="font-size:42px;direction:ltr">+10</text>')}${h(166,91,I,'<circle r="25" fill="#fff" stroke="#131a3a" stroke-width="4"/><path d="M0-11l11 8-4 12h-14l-4-12zM0-24v13M24-6l-13 3M15 20l-8-11M-15 20l8-11M-24-6l13 3" fill="#131a3a" stroke="#131a3a" stroke-width="3"/>')}${h(82,140,T,'<path d="M-15-21l-14 8 6 13 7-2v23h32v-23l7 2 6-13-14-8c-4 7-26 7-30 0z" fill="#fff"/>')}${h(138,140,I,'<path d="M-22-18h44M-22-3h44M-22 12h44" stroke="#f0506e" stroke-width="9" stroke-linecap="round"/>')}</svg>`};
const hxRules=d=>`<details class="hnru"><summary>قوانين اللعبة</summary><ul><li>مثال: كتبت كريم بنزيما، فتتلوّن ريال مدريد وفرنسا ودوري الأبطال والكرة الذهبية إذا كانت في اللوحة.</li><li>النقاط: خلية 1، خليتان 3، ثلاث 6، أربع 10، خمس 15، وهكذا تزيد.</li><li>الخلية المأخوذة تُقفل، واللاعب لا يتكرر.</li>${d?'<li>في المواجهة: 6 أدوار لكل لاعب و30 ثانية للدور. الجواب الخاطئ يضيّع دورك، وتنتهي المباراة إذا امتلأت اللوحة. الأكثر نقاطاً يفوز.</li>':'<li>لك 3 محاولات خاطئة، وتلميحان في كل لعبة. والهدف أن تملأ اللوحة كلها.</li>'}<li>بطولات الأندية والمنتخبات تُحسب لمن كان في قائمة البطل.</li></ul></details>`;
const hxDay=()=>wday()-20813,hxSt=()=>LS.get('wg-x-stats',{p:0,best:0,big:0,w:0,l:0});
function hxMenu(){hxStop();const wrap=x=>`<div class="gdg hng hxg hnmenu">${hnBar('','الرئيسية')}${x}</div>`;
 app.innerHTML=wrap('<div class="card center" id="hxl"><p class="sub">جارٍ تجهيز الخلية…</p></div>');$('#hm').onclick=hub;
 hxLoad().then(()=>{if(!$('#hxl'))return;const st=hxSt(),d=LS.get('wg-x-daily',null),td=d&&d.day===wday();let lv=LS.get('wg-x-lv',1),cl=LS.get('wg-x-cpu',1);
  const seg=(id,v,o)=>`<div class="seg" id="${id}">${Object.entries(o).map(([k,x])=>`<button data-v="${k}" class="${+k===v?'on':''}">${x.n}</button>`).join('')}</div>`;
  app.innerHTML=wrap(`<div class="hnhero">${hxArt()}<h2>خلية <i>النجوم</i></h2><p>${HX_HOW}</p><div class="hxpt">${[1,2,3,4,5].map(n=>`<span><b>${HX_pts(n)}</b>${['خلية','خليتان','3 خلايا','4 خلايا','5 خلايا'][n-1]}</span>`).join('')}</div></div>
  <div class="card hncd">${hnHd('d','تحدي اليوم #'+hxDay(),'لوحة واحدة للجميع، وتتجدد كل يوم')}<button class="btn" id="xdy">${td?(d.done?'نتيجتك '+d.a.sc[0]+' نقطة':'أكمل التحدي'):'ابدأ التحدي'}</button></div>
  <div class="card">${hnHd('f','لوحة حرّة','العب قدر ما تريد')}${seg('xlv',lv,HX_LV)}<button class="btn" id="xfr">لوحة جديدة</button><div class="hnst3"><span><b>${st.p}</b>لعبة</span><span><b>${st.best}</b>أعلى نتيجة</span><span><b>${st.big}</b>أكبر جواب</span></div>${hxRules()}</div>
  <div class="card">${hnHd('c','ضد الكمبيوتر','اختر مستوى خصمك')}${seg('xcl',cl,HX_CPU)}<button class="btn" id="xcp">ابدأ المواجهة</button><div class="hnst3 x2"><span><b>${st.w}</b>فوز</span><span><b>${st.l}</b>خسارة</span></div></div>
  <div class="card">${hnHd('o','مع صديق أونلاين','واحد ضد واحد، والبقية يتفرجون')}<button class="btn" id="xmk" ${canOnline?'':'disabled'}>إنشاء غرفة خاصة</button><input id="code" maxlength="4" aria-label="رمز الغرفة" placeholder="رمز الغرفة" style="text-align:center;letter-spacing:4px;direction:ltr;margin-top:14px" ${canOnline?'':'disabled'}><button class="btn alt" id="xjn" ${canOnline?'':'disabled'}>انضم إلى غرفة</button><div class="err" id="err"></div></div>`);
  const sg=(id,f)=>{$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$(id).children].forEach(x=>x.classList.toggle('on',x===b));f(+b.dataset.v)}};
  sg('#xlv',v=>{lv=v;LS.set('wg-x-lv',v)});sg('#xcl',v=>{cl=v;LS.set('wg-x-cpu',v)});
  $('#hm').onclick=hub;$('#xdy').onclick=()=>hxSolo(true);$('#xfr').onclick=()=>hxSolo(false,lv);$('#xcp').onclick=()=>hxCpu(cl);$('#xmk').onclick=()=>guard(()=>create('hx'));$('#xjn').onclick=()=>guard(join)}).catch(()=>{const e=$('#hxl');if(e)e.innerHTML='<p class="sub">تعذّر تحميل اللعبة. تحقق من الاتصال وحاول مرة ثانية.</p>'})}
/* ---------- فردي ---------- */
const hxSet=o=>Object.assign(HXV,{L:[],side:0,spec:false,done:false,daily:false,room:null,busy:false,hints:HX_H},o);
const hxSeed=()=>(Math.random()*4294967296)>>>0;
function hxSolo(daily,lv){hxStop();lv=daily?2:lv;const b=HX_gen(daily?(GD_seed(wday())^0x51ab7c3d)>>>0:hxSeed(),lv);if(!b){wToast('حاول مرة ثانية');return}hxSet({mode:'solo',daily:!!daily,lv,a:HX_new(b)});
 if(daily){const d=LS.get('wg-x-daily',null);if(d&&d.day===wday()&&d.a.g.join()===b.g.join())Object.assign(HXV,{a:d.a,hints:d.hints,done:d.done})}
 hxScreen(daily?'تحدي اليوم #'+hxDay():'لوحة حرّة<br>'+HX_LV[lv].n);if(HXV.done)hxEnd(true)}
function hxSave(){if(HXV.daily)LS.set('wg-x-daily',{day:wday(),a:HXV.a,hints:HXV.hints,done:HXV.done})}
/* ---------- الشاشة ---------- */
const hxDuel=()=>HXV.mode!=='solo';
function hxScreen(label){const g=HXV.a.g,du=hxDuel();
 app.innerHTML=`<div class="hng hxg hxplay${du?' duel':''}"><div class="hxin">${hnBar(label||(HXV.mode==='room'?'مواجهة أونلاين':'ضد الكمبيوتر'))}${du?'<div class="hnvs" id="hxvs"></div><div class="hntb"><i id="hxtb"></i></div>':'<div class="hxtop" id="hxtop"></div>'}
 <div class="lkq" id="hxq"><input id="hxi" aria-label="اسم اللاعب" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button class="lkhb" id="hxh" type="button"></button></div>
 <div class="hxar"><ul class="gdsug" id="hxs" role="listbox"></ul><div class="hxb" id="hxb">${g.map((c,i)=>{const [q,r]=HX_P[i];return `<button class="hxc" data-i="${i}" style="left:${(q+r/2+2)*20}%;top:${(r*.75+1.5)*25}%">${hxHex()}<span class="hxn"></span></button>`}).join('')}<div class="hxc mid" style="left:40%;top:37.5%">${hxHex()}<span class="hxn" id="hxsc"></span></div></div></div>
 <div id="hxend"></div><div class="card hxlog" id="hxlog" hidden></div>${du?'':'<button class="btn alt" id="hxgv">إنهاء اللوحة</button>'}</div><div class="wmsg" id="wmsg"></div></div>`;
 $('#hm').onclick=hxBack;$('#hxb').onclick=e=>{const b=e.target.closest('button.hxc');if(b)hxTap(+b.dataset.i)};
 const gv=$('#hxgv');if(gv)gv.onclick=()=>sure('تنهي اللوحة الآن؟ تبقى نقاطك كما هي.',()=>hxEnd(),'نعم، أنهِها','أكمل');
 const q=$('#hxi'),h=$('#hxh'),u=$('#hxs');if(HXV.spec)$('#hxq').hidden=true;q.oninput=hxSug;q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(HXV.L.length)hxPick(HXV.L[0])}else if(e.key==='Escape')hxClr()};
 u.onpointerdown=e=>e.preventDefault();u.onclick=e=>{const l=e.target.closest('li[data-k]');if(l)hxPick(+l.dataset.k)};h.onpointerdown=e=>e.preventDefault();h.onclick=hxHint;
 // اللوحة تتبع الشاشة الظاهرة، وتصغر فوق كيبورد الهاتف حتى تبقى كلها أمامك وأنت تكتب
 const el=$('.hxplay'),v=window.visualViewport,f=()=>{if(!el.isConnected)return;const H=v?v.height:innerHeight,kb=H<480&&!HXV.done;el.style.top=(v?v.offsetTop:0)+'px';el.style.height=H+'px';el.classList.toggle('kb',kb);
  const W=Math.min(el.clientWidth-20,480),ar=$('.hxar'),y=ar.getBoundingClientRect().top-el.getBoundingClientRect().top+(kb?0:$('.hxin').scrollTop);$('#hxb').style.setProperty('--w',Math.round(kb?Math.max(W*.64,Math.min(W,(H-y-6)/.93)):W)+'px');if(kb)$('.hxin').scrollTop=0};
 if(v){v.addEventListener('resize',f);v.addEventListener('scroll',f)}addEventListener('resize',f);HXV.un=()=>{if(v){v.removeEventListener('resize',f);v.removeEventListener('scroll',f)}removeEventListener('resize',f)};
 if(du)HXV.ti=setInterval(hxTick,200);hxDraw(true);f();HXV.fit=f;window.scrollTo(0,0);
 if(MO.on())gsap.from(app.querySelectorAll('.hxc'),{scale:0,opacity:0,duration:.42,ease:'back.out(1.6)',stagger:{each:.022,from:'center'},clearProps:'transform,opacity'})}
function hxBack(){if(HXV.mode==='room')return goHome();const go=()=>{hxStop();hxMenu()};HXV.done||HXV.daily||!HXV.a.n?go():sure('تخرج من اللعبة؟ لن تُحفظ هذه اللوحة.',go,'نعم، اخرج','أكمل اللعب')}
/* اسم اللاعب داخل خلية مأخوذة: آخر كلمة مع لواحقها */
const hxNm=k=>{const w=GD[k][0].replace(/ \(.*/,'').split(' '),n=w.length;return n>1?((/^(دي|دا|فان|دياز|بن|أبو|ديل|دير|جونيور|سانتوس|لو|لا|مان)$/.test(w[n-2])||w[n-1].length<4)?w[n-2]+' ':'')+w[n-1]:w[0]};
const hxMine=()=>!HXV.done&&!HXV.spec&&!HXV.a.end&&HXV.a.turn===HXV.side;
function hxDraw(first){const a=HXV.a;
 app.querySelectorAll('button.hxc').forEach(b=>{const i=+b.dataset.i,o=a.own[i],m=o&&a.log[o.m],key=o?'o'+o.m:'c';
  b.className='hxc'+(o?(o.w===HXV.side?' me':' op'):'');
  if(b.dataset.k!==key){b.dataset.k=key;b.querySelector('.hxn').innerHTML=hxIcon(a.g[i])+`<b>${esc(o?hxNm(m.k):hxLab(a.g[i],1))}</b>`;b.setAttribute('aria-label',hxLab(a.g[i])+(o?'، '+GD[m.k][0]:''));
   if(o&&!first&&MO.on())gsap.fromTo(b,{scale:.5,rotation:-25},{scale:1,rotation:0,duration:.55,delay:m.c.indexOf(i)*.11,ease:'back.out(2)',clearProps:'transform'})}});
 const s=HXV.side,sc=$('#hxsc');if(sc){const h=hxDuel()?`<small>النقاط</small><strong><u>${a.sc[s]}</u> : <u class="o">${a.sc[1-s]}</u></strong>`:`<small>النقاط</small><strong>${a.sc[0]}</strong>`;if(sc.dataset.h!==h){sc.dataset.h=h;sc.innerHTML=h;if(!first&&MO.on())gsap.fromTo(sc,{scale:1.5},{scale:1,duration:.5,ease:'back.out(2)',clearProps:'transform'})}}
 const t=$('#hxtop');if(t)t.innerHTML=`<span aria-label="بقي ${HX_X-a.miss} محاولات خاطئة">${[0,1,2].map(i=>`<i class="hxhp${i<HX_X-a.miss?'':' x'}">${HX_HT}</i>`).join('')}</span><span><b>${a.own.filter(Boolean).length}</b>من 18 خلية</span>`;
 hxTop();hxAsk();const lg=$('#hxlog');lg.hidden=!a.log.length;lg.innerHTML=`<b>${hxDuel()?'سجل المباراة':'أجوبتك'}</b><ul>${a.log.slice().reverse().map(m=>`<li class="${m.w===s?'me':'op'}">${gdAvatar(m.k,'sm')}<div><b>${esc(GD[m.k][0])}</b><small>${m.c.map(i=>esc(hxLab(a.g[i],1))).join(' + ')}</small></div><em>+${m.p}</em></li>`).join('')}</ul>`}
const HX_HT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C3 14 2 10 2 7.5A5.3 5.3 0 0 1 12 5a5.3 5.3 0 0 1 10 2.5C22 10 21 14 12 21z"/></svg>';
function hxTop(){const el=$('#hxvs'),a=HXV.a;if(!el||!a)return;if(HXV.room){HXV.names=HXV.room.p.map(id=>(P[id]||{n:'؟'}).n);HXV.avs=HXV.room.p.map(id=>(P[id]||{}).av)}
 const m=HXV.side,left=w=>Math.max(0,HX_R-Math.floor((a.n+(w===a.turn?0:1))/2)),one=(w,c)=>`<div class="hnp ${c}${!HXV.done&&a.turn===w?' on':''}">${avt(HXV.avs[w],HXV.names[w],38)}<span>${esc(HXV.names[w])}</span><b>${a.sc[w]}</b><small>${HXV.done?'':a.turn===w?(w===m&&!HXV.spec?'دورك الآن':'يفكر…'):hnLeft(left(w))}</small></div>`,h=one(m,'me')+'<i id="hxtm"></i>'+one(1-m,'op');if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}hxTick();const z=$('#hxlb');if(z)z.innerHTML=hxLb()}
function hxTick(){if(!hxDuel()||!HXV.a)return;const l=HXV.done?0:Math.max(0,HXV.end-Date.now()),s=Math.min(30,Math.ceil(l/1000)),t=$('#hxtm'),b=$('#hxtb');if(t)t.textContent=HXV.done?'':s;if(b){b.style.transform='scaleX('+Math.min(1,l/HX_T).toFixed(3)+')';b.className=s<=10?'low':''}
 if(HXV.mode==='cpu'&&!HXV.done&&l<=0&&HXV.a.turn===0){HX_next(HXV.a);SFX.play('bad');wToast('انتهى وقتك!');hxTurn()}}
/* خانة الكتابة */
function hxAsk(){const q=$('#hxi'),h=$('#hxh'),on=hxMine();if(!q)return;$('#hxq').hidden=HXV.spec||HXV.done;$('#hxq').classList.toggle('on',on);q.placeholder=on?'اكتب اسم لاعب…':'دور خصمك، جهّز جوابك…';h.innerHTML=`${gdEm('💡')}<b>${HXV.hints}</b>`;h.disabled=!HXV.hints||!on;h.setAttribute('aria-label','تلميح، بقي '+HXV.hints)}
const hxCnt=n=>alUn(n,'خلية واحدة','خليتان','خلايا','خلية','خلية');
function hxClr(){const q=$('#hxi'),u=$('#hxs');if(q)q.value='';HXV.L=[];if(u)u.innerHTML=''}
/* القائمة لا تقول هل اللاعب صحيح، فقط إن كان مستخدماً */
function hxSug(){const q=$('#hxi'),u=$('#hxs');HXV.L=gpNorm(q.value).length<3?[]:gdSearch(q.value).slice(0,5);u.innerHTML=HXV.L.map((k,j)=>{const x=HXV.a.used.includes(k);return `<li role="option" data-k="${k}" class="${j?'':'on'}${x?' used':''}"><span>${gdMark(GD[k][0],q.value)}</span>${x?'<small>مستخدم</small>':''}</li>`}).join('')}
/* الضغط على خلية للمعلومة فقط */
function hxTap(i){const a=HXV.a,o=a.own[i];wToast(o?GD[a.log[o.m].k][0]+' · '+hxLab(a.g[i]):hxLab(a.g[i]))}
function hxNo(m){SFX.play('bad');gdBuzz([30,40,30]);wToast(m);const q=$('#hxq');if(q&&MO.on())gsap.fromTo(q,{x:-9},{x:0,duration:.5,ease:'elastic.out(1,.25)',clearProps:'x'})}
/* التلميح: أشهر لاعب من أصحاب أكثر الخلايا، بحروفه الأولى */
function hxHint(){if(!hxMine()||!HXV.hints)return;const b=HX_best(HXV.a)[0];if(!b)return;hxClr();HXV.hints--;SFX.play('coin');$('#hxs').innerHTML=`<li class="lkht"><span>${GD[b.k][0].replace(/ \(.*/,'').split(' ').map(x=>esc(x.slice(0,x.length>3?2:1))+'•'.repeat(Math.max(1,x.length-2))).join(' ')}</span><small>يأخذ ${b.n===2?'خليتين':hxCnt(b.n)}</small></li>`;hxSave();hxAsk()}
function hxPick(k){const a=HXV.a;if(HXV.done||HXV.busy)return;if(!hxMine()){wToast('انتظر دورك');return}if(a.used.includes(k)){hxNo('هذا اللاعب مستخدم');return}
 if(HXV.mode==='room'){HXV.busy=true;emitP('cmove',{k}).then(r=>{HXV.busy=false;if(!r||!r.ok)hxNo((r&&r.why)||'تعذّر الإرسال');else{hxClr();hxShow(r,k,true)}});return}
 hxDo(0,k)}
/* نتيجة الجواب: الخلايا تتلون واحدة بعد الثانية، والنقاط تطير من الوسط */
function hxShow(r,k,mine,who){const nm=GD[k][0],w=who?who+': ':'';if(r.r==='good'){const n=r.c.length;SFX.play(mine?'ok':'coin');if(mine){gdBuzz(n>3?[20,40,60]:18);if(n>4)wConfetti()}wToast(w+nm+' · '+hxCnt(n)+' +'+r.p);hxPop('+'+r.p);return}
 const m=w+nm+' لا ينطبق على أي خلية';if(mine)hxNo(m);else{SFX.play('pop');wToast(m)}}
function hxPop(t){const b=$('#hxb');if(!b||!MO.on())return;const e=document.createElement('div');e.className='hxpop';e.textContent=t;b.appendChild(e);gsap.fromTo(e,{scale:.3,opacity:0},{scale:1,opacity:1,duration:.35,ease:'back.out(2.4)'});gsap.to(e,{y:-90,opacity:0,delay:.7,duration:.55,ease:'power2.in',onComplete:()=>e.remove()})}
function hxDo(w,k){const r=HX_move(HXV.a,w,k);if(!r.ok){hxNo(r.why);return}if(!w)hxClr();
 if(hxDuel()){hxTurn();hxShow(r,k,w===0,w?HXV.names[1]:'')}else{hxDraw();hxShow(r,k,true);hxSave();if(HXV.a.end)HXV.ct=setTimeout(()=>hxEnd(),1700)}}
/* ---------- ضد الكمبيوتر ---------- */
function hxCpu(cl){hxStop();const b=HX_gen(hxSeed(),2);if(!b){wToast('حاول مرة ثانية');return}hxSet({mode:'cpu',cl,names:[PF.n,'الكمبيوتر'],avs:[PF.av,'bot'],a:HX_new(b,1),end:Date.now()+HX_T});HXV.a.turn=Math.random()<.5?0:1;hxScreen();hxCpuGo(900)}
function hxTurn(){const a=HXV.a;if(a.end){HXV.done=true;hxDraw();HXV.ct=setTimeout(()=>hxEnd(),1900);return}HXV.end=Date.now()+HX_T;hxDraw();hxCpuGo(1500)}
function hxCpuGo(t){if(HXV.a.turn!==1||HXV.a.end)return;const k=HX_cpu(HXV.a,HXV.cl,Math.random);if(k>=0)HXV.ct=setTimeout(()=>{if(!HXV.done&&HXV.a.turn===1)hxDo(1,k)},t+1500+Math.random()*2200)}
/* ---------- النهاية ---------- */
const hxLb=()=>HXV.room.p.map(id=>{const p=P[id]||{n:'؟'};return `<li>${avt(p.av,p.n,34)}<span>${esc(p.n)}</span><i>${p.sc||0}</i></li>`}).join('');
/* أجوبة كانت تأخذ أكثر الخلايا الباقية */
function hxLost(){const a=HXV.a,o=HX_best(a).sort((x,y)=>y.n-x.n).slice(0,3);
 return o.length?`<div class="hxlo"><b>كان ممكن أيضاً:</b>${o.map(m=>`<div><strong>${esc(GD[m.k][0])} <em>+${HX_pts(m.n)}</em></strong><small>${HX_cells(a,m.k).map(i=>esc(hxLab(a.g[i],1))).join(' + ')}</small></div>`).join('')}</div>`:''}
function hxEnd(again){const a=HXV.a,s=HXV.side,du=hxDuel(),st=hxSt(),n=a.own.filter(Boolean).length;HXV.done=true;hxClr();$('#hxi').blur();$('#wmsg').innerHTML='';clearInterval(HXV.ti);clearTimeout(HXV.ct);const x=a.sc[s],y=a.sc[1-s],w=du?Math.sign(HXV.mode==='room'?(HXV.room.win==null?0:HXV.room.win===HXV.room.p[s]?1:-1):x-y):0;let rec=false;
 if(!again){if(!HXV.spec){if(!du){st.p++;rec=x>st.best;st.best=Math.max(st.best,x)}else if(HXV.mode==='cpu'){if(w>0)st.w++;else if(w<0)st.l++}st.big=Math.max(st.big,...a.log.filter(m=>m.w===s).map(m=>m.p),0);LS.set('wg-x-stats',st)}hxSave();if(du?w>0&&!HXV.spec:n===18){SND.win();wConfetti()}else SND.lose()}
 hxDraw();if(HXV.fit)HXV.fit();const gv=$('#hxgv');if(gv)gv.remove();const host=net&&net.host,nm=HXV.names,ti=du?(HXV.spec?(w?'الفائز: '+esc(nm[w>0?s:1-s]):'تعادل!'):w>0?'فزت!':w<0?'فاز '+esc(nm[1-s]):'تعادل!'):n===18?(a.log.length<6?'ملك الخلية!':'ملأت الخلية!'):n>=12?'قريب جداً!':n>=6?'بداية قوية':'جرّب مرة ثانية';
 $('#hxend').innerHTML=`<div class="card gdend ${w<0&&!HXV.spec?'bad':''}"><span class="tag">${du?'صافرة النهاية':rec?'رقم قياسي جديد!':n===18?'أكملتها بـ '+alUn(a.log.length,'لاعب واحد','لاعبَين','لاعبين','لاعباً','لاعب'):n+' من 18 خلية'}</span><h2>${ti}</h2><div class="gdbig">${du?`${x} − ${y}`:x}</div>${hxLost()}${HXV.mode==='room'?`<ul class="lb" id="hxlb">${hxLb()}</ul>${host?'<button class="btn" id="xag">مواجهة جديدة</button>':'<p class="hint">بانتظار المضيف…</p>'}`:HXV.daily?'<button class="btn" id="xsr">شارك نتيجتك</button><button class="btn alt" id="xbk">رجوع</button>':`<button class="btn" id="xag">${du?'مواجهة جديدة':'لوحة جديدة'}</button><button class="btn alt" id="xbk">رجوع</button>`}</div>`;
 const ag=$('#xag'),bk=$('#xbk'),sr=$('#xsr');if(ag)ag.onclick=()=>HXV.mode==='room'?emit('cstart',{}):du?hxCpu(HXV.cl):hxSolo(false,HXV.lv);if(bk)bk.onclick=hxMenu;
 if(sr)sr.onclick=async e=>{const t=`wego ⚽ خلية النجوم #${hxDay()}\n${x} نقطة · ${n}/18 خلية\n${a.log.map(m=>'🟨'.repeat(m.c.length)).join('\n')}\n${location.origin}`;try{if(navigator.share){await navigator.share({text:t});return}await navigator.clipboard.writeText(t);e.target.textContent='تم نسخ النتيجة'}catch(x){}};
 if(MO.on())gsap.from('#hxend .card',{y:40,opacity:0,duration:.45,ease:'back.out(1.5)',clearProps:'transform,opacity'});if(!again)setTimeout(()=>{const e=$('#hxend');if(e)e.scrollIntoView({behavior:MO.on()?'smooth':'auto',block:'nearest'})},350)}
/* ---------- أونلاين ---------- */
function hxRoute(prev,r){if(!window.HX_ready){app.innerHTML=`<div class="gdg hng hxg">${hnBar()}<div class="card center"><p class="sub">جارٍ تجهيز الخلية…</p></div></div>`;$('#hm').onclick=goHome;hxLoad().then(()=>{if(R&&R.game==='hx')hxRoute(null,R)});return}
 if(r.status==='lobby'){hxStop();HXV.room=null;if(prev&&prev.status==='lobby'&&prev.game==='hx'&&$('#xgo,#xw'))hxLobbyList();else hxLobby();return}
 if(r.status==='play'&&r.hx)hxUpdate(r.hx)}
function hxLobby(){const host=net&&net.host;
 app.innerHTML=`<div class="gdg hng hxg">${hnBar('غرفة خاصة')}<div class="card center"><p class="sub">رمز الغرفة</p><div class="code">${net.code}</div><p class="hint">أرسل الرمز أو انسخ الرابط لصديقك.</p><button class="btn alt" id="cp">نسخ الرابط</button></div>
 <div class="card"><b>طريقة اللعب</b><p class="hint" style="text-align:start;margin:4px 0 0">${HX_HOW}</p>${hxRules(1)}</div>
 <div class="card"><ul id="lb" class="lb">${lb()}</ul>${host?'<button class="btn" id="xgo">ابدأ المواجهة</button><p class="hint" id="gdneed"></p>':'<p class="hint" id="xw">بانتظار المضيف ليبدأ…</p>'}</div></div>`;
 $('#hm').onclick=goHome;$('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='تم النسخ'}catch(x){e.target.textContent='انسخ الرابط من شريط العنوان'}};
 if(host)$('#xgo').onclick=()=>emit('cstart',{});hxLobbyList()}
function hxLobbyList(){const n=Object.keys(P).length,g=$('#xgo');if(g)g.disabled=n<2;const t=$('#gdneed');if(t)t.textContent=n<2?'يلزم لاعبان.':n>2?'المباراة بينك وبين أول لاعب انضم، والبقية يتفرجون.':''}
function hxUpdate(s){const prev=HXV.room,fresh=!prev||prev.id!==s.id||!$('.hxplay'),side=s.p.indexOf(me.id);if(fresh){hxStop();hxSet({mode:'room'})}
 HXV.room=s;HXV.a=s.a;HXV.side=side<0?0:side;HXV.spec=side<0;HXV.end=s.end+Date.now()-s.sv;HXV.names=s.p.map(id=>(P[id]||{n:'؟'}).n);HXV.avs=s.p.map(id=>(P[id]||{}).av);
 const go=s.ph==='end'&&!HXV.done;if(s.ph==='end')HXV.done=true;if(fresh)hxScreen();else hxDraw();
 const l=s.last;if(l&&!fresh&&(!prev.last||prev.last.i!==l.i)){const own=l.w===HXV.side&&!HXV.spec;if(l.t){SFX.play(own?'bad':'pop');wToast(own?'انتهى وقتك!':'انتهى وقت '+HXV.names[l.w])}else if(!own)hxShow(l,l.k,false,HXV.names[l.w])}
 if(go){if(fresh)hxEnd(true);else HXV.ct=setTimeout(()=>{if(HXV.room&&HXV.room.id===s.id)hxEnd()},1900)}}
