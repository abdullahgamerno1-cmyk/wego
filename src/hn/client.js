/* ---------- لعبة الحنيكة الذهبية: شبكة بشرطين، والجواب الأصعب نقاطه أكثر ---------- */
let HV={mode:'',g:null,a:null,side:0,spec:false,lv:2,left:0,hints:1,hinted:[],done:false,cell:-1,daily:false,names:['',''],avs:['',''],room:null,off:0,ti:0,ct:0,cl:2,busy:false};
const HN_N=['محنك','حنيوك'];
const HN_HOW='كل خانة لها شرطان. اكتب لاعباً يحققهما معاً، وكل ما كان اسمه أقل توقعاً زادت نقاطك.';
function hnLoad(){return gdLoad().then(()=>{if(window.HN_ready)return;if(!hnLoad.p)hnLoad.p=new Promise((ok,no)=>{const s=document.createElement('script');s.src='/hn.js?v=6';s.onload=()=>{window.HN_ready=1;ok()};s.onerror=()=>{hnLoad.p=null;no()};document.head.appendChild(s)});return hnLoad.p})}
function hnStop(){clearInterval(HV.ti);HV.ti=0;clearTimeout(HV.ct);HV.ct=0;const r=$('#hnrv');if(r)r.remove();const a=$('#gdask');if(a)a.remove();hnClose()}
function hnClose(){const d=$('#gdsh');if(d)d.remove();HV.cell=-1}
const hnBadge=(v,x)=>`<span class="hnb t${v}">${x||HN_P[v]}</span>`;
const hnLadder=x=>`<div class="hnld">${HN_N.map((n,v)=>`<span class="t${v}"><b>${[50,100][v]}</b>${n}${x?`<small>${['أشهر أسماء الخانة','أي لاعب غيرهم'][v]}</small>`:''}</span>`).join('')}</div>`;
/* رسمة اللعبة: كرة حنيكة بنظارة وشارب أمام شبكة */
const hnArt=()=>`<svg class="hnart" viewBox="0 0 220 178" aria-hidden="true"><defs><radialGradient id="hnb" cx=".36" cy=".26" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#f6f8f6"/><stop offset="1" stop-color="#cfd6d2"/></radialGradient><linearGradient id="hnl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g1"/><stop offset="1" class="g2"/></linearGradient></defs>
<g transform="rotate(-9 110 90)">${['v0','w','w','w',0,'w','w','w','v1'].map((c,i)=>{if(!c)return'';const x=29+i%3*56,y=8+Math.floor(i/3)*55;return `<rect x="${x}" y="${y+4}" width="50" height="50" rx="13" class="${c}s"/><rect x="${x}" y="${y}" width="50" height="50" rx="13" class="${c}"/>`+(c==='w'?`<path d="M${x+25} ${y+17}v16M${x+17} ${y+25}h16" class="p" stroke-width="4.5" stroke-linecap="round"/>`:`<text x="${x+25}" y="${y+31}" class="${c}t">${i?100:50}</text>`)}).join('')}</g>
<g transform="translate(23 12) scale(1.16)"><circle cx="75" cy="72" r="43" fill="url(#hnb)" class="ks" stroke-width="2.5"/><path d="M75 29l11 8-4 12H68l-4-12zM33 62l12-3 8 10-7 11-12-2M117 62l-12-3-8 10 7 11 12-2M54 108l4-11h34l4 11" class="k"/>
<path d="M45 27l30-15 30 15-30 15z" class="k" stroke="url(#hnl)" stroke-width="3" stroke-linejoin="round"/><path d="M58 33v9c10 6 24 6 34 0v-9l-17 9z" class="k"/><path d="M103 28v16" class="y" stroke-width="3"/><circle cx="103" cy="47" r="4.5" fill="url(#hnl)"/>
<g fill="#fff" stroke="url(#hnl)" stroke-width="5"><circle cx="59" cy="67" r="13"/><circle cx="91" cy="67" r="13"/></g><path d="M72 66q3-4 6 0" fill="none" stroke="url(#hnl)" stroke-width="4"/><g class="k"><circle cx="61" cy="68" r="5.5"/><circle cx="89" cy="68" r="5.5"/></g><g fill="#fff"><circle cx="63" cy="66" r="2"/><circle cx="91" cy="66" r="2"/></g>
<path d="M75 87c-5-6-15-5-19 1-3 4-8 4-10 1 1 9 14 11 22 6 3-2 5-3 7-3s4 1 7 3c8 5 21 3 22-6-2 3-7 3-10-1-4-6-14-7-19-1z" fill="#5a2f10"/></g></svg>`;
/* الشريط العلوي: رجوع، الشعار، عنوان الشاشة */
const hnBar=(label,t)=>`<div class="hnbar"><button class="hnbk" id="hm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>${t||'رجوع'}</button><div class="logo" role="button" tabindex="0" aria-label="القائمة الرئيسية">wego</div><span class="hnlb">${label||''}</span></div>`;
const hnIc={d:'<rect x="5" y="8" width="34" height="31" rx="8" class="i1"/><path d="M5 18h34" class="s4" stroke-width="3"/><path d="M14 4v8M30 4v8" class="s1" stroke-width="4" stroke-linecap="round"/><path d="M16 28l5 5 8-9" fill="none" class="s4" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',f:'<g class="i1"><rect x="4" y="4" width="16" height="16" rx="5"/><rect x="24" y="24" width="16" height="16" rx="5"/></g><rect x="24" y="4" width="16" height="16" rx="5" class="i2"/><rect x="4" y="24" width="16" height="16" rx="5" class="i3"/>',c:'<rect x="6" y="12" width="32" height="26" rx="9" class="i1"/><path d="M22 12V5" class="s1" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="5" r="3.5" class="i2"/><g class="i4"><circle cx="16" cy="23" r="4"/><circle cx="28" cy="23" r="4"/></g><path d="M16 32h12" class="s4" stroke-width="3.5" stroke-linecap="round"/>',o:'<circle cx="15" cy="14" r="8" class="i1"/><path d="M2 38c0-8 5-13 13-13s13 5 13 13z" class="i1"/><circle cx="31" cy="17" r="6.5" class="i3"/><path d="M22 38c0-7 3-11 9-11s11 4 11 11z" class="i3"/>'};
const hnHd=(k,t,x)=>`<div class="hnct"><svg viewBox="0 0 44 44" aria-hidden="true">${hnIc[k]}</svg><div><b>${t}</b>${x?`<p class="hint">${x}</p>`:''}</div></div>`;
const hnRules=()=>`<details class="hnru"><summary>قوانين المواجهة</summary><ul><li>لكل لاعب 6 أدوار، و40 ثانية للدور.</li><li>خذ خانة فاضية، أو اسرق خانة خصمك.</li><li>خانة «محنك» تُسرق بجواب «حنيوك»، وخانة «حنيوك» لا تُسرق.</li><li>الجواب الخاطئ يضيّع دورك، وصاحب النقاط الأكثر يفوز.</li></ul></details>`;
function hnMenu(){hnStop();const wrap=x=>`<div class="gdg hng hnmenu">${hnBar('','الرئيسية')}${x}</div>`;
 app.innerHTML=wrap('<div class="card center" id="hnl"><p class="sub">جارٍ تجهيز الحنيكة…</p></div>');$('#hm').onclick=hub;
 hnLoad().then(()=>{if(!$('#hnl'))return;const st=LS.get('wg-h-stats',{p:0,best:0,top:0,w:0,l:0}),d=LS.get('wg-h-daily',null),td=d&&d.day===wday();let lv=LS.get('wg-h-lv',2),cl=LS.get('wg-h-cpu',2);
  const seg=(id,v,o)=>`<div class="seg" id="${id}">${Object.entries(o).map(([k,x])=>`<button data-v="${k}" class="${+k===v?'on':''}">${x.n||x}</button>`).join('')}</div>`;
  app.innerHTML=wrap(`<div class="hnhero">${hnArt()}<h2>الحنيكة <i>الذهبية</i></h2><p>${HN_HOW}</p>${hnLadder(1)}</div>
  <div class="card hncd">${hnHd('d','تحدي اليوم #'+hnDayNo(),'شبكة واحدة للجميع، وتتجدد كل يوم')}<button class="btn" id="hdy">${td?(d.done?'نتيجتك '+d.sc+' نقطة':'أكمل التحدي'):'ابدأ التحدي'}</button></div>
  <div class="card">${hnHd('f','شبكة حرّة','العب قدر ما تريد')}${seg('hlv',lv,GD_LVN)}<button class="btn" id="hfr">شبكة جديدة</button><div class="hnst3"><span><b>${st.p}</b>لعبة</span><span><b>${st.best}</b>أعلى نتيجة</span><span><b>${st.top}</b>جواب حنيوك</span></div></div>
  <div class="card">${hnHd('c','ضد الكمبيوتر','اختر مستوى خصمك')}${seg('hcl',cl,HN_CPU)}<button class="btn" id="hcp">ابدأ المواجهة</button><div class="hnst3 x2"><span><b>${st.w}</b>فوز</span><span><b>${st.l}</b>خسارة</span></div>${hnRules()}</div>
  <div class="card">${hnHd('o','مع صديق أونلاين','نفس قوانين المواجهة، والبقية يتفرجون')}<button class="btn" id="hmk" ${canOnline?'':'disabled'}>إنشاء غرفة خاصة</button><input id="code" maxlength="4" aria-label="رمز الغرفة" placeholder="رمز الغرفة" style="text-align:center;letter-spacing:4px;direction:ltr;margin-top:14px" ${canOnline?'':'disabled'}><button class="btn alt" id="hjn" ${canOnline?'':'disabled'}>انضم إلى غرفة</button><div class="err" id="err"></div></div>`);
  const sg=(id,f)=>{$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$(id).children].forEach(x=>x.classList.toggle('on',x===b));f(+b.dataset.v)}};
  sg('#hlv',v=>{lv=v;LS.set('wg-h-lv',v)});sg('#hcl',v=>{cl=v;LS.set('wg-h-cpu',v)});
  $('#hm').onclick=hub;$('#hdy').onclick=()=>hnSolo(true);$('#hfr').onclick=()=>hnSolo(false,lv);$('#hcp').onclick=()=>hnCpu(cl);
  $('#hmk').onclick=()=>guard(()=>create('hn'));$('#hjn').onclick=()=>guard(join)}).catch(()=>{const e=$('#hnl');if(e)e.innerHTML='<p class="sub">تعذّر تحميل اللعبة. تحقق من الاتصال وحاول مرة ثانية.</p>'})}
const hnDayNo=()=>wday()-20813;
/* ---------- فردي ---------- */
function hnSet(o,g){Object.assign(HV,{g,a:null,side:0,spec:false,hints:HN_H,hinted:Array(9).fill(0),done:false,cell:-1,daily:false,room:null,busy:false,why:''},o);Object.assign(GDV,{g,st:null,xo:null,done:false,cell:-1})}
function hnSolo(daily,lv){hnStop();lv=daily?2:lv;const g=HN_gen(daily?(GD_seed(wday())^0x9e3779b9)>>>0:(Math.random()*4294967296)>>>0,lv);if(!g){wToast('حاول مرة ثانية');return}
 hnSet({mode:'solo',daily:!!daily,lv,left:GD_TRY[lv]},g);HV.a=HN_new(g.seed,g);
 if(daily){const d=LS.get('wg-h-daily',null);if(d&&d.day===wday()&&d.sig===gdSig(g)){HV.a.own=d.own.map((o,i)=>o&&{w:0,k:o.k,v:HN_lv(o.k,g.ans[i])});HV.a.used=d.own.filter(Boolean).map(o=>o.k);const h=d.hinted.map(Number);Object.assign(HV,{left:d.left,hinted:h,hints:Math.max(0,HN_H-h.reduce((x,y)=>x+y,0)),done:d.done})}}
 hnScreen(daily?'تحدي اليوم #'+hnDayNo():'شبكة حرّة · '+GD_LVN[lv]);if(HV.done)hnEnd(true)}
const hnScore=()=>HN_sum(HV.a)[0];
function hnSave(){if(HV.daily)LS.set('wg-h-daily',{day:wday(),sig:gdSig(HV.g),own:HV.a.own,left:HV.left,hints:HV.hints,hinted:HV.hinted,done:HV.done,sc:hnScore()})}
/* ---------- الشاشة ---------- */
function hnScreen(label){const g=HV.g,duel=HV.mode!=='solo';
 app.innerHTML=`<div class="gdg hng hnplay${duel?' duel':''}">${hnBar(esc(label||(HV.mode==='room'?'مواجهة أونلاين':'ضد الكمبيوتر')).replace(' · ','<br>'))}<div class="card gdtop">${duel?`<div class="hnvs" id="hnvs"></div><div class="gdst2" id="gdst2"></div><div class="hntb"><i id="hntb"></i></div>`:`<div class="gdsc"><b id="gdsc">0</b><span>نقطة</span></div><div class="gdst2" id="gdst2"></div>`}</div>
 <div class="gdwrap"><div class="gdgrid" id="gdgrid"><div class="gdc0" id="gdc0"></div>${g.cols.map(c=>gdHead(c,'col')).join('')}
 ${g.rows.map((r,ri)=>gdHead(r,'row')+[0,1,2].map(ci=>`<button class="gdx" data-i="${ri*3+ci}" aria-label="${esc(GD_lab(r))} و ${esc(GD_lab(g.cols[ci]))}"><span class="gdin"></span></button>`).join('')).join('')}</div></div>
 <div class="wmsg" id="wmsg"></div>${hnLadder()}${HV.mode==='room'?'<div class="gdbar" id="gdsk"></div>':''}${duel?'<div class="card gdlog"><b>سجل المباراة</b><ul id="gdlg"></ul></div>':'<div class="gdbar"><button class="btn alt" id="gdgv">🏳️ إنهاء الشبكة</button></div>'}<div id="gdres"></div></div>`;
 $('#hm').onclick=hnBack;$('#gdgrid').onclick=e=>{const b=e.target.closest('.gdx');if(b)hnTap(+b.dataset.i)};
 const gv=$('#gdgv');if(gv)gv.onclick=()=>sure('تنهي الشبكة الآن؟ ستُحسب الخانات التي أكملتها فقط.',()=>hnEnd(),'نعم، أنهِها','أكمل');
 hnDraw(true);window.scrollTo(0,0);
 if(MO.on())gsap.from(app.querySelectorAll('.gdh,.gdx'),{scale:.8,y:14,opacity:0,duration:.36,ease:'back.out(1.5)',stagger:.022,clearProps:'transform,opacity'})}
/* رجوع: التحدي محفوظ، وغيره يحتاج تأكيداً إذا بدأ اللعب */
function hnBack(){if(HV.mode==='room')return goHome();const go=()=>{hnStop();hnMenu()};if(HV.done||HV.daily||!HV.a.own.some(Boolean)&&!HV.a.n)return go();sure('تخرج من اللعبة؟ لن تُحفظ هذه الشبكة.',go,'نعم، اخرج','أكمل اللعب')}
const hnMine=()=>HV.mode==='solo'?!HV.done:!HV.done&&!HV.spec&&!HV.a.end&&HV.a.turn===HV.side;
function hnCell(i){const o=HV.a.own[i],n=HV.g.ans[i].length;
 if(!o)return HV.done?`<span class='gdq'>${n}</span><small>إجابة ممكنة</small>`:`<span class='gdplus'>+</span>${HV.hinted[i]?`<small>${gdEm('💡')}</small>`:''}`;
 return `${gdWm(i)}${gdAvatar(o.k)}<b>${esc(GD[o.k][0])}</b>${hnBadge(o.v,'+'+HN_P[o.v])}`}
function hnDraw(first){const duel=HV.mode!=='solo';app.querySelectorAll('.gdx').forEach(b=>{const i=+b.dataset.i,o=HV.a.own[i],st=o?(duel?(o.w===HV.side?'me':'op'):'ok')+' t'+o.v:HV.done?'rev':HV.hinted[i]?'hi':'',key=st+(o?o.k:'');
  if(b.dataset.s!==key||first){b.className='gdx '+st;b.querySelector('.gdin').innerHTML=hnCell(i);if(!first&&o&&MO.on())gsap.fromTo(b,{rotationY:180},{rotationY:0,duration:.7,ease:'back.out(1.4)',clearProps:'transform'});b.dataset.s=key}
  const steal=duel&&!HV.done&&o&&o.w!==HV.side&&!HV.spec;b.classList.toggle('stl',!!(steal&&hnMine()&&HN_can(HV.a,HV.side,i)));b.classList.toggle('lock',!!(o&&!HV.done&&(!duel||o.w===HV.side||!HN_can(HV.a,1-o.w,i))))});
 gdRing(HV.a.own.filter(Boolean).length);
 if(!duel){const e=$('#gdsc'),v=hnScore();if(e&&e.textContent!==String(v)){if(!first&&MO.on()){const o={v:+e.textContent||0};gsap.to(o,{v,duration:.8,ease:'power2.out',onUpdate:()=>e.textContent=Math.round(o.v)})}else e.textContent=v}
  const s=$('#gdst2');if(s)s.innerHTML=`<span class="${HV.left<=2?'hot':''}">${gdEm('🎯')}<b>${HV.left}</b><em>محاولة</em></span><span class="${HV.hints>0?'':'off'}">${gdEm('💡')}<b>${HV.hints}</b><em>تلميح</em></span>`}
 else hnTop()}
const hnLeft=n=>n>2?'بقي '+n+' أدوار':n===2?'بقي دوران':n===1?'بقي دور واحد':'انتهت أدواره';
/* أعلى المواجهة: النقاط والدور والوقت */
function hnTop(){const el=$('#hnvs'),a=HV.a;if(!el||!a)return;if(HV.mode==='room'&&HV.room){HV.names=HV.room.p.map(id=>(P[id]||{n:'؟'}).n);HV.avs=HV.room.p.map(id=>(P[id]||{}).av)}
 const sc=HN_sum(a),m=HV.side,left=w=>Math.max(0,HN_R-Math.floor((a.n+(w===a.turn?0:1))/2)),on=w=>!HV.done&&!a.end&&a.turn===w;
 const one=(w,c)=>`<div class="hnp ${c}${on(w)?' on':''}">${avt(HV.avs[w],HV.names[w],40)}<span>${esc(HV.names[w])}</span><b>${sc[w]}</b><small>${HV.done?'':hnLeft(left(w))}</small></div>`,h=one(m,'me')+`<i id="hntm"></i>`+one(1-m,'op');
 if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}
 const s=$('#gdst2');if(s)s.innerHTML=`<span class="${hnMine()?'hot':''}">${gdEm('🎯')} ${HV.done?'انتهت المباراة':hnMine()?'دورك الآن':'دور '+esc(HV.names[a.turn])}</span>${HV.spec?'':`<span class="${HV.hints>0?'':'off'}">${gdEm('💡')} تلميح <b>${HV.hints}</b></span>`}`;hnTick()}
function hnTick(){if(HV.mode==='solo'||!HV.a)return;const l=HV.done?0:Math.max(0,HV.end-Date.now()),t=$('#hntm'),b=$('#hntb'),m=$('#gdtm'),s=Math.ceil(l/1000);if(t)t.textContent=HV.done?'':s;if(b){b.style.transform='scaleX('+(l/HV.dur).toFixed(3)+')';b.className=s<=10?'low':''}if(m)m.textContent='الوقت '+s+'ث';
 if(HV.mode==='cpu'&&!HV.done&&l<=0&&HV.a.turn===0){hnClose();hnLog({w:0,t:1});HN_pass(HV.a);SFX.play('bad');wToast('انتهى وقتك!');hnNext()}}
/* ---------- اختيار اللاعب ---------- */
function hnTap(i){if(HV.busy)return;if(HV.done)return hnAnswers(i);const o=HV.a.own[i],duel=HV.mode!=='solo';
 if(HV.spec){wToast('أنت متفرج في هذه المباراة');return}if(o&&(!duel||o.w===HV.side)){wToast(GD[o.k][0]+' · '+HN_P[o.v]+' نقطة');return}
 if(!hnMine()){wToast('ليس دورك');return}if(!HN_can(HV.a,HV.side,i)){wToast(o?'خانة محصّنة: لا يمكن سرقتها':'لا توجد إجابات متبقية');return}
 hnClose();HV.cell=i;const g=HV.g,r=g.rows[Math.floor(i/3)],c=g.cols[i%3],d=document.createElement('div');d.id='gdsh';d.className='gdsh hnsh';
 d.innerHTML=`<div class="gdsb" role="dialog" aria-label="اختر لاعباً"><div class="gdst"><div class="gdchip">${gdIcon(r)}<span>${esc(GD_lab(r))}</span></div><i>×</i><div class="gdchip">${gdIcon(c)}<span>${esc(GD_lab(c))}</span></div><button class="gdx0" id="gdcl" aria-label="إغلاق">✕</button></div>
 ${o?`<p class="hnst">سرقة! جواب ${esc(HV.names[o.w])}: <b>${esc(GD[o.k][0])}</b> ${hnBadge(o.v)} تحتاج جواب «حنيوك»</p>`:''}
 <div class="gin"><input id="gdq" placeholder="اكتب اسم اللاعب (3 حروف أو أكثر)…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"></div><ul class="gdsug" id="gdsug" role="listbox"></ul>
 <div class="gdhint" id="gdht"></div>${HV.hinted[i]&&(HV.hints<=0||hnLeftK(i).length<=HV.hinted[i])?'':`<button class="gdhb" id="gdhb" ${HV.hints<=0?'disabled':''}><i>${gdEm('💡')}</i>${hnHbt(i)}</button>`}${duel?'<div class="gdtm" id="gdtm"></div>':''}</div>`;
 document.body.appendChild(d);if(HV.hinted[i])hnHint(i);
 const cb=app.querySelector(`.gdx[data-i="${i}"]`),hd=app.querySelectorAll('.gdh'),hl=[hd[i%3],hd[3+Math.floor(i/3)],cb];hl.forEach((e,j)=>e&&e.classList.add(j<2?'hl':'sel'));
 const ro=new MutationObserver(()=>{if(d.isConnected)return;ro.disconnect();hl.forEach(e=>e&&e.classList.remove('hl','sel'))});ro.observe(document.body,{childList:true});
 if(MO.on())gsap.from(d.firstElementChild,{y:120,duration:.32,ease:'power3.out',clearProps:'transform'});
 let L=[],si=-1;const q=$('#gdq'),sug=$('#gdsug');
 // القائمة لا تعرض المنتخب ولا سنة الميلاد حتى لا تكشف الجواب
 q.oninput=()=>{L=gpNorm(q.value).length<3?[]:gdSearch(q.value);si=L.length?0:-1;sug.innerHTML=L.map((k,j)=>{const u=HV.a.used.includes(k);return `<li role="option" data-k="${k}" class="${j===si?'on':''}${u?' used':''}"><i class="gdav sm">${gdEm('⚽')}</i><span>${gdMark(GD[k][0],q.value)}</span>${u?'<small>مستخدم</small>':''}</li>`}).join('')};
 q.onkeydown=e=>{if((e.key==='ArrowDown'||e.key==='ArrowUp')&&L.length){e.preventDefault();si=(si+(e.key==='ArrowDown'?1:-1)+L.length)%L.length;[...sug.children].forEach((li,j)=>li.classList.toggle('on',j===si))}else if(e.key==='Enter'){e.preventDefault();if(si>=0)hnPick(L[si])}else if(e.key==='Escape')hnClose()};
 sug.onclick=e=>{const li=e.target.closest('li');if(li)hnPick(+li.dataset.k)};$('#gdcl').onclick=hnClose;d.onclick=e=>{if(e.target===d)hnClose()};
 const hb=$('#gdhb');if(hb)hb.onclick=()=>{if(HV.hints<=0)return;HV.hints--;HV.hinted[i]++;if(HV.hints<=0||hnLeftK(i).length<=HV.hinted[i])hb.remove();else hb.querySelector('span').outerHTML=hnHbt(i);hnHint(i);hnSave();hnDraw();SFX.play('coin')};
 hnFit(d);q.focus({preventScroll:true});hnTick()}
/* لوحة البحث تبقى فوق لوحة المفاتيح: ارتفاعها من الجزء الظاهر من الشاشة */
function hnFit(d){const v=window.visualViewport;if(!v)return;const f=()=>{if(!d.isConnected){v.removeEventListener('resize',f);v.removeEventListener('scroll',f);return}d.style.top=v.offsetTop+'px';d.style.height=v.height+'px'};v.addEventListener('resize',f);v.addEventListener('scroll',f);f()}
const hnHbt=i=>`<span>${HV.hints<=0?'استخدمت تلميحاتك':HV.hinted[i]?'استخدم التلميح الثاني':'استخدم التلميح'}<small>${HV.hints<=0?'تلميحان لكل لعبة':HV.hinted[i]?'يعطيك لاعباً ثانياً لنفس الخانة':(HV.hints>1?'بقي لك تلميحان، ':'بقي لك تلميح واحد، ')+'يدلّك على جواب معروف'}</small></span>`;
/* الأجوبة التي ما زالت تنفع في الخانة، من الأشهر */
const hnLeftK=i=>{const L=HV.g.ans[i],o=HV.a.own[i];return L.filter(k=>!HV.a.used.includes(k)&&(!o||HN_lv(k,L)>o.v)).sort((x,y)=>(GD[y][8]||0)-(GD[x][8]||0))};
/* التلميح: لاعب من أشهر أجوبة الخانة، والتلميح الثاني لنفس الخانة لاعب آخر */
function hnHint(i){const el=$('#gdht'),g=HV.g;if(!el)return;let L=hnLeftK(i),h='';GDV.mode='solo';GDV.own=HV.a.used;
 for(let j=0;j<HV.hinted[i]&&(!j||L.length);j++){if(j&&MO.on()){gsap.killTweensOf(el);gsap.set(el,{clearProps:'all'})}GDV.g=Object.assign({},g,{ans:g.ans.map((x,c)=>c===i?L:x)});gdHintShow(i);
  h+=j?'<div class="hnh2">ولاعب ثانٍ:</div>'+el.innerHTML.replace(/^[\s\S]*?<br>/,''):el.innerHTML;L=L.filter(k=>k!==L[(i*7+g.seed)%Math.max(1,Math.min(4,L.length))])}
 GDV.g=g;el.innerHTML=h}
function hnPick(k){const i=HV.cell;if(i<0||HV.busy)return;if(HV.a.used.includes(k)){gdSheetShake('هذا اللاعب مستخدم');return}
 if(HV.mode==='room'){HV.busy=true;emitP('hmove',{c:i,k}).then(r=>{HV.busy=false;hnClose();if(!r||!r.ok)wToast((r&&r.why)||'تعذّر الإرسال')});return}
 hnClose();
 if(HV.mode==='cpu')return hnDo(0,i,k);
 const L=HV.g.ans[i],good=L.includes(k),v=good?HN_lv(k,L):-1;HV.left--;if(good){HV.a.own[i]={w:0,k,v};HV.a.used.push(k)}
 hnShow({w:0,c:i,k,r:good?'good':'bad',v});hnSave();hnDraw();if(HV.left<=0||HV.a.own.every(Boolean))HV.ct=setTimeout(()=>hnEnd(),good?2100:900)}
/* كشف درجة الجواب: السلم يصعد درجة درجة ثم تظهر النقاط */
function hnShow(m){const mine=m.w===HV.side&&!HV.spec,duel=HV.mode!=='solo',who=duel&&!mine?HV.names[m.w]+': ':'',nm=GD[m.k][0],old=$('#hnrv');if(old)old.remove();
 if(m.r!=='good'){gdCellBad(m.c);SFX.play(mine?'bad':'pop');if(mine)gdBuzz([30,40,30]);GDV.g=HV.g;wToast(m.r==='weak'?who+nm+' صحيح، لكنه «محنك» والسرقة تحتاج «حنيوك»':who+gdWhy(m.k,m.c));return}
 const d=document.createElement('div');d.id='hnrv';d.className='t'+m.v+(m.v?' mx':'');d.setAttribute('role','status');
 d.innerHTML=`<div><small>${m.st?(mine?'سرقتَ الخانة!':esc(HV.names[m.w])+' سرق الخانة!'):duel&&!mine?esc(HV.names[m.w]):'جواب صحيح'}</small><strong>${esc(nm)}</strong><p>${[0,1].map(j=>`<i class="t${j}${j<=m.v?' f':''}" style="--d:${.15+j*.45}s"></i>`).join('')}</p><em style="--d:${.3+m.v*.45}s">${HN_N[m.v]} <b>+${HN_P[m.v]}</b></em></div>`;
 document.body.appendChild(d);const on=MO.on();if(on)gsap.from(d.firstElementChild,{scale:.6,opacity:0,duration:.35,ease:'back.out(2)'});for(let j=0;j<=m.v;j++)setTimeout(()=>{if(d.isConnected)SFX.play('pop')},150+j*450);
 setTimeout(()=>{if(!d.isConnected)return;SFX.play(mine?'ok':'coin');if(mine){gdBuzz(m.v?[20,40,60]:18);gdBurst(m.c);if(m.v)wConfetti()}},300+m.v*450);
 setTimeout(()=>{if(!d.isConnected)return;if(on)gsap.to(d,{opacity:0,duration:.3,onComplete:()=>d.remove()});else d.remove()},1500+m.v*450)}
/* ---------- المواجهة ضد الكمبيوتر ---------- */
function hnCpu(cl){hnStop();const g=HN_gen((Math.random()*4294967296)>>>0,2);if(!g){wToast('حاول مرة ثانية');return}
 hnSet({mode:'cpu',cl,names:[PF.n,'الكمبيوتر'],avs:[PF.av,'bot'],dur:40000,end:Date.now()+40000},g);HV.a=HN_new(g.seed,g);HV.a.turn=Math.random()<.5?0:1;hnScreen();HV.ti=setInterval(hnTick,250);hnNext(1)}
function hnNext(first){const a=HV.a;if(a.end)return hnDuelEnd();HV.end=Date.now()+HV.dur;hnDraw();
 if(a.turn===1){const m=HN_cpu(a,1,HV.cl,Math.random),b=app.querySelector(`.gdx[data-i="${m.c}"]`),t=first?1200:2300;HV.ct=setTimeout(()=>{if(b)b.classList.add('think');HV.ct=setTimeout(()=>{if(b)b.classList.remove('think');hnDo(1,m.c,m.k)},1100+Math.random()*900)},t)}}
function hnDo(w,c,k){const r=HN_move(HV.a,w,c,k);if(!r.ok){wToast(r.why);return}hnLog({w,k,r:r.r,v:r.v,st:r.st});hnShow({w,c,k,r:r.r,v:r.v,st:r.st});if(HV.a.end){HV.done=true;hnDraw();HV.ct=setTimeout(hnDuelEnd,2200)}else hnNext()}
const hnLi=l=>{const w=l.w===HV.side;return `<li class="${l.t||l.r!=='good'?'bad':w?'me':'op'}">${esc(HV.names[l.w])}: ${l.t?'انتهى الوقت':esc(GD[l.k][0])+(l.r==='good'?` ${hnBadge(l.v,'+'+HN_P[l.v])}${l.st?' سرقة':''}`:l.r==='weak'?' (محنك فقط)':' ✗')}</li>`};
function hnLog(l){const u=$('#gdlg');if(!u)return;u.insertAdjacentHTML('afterbegin',hnLi(l));while(u.children.length>8)u.lastChild.remove()}
/* ---------- النهايات ---------- */
function hnCard(h){const el=$('#gdres');if(!el)return;el.innerHTML=h;setTimeout(()=>el.scrollIntoView&&el.scrollIntoView({behavior:'smooth'}),400)}
function hnStat(f){const s=LS.get('wg-h-stats',{p:0,best:0,top:0,w:0,l:0});f(s);s.top+=HV.a.own.filter(o=>o&&o.w===HV.side&&o.v===1).length;LS.set('wg-h-stats',s)}
function hnEnd(again){if(HV.done&&!again)return;HV.done=true;hnClose();const sc=hnScore(),n=HV.a.own.filter(Boolean).length,best=HV.a.own.filter(Boolean).sort((x,y)=>y.v-x.v)[0];
 if(!again){hnStat(s=>{s.p++;s.best=Math.max(s.best,sc)});hnSave();if(sc>=500){SND.win();wConfetti()}else if(sc<150)SND.lose()}hnDraw();const gv=$('#gdgv');if(gv)gv.remove();
 hnCard(`<div class="card gdend"><span class="tag">${n}/9 خانات</span><h2>${sc>=700?'الحنيكة الذهبية!':sc>=500?'محنك الملاعب':sc>=300?'خبير كرة':sc>=150?'مشجع متابع':'بداية الطريق'}</h2><div class="gdbig">${sc}</div>${best?`<p class="hint">أصعب جواب لك: <b>${esc(GD[best.k][0])}</b> ${hnBadge(best.v)}</p>`:''}<p class="hint">اضغط أي خانة لترى الأجوبة ونقاطها</p>${HV.daily?'<button class="btn" id="gdsr">شارك نتيجتك</button>':'<button class="btn" id="gdag">شبكة جديدة</button>'}<button class="btn alt" id="gdbk">رجوع</button>${HV.daily?'<p class="hint">تحدٍّ جديد كل يوم</p>':''}</div>`);
 $('#gdbk').onclick=hnMenu;const ag=$('#gdag');if(ag)ag.onclick=()=>hnSolo(false,HV.lv);
 const sr=$('#gdsr');if(sr)sr.onclick=async e=>{const t=`wego ⚽ الحنيكة الذهبية #${hnDayNo()}\n${[0,3,6].map(r=>[0,1,2].map(c=>{const o=HV.a.own[r+c];return o?['🟣','🟡'][o.v]:'⚫'}).join('')).join('\n')}\n${sc} نقطة · ${n}/9\n${location.origin}`;try{if(navigator.share){await navigator.share({text:t});return}await navigator.clipboard.writeText(t);e.target.textContent='تم نسخ النتيجة'}catch(x){}}}
function hnDuelEnd(){clearInterval(HV.ti);HV.done=true;hnClose();hnDraw();const [x,y]=HN_sum(HV.a),w=x>y?1:y>x?-1:0;hnStat(s=>{if(w>0)s.w++;else if(w<0)s.l++});if(w>0){SND.win();wConfetti()}else SND.lose();
 hnCard(`<div class="card gdend ${w<0?'bad':''}"><span class="tag">صافرة النهاية</span><h2>${w>0?'فزت على الكمبيوتر!':w<0?'فاز الكمبيوتر':'تعادل!'}</h2><div class="gdbig">${x} − ${y}</div><p class="hint">اضغط أي خانة لترى الأجوبة ونقاطها</p><button class="btn" id="gdag">مواجهة جديدة</button><button class="btn alt" id="gdbk">رجوع</button></div>`);
 $('#gdag').onclick=()=>hnCpu(HV.cl);$('#gdbk').onclick=hnMenu}
/* كل أجوبة الخانة مرتبة من الأصعب للأسهل (نفس نافذة الشبكة مع زر الإبلاغ) */
function hnAnswers(i){const L=HV.g.ans[i],o=HV.a.own[i];Object.assign(GDV,{g:HV.g,mode:'solo',xo:null,st:null,own:HV.a.own.map(x=>x?x.k:-1)});gdAnswers(i);const mb=$('#md .gdans');if(!mb)return;[...mb.querySelectorAll('ul~.hint')].forEach(e=>e.remove());
 mb.querySelector('ul').innerHTML=[1,0].map(v=>{const l=L.filter(k=>HN_lv(k,L)===v).sort((x,y)=>(o&&y===o.k)-(o&&x===o.k)||(GD[y][8]||0)-(GD[x][8]||0));return l.length?`<li class="hng1">${hnBadge(v)} ${HN_N[v]}<small>${l.length}</small></li>`+l.slice(0,16).map(k=>`<li class="${o&&o.k===k?'me':''}">${gdAvatar(k,'sm')}<span>${esc(GD[k][0])}</span></li>`).join(''):''}).join('')}
/* ---------- أونلاين ---------- */
function hnRoute(prev,r){if(!window.HN_ready){app.innerHTML=`<div class="gdg hng">${hnBar()}<div class="card center"><p class="sub">جارٍ تجهيز الحنيكة…</p></div></div>`;$('#hm').onclick=goHome;hnLoad().then(()=>{if(R&&R.game==='hn')hnRoute(null,R)});return}
 if(r.status==='lobby'){hnStop();HV.room=null;if(prev&&prev.status==='lobby'&&prev.game==='hn'&&$('#hngo,#hnw'))hnLobbyList();else hnLobby();return}
 if(r.status==='play'&&r.hn)hnUpdate(r.hn)}
function hnLobby(){const host=net&&net.host;
 app.innerHTML=`<div class="gdg hng">${hnBar('غرفة خاصة')}<div class="card center"><p class="sub">رمز الغرفة</p><div class="code">${net.code}</div><p class="hint">أرسل الرمز أو انسخ الرابط لصديقك.</p><button class="btn alt" id="cp">نسخ الرابط</button></div>
 <div class="card"><b>طريقة اللعب</b><p class="hint" style="text-align:start;margin:4px 0 0">${HN_HOW}</p>${hnLadder(1)}${hnRules()}</div>
 <div class="card"><ul id="lb" class="lb">${lb()}</ul>${host?'<button class="btn" id="hngo">ابدأ المواجهة</button><p class="hint" id="gdneed"></p>':'<p class="hint" id="hnw">بانتظار المضيف ليبدأ…</p>'}</div></div>`;
 $('#hm').onclick=goHome;$('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='تم النسخ'}catch(x){e.target.textContent='انسخ الرابط من شريط العنوان'}};
 if(host)$('#hngo').onclick=()=>emit('hstart',{});hnLobbyList()}
function hnLobbyList(){const n=Object.keys(P).length,g=$('#hngo');if(g)g.disabled=n<2;const t=$('#gdneed');if(t)t.textContent=n<2?'يلزم لاعبان.':n>2?'المواجهة بينك وبين أول لاعب انضم، والبقية يتفرجون.':''}
function hnUpdate(s){const prev=HV.room,fresh=!prev||prev.seed!==s.seed||!$('.hng .gdgrid'),side=s.p.indexOf(me.id);
 if(fresh){hnStop();hnSet({mode:'room',lv:2},GD_gen(s.seed,2))}
 HV.room=GDV.room=s;HV.side=side<0?0:side;HV.spec=side<0;HV.off=Date.now()-s.sv;HV.end=s.end+HV.off;HV.dur=s.dur;HV.done=s.ph==='end';HV.names=s.p.map(id=>(P[id]||{n:'؟'}).n);HV.avs=s.p.map(id=>(P[id]||{}).av);
 HV.a={seed:s.seed,g:HV.g,own:s.own,used:s.used,turn:s.p.indexOf(s.turn),n:s.n,end:s.ph==='end'?1:0};
 if(fresh){hnScreen();HV.ti=setInterval(hnTick,250)}else hnDraw();
 const ix=l=>Object.assign({},l,{w:s.p.indexOf(l.w)}),u=$('#gdlg');if(u)u.innerHTML=s.log.slice().reverse().map(l=>hnLi(ix(l))).join('');
 if(!hnMine())hnClose();gdSkipUi(s,prev);
 const nw=s.last&&!fresh&&(!prev.last||prev.last.i!==s.last.i);if(nw)hnShow(ix(s.last));
 if(s.ph==='play'&&hnMine()&&(fresh||prev.turn!==s.turn))HV.ct=setTimeout(()=>{if(hnMine()){SFX.play('coin');wToast('دورك!')}},nw&&s.last.r==='good'?2300:nw?1500:300);
 if(s.ph==='end'&&(fresh||prev.ph!=='end'))HV.ct=setTimeout(()=>hnRoomEnd(s),nw&&!fresh?2200:200)}
function hnRoomEnd(s){if(HV.room!==s&&(!HV.room||HV.room.seed!==s.seed))return;const [x,y]=HN_sum(HV.a),w=s.win,m=HV.side,host=net&&net.host;clearInterval(HV.ti);if(w===me.id){SND.win();wConfetti()}else if(!HV.spec)SND.lose();
 hnCard(`<div class="card gdend ${w&&w!==me.id&&!HV.spec?'bad':''}"><span class="tag">صافرة النهاية</span><h2>${w?(w===me.id?'فزت!':'الفائز: '+esc((P[w]||{n:'؟'}).n)):'تعادل!'}</h2><div class="gdbig">${m?y:x} − ${m?x:y}</div><ul class="lb">${s.p.map(id=>{const p=P[id]||{n:'؟'};return `<li>${avt(p.av,p.n,34)}<span>${esc(p.n)}</span><i>${p.sc||0}</i></li>`}).join('')}</ul><p class="hint">مجموع الانتصارات في هذه الغرفة. اضغط أي خانة لترى الأجوبة ونقاطها.</p>${host?'<button class="btn" id="gdag">مواجهة جديدة</button>':'<p class="hint">بانتظار المضيف…</p>'}</div>`);
 const ag=$('#gdag');if(ag)ag.onclick=()=>net.setRoom({status:'lobby'})}
