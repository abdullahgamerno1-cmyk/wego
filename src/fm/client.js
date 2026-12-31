/* ================= المزرعة السعيدة: مزرعة متساوية القياس على canvas ================= */
const FM_N=20,FM_TW=128,FM_TH=64,FM_BLK=2;
const FM_IT={
 wheat:{n:'قمح',e:'🌾',v:2},corn:{n:'ذرة',e:'🌽',v:4},carrot:{n:'جزر',e:'🥕',v:6},tomato:{n:'طماطم',e:'🍅',v:9},mint:{n:'نعناع',e:'🌿',v:11},
 straw:{n:'فراولة',e:'🍓',v:18},melon:{n:'بطيخ',e:'🍉',v:32},pepper:{n:'فلفل',e:'🌶️',v:48},sunfl:{n:'دوّار الشمس',e:'🌻',v:75},
 lettuce:{n:'خس',e:'🥬',v:14},potato:{n:'بطاطا',e:'🥔',v:26},onion:{n:'بصل',e:'🧅',v:30},eggplant:{n:'باذنجان',e:'🍆',v:46},cucumber:{n:'خيار',e:'🥒',v:44},
 broccoli:{n:'بروكلي',e:'🥦',v:66},pumpkin:{n:'قرع',e:'🎃',v:80},garlic:{n:'ثوم',e:'🧄',v:72},grape:{n:'عنب',e:'🍇',v:28},blueb:{n:'توت أزرق',e:'🫐',v:105},pine:{n:'أناناس',e:'🍍',v:130},moon:{n:'فطر القمر',e:'@moon',v:150},clover:{n:'برسيم',e:'☘️',v:3},
 sjam:{n:'مربى فراولة',e:'@sjam',v:85},gjam:{n:'مربى عنب',e:'@gjam',v:125},cjuice:{n:'عصير جزر',e:'@cjuice',v:40},gjuice:{n:'عصير عنب',e:'@gjuice',v:85},candy:{n:'حلوى ملوّنة',e:'🍭',v:180},
 egg:{n:'بيض',e:'🥚',v:12},degg:{n:'بيض بط',e:'@degg',v:110},milk:{n:'حليب',e:'🥛',v:30},wool:{n:'صوف',e:'🧶',v:55},honey:{n:'عسل',e:'🍯',v:80},cmilk:{n:'حليب نوق',e:'🍶',v:150},
 dates:{n:'تمر',e:'@dates',v:16},apple:{n:'تفاح',e:'🍎',v:24},orange:{n:'برتقال',e:'🍊',v:40},
 bread:{n:'خبز',e:'🍞',v:12},cookie:{n:'كعك',e:'🍪',v:36},cake:{n:'كيكة',e:'🎂',v:115},cheese:{n:'جبن',e:'🧀',v:80},butter:{n:'زبدة',e:'🧈',v:42},
 juice:{n:'عصير',e:'🧃',v:52},dibs:{n:'دبس',e:'@dibs',v:75},sauce:{n:'صلصة',e:'🥫',v:40},maamoul:{n:'معمول',e:'🥮',v:160},sweater:{n:'كنزة',e:'🧥',v:150}};
const FM_CROP={wheat:{lv:1,t:60,c:1},corn:{lv:2,t:180,c:3},carrot:{lv:3,t:300,c:5},tomato:{lv:4,t:600,c:8},mint:{lv:5,t:900,c:10},
 straw:{lv:7,t:1800,c:16},melon:{lv:9,t:3600,c:30},pepper:{lv:11,t:7200,c:42},sunfl:{lv:13,t:14400,c:70},
 lettuce:{lv:6,t:1200,c:12},potato:{lv:8,t:2400,c:20},onion:{lv:10,t:3000,c:24},eggplant:{lv:15,t:5400,c:36},cucumber:{lv:18,t:4800,c:34},
 broccoli:{lv:22,t:9000,c:50},pumpkin:{lv:26,t:10800,c:60},garlic:{lv:30,t:12000,c:55},grape:{lv:9,t:3000,c:20},blueb:{lv:35,t:16200,c:80},pine:{lv:40,t:21600,c:100},moon:{lv:20,t:36000,c:120},clover:{lv:2,t:120,c:2}};
const FM_AN={chicken:{n:'دجاجة',e:'🐔',lv:1,c:40,feed:'wheat',out:'egg',t:300},cow:{n:'بقرة',e:'🐄',lv:3,c:150,feed:'corn',f2:'clover',out:'milk',t:900},
 sheep:{n:'خروف',e:'🐑',lv:5,c:300,feed:'carrot',f2:'clover',out:'wool',t:1800},bee:{n:'خلية نحل',e:'🐝',lv:7,c:500,feed:null,out:'honey',t:3600},
 duck:{n:'بط',e:'🦆',lv:8,c:700,feed:'lettuce',out:'degg',t:900,sz:2},camel:{n:'ناقة',e:'🐪',lv:10,c:1200,feed:'lettuce',out:'cmilk',t:7200}};
const FM_TR={palm:{n:'نخلة',e:'🌴',lv:4,c:180,out:'dates',q:3,t:7200},apple:{n:'شجرة تفاح',e:'🌳',lv:6,c:260,out:'apple',q:3,t:5400},orange:{n:'شجرة برتقال',e:'🌳',lv:8,c:400,out:'orange',q:3,t:9000,tint:1}};
const FM_FAC={bakery:{n:'المخبز',e:'🔥',col:'#d9734a',lv:2,c:200,r:[{o:'bread',i:{wheat:3},t:120},{o:'cookie',i:{wheat:2,egg:1},t:300},{o:'cake',i:{wheat:2,egg:2,milk:1},t:900,lv:6}]},
 dairy:{n:'مصنع الألبان',e:'🐮',col:'#5b8fd6',lv:4,c:500,r:[{o:'butter',i:{milk:1},t:300},{o:'cheese',i:{milk:2},t:600}]},
 juicer:{n:'العصّارة',e:'🍹',col:'#e0402f',lv:6,c:800,r:[{o:'sauce',i:{tomato:3},t:420},{o:'juice',i:{straw:2},t:480},{o:'dibs',i:{dates:3},t:600}]},
 loom:{n:'المِنسج',e:'🧵',col:'#a46bd1',lv:8,c:1100,r:[{o:'sweater',i:{wool:2},t:1200}]},
 candy:{n:'مصنع الحلوى',e:'🍭',col:'#ff5d8f',lv:9,c:1300,r:[{o:'sjam',i:{straw:3},t:600},{o:'cjuice',i:{carrot:4},t:300},{o:'gjuice',i:{grape:2},t:420},{o:'gjam',i:{grape:3},t:720},{o:'candy',i:{straw:1,grape:1,honey:1},t:900}]},
 sweets:{n:'محل الحلويات',e:'🍬',col:'#d65b8f',lv:10,c:1600,r:[{o:'maamoul',i:{dates:2,wheat:2,butter:1},t:1200}]}};
const FM_DC={flower:{n:'ورود',e:'🌷',lv:1,c:15},sunf:{n:'زهور',e:'🌼',lv:2,c:20},lantern:{n:'فانوس',e:'🏮',lv:3,c:60},bench:{n:'مقعد',e:'🪑',lv:3,c:45},
 tent:{n:'خيمة',e:'⛺',lv:5,c:150},fount:{n:'نافورة',e:'⛲',lv:6,c:300},cactus:{n:'صبّار',e:'🌵',lv:2,c:25},rock:{n:'صخور',e:'🪨',lv:1,c:10},
 tractor:{n:'جرّار',e:'🚜',lv:8,c:500},hut:{n:'كوخ',e:'🛖',lv:9,c:400},camelD:{n:'جمل للزينة',e:'🐫',lv:7,c:350}};
const FM_PEOPLE=[['👳‍♂️','أبو سالم'],['🧕','أم خالد'],['👨‍🌾','العم حمدان'],['👧','نورة'],['👴','الشيخ مبارك'],['👵','جدّة فاطمة'],['🧑‍🍳','الطبّاخ سعيد'],['👦','فهد']];
/* الأسعار أخفّ بنحو 20% */
const fmP=c=>c<50?Math.max(1,Math.round(c*.8)):Math.round(c*.8/5)*5;
[FM_CROP,FM_AN,FM_TR,FM_FAC,FM_DC].forEach(T=>{for(const k in T)T[k].c=fmP(T[k].c)});
const FM_MAXLV=100,FM_NEED=l=>Math.round(14*Math.pow(l,1.55)*(l>20?1+(l-20)*.035:1)*(l>60?1+(l-60)*.02:1));
let FM=null; // الحالة الحية: {s:save, cv,ctx, cam, ...}
const fmNow=()=>Date.now()/1000;
const fmK=(x,y)=>x+','+y;
const fmFmt=s=>{s=Math.max(0,Math.ceil(s));const h=s/3600|0,m=(s%3600)/60|0,x=s%60;return h?`${h}:${String(m).padStart(2,'0')}:${String(x).padStart(2,'0')}`:`${m}:${String(x).padStart(2,'0')}`};
const fmEsc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- الحفظ ---------- */
function fmNew(){const s={v:1,coins:60,xp:0,lv:1,inv:{wheat:2},own:{},bought:0,t:{},orders:[],ordAt:[0,0,0],tut:0,made:0};
 for(let bx=3;bx<=5;bx++)for(let by=3;by<=5;by++)s.own[fmK(bx,by)]=1;
 [[7,7],[8,7],[7,8],[8,8],[7,9],[8,9]].forEach(([x,y])=>s.t[fmK(x,y)]={k:'plot'});
 s.t[fmK(10,7)]={k:'an',a:'chicken',st:0};s.t[fmK(10,9)]={k:'dc',d:'flower'};s.t[fmK(6,11)]={k:'dc',d:'rock'};
 s.orders=[{p:2,items:{wheat:2},c:12,x:4},null,null];s.ordAt=[0,fmNow()+20,fmNow()+40];return s}
const fmFix=s=>{s.tools=s.tools||{};delete s.pond;s.vil=s.vil||{};s.fr=s.fr||{list:[],wk:0,n:0,cl:[]};
 // انقل ما وقع خارج الأرض المملوكة (مزارع أُنشئت بعد توسعة العالم) إلى أقرب خانة مملوكة فارغة
 const own=(x,y)=>!!s.own[fmK(x/FM_BLK|0,y/FM_BLK|0)];for(const k of Object.keys(s.t)){const o=s.t[k];if(o.k==='pt'){const r=s.t[o.p];if(!r||r.k!=='an'||!FM_AN[r.a]||!FM_AN[r.a].sz)delete s.t[k];continue}if(o.k==='an'&&!FM_AN[o.a]){delete s.t[k];continue}}
 for(const k of Object.keys(s.t)){const [x,y]=k.split(',').map(Number);if(own(x,y)||s.t[k].k==='pt'||s.t[k].a==='duck')continue;let best=null,bd=1e9;
  for(const b of Object.keys(s.own)){const [bx,by]=b.split(',').map(Number);for(let i=0;i<FM_BLK;i++)for(let j=0;j<FM_BLK;j++){const tx=bx*FM_BLK+i,ty=by*FM_BLK+j,d=(tx-x)**2+(ty-y)**2;if(!s.t[fmK(tx,ty)]&&d<bd){bd=d;best=fmK(tx,ty)}}}
  if(best){s.t[best]=s.t[k];delete s.t[k]}}return s};
const fmSnap=()=>JSON.stringify({...fmHome(),nm:String((typeof PF!=='undefined'&&PF.n)||'لاعب').slice(0,20)});
function fmLoad(){const s=LS.get('wg-farm',null);return fmFix(s&&s.v===1?s:fmNew())}
const fmHome=()=>FM.visit?FM.visit.home:FM.s;
const fmSetHome=c=>{fmFix(c);if(FM.visit)FM.visit.home=c;else FM.s=c};
function fmAsHome(fn){const v=FM.s;FM.s=fmHome();try{return fn()}finally{FM.s=v}}
function fmSave(){if(!FM)return;const S=fmHome();S.at=Date.now();clearTimeout(FM.svT);FM.svT=setTimeout(()=>LS.set('wg-farm',S),300);fmCloudQ()}
/* الحفظ السحابي: كل مزرعة لها رقم وسرّ، والخادم يحفظ بصمة السرّ فقط */
const fmRid=n=>{const a='abcdefghijkmnpqrstuvwxyz23456789',r=crypto.getRandomValues(new Uint8Array(n));return[...r].map(v=>a[v%a.length]).join('')};
function fmAcc(){let a=LS.get('wg-farm-acc',null);if(!a||!/^[a-z0-9]{10}$/.test(a.id)||!/^[a-z0-9]{16}$/.test(a.k)){a={id:fmRid(10),k:fmRid(16)};LS.set('wg-farm-acc',a)}return a}
function fmCloudSt(st,at){if(!FM)return;FM.cst=st;if(at)FM.cat=at;const b=$('#fmcl');if(b){b.dataset.s=st;b.setAttribute('aria-label',{ok:'محفوظ في السحابة',sync:'جارٍ الحفظ',off:'غير متصل',err:'تعذّر الحفظ'}[st])}const p=$('#fmclst');if(p)p.innerHTML=fmCloudTxt()}
async function fmPost(u,o){const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.e||'http'),{code:r.status});return j}
function fmCloudQ(){if(!FM)return;clearTimeout(FM.cT);fmCloudSt(FM.cst==='off'?'off':'sync');FM.cT=setTimeout(fmCloudPush,8000)}
async function fmCloudPush(){if(!FM)return;clearTimeout(FM.cT);const a=fmAcc();try{const j=await fmPost('/fm/save',{id:a.id,k:a.k,d:fmSnap()});fmCloudSt('ok',j.at)}catch(e){fmCloudSt(e.code===403?'err':'off')}}
function fmBeacon(){if(!FM||!navigator.sendBeacon)return;const a=fmAcc();try{navigator.sendBeacon('/fm/save',new Blob([JSON.stringify({id:a.id,k:a.k,d:fmSnap()})],{type:'application/json'}))}catch(e){}}
async function fmCloudPull(){const a=fmAcc();try{const j=await fmPost('/fm/load',{id:a.id,k:a.k});if(!FM)return;if(j.d){const c=JSON.parse(j.d);if(c&&c.v===1&&(c.at||0)>(fmHome().at||0)){fmSetHome(c);LS.set('wg-farm',c);fmHud();fmToast('تم تحميل مزرعتك من السحابة')}fmCloudSt('ok',j.at)}else fmCloudPush()}catch(e){fmCloudSt(e.code===403?'err':'off')}}
function fmCloudTxt(){const st=FM.cst||'off';if(st==='ok'){const d=Math.max(0,(Date.now()-(FM.cat||Date.now()))/1000|0);return`<i class="ok"></i> محفوظة في السحابة ${d<60?'الآن':d<3600?'قبل '+(d/60|0)+' د':'قبل '+(d/3600|0)+' س'}`}return st==='sync'?'<i class="sync"></i> جارٍ الحفظ…':st==='err'?'<i class="err"></i> رمز المزرعة غير صالح على هذا الجهاز':'<i class="off"></i> غير متصل، محفوظة على هذا الجهاز فقط'}
function fmCloudSheet(){const a=fmAcc(),code=a.id+'-'+a.k;
 fmSheet('cloud',fmSvg('cloud')+' حفظ المزرعة',`<p class="fmcst" id="fmclst">${fmCloudTxt()}</p>
 <div class="fmcard"><b>رمز النقل</b><p class="fmhint">احتفظ بهذا الرمز لتفتح مزرعتك على أي جهاز آخر. لا تشاركه مع أحد.</p><div class="fmcode"><code dir="ltr" id="fmcode">${code}</code><button class="fmbtn sm" id="fmcp">${fmSvg('copy')} نسخ</button></div><button class="fmbtn" id="fmsvn">${fmSvg('cloud')} احفظ الآن</button></div>
 <div class="fmcard"><b>استعادة مزرعة</b><label class="fmhint" for="fmin">أدخل رمز النقل من جهازك الآخر</label><input id="fmin" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="xxxxxxxxxx-xxxxxxxxxxxxxxxx"><p class="fmerr" id="fmine" role="alert"></p><button class="fmbtn alt" id="fmrs">استعادة</button></div>`);
 $('#fmcp').onclick=()=>{const t=$('#fmcode').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>fmToast('تم نسخ الرمز'),()=>{const r=document.createRange();r.selectNodeContents($('#fmcode'));getSelection().removeAllRanges();getSelection().addRange(r);fmToast('حدّد الرمز وانسخه')})};
 $('#fmsvn').onclick=()=>{LS.set('wg-farm',fmHome());fmCloudSt('sync');fmCloudPush()};
 $('#fmrs').onclick=async()=>{const v=$('#fmin').value.trim().toLowerCase(),m=v.match(/^([a-z0-9]{10})-([a-z0-9]{16})$/),er=$('#fmine');if(!m){er.textContent='الرمز غير صحيح، تأكد منه وحاول مجدداً';return}er.textContent='';
  try{const j=await fmPost('/fm/load',{id:m[1],k:m[2]});if(!j.d){er.textContent='لا توجد مزرعة بهذا الرمز';return}const c=JSON.parse(j.d);
   fmModal(`<div class="fmlv"><h3>استبدال مزرعتك؟</h3><p>ستُستبدل المزرعة على هذا الجهاز بالمزرعة المحفوظة (المستوى ${c.lv}، ${c.coins} عملة).</p><button class="fmbtn" id="fmyes">استبدل</button><button class="fmbtn alt" id="fmok">إلغاء</button></div>`);
   $('#fmyes').onclick=()=>{LS.set('wg-farm-acc',{id:m[1],k:m[2]});c.at=Date.now();fmSetHome(c);LS.set('wg-farm',c);fmCloseModal();fmCloseSheet();fmHud();fmCloudSt('ok',j.at);fmToast('تمت استعادة مزرعتك');fmConfetti()}}
  catch(e){er.textContent=e.code===403?'الرمز السري غير مطابق':'تعذّر الاتصال، حاول لاحقاً'}}}

/* ---------- أيقونات SVG ---------- */
const FM_SV={cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.6l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 7H6"/>',
 list:'<rect x="5" y="3.5" width="14" height="17.5" rx="2.5"/><path d="M9 3.5h6v3H9zM9 11h6M9 15h4"/>',
 barn:'<path d="M3 21V9.5L12 4l9 5.5V21"/><path d="M8 21v-7h8v7M8 14l8 7M16 14l-8 7"/>',
 hand:'<path d="M18 11V6.5a1.5 1.5 0 0 0-3 0V11M15 10V4.5a1.5 1.5 0 0 0-3 0V10M12 10V5.5a1.5 1.5 0 0 0-3 0V12M9 12.5V8.5a1.5 1.5 0 0 0-3 0V15a6 6 0 0 0 6 6h1.5A5.5 5.5 0 0 0 19 15.5V11a1.5 1.5 0 0 0-3 0"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 cloud:'<path d="M7 18.5a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 8.6a4.2 4.2 0 0 1-.6 9.9z"/>',copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
 trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',drop:'<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',vol:'<path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 mute:'<path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',pin:'<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
 tools:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',fert:'<path d="M7 8h10l1.5 12h-13z"/><path d="M9 8V5.5a3 3 0 0 1 6 0V8M12 12v4M10 14h4"/>',feed:'<path d="M5 8h14l-1.6 11a1.5 1.5 0 0 1-1.5 1.3H8.1A1.5 1.5 0 0 1 6.6 19z"/><path d="M4 8a8 3 0 0 1 16 0M9 12v4M15 12v4"/>',tree:'<path d="M12 21v-8M12 13c-4 0-6-2.5-6-6 4 0 6 2 6 6zM12 11c0-3 2-5 6-5 0 4-2 6-6 5z"/>',oil:'<path d="M4 13h10l3-4h3M4 13v5a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-5M7 13V9h5v4M20 9l1 4"/>',city:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',home:'<path d="M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6"/>',gift:'<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2.5 0-4-1-4-2.5S9.5 3 12 8zM12 8c2.5 0 4-1 4-2.5S14.5 3 12 8z"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'};
const fmSvg=(k,sz)=>`<svg class="fmsv" viewBox="0 0 24 24" width="${sz||22}" height="${sz||22}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${FM_SV[k]}</svg>`;
const FM_COIN='<i class="fmcn" aria-hidden="true"></i>';

/* ---------- الصوت ---------- */
FM_SV.music='<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>';
const fmAudOn=()=>!LS.get('wg-farm-mute',0)&&!(typeof SND!=='undefined'&&!SND.on);
function fmAudSet(){const d={mus:.5,fx:.8},s=LS.get('wg-farm-aud',null);if(s&&typeof s==='object')for(const k in d)if(typeof s[k]==='number')d[k]=Math.max(0,Math.min(1,s[k]));return d}
function fmAudio(){if(!FM)return null;if(FM.AU)return FM.AU;let A;try{A=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
 const g=()=>A.createGain(),cp=A.createDynamicsCompressor(),AU={A,fx:g(),mus:g(),mb:g()};FM.ac=A;cp.connect(A.destination);AU.fx.connect(cp);AU.mus.connect(cp);
 const dl=A.createDelay(1),fb=g(),wet=g();dl.delayTime.value=.37;fb.gain.value=.38;wet.gain.value=.5;AU.mb.connect(AU.mus);AU.mb.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(AU.mus);
 FM.AU=AU;fmAudGain();return AU}
function fmAudGain(){const AU=FM&&FM.AU;if(!AU)return;const S=fmAudSet(),on=fmAudOn();AU.fx.gain.value=on?S.fx:0;AU.mus.gain.value=on?S.mus*.35:0}
function fmAudApply(){fmAudGain();if(fmAudOn()){fmAudio();fmMusicStart()}else fmMusicStop()}
function fmSnd(kind){try{if(!FM||!fmAudOn())return;const AU=fmAudio();if(!AU)return;const A=AU.A;if(A.state==='suspended')A.resume();
 const seq={pop:[[660,.06],[880,.07]],coin:[[988,.05],[1319,.12]],plant:[[330,.05],[440,.06]],water:[[520,.04],[470,.04],[430,.05]],err:[[200,.12]],lvl:[[523,.1],[659,.1],[784,.1],[1047,.25]],buy:[[440,.06],[660,.1]]}[kind]||[[600,.05]];
 let t=A.currentTime;for(const [f,d] of seq){const o=A.createOscillator(),g=A.createGain();o.type=kind==='err'?'square':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AU.fx);o.start(t);o.stop(t+d+.02);t+=d*.8}}catch(e){}}
/* موسيقى هادئة مولّدة: وسادة وترية ونغمات بنتاتونية خفيفة */
function fmMusStep(AU,t,n){const A=AU.A,ci=(n>>3)&3,root=[130.81,110,87.31,98][ci];
 if(n%8===0){const iv=[1,1.5,2,ci===1?2.378:2.52];for(const m of iv){const o=A.createOscillator(),l=A.createBiquadFilter(),g=A.createGain();o.type='triangle';o.frequency.value=root*m;l.type='lowpass';l.frequency.value=1100;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+1.5);g.gain.linearRampToValueAtTime(.0001,t+5.4);o.connect(l);l.connect(g);g.connect(AU.mb);o.start(t);o.stop(t+5.5)}}
 if(Math.random()<.55){const N=[523.25,587.33,659.25,783.99,880,1046.5,1318.5];AU.pi=Math.max(0,Math.min(N.length-1,(AU.pi==null?2:AU.pi)+Math.round((Math.random()-.5)*4)));
  const o=A.createOscillator(),o2=A.createOscillator(),g=A.createGain();o.type='sine';o2.type='triangle';o.frequency.value=N[AU.pi];o2.frequency.value=N[AU.pi]*2;const g2=A.createGain();g2.gain.value=.25;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+1.7);o.connect(g);o2.connect(g2);g2.connect(g);g.connect(AU.mb);o.start(t);o2.start(t);o.stop(t+1.8);o2.stop(t+1.8)}}
function fmMusicStart(){const AU=FM&&FM.AU;if(!AU||AU.run||!fmAudOn())return;AU.run=1;AU.nt=AU.A.currentTime+.15;AU.st=0;
 const tick=()=>{if(!FM||!AU.run)return;while(AU.nt<AU.A.currentTime+.8){fmMusStep(AU,AU.nt,AU.st++);AU.nt+=.55}AU.mT=setTimeout(tick,250)};tick()}
function fmMusicStop(){const AU=FM&&FM.AU;if(!AU)return;AU.run=0;clearTimeout(AU.mT)}
function fmMusicInit(){fmAudio();fmMusicStart()}
function fmAudVis(){const AU=FM&&FM.AU;if(!AU)return;if(document.hidden){fmMusicStop();AU.A.suspend&&AU.A.suspend()}else{AU.A.resume&&AU.A.resume();if(fmAudOn())fmMusicStart()}}
function fmAudStop(){if(!FM)return;const AU=FM.AU;if(AU){fmMusicStop();try{AU.A.close()}catch(e){}FM.AU=null}}
function fmAudSheet(){const S=fmAudSet(),on=!LS.get('wg-farm-mute',0),R=[['mus','music','الموسيقى'],['fx','vol','المؤثرات']];
 fmSheet('aud',fmSvg('vol')+' إعدادات الصوت',`<button class="fmaudm ${on?'':'off'}" id="fmam" aria-pressed="${on}">${fmSvg(on?'vol':'mute',24)}<span>${on?'الصوت مفعّل':'الصوت مغلق'}</span><i></i></button>
  <div class="fmars${on?'':' dim'}">${R.map(([k,ic,n])=>`<label class="fmar"><span>${fmSvg(ic,20)} ${n}</span><input type="range" min="0" max="100" step="5" value="${Math.round(S[k]*100)}" data-a="${k}" aria-label="${n}"><output>${Math.round(S[k]*100)}%</output></label>`).join('')}</div>
  <p class="fmhint sm">الموسيقى هادئة ومولَّدة داخل اللعبة.</p>`);
 const sh=$('#fmsh');sh.onclick=e=>{if(fmCl(e,'#fmam')){LS.set('wg-farm-mute',on?1:0);$('#fmsn').innerHTML=fmSvg(on?'mute':'vol');fmAudApply();if(!on)fmSnd('coin');fmAudSheet()}};
 sh.oninput=e=>{const r=e.target,k=r.dataset&&r.dataset.a;if(!k)return;const S2=fmAudSet();S2[k]=r.value/100;LS.set('wg-farm-aud',S2);r.nextElementSibling.textContent=r.value+'%';fmAudGain()};
 sh.onchange=e=>{const k=e.target.dataset&&e.target.dataset.a;if(k==='fx')fmSnd('coin')}}

/* ---------- صور الإيموجي (مخزنة مرة واحدة) ---------- */
const FM_IMG={};
function fmIco(e){if(FM_IMG[e])return FM_IMG[e];const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');
 if(e==='@dates'){x.translate(48,52);[[-16,4,-.5],[14,6,.5],[-2,-8,.1],[2,14,-.2]].forEach(([a,b,r])=>{x.save();x.translate(a,b);x.rotate(r);const g=x.createLinearGradient(-10,-18,10,18);g.addColorStop(0,'#b8692b');g.addColorStop(1,'#5a2a0c');x.fillStyle=g;x.beginPath();x.ellipse(0,0,11,19,0,0,7);x.fill();x.fillStyle='rgba(255,220,170,.35)';x.beginPath();x.ellipse(-4,-6,3,7,0,0,7);x.fill();x.restore()})}
 else if(e==='@sjam'||e==='@gjam'){const C=e==='@sjam'?['#ff7b7b','#c0182a','#e23b4a']:['#c08ae8','#5a1f8a','#8a44c0'];x.translate(48,50);
  const rr=(X,Y,W,Hh,r)=>{x.beginPath();x.moveTo(X+r,Y);x.lineTo(X+W-r,Y);x.quadraticCurveTo(X+W,Y,X+W,Y+r);x.lineTo(X+W,Y+Hh-r);x.quadraticCurveTo(X+W,Y+Hh,X+W-r,Y+Hh);x.lineTo(X+r,Y+Hh);x.quadraticCurveTo(X,Y+Hh,X,Y+Hh-r);x.lineTo(X,Y+r);x.quadraticCurveTo(X,Y,X+r,Y);x.closePath()};
  x.fillStyle='rgba(40,20,10,.18)';x.beginPath();x.ellipse(2,38,26,6,0,0,7);x.fill();
  const g=x.createLinearGradient(-24,0,24,0);g.addColorStop(0,C[1]);g.addColorStop(.35,C[0]);g.addColorStop(1,C[1]);x.fillStyle=g;rr(-24,-14,48,52,10);x.fill();
  x.fillStyle='rgba(255,255,255,.35)';rr(-19,-9,6,38,3);x.fill();
  x.fillStyle='#fffaf0';rr(-15,4,30,17,4);x.fill();x.fillStyle=C[2];x.beginPath();x.arc(0,12.5,5.2,0,7);x.fill();x.fillStyle='#4a9a30';x.beginPath();x.ellipse(2.5,7,2.8,1.4,-.6,0,7);x.fill();
  x.fillStyle='#ffffff';x.beginPath();x.ellipse(0,-17,29,10,0,0,7);x.fill();x.save();x.beginPath();x.ellipse(0,-17,29,10,0,0,7);x.clip();x.fillStyle='#e8394a';for(let i=-6;i<6;i++)for(let j=-2;j<2;j++)if((i+j)&1)x.fillRect(i*5,-17+j*5,5,5);x.restore();
  x.strokeStyle='#8a5a2a';x.lineWidth=2;x.beginPath();x.ellipse(0,-13,24,6,0,0,Math.PI);x.stroke()}
 else if(e==='@cjuice'||e==='@gjuice'){const C=e==='@cjuice'?['#ffc066','#e8700c']:['#c07ae8','#5a1f8a'];x.translate(48,52);
  x.fillStyle='rgba(40,20,10,.18)';x.beginPath();x.ellipse(2,38,20,5,0,0,7);x.fill();
  x.strokeStyle='#ff5d8f';x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(6,-12);x.lineTo(16,-38);x.stroke();x.strokeStyle='#ffffff';x.lineWidth=4;x.setLineDash([3,4]);x.beginPath();x.moveTo(6,-12);x.lineTo(16,-38);x.stroke();x.setLineDash([]);
  x.fillStyle='rgba(225,240,250,.55)';x.beginPath();x.moveTo(-20,-24);x.lineTo(20,-24);x.lineTo(15,36);x.lineTo(-15,36);x.closePath();x.fill();
  const g=x.createLinearGradient(-18,0,18,0);g.addColorStop(0,C[1]);g.addColorStop(.4,C[0]);g.addColorStop(1,C[1]);x.fillStyle=g;x.beginPath();x.moveTo(-18.5,-14);x.lineTo(18.5,-14);x.lineTo(14.2,33);x.lineTo(-14.2,33);x.closePath();x.fill();
  x.fillStyle='rgba(255,255,255,.45)';x.fillRect(-14,-10,4,38);
  if(e==='@cjuice'){x.fillStyle='#ff8a1a';x.beginPath();x.moveTo(-22,-30);x.lineTo(-8,-22);x.lineTo(-20,-18);x.closePath();x.fill();x.fillStyle='#3fa034';x.beginPath();x.ellipse(-23,-31,4,2,-.8,0,7);x.fill()}
  else for(const [gx,gy] of [[-16,-30],[-11,-30],[-6,-30],[-13.5,-25],[-8.5,-25],[-11,-20]]){x.fillStyle='#7a34b0';x.beginPath();x.arc(gx,gy,3,0,7);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.arc(gx-1,gy-1,1,0,7);x.fill()}}
 else if(e==='@moon'){x.translate(48,72);x.scale(6.2,6.2);fmMoonOne(x,-3.6,-.4,2.7,0);fmMoonOne(x,3.8,.2,2.4,1);fmMoonOne(x,0,1.6,3.4,0)}
 else if(e==='@dibs'){x.translate(48,50);x.fillStyle='rgba(40,20,10,.18)';x.beginPath();x.ellipse(2,40,22,5.5,0,0,7);x.fill();
  const rr=(X,Y,W,Hh,r)=>{x.beginPath();x.moveTo(X+r,Y);x.lineTo(X+W-r,Y);x.quadraticCurveTo(X+W,Y,X+W,Y+r);x.lineTo(X+W,Y+Hh-r);x.quadraticCurveTo(X+W,Y+Hh,X+W-r,Y+Hh);x.lineTo(X+r,Y+Hh);x.quadraticCurveTo(X,Y+Hh,X,Y+Hh-r);x.lineTo(X,Y+r);x.quadraticCurveTo(X,Y,X+r,Y);x.closePath()};
  const g=x.createLinearGradient(-20,0,20,0);g.addColorStop(0,'#2e1404');g.addColorStop(.4,'#7a3c12');g.addColorStop(1,'#2a1203');x.fillStyle=g;rr(-20,-6,40,46,9);x.fill();
  x.fillStyle=g;x.fillRect(-7,-24,14,20);x.fillStyle='#c9952a';rr(-9,-34,18,11,3);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.fillRect(-7,-32,14,2.5);
  x.fillStyle='rgba(255,220,170,.35)';rr(-16,-2,5,36,2.5);x.fill();
  x.fillStyle='#f6e6c4';rr(-14,8,28,18,4);x.fill();[[-5,17,-.4],[5,17,.4]].forEach(([a,b,r])=>{x.save();x.translate(a,b);x.rotate(r);x.fillStyle='#8a4a1a';x.beginPath();x.ellipse(0,0,3.4,5.8,0,0,7);x.fill();x.restore()})}
 else if(e==='@degg'){x.translate(48,60);x.fillStyle='#9a6a32';x.beginPath();x.ellipse(0,10,40,15,0,0,7);x.fill();x.strokeStyle='#c9964f';x.lineWidth=2.4;x.lineCap='round';for(let i=0;i<13;i++){const a=i*.49;x.beginPath();x.moveTo(Math.cos(a)*36,10+Math.sin(a)*11);x.lineTo(Math.cos(a+.6)*30,6+Math.sin(a+.6)*12);x.stroke()}
  [[-15,-4,-.3],[15,-4,.3],[0,-10,0]].forEach(([a,b,r])=>{x.save();x.translate(a,b);x.rotate(r);const g=x.createRadialGradient(-5,-9,2,0,0,22);g.addColorStop(0,'#f4fbf7');g.addColorStop(.55,'#cfe9df');g.addColorStop(1,'#93c2b2');x.fillStyle=g;x.beginPath();x.ellipse(0,0,13,18,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-4,-8,3,5,-.3,0,7);x.fill();x.restore()})}
 else{x.font='76px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,48,54)}
 return FM_IMG[e]=c}
const FM_URL={};const fmIcoH=(k,sz=26)=>{const e=FM_IT[k]?FM_IT[k].e:k;return e[0]==='@'?`<img class="fmi" src="${FM_URL[e]||(FM_URL[e]=fmIco(e).toDataURL())}" style="width:${sz}px;height:${sz}px" alt="">`:`<span class="fmi" style="font-size:${sz*.82}px">${e}</span>`};

/* ---------- الإحداثيات ---------- */
const fmTop=(x,y)=>({x:(x-y)*FM_TW/2,y:(x+y)*FM_TH/2});
function fmCenter(s){let sx=0,sy=0,n=0;for(const k in s.own){const [bx,by]=k.split(',').map(Number);sx+=bx*FM_BLK+1;sy+=by*FM_BLK+1;n++}return n?fmTop(sx/n,sy/n):fmTop(FM_N/2,FM_N/2)}
function fmS2T(sx,sy){const c=FM.cam,wx=(sx-FM.W/2)/c.z+c.x,wy=(sy-FM.H/2)/c.z+c.y,a=wx/(FM_TW/2),b=wy/(FM_TH/2);return[Math.floor((b+a)/2),Math.floor((b-a)/2)]}
function fmW2S(wx,wy){const c=FM.cam;return[(wx-c.x)*c.z+FM.W/2,(wy-c.y)*c.z+FM.H/2]}
const fmOwned=(x,y)=>x>=0&&y>=0&&x<FM_N&&y<FM_N&&!!FM.s.own[fmK(x/FM_BLK|0,y/FM_BLK|0)];
const fmExpCost=()=>1000;
function fmCanExp(bx,by){const o=FM.s.own;return !o[fmK(bx,by)]&&bx>=0&&by>=0&&bx<FM_N/FM_BLK&&by<FM_N/FM_BLK&&(o[fmK(bx-1,by)]||o[fmK(bx+1,by)]||o[fmK(bx,by-1)]||o[fmK(bx,by+1)])}

/* ---------- منطق اللعب ---------- */
function fmTileState(o,now){now=now||fmNow();
 if(o.k==='plot'){if(!o.c)return{st:'empty'};const d=FM_CROP[o.c].t,p=(now-o.t0)/d;return p>=1?{st:'ready',p:1}:{st:'grow',p,left:o.t0+d-now}}
 if(o.k==='an'){const A=FM_AN[o.a];if(!o.t0)return{st:A.feed?'hungry':'idle'};const p=(now-o.t0)/A.t;return p>=1?{st:'ready',p:1}:{st:'work',p,left:o.t0+A.t-now}}
 if(o.k==='tr'){const T=FM_TR[o.tr];const p=(now-o.t0)/T.t;return p>=1?{st:'ready',p:1}:{st:'work',p,left:o.t0+T.t-now}}
 if(o.k==='fac'){const q=o.q||[];if(!q.length)return{st:'idle'};let t=o.qt||now,done=0,cur=null;for(const j of q){const r=fmRecipe(o.f,j);if(t+r.t<=now){done++;t+=r.t}else{cur={p:(now-t)/r.t,left:t+r.t-now};break}}
  return done?{st:'ready',done,cur}:{st:'work',p:cur.p,left:cur.left}}
 return{st:'deco'}}
const fmRecipe=(f,i)=>FM_FAC[f].r[i];
function fmGive(k,n,x,y){const s=FM.s;s.inv[k]=(s.inv[k]||0)+n;fmFloat(x,y,`+${n}`,k)}
function fmXP(n,x,y){if(!(n>0))return;const s=FM.s;s.xp+=n;if(x!=null)fmFloat(x,y+0.3,`+${n}`,'xp');if(s.lv>=FM_MAXLV){s.xp=0;fmHud();return}while(s.lv<FM_MAXLV&&s.xp>=FM_NEED(s.lv)){s.xp-=FM_NEED(s.lv);s.lv++;fmLevelUp()}fmHud()}
function fmCoins(n,x,y){FM.s.coins+=n;if(x!=null)fmFloat(x,y+.3,(n>0?'+':'')+n,'coin');fmHud()}
function fmAct(x,y,mode){// mode: 'tap' | نوع السحب
 [x,y]=fmRoot(x,y);
 if(FM.visit)return fmVisitAct(x,y,mode);
 const s=FM.s,o=s.t[fmK(x,y)];if(!fmOwned(x,y)){if(mode==='tap'){const bx=x/FM_BLK|0,by=y/FM_BLK|0;if(fmCanExp(bx,by))fmAskExp(bx,by);else if(x>=0&&y>=0&&x<FM_N&&y<FM_N)fmToast('وسّع الأرض المجاورة أولاً 🧱')}return null}
 if(FM.tool){if(mode==='tap'||mode==='tool')return fmTool(x,y,mode!=='tap');return null}
 if(FM.place){if(mode==='tap'||mode==='place')return fmPlace(x,y);return null}
 if(FM.move){if(mode==='tap')fmMoveTap(x,y);return null}
 if(!o){if(mode==='tap')fmTip(null);return null}
 const st=fmTileState(o);
 if(o.k==='plot'){
  if(st.st==='ready'&&(mode==='tap'||mode==='harvest')){const c=o.c;fmGive(c,2,x,y);fmXP(FM_CROP[c].xp||Math.max(1,Math.round(FM_CROP[c].t/240)),x,y);o.c=null;o.w=0;o.fe=0;fmBurst(x,y,FM_IT[c].e);fmSnd('pop');fmSave();return'harvest'}
  if(st.st==='empty'&&(mode==='tap'||mode==='plant')){const sd=FM.seed;if(mode==='tap'&&!sd){fmSeedBar(x,y);return null}
   const C=FM_CROP[sd];if(s.coins<C.c){fmToast('لا تكفي العملات 🪙');fmSnd('err');FM.seed=null;fmSeedChip();return null}fmCoins(-C.c);o.c=sd;o.t0=fmNow();o.w=0;fmBurst(x,y,'🌱',4);fmSnd('plant');fmSave();return'plant'}
  if(st.st==='grow'&&mode==='tap'){fmTip(x,y);return null}
  if(st.st==='grow'&&mode==='water'&&!o.w)return fmWater(x,y)}
 if(o.k==='an'){const A=FM_AN[o.a];
  if(st.st==='ready'&&(mode==='tap'||mode==='harvest')){fmGive(A.out,1,x,y);fmXP(Math.max(2,Math.round(A.t/300)),x,y);o.t0=0;o.fe=0;if(!A.feed)o.t0=fmNow();fmBurst(x,y,FM_IT[A.out].e);fmSnd('pop');fmSave();return'harvest'}
  if((st.st==='hungry'||st.st==='idle')&&(mode==='tap'||mode==='feed')){const fd=!A.feed?null:s.inv[A.feed]>0?A.feed:A.f2&&s.inv[A.f2]>0?A.f2:'';if(fd===''){if(mode==='tap'){fmToast(`تحتاج ${FM_IT[A.feed].n} ${FM_IT[A.feed].e[0]==='@'?'':FM_IT[A.feed].e}${A.f2?' أو '+FM_IT[A.f2].n+' '+FM_IT[A.f2].e:''} لإطعام ${A.n}`);fmSnd('err')}return null}
   if(fd){s.inv[fd]--;fmFloat(x,y,'-1',fd)}o.t0=fmNow();fmBurst(x,y,'💛',4);fmSnd('plant');fmSave();return'feed'}
  if(st.st==='work'&&mode==='tap')fmTip(x,y)}
 if(o.k==='tr'){const T=FM_TR[o.tr];if(st.st==='ready'&&(mode==='tap'||mode==='harvest')){fmGive(T.out,T.q,x,y);fmXP(Math.round(T.t/600),x,y);o.t0=fmNow();o.fe=0;fmBurst(x,y,FM_IT[T.out].e);fmSnd('pop');fmSave();return'harvest'}if(mode==='tap')fmTip(x,y)}
 if(o.k==='fac'&&mode==='tap'){if(st.st==='ready'){fmFacCollect(o,x,y);return'harvest'}fmFacSheet(x,y)}
 if(o.k==='dc'&&mode==='tap')fmTip(x,y);
 return null}
function fmWater(x,y){const o=FM.s.t[fmK(x,y)];if(!o||o.k!=='plot'||!o.c||o.w)return null;const d=FM_CROP[o.c].t,left=o.t0+d-fmNow();if(left<=0)return null;o.t0-=left*.25;o.w=1;fmBurst(x,y,'💧',6);fmSnd('water');fmSave();return'water'}
function fmFacCollect(o,x,y){const st=fmTileState(o),now=fmNow();let t=o.qt||now;for(let i=0;i<st.done;i++){const j=o.q.shift(),r=fmRecipe(o.f,j);t+=r.t;fmGive(r.o,1,x,y);fmBurst(x,y,FM_IT[r.o].e,5);fmXP(Math.max(2,Math.round(r.t/120)),x,y)}o.qt=o.q.length?t:0;o.fe=0;let last=null;fmSnd('pop');fmSave();if($('#fmsh.fac'))fmFacSheet(x,y)}
function fmLevelUp(){const l=FM.s.lv;fmSnd('lvl');FM.s.coins+=l*15;const un=[...Object.entries(FM_CROP).filter(([,c])=>c.lv===l).map(([k])=>fmIcoH(k,30)+FM_IT[k].n),...Object.values(FM_AN).filter(a=>a.lv===l).map(a=>`<span class="fmi" style="font-size:25px">${a.e}</span>${a.n}`),
  ...Object.values(FM_FAC).filter(a=>a.lv===l).map(a=>`<span class="fmi" style="font-size:25px">🏠</span>${a.n}`),...Object.values(FM_TR).filter(a=>a.lv===l).map(a=>`<span class="fmi" style="font-size:25px">${a.e}</span>${a.n}`)];
 fmModal(`<div class="fmlv"><div class="fmlvn">${l}</div><h3>مستوى جديد!</h3><p>+${l*15} ${FM_COIN} هدية</p>${un.length?`<div class="fmun">${un.map(x=>`<span>${x}</span>`).join('')}</div>`:''}<button class="fmbtn" id="fmok">رائع!</button></div>`,true);fmConfetti()}

/* ---------- الطلبات ---------- */
function fmPool(){const l=FM.s.lv,P=[];for(const [k,c] of Object.entries(FM_CROP))if(c.lv<=l)P.push([k,1+(c.t<=600?3:1)]);
 for(const a of Object.values(FM_AN))if(a.lv<=l&&fmHas('an',a))P.push([a.out,2]);for(const t of Object.values(FM_TR))if(t.lv<=l&&fmHas('tr',t))P.push([t.out,2]);
 for(const f of Object.keys(FM_FAC))if(FM_FAC[f].lv<=l&&fmHas('fac',f))for(const r of FM_FAC[f].r)if(!r.lv||r.lv<=l)P.push([r.o,1]);return P}
function fmHas(k,v){return Object.values(FM.s.t).some(o=>o.k===k&&(k==='an'?FM_AN[o.a]===v:k==='tr'?FM_TR[o.tr]===v:o.f===v))}
function fmGenOrder(){const P=fmPool(),n=Math.min(P.length,1+(Math.random()*Math.min(3,1+FM.s.lv/3)|0)),items={};
 for(let i=0;i<n*3&&Object.keys(items).length<n;i++){const [k,big]=P[Math.random()*P.length|0];if(items[k])continue;items[k]=big>1?2+(Math.random()*(2+FM.s.lv/2)|0):1+(Math.random()*2|0)}
 let val=0;for(const [k,q] of Object.entries(items))val+=FM_IT[k].v*q;return{p:Math.random()*FM_PEOPLE.length|0,items,c:Math.round(val*1.45+4),x:Math.max(2,Math.round(val/4))}}
function fmOrdersTick(){const s=FM.s,now=fmNow();let ch=0;for(let i=0;i<3;i++)if(!s.orders[i]&&now>=s.ordAt[i]){s.orders[i]=fmGenOrder();ch=1}if(ch){fmSave();fmHud();if($('#fmsh.ord'))fmOrders()}}
const fmOrdOk=o=>Object.entries(o.items).every(([k,q])=>(FM.s.inv[k]||0)>=q);
function fmOrders(){const s=FM.s,now=fmNow();
 fmSheet('ord',fmSvg('list')+' طلبات أهل القرية',`<div class="fmords">${s.orders.map((o,i)=>o?`<div class="fmord ${fmOrdOk(o)?'ok':''}"><div class="fmwho"><span>${FM_PEOPLE[o.p][0]}</span><b>${FM_PEOPLE[o.p][1]}</b></div>
  <div class="fmneed">${Object.entries(o.items).map(([k,q])=>`<span class="${(s.inv[k]||0)>=q?'g':''}">${fmIcoH(k,30)}<small>${Math.min(s.inv[k]||0,q)}/${q}</small></span>`).join('')}</div>
  <div class="fmrw">${FM_COIN}${o.c}<i class="fmst" aria-hidden="true"></i>${o.x}</div><div class="fmob"><button class="fmbtn" data-d="${i}" ${fmOrdOk(o)?'':'disabled'}>سلّم الطلب</button><button class="fmbtn alt" data-x="${i}" aria-label="تجاهل">${fmSvg('trash',20)}</button></div></div>`
  :`<div class="fmord wait"><span class="fmtruck">🚚</span><p>زبون جديد بعد <b data-at="${s.ordAt[i]}">${fmFmt(s.ordAt[i]-now)}</b></p></div>`).join('')}</div>`);
 $('#fmsh').onclick=e=>{const d=fmCl(e,'[data-d]'),x=fmCl(e,'[data-x]');
  if(d){const i=+d.dataset.d,o=s.orders[i];if(!o||!fmOrdOk(o))return;for(const [k,q] of Object.entries(o.items))s.inv[k]-=q;s.orders[i]=null;s.ordAt[i]=fmNow()+15;s.made++;fmSnd('coin');fmCoins(o.c);fmXP(o.x);fmCoinRain();fmToast(`شكراً! +${o.c} 🪙 +${o.x} ⭐`);fmSave();fmOrders()}
  if(x){const i=+x.dataset.x;s.orders[i]=null;s.ordAt[i]=fmNow()+90;fmSave();fmOrders();fmHud()}}}

/* ---------- المتجر والمخزن ---------- */
function fmShop(tab){tab=tab||FM.shopTab||'plot';if(!['plot','cr','an','tr','fac','dc'].includes(tab))tab='plot';FM.shopTab=tab;const s=FM.s,l=s.lv,nPlot=Object.values(s.t).filter(o=>o.k==='plot').length,pc=100;
 const card=(id,e,n,c,lv,extra,lab)=>`<button class="fmsi ${lv>l?'lock':''}" data-b="${id}" ${lv>l||s.coins<c?'disabled':''}><span class="fmsie">${fmThumb(id)||e}</span><b>${n}</b>${extra?`<small>${extra}</small>`:''}<em>${lv>l?fmSvg('lock',14)+' المستوى '+lv:(lab||'')+FM_COIN+c}</em></button>`;
 const T={plot:[card('plot','🟫','أرض زراعية',pc,1,'لزراعة المحاصيل')],
  cr:Object.entries(FM_CROP).sort((a,b)=>a[1].lv-b[1].lv).map(([k,c])=>card('crop:'+k,FM_IT[k].e,FM_IT[k].n,c.c,c.lv,`ينضج في ${fmFmt(c.t)}<br>البيع ${FM_COIN}${FM_IT[k].v}`,'الزراعة ')),
  an:Object.entries(FM_AN).map(([k,a])=>card('an:'+k,a.e,a.n,a.c,a.lv,`${a.feed?'تأكل '+(FM_IT[a.feed].e[0]==='@'?FM_IT[a.feed].n:FM_IT[a.feed].e)+(a.f2?' أو '+FM_IT[a.f2].e:''):'لا تحتاج طعاماً'} ← ${fmIcoH(a.out,16)}${a.sz?'<br>يشغل 4 خانات (2×2)':''}`)),
  tr:Object.entries(FM_TR).map(([k,t])=>card('tr:'+k,t.tint?'🍊':t.e,t.n,t.c,t.lv,`${t.q}× ${FM_IT[t.out].n} كل ${fmFmt(t.t)}`)),
  fac:Object.entries(FM_FAC).map(([k,f])=>card('fac:'+k,'🏠',f.n,f.c,f.lv,f.r.map(r=>FM_IT[r.o].e).join(' '))),
  dc:Object.entries(FM_DC).map(([k,d])=>card('dc:'+k,d.e,d.n,d.c,d.lv,'+'+Math.ceil(d.c/15)+' ⭐'))};
 const tabs=[['plot','🟫 أرض'],['cr','🌱 محاصيل'],['an','🐔 حيوانات'],['tr','🌴 أشجار'],['fac','🏠 مصانع'],['dc','🏮 زينة']];
 fmSheet('shop',fmSvg('cart')+' المتجر',`<div class="fmtabs">${tabs.map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div><div class="fmgrid">${T[tab].join('')}</div>`);
 $('#fmsh').onclick=e=>{const t=fmCl(e,'[data-t]'),b=fmCl(e,'[data-b]');if(t)return fmShop(t.dataset.t);if(!b||b.disabled)return;
  const id=b.dataset.b,[k,v]=id.split(':');if(k==='crop'){FM.seed=v;fmCloseSheet();fmSeedChip();return}const price=k==='plot'?pc:(k==='an'?FM_AN:k==='tr'?FM_TR:k==='fac'?FM_FAC:FM_DC)[v].c;
  fmBuy(k,v,price)}}
function fmBuy(k,v,price){const [mx,my]=fmS2T(FM.W/2,FM.H/2),s=FM.s,sz=k==='an'&&FM_AN[v].sz||1;let best=null,bd=1e9;for(let y=0;y<FM_N;y++)for(let x=0;x<FM_N;x++){if(!fmFree(x,y,sz))continue;const d=(x-mx)**2+(y-my)**2;if(d<bd){bd=d;best=[x,y]}}
 if(!best){fmToast(sz>1?'تحتاج 4 خانات فارغة متجاورة (2×2): وسّع مزرعتك أو انقل بعض الأشياء':'لا يوجد مكان فارغ، وسّع مزرعتك أولاً');fmSnd('err');return}FM.place={k,v,price};const r=fmPlace(...best);FM.place=null;fmPlaceChip();if(!r)return;
 const n=k==='plot'?'أرض زراعية':(k==='an'?FM_AN:k==='tr'?FM_TR:k==='fac'?FM_FAC:FM_DC)[v].n;fmToast('اشتريت '+n+' ✓ لنقلها اضغط «تحريك»');FM.sel=fmK(...best);setTimeout(()=>{if(FM&&!FM.move&&FM.sel===fmK(...best))FM.sel=null},1400);
 const p=fmTop(...best);FM.camT={x:p.x,y:p.y+FM_TH/2};if(k==='plot')fmShop('plot');else fmCloseSheet()}
function fmBarn(){const s=FM.s,ks=Object.keys(FM_IT).filter(k=>s.inv[k]>0);
 fmSheet('barn',fmSvg('barn')+' المخزن',ks.length?`<p class="fmhint">اضغط على المنتج لتبيعه في السوق</p><div class="fmgrid inv">${ks.map(k=>`<button class="fmsi" data-s="${k}"><span class="fmsie">${fmIcoH(k,40)}</span><b>${FM_IT[k].n}</b><small>لديك ${s.inv[k]}</small><em>بيع ${FM_COIN}${FM_IT[k].v}</em></button>`).join('')}</div><button class="fmbtn alt" id="fmsall">بيع المحاصيل كلها</button>`:'<p class="fmhint">المخزن فارغ… احصد شيئاً أولاً 🌾</p>');
 $('#fmsh').onclick=e=>{const b=fmCl(e,'[data-s]');if(b){const k=b.dataset.s;if(!(s.inv[k]>0))return;s.inv[k]--;fmCoins(FM_IT[k].v);fmSnd('coin');fmSave();fmBarn()}
  if(e.target.id==='fmsall'){let c=0;for(const k of Object.keys(FM_CROP))if(s.inv[k]>0){c+=s.inv[k]*FM_IT[k].v;s.inv[k]=0}if(c){fmCoins(c);fmSnd('coin');fmToast(`بعت المحاصيل بـ ${c} 🪙`);fmSave()}fmBarn()}}}
function fmFacSheet(x,y){const o=FM.s.t[fmK(x,y)];if(!o||o.k!=='fac')return;const F=FM_FAC[o.f],s=FM.s,st=fmTileState(o);
 fmSheet('fac',F.n,`<div class="fmq">${[0,1,2].map(i=>{const j=o.q&&o.q[i];return j!=null?`<span class="${i<(st.done||0)?'done':i===(st.done||0)?'cur':''}">${fmIcoH(fmRecipe(o.f,j).o,30)}</span>`:'<span class="emp">+</span>'}).join('')}<p class="fmhint" id="fmqt">${st.st==='work'||st.cur?'⏳ '+fmFmt((st.cur||st).left):st.st==='ready'?'جاهز! اضغط المصنع للجمع':'المصنع ينتظر'}</p></div>
 <div class="fmrec">${F.r.map((r,i)=>{const lk=r.lv&&r.lv>s.lv,ok=!lk&&Object.entries(r.i).every(([k,q])=>(s.inv[k]||0)>=q);return`<button class="fmri ${ok?'ok':''}" data-r="${i}" ${ok&&(o.q||[]).length<3?'':'disabled'}><span class="fmsie">${fmIcoH(r.o,40)}</span><b>${FM_IT[r.o].n}</b><span class="fmin">${lk?'🔒 المستوى '+r.lv:Object.entries(r.i).map(([k,q])=>`<i class="${(s.inv[k]||0)>=q?'g':''}">${fmIcoH(k,20)}${q}</i>`).join('')}</span><small>${fmSvg('clock',13)} ${fmFmt(r.t)}</small></button>`}).join('')}</div>`);
 $('#fmsh').onclick=e=>{const b=fmCl(e,'[data-r]');if(!b||b.disabled)return;if(fmTileState(o).st==='ready')fmFacCollect(o,x,y);const r=F.r[+b.dataset.r];if(!Object.entries(r.i).every(([k,q])=>(s.inv[k]||0)>=q))return;for(const [k,q] of Object.entries(r.i))s.inv[k]-=q;o.q=o.q||[];if(!o.q.length)o.qt=fmNow();o.q.push(+b.dataset.r);fmSnd('plant');fmSave();fmFacSheet(x,y)};FM.facAt=[x,y]}


/* ---------- الأدوات: مُسرِّعات رخيصة غير السقي ---------- */
const FM_TOOL={fert:{n:'سماد',kind:'plot',ic:'fert',e:'🌱',pack:5,price:20,d:'يختصر نصف وقت نمو الأرض المزروعة'},
 feedplus:{n:'علف مُقوٍّ',kind:'an',ic:'feed',e:'💛',pack:5,price:30,d:'تنتج الحيوانات أسرع بنسبة 50%'},
 treeboost:{n:'منشّط أشجار',kind:'tr',ic:'tree',e:'🍃',pack:5,price:40,d:'تثمر الأشجار أسرع بنسبة 50%'},
 oil:{n:'زيت المعامل',kind:'fac',ic:'oil',e:'⚙️',pack:5,price:35,d:'يختصر نصف وقت الوصفة الجارية'}};
const FM_KN={plot:'الأراضي المزروعة',an:'الحيوانات',tr:'الأشجار',fac:'المعامل'},FM_KF={plot:'للأراضي المزروعة',an:'للحيوانات',tr:'للأشجار',fac:'للمعامل'};
function fmToolApply(o,k){const T=FM_TOOL[k],now=fmNow(),st=fmTileState(o);let left=0;
 if(o.fe)return'سبق استخدام أداة هنا';
 if(o.k==='plot'){if(!o.c)return'ازرع شيئاً أولاً';if(st.st!=='grow')return'جاهز للحصاد!';left=st.left;o.t0-=left*.5}
 else if(o.k==='an'){if(st.st==='hungry'||st.st==='idle')return'أطعمها أولاً';if(st.st!=='work')return'جاهزة للجمع!';left=st.left;o.t0-=left*.5}
 else if(o.k==='tr'){if(st.st!=='work')return'جاهزة للقطاف!';left=st.left;o.t0-=left*.5}
 else{const cur=st.st==='work'?st:st.cur;if(!cur)return'المعمل لا يعمل الآن';left=cur.left;o.qt-=left*.5}
 o.fe=1;return null}
function fmTool(x,y,silent){const s=FM.s,k=FM.tool,T=FM_TOOL[k],o=s.t[fmK(x,y)];if(!T||!(s.tools[k]>0)){FM.tool=null;fmToolChip();return null}if(!o)return null;
 if(o.k!==T.kind){if(!silent){fmToast(`${T.n} ${FM_KF[T.kind]} فقط`);fmSnd('err')}return null}
 const why=fmToolApply(o,k);if(why){if(!silent){fmToast(why);fmSnd('err')}return null}
 s.tools[k]--;fmBurst(x,y,T.e,6);fmFloat(x,y,'⏩');fmSnd('buy');fmSave();if(!(s.tools[k]>0))FM.tool=null;fmToolChip();return'tool'}
function fmToolChip(){const k=FM.tool,T=FM_TOOL[k];fmChip('fmtc',k&&T?`${fmSvg(T.ic,18)} ${T.n} ×${FM.s.tools[k]||0}: اضغط أو اسحب على ${FM_KN[T.kind]}`:'',()=>{FM.tool=null;fmToolChip()})}
function fmTools(){const s=FM.s;
 fmSheet('tools',fmSvg('tools')+' الأدوات',`<p class="fmhint">أدوات رخيصة تُسرّع الإنتاج. اختر أداة ثم اضغط أو اسحب إصبعك على الأهداف.</p><div class="fmtl">${Object.entries(FM_TOOL).map(([k,T])=>{const n=s.tools[k]||0;
  return`<div class="fmtc"><span class="fmtci">${fmSvg(T.ic,30)}</span><div class="fmtct"><b>${T.n}</b><small>${T.d}</small><em>لديك ${n}</em></div><div class="fmtcb"><button class="fmbtn sm" data-u="${k}" ${n>0?'':'disabled'}>استخدم</button><button class="fmbtn sm alt" data-y="${k}" ${s.coins>=T.price?'':'disabled'}>${FM_COIN}${T.price} · ×${T.pack}</button></div></div>`}).join('')}</div>`);
 $('#fmsh').onclick=e=>{const u=fmCl(e,'[data-u]'),y=fmCl(e,'[data-y]');
  if(y&&!y.disabled){const k=y.dataset.y,T=FM_TOOL[k];if(s.coins<T.price)return;fmCoins(-T.price);s.tools[k]=(s.tools[k]||0)+T.pack;fmSnd('buy');fmSave();fmToast(`اشتريت ${T.pack} من ${T.n} ✓`);fmTools();return}
  if(u&&!u.disabled){FM.tool=u.dataset.u;FM.place=null;FM.seed=null;FM.move=false;fmPlaceChip();fmSeedChip();fmMoveChip();fmCloseSheet();fmToolChip()}}}


/* ---------- المدينة: زيارة القرى المجاورة ---------- */
const FM_VIL=[{id:'oasis',n:'قرية الواحة',who:'الشيخ مبارك',w:'👴',lv:1,d:'نخيل وتمور ونافورة قديمة',gen:'oasis'},
 {id:'pasture',n:'قرية المراعي',who:'أم خالد',w:'🧕',lv:3,d:'أبقار وخراف وحظائر واسعة',gen:'pasture'},
 {id:'fields',n:'قرية الحقول',who:'العم حمدان',w:'👨‍🌾',lv:5,d:'حقول قمح وذرة على مدّ النظر',gen:'fields'},
 {id:'orchard',n:'قرية البساتين',who:'جدّة فاطمة',w:'👵',lv:8,d:'تفاح وبرتقال وخلية نحل',gen:'orchard'},
 {id:'sweet',n:'قرية الحلوى',who:'الطبّاخ سعيد',w:'🧑‍🍳',lv:11,d:'مخابز ومعامل حلويات',gen:'sweet'}];
const fmDay=()=>Math.floor(Date.now()/864e5);
const fmFarmName=()=>'مزرعة '+((typeof PF!=='undefined'&&PF.n)||'ويقو');
function fmVRec(id){const H=fmHome(),d=fmDay();let r=H.vil[id];if(!r||r.d!==d)r=H.vil[id]={d,help:0,sold:0,gift:0};return r}
function fmVillage(v){const now=fmNow(),own={},t={},old=now-1e7;for(let bx=2;bx<=4;bx++)for(let by=2;by<=4;by++)own[fmK(bx,by)]=1;
 const P=(x,y,o)=>{t[fmK(x,y)]=o},plot=(x,y,c,r)=>P(x,y,{k:'plot',c,t0:r?old:now-FM_CROP[c].t*(.25+((x*7+y*3)%5)/9),w:0}),an=(x,y,a,r)=>P(x,y,{k:'an',a,t0:r?old:now-FM_AN[a].t*.4}),
  tr=(x,y,k,r)=>P(x,y,{k:'tr',tr:k,t0:r?old:now-FM_TR[k].t*.5}),fac=(x,y,f)=>P(x,y,{k:'fac',f,q:[0,0,0],qt:now-30}),dc=(x,y,d)=>P(x,y,{k:'dc',d});
 const g=v.gen;
 if(g==='oasis'){[[5,5],[9,5],[5,9]].forEach(([x,y])=>tr(x,y,'palm',1));tr(9,9,'palm');for(const [x,y] of [[6,7],[7,7],[6,8],[7,8]])plot(x,y,'wheat',(x+y)%2);an(9,7,'camel',1);dc(4,7,'fount');dc(8,5,'flower');dc(4,9,'rock');dc(7,5,'sunf')}
 else if(g==='pasture'){an(5,5,'cow',1);an(7,5,'cow');an(9,5,'cow',1);an(5,8,'sheep',1);an(7,8,'sheep',1);an(9,8,'chicken',1);dc(7,6,'hut');plot(5,7,'corn',1);plot(9,7,'carrot');dc(4,6,'flower')}
 else if(g==='fields'){const cs=['wheat','corn','carrot','tomato'];for(let y=5;y<=8;y++)for(let x=5;x<=8;x++)plot(x,y,cs[(x+y)%4],(x*y)%3!==0);dc(9,5,'tractor');an(9,8,'chicken',1);dc(4,9,'lantern')}
 else if(g==='orchard'){tr(5,5,'apple',1);tr(8,5,'orange',1);tr(5,8,'apple');tr(8,8,'orange',1);tr(6,6,'palm',1);an(9,6,'bee',1);dc(7,7,'flower');dc(4,7,'bench');dc(9,9,'sunf');plot(7,5,'straw',1)}
 else{fac(5,5,'bakery');fac(8,5,'sweets');fac(5,8,'dairy');fac(8,8,'juicer');dc(7,7,'lantern');an(9,7,'cow',1);dc(4,7,'flower')}
 return{v:1,coins:0,xp:0,lv:1,inv:{},own,bought:0,t,orders:[null,null,null],ordAt:[1e13,1e13,1e13],tut:99,made:0,tools:{},vil:{},at:0}}
FM_SV.users='<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.6"/><path d="M17 14.2c2.6.2 4.5 2 4.5 5.3"/>';
const FM_WK=[{n:10,c:60,u:4},{n:30,c:150,u:8},{n:60,c:300,u:12},{n:100,c:550,u:16},{n:160,c:900,u:24},{n:240,c:1500,u:32}];
const fmWk=()=>Math.floor((fmDay()-4)/7);
function fmFrRec(){const H=fmHome(),w=fmWk();if(H.fr.wk!==w){H.fr.wk=w;H.fr.n=0;H.fr.cl=[]}return H.fr}
function fmCity(tab){const H=fmHome(),F=fmFrRec();tab=tab||FM.ctab||'fr';FM.ctab=tab;
 const tabs=`<div class="fmtabs" role="tablist"><button data-ct="fr" role="tab" aria-selected="${tab==='fr'}" class="${tab==='fr'?'on':''}">${fmSvg('users',18)} الأصدقاء</button><button data-ct="vil" role="tab" aria-selected="${tab==='vil'}" class="${tab==='vil'?'on':''}">${fmSvg('city',18)} القرى</button></div>`;
 let body;
 if(tab==='vil')body=`<p class="fmhint">زُر القرى المجاورة: هدية يومية، وساعد الجيران لتربح، وبِع منتجاتك بسعر أعلى.</p><div class="fmvl">${FM_VIL.map(v=>{const lk=v.lv>H.lv,r=fmVRec(v.id);
  return`<button class="fmvc ${lk?'lock':''}" data-v="${v.id}" ${lk?'disabled':''}><span class="fmva">${v.w}</span><span class="fmvt"><b>${v.n}</b><small>${v.d}</small><em>${lk?fmSvg('lock',13)+' المستوى '+v.lv:r.gift?`زرتها اليوم ✓ · ساعدت ${r.help}/4`:'هدية اليوم بانتظارك'}</em></span><span class="fmvg">${fmSvg('city',22)}</span></button>`}).join('')}</div>`;
 else{const a=fmAcc(),top=FM_WK[FM_WK.length-1].n,pct=Math.min(100,F.n/top*100);
  body=`<div class="fmfrb"><div class="fmcode"><span>رمز صداقتك</span><b dir="ltr">${a.id}</b><button class="fmcp" id="fmcp" aria-label="نسخ رمز الصداقة">${fmSvg('copy',18)}</button></div>
  <div class="fmadd"><input id="fmfi" dir="ltr" maxlength="10" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="رمز صديقك" aria-label="رمز صديقك"><button class="fmbtn" id="fmfa">${fmSvg('plus',18)} إضافة</button></div>
  <div class="fmwk"><div class="fmwkh"><b>${fmSvg('gift',18)} جوائز الأسبوع</b><span>ساعدت <b>${F.n}</b> مرة</span></div><div class="fmwkb"><i style="width:${pct}%"></i></div>
  <div class="fmwkt">${FM_WK.map((w,i)=>{const got=F.cl.includes(i),can=!got&&F.n>=w.n;return`<button class="fmwt ${got?'got':can?'can':''}" data-cl="${i}" ${can?'':'disabled'} aria-label="جائزة ${w.n} مساعدة"><b>${w.n}</b><span>${FM_COIN}${w.c}</span><small>${fmSvg('tools',12)}${w.u}</small><em>${got?'✓':can?'استلم':fmSvg('lock',11)}</em></button>`}).join('')}</div><p class="fmhint sm">كل ما ساعدت أكثر ارتفعت الجائزة، وتتجدد كل أسبوع.</p></div>
  <div class="fmvl">${H.fr.list.length?H.fr.list.map(f=>{const r=fmVRec('f'+f.id);return`<div class="fmvc fmfc"><button class="fmfv" data-f="${f.id}"><span class="fmva">🧑‍🌾</span><span class="fmvt"><b>${fmEsc(f.nm)}</b><small>مستوى ${f.lv|0}</small><em>${r.help>=20?'أكملت اليوم ✓':`ساعدت اليوم ${r.help}/20`}</em></span><span class="fmvg">${fmSvg('hand',22)}</span></button><button class="fmrm" data-rm="${f.id}" aria-label="حذف ${fmEsc(f.nm)} من الأصدقاء">${fmSvg('trash',16)}</button></div>`}).join(''):'<p class="fmhint">لا أصدقاء بعد. أرسل رمزك لصديقك وأضف رمزه لتزور مزرعته وتساعده كل يوم.</p>'}</div></div>`}
 fmSheet('city',fmSvg('city')+' المدينة',tabs+body);
 const fi=$('#fmfi');if(fi)fi.onkeydown=e=>{if(e.key==='Enter')fmFrAdd()};
 $('#fmsh').onclick=e=>{const t=fmCl(e,'[data-ct]');if(t)return fmCity(t.dataset.ct);const b=fmCl(e,'[data-v]');if(b){if(!b.disabled)fmVisitGo(b.dataset.v);return}
  if(fmCl(e,'#fmfa'))return fmFrAdd();if(fmCl(e,'#fmcp'))return fmFrCopy();
  const f=fmCl(e,'[data-f]');if(f)return fmVisitFr(f.dataset.f);const r=fmCl(e,'[data-rm]');if(r)return fmFrDel(r.dataset.rm);const c=fmCl(e,'[data-cl]');if(c&&!c.disabled)fmWkClaim(+c.dataset.cl)}}
function fmFrCopy(){const c=fmAcc().id;const ok=()=>fmToast('تم نسخ الرمز');try{navigator.clipboard.writeText(c).then(ok,()=>fmToast(c))}catch(e){fmToast(c)}}
async function fmFrAdd(){const H=fmHome(),i=$('#fmfi'),id=(i&&i.value||'').trim().toLowerCase();
 if(!/^[a-z0-9]{10}$/.test(id)){fmToast('الرمز من 10 أحرف وأرقام');return}
 if(id===fmAcc().id){fmToast('هذا رمزك أنت');return}
 if(H.fr.list.some(f=>f.id===id)){fmToast('هذا الصديق مضاف بالفعل');return}
 if(H.fr.list.length>=10){fmToast('الحد الأقصى 10 أصدقاء');return}
 const b=$('#fmfa');if(b)b.disabled=true;
 try{const j=await fmPost('/fm/pub',{id,from:fmAcc().id});if(!FM)return;if(j.none){fmToast('لا توجد مزرعة بهذا الرمز');if(b)b.disabled=false;return}
  const c=JSON.parse(j.d);H.fr.list.push({id,nm:String(c.nm||'صديق').slice(0,20),lv:c.lv|0});fmSave();fmSnd('coin');fmToast('تمت إضافة الصديق ✓');if($('#fmsh'))fmCity('fr')}
 catch(e){fmToast('تعذّر الاتصال، حاول لاحقاً');if(b)b.disabled=false}}
function fmFrDel(id){const H=fmHome();H.fr.list=H.fr.list.filter(f=>f.id!==id);fmSave();fmCity('fr')}
function fmWkClaim(i){const F=fmFrRec(),w=FM_WK[i];if(!w||F.cl.includes(i)||F.n<w.n)return;F.cl.push(i);const H=fmHome(),ks=Object.keys(FM_TOOL);for(let k=0;k<w.u;k++){const t=ks[k%ks.length];H.tools[t]=(H.tools[t]||0)+1}
 fmAsHome(()=>fmCoins(w.c));fmSave();fmSnd('lvl');fmConfetti();fmToast(`جائزة الأسبوع: ${w.c} عملة و${w.u} أداة`);fmCity('fr')}
async function fmVisitFr(id){if(FM.visit||FM.frBusy)return;const H=fmHome(),f=H.fr.list.find(x=>x.id===id);if(!f)return;FM.frBusy=1;fmToast('جارٍ الذهاب إلى مزرعة '+fmEsc(f.nm)+'…');
 try{const j=await fmPost('/fm/pub',{id,from:fmAcc().id});if(!FM)return;if(j.none){fmToast('مزرعة الصديق غير متاحة الآن');return}
  const c=JSON.parse(j.d);if(!c||c.v!==1||typeof c.t!=='object'||typeof c.own!=='object')throw 0;fmFix(c);c.orders=c.orders||[null,null,null];
  f.nm=String(c.nm||f.nm).slice(0,20);f.lv=c.lv|0;const v={id:'f'+id,fid:id,n:'مزرعة '+f.nm,who:f.nm,w:'🧑‍🌾',fr:1};fmVRec(v.id).help=20-(j.left|0);
  fmCloseSheet();fmFade(()=>fmVisitEnter(v,c))}
 catch(e){fmToast('تعذّر فتح المزرعة، حاول لاحقاً')}finally{FM.frBusy=0}}
function fmFrHelp(x,y,o){const V=FM.visit,r=fmVRec(V.v.id);
 if(o.k==='dc'){fmTip(x,y);return null}
 if(r.help>=20){fmToast('أكملت 20 مساعدة لهذا الصديق اليوم ✓');return null}
 if(o.h){fmToast('ساعدت هنا بالفعل، جرّب مكاناً آخر');return null}
 o.h=1;r.help++;fmBurst(x,y,'🤝',5);fmSnd('coin');fmVBar();const a=fmAcc();
 fmPost('/fm/help',{id:V.v.fid,from:a.id,nm:String((typeof PF!=='undefined'&&PF.n)||'لاعب').slice(0,20)}).then(()=>{if(!FM)return;const H=fmHome(),c=2+(H.lv/4|0),on=FM.visit===V;fmFrRec().n++;fmAsHome(()=>{on?fmCoins(c,x,y):fmCoins(c);on?fmXP(3,x,y):fmXP(3)});fmSave();if(on){fmVBar();fmToast(r.help>=20?'أحسنت! أكملت 20 مساعدة اليوم ✓':`ساعدت ${V.v.who} ✓`)}})
  .catch(e=>{o.h=0;r.help--;if(e.code===429){r.help=20;fmToast('أكملت 20 مساعدة لهذا الصديق اليوم ✓')}else fmToast('تعذّرت المساعدة، تأكد من الاتصال');if(FM&&FM.visit===V)fmVBar()});return'help'}
async function fmInbox(){if(!FM||FM.visit)return;const a=fmAcc();try{const j=await fmPost('/fm/inbox',{id:a.id,k:a.k});if(!FM)return;if(j.gift)return fmGift(j.gift,j.n>0?Math.min(j.n*4,400):0);if(!(j.n>0))return;const c=Math.min(j.n*4,400),nm=Object.values(j.by||{}).sort((p,q)=>q.n-p.n).slice(0,3).map(e=>fmEsc(e.nm||'صديق')).join('، ');
  fmAsHome(()=>fmCoins(c));fmSave();fmSnd('lvl');fmModal(`<div class="fmlv"><div style="font-size:54px">🤝</div><h3>ساعدك أصدقاؤك!</h3><p>${nm?nm+(Object.keys(j.by||{}).length>1?' وغيرهم ساعدوك':' ساعدك'):'ساعدك أصدقاؤك'} ${j.n} مرة</p><div class="fmun"><span>${FM_COIN}${c}</span></div><button class="fmbtn" id="fmok">شكراً لهم!</button></div>`);fmConfetti()}catch(e){}}
/* هدية من إدارة WEGO: ترفع المستوى (لا تخفضه) وتضيف عملات */
function fmGift(g,extra){const lv0=fmHome().lv,lv=Math.min(FM_MAXLV,g.lv|0),c=(g.c|0)+(extra|0),up=lv>lv0;
 fmAsHome(()=>{const s=FM.s;if(up){s.lv=lv;s.xp=0}if(c)fmCoins(c)});fmHud();fmSave();fmSnd('lvl');
 fmModal(`<div class="fmlv"><div style="font-size:54px">🎁</div><h3>هدية من إدارة WEGO</h3>${up?`<p>صار مستواك <b>${lv}</b></p>`:''}<div class="fmun">${up?`<span>⭐ ${lv0} ← ${lv}</span>`:''}${c?`<span>${FM_COIN}${c}</span>`:''}</div><button class="fmbtn" id="fmok">شكراً!</button></div>`);fmConfetti()}
function fmFade(mid){const f=document.createElement('div');f.id='fmfade';$('#fm').appendChild(f);setTimeout(()=>{if(FM)mid()},380);setTimeout(()=>f.remove(),900)}
function fmVisitGo(id){const v=FM_VIL.find(x=>x.id===id);if(!v||v.lv>fmHome().lv||FM.visit)return;fmCloseSheet();fmFade(()=>fmVisitEnter(v))}
function fmVisitBack(){if(!FM.visit)return;fmCloseSheet();fmFade(()=>fmVisitExit())}
function fmVisitEnter(v,st0){if(!FM||FM.visit)return;const H=FM.s;FM.visit={v,home:H,cam:{...FM.cam}};FM.place=FM.seed=FM.tool=null;FM.move=false;FM.sel=null;fmPlaceChip();fmSeedChip();fmToolChip();fmMoveChip();fmTip(null);fmSeedBar(null);fmCloseSheet();fmCloseModal();
 FM.s=st0||fmVillage(v);FM.fx=[];FM.gl=null;const m=fmCenter(FM.s);FM.cam.x=m.x;FM.cam.y=m.y+FM_TH*.5;$('#fm').classList.add('fmvis');$('.fmname').textContent=v.n;fmVBar();fmHud();
 const r=fmVRec(v.id);if(!r.gift){r.gift=1;fmVGift(v)}}
function fmVisitExit(quiet){const V=FM.visit;if(!V)return;FM.s=V.home;FM.visit=null;FM.cam.x=V.cam.x;FM.cam.y=V.cam.y;FM.cam.z=V.cam.z;FM.fx=[];FM.gl=null;fmTip(null);fmCloseSheet();if(quiet)return;$('#fm').classList.remove('fmvis');$('.fmname').textContent=fmFarmName();fmBarMain();fmHud();}
function fmVGift(v){const H=fmHome(),c=v.fr?8+H.lv*2:18+H.lv*5,tk=Object.keys(FM_TOOL)[Math.random()*4|0];fmAsHome(()=>fmCoins(c));H.tools[tk]=(H.tools[tk]||0)+(v.fr?1:2);fmSave();fmSnd('lvl');
 fmModal(`<div class="fmlv"><div style="font-size:54px">${v.w}</div><h3>هدية من ${v.who}</h3><p>أهلاً بك في ${v.n}! تفضّل هديتك اليومية</p><div class="fmun"><span>${FM_COIN}${c}</span><span>${fmSvg(FM_TOOL[tk].ic,18)} ${FM_TOOL[tk].n} ×${v.fr?1:2}</span></div><button class="fmbtn" id="fmok">شكراً!</button></div>`);fmConfetti()}
function fmVBar(){const b=$('#fmbar'),r=fmVRec(FM.visit.v.id);b.className='vis';b.innerHTML=`<button id="fmvh" aria-label="العودة لمزرعتي">${fmSvg('home',24)}<span>مزرعتي</span></button>${FM.visit.v.fr?'':`<button id="fmvm" aria-label="السوق">${fmSvg('cart',24)}<span>السوق</span></button>`}<div class="fmvi">${fmSvg('hand',18)} ${FM.visit.v.fr?'ساعد '+FM.visit.v.who:'ساعد الجيران'} <b>${r.help}/${FM.visit.v.fr?20:4}</b></div>`;$('#fmvh').onclick=fmVisitBack;if($('#fmvm'))$('#fmvm').onclick=fmVMarket}
function fmVisitAct(x,y,mode){if(mode!=='tap')return null;const o=FM.s.t[fmK(x,y)];if(!o){fmTip(null);return null}const V=FM.visit,st=fmTileState(o);
 if(V.v.fr)return fmFrHelp(x,y,o);
 if(st.st==='ready'&&o.k!=='fac'){const r=fmVRec(V.v.id);if(r.help>=4){fmToast('ساعدت كثيراً اليوم، عُد غداً');return null}
  r.help++;const H=fmHome(),c=3+(H.lv/2|0);if(o.k==='plot')o.c=null;else o.t0=fmNow();fmBurst(x,y,'🤝',5);fmSnd('coin');fmAsHome(()=>{fmCoins(c,x,y);fmXP(3,x,y)});fmSave();fmVBar();fmToast(r.help>=4?'أحسنت! أكملت مساعدة اليوم ✓':`ساعدت ${V.v.who} ✓`);return'help'}
 if(o.k==='fac'){fmToast('المعمل يعمل الآن');return null}fmTip(x,y);return null}
function fmVMarket(){const H=fmHome(),V=FM.visit,r=fmVRec(V.v.id),left=12-r.sold,ks=Object.keys(FM_IT).filter(k=>H.inv[k]>0);
 fmSheet('vm',fmSvg('cart')+' سوق '+V.v.n,`<p class="fmhint">يشتري ${V.v.who} منتجاتك بسعر أعلى 25%. المتبقي اليوم: <b>${left}</b> قطعة</p>${ks.length?`<div class="fmgrid inv">${ks.map(k=>`<button class="fmsi" data-s="${k}" ${left>0?'':'disabled'}><span class="fmsie">${fmIcoH(k,40)}</span><b>${FM_IT[k].n}</b><small>لديك ${H.inv[k]}</small><em>بيع ${FM_COIN}${Math.round(FM_IT[k].v*1.25)}</em></button>`).join('')}</div>`:'<p class="fmhint">لا تملك منتجات للبيع…</p>'}`);
 $('#fmsh').onclick=e=>{const b=fmCl(e,'[data-s]');if(!b||b.disabled)return;const k=b.dataset.s,rr=fmVRec(V.v.id);if(!(H.inv[k]>0)||rr.sold>=12)return;H.inv[k]--;rr.sold++;fmAsHome(()=>fmCoins(Math.round(FM_IT[k].v*1.25)));fmSnd('coin');fmSave();fmVMarket()}}


/* ---------- المكافأة اليومية: تُفتح كل يوم الساعة 4 عصراً، وتتصاعد 7 أيام ثم تبدأ من جديد ---------- */
const FM_DLY=[{c:40},{c:70},{c:100,u:2},{c:150},{c:200,u:4},{c:280,x:25},{c:450,u:8,x:60}];
const fmDKey=()=>{const d=new Date(Date.now()-16*36e5);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const fmDNext=()=>{const n=new Date();n.setHours(16,0,0,0);if(n.getTime()<=Date.now())n.setDate(n.getDate()+1);return n.getTime()};
function fmDState(){const H=fmHome(),D=H.dly||{k:-9,n:-1},k=fmDKey(),got=D.k===k,cont=D.k===k-1&&D.n<6;return{got,idx:got?D.n:cont?D.n+1:0,D}}
function fmDBadge(){const b=$('#fmdg');if(b)b.dataset.n=fmDState().got?'':'1'}
function fmDaily(){if(!FM)return;const st=fmDState(),nx=fmDNext();
 fmSheet('dly',fmSvg('gift')+' المكافأة اليومية',`<p class="fmhint">تُفتح مكافأة جديدة كل يوم <b>الساعة 4 العصر</b>. تكبر يوماً بعد يوم حتى اليوم السابع، ثم تبدأ أسبوعاً جديداً. إذا فاتك يوم تعود لليوم الأول.</p>
  <div class="fmdl">${FM_DLY.map((r,i)=>{const done=i<st.idx||(st.got&&i===st.idx),now=!st.got&&i===st.idx;return`<div class="fmdd ${done?'got':now?'now':''} ${i===6?'big':''}"><span>اليوم ${i+1}</span><b>${FM_COIN}${r.c}</b>${r.u?`<small>${fmSvg('tools',12)} ${r.u} أدوات</small>`:''}${r.x?`<small>⭐ ${r.x} خبرة</small>`:''}<em>${done?'✓':now?'اليوم':fmSvg('lock',12)}</em></div>`}).join('')}</div>
  ${st.got?`<p class="fmdn">المكافأة القادمة بعد <b data-at="${Math.round(nx/1000)}">${fmFmt(Math.round(nx/1000)-fmNow())}</b></p>`:`<button class="fmbtn fmdgo" id="fmdgo">${fmSvg('gift',20)} استلم مكافأة اليوم ${st.idx+1}</button>`}`);
 const g=$('#fmdgo');if(g)g.onclick=fmDClaim}
function fmDClaim(){const st=fmDState();if(st.got)return;const H=fmHome(),r=FM_DLY[st.idx],ks=Object.keys(FM_TOOL);H.dly={k:fmDKey(),n:st.idx};
 for(let i=0;i<(r.u||0);i++){const t=ks[i%ks.length];H.tools[t]=(H.tools[t]||0)+1}fmAsHome(()=>{fmCoins(r.c);if(r.x)fmXP(r.x)});fmSave();fmSnd('lvl');fmConfetti();fmDBadge();fmToast(`مكافأة اليوم ${st.idx+1}: ${r.c} عملة${r.u?` و${r.u} أدوات`:''}`);fmDaily()}

/* ---------- الوضع والتحريك والتوسعة ---------- */
const fmSz=o=>o&&o.k==='an'&&FM_AN[o.a]&&FM_AN[o.a].sz||1;
function fmRoot(x,y){const o=FM.s.t[fmK(x,y)];return o&&o.k==='pt'?o.p.split(',').map(Number):[x,y]}
function fmFree(x,y,sz,ign){const s=FM.s;for(let j=0;j<sz;j++)for(let i=0;i<sz;i++){const X=x+i,Y=y+j,k=fmK(X,Y),o=s.t[k];if(!fmOwned(X,Y))return false;if(o&&!(ign&&(k===ign||o.p===ign)))return false}return true}
function fmSet(x,y,o){const k=fmK(x,y),sz=fmSz(o);FM.s.t[k]=o;for(let j=0;j<sz;j++)for(let i=0;i<sz;i++)if(i||j)FM.s.t[fmK(x+i,y+j)]={k:'pt',p:k}}
function fmDel(k){const o=FM.s.t[k];if(!o)return;const [x,y]=k.split(',').map(Number),sz=fmSz(o);for(let j=0;j<sz;j++)for(let i=0;i<sz;i++)delete FM.s.t[fmK(x+i,y+j)]}
function fmPlace(x,y){const P=FM.place,s=FM.s,key=fmK(x,y),sz=P.k==='an'&&FM_AN[P.v].sz||1;if(!fmFree(x,y,sz)){fmToast(sz>1?'يحتاج 4 خانات فارغة متجاورة (2×2)':'المكان مشغول، اختر خانة فارغة');fmSnd('err');return null}
 const nPlot=Object.values(s.t).filter(o=>o.k==='plot').length,price=P.k==='plot'?100:P.price;if(s.coins<price){fmToast('لا تكفي العملات 🪙');fmSnd('err');FM.place=null;fmPlaceChip();return null}
 fmCoins(-price);const o=P.k==='plot'?{k:'plot'}:P.k==='an'?{k:'an',a:P.v}:P.k==='tr'?{k:'tr',tr:P.v,t0:fmNow()}:P.k==='fac'?{k:'fac',f:P.v,q:[]}:{k:'dc',d:P.v};
 if(P.k==='an'&&!FM_AN[P.v].feed)o.t0=fmNow();fmSet(x,y,o);fmBurst(x,y,'✨',6);fmSnd('buy');if(P.k==='dc')fmXP(Math.ceil(P.price/15),x,y);
 if(P.k!=='plot'){FM.place=null;fmPlaceChip()}else fmPlaceChip();fmSave();return'place'}
function fmMoveTap(x,y){const s=FM.s,k=fmK(x,y);if(FM.sel){if(k===FM.sel){FM.sel=null;fmMoveChip();return}if(s.t[k]){FM.sel=k;fmMoveChip();return}const o=s.t[FM.sel];if(!fmFree(x,y,fmSz(o),FM.sel)){fmToast('يحتاج 4 خانات فارغة متجاورة (2×2)');fmSnd('err');return}fmDel(FM.sel);fmSet(x,y,o);FM.sel=null;fmSnd('plant');fmSave();fmMoveChip();return}if(s.t[k]){FM.sel=k;fmMoveChip()}}
function fmAskExp(bx,by){const c=fmExpCost();fmModal(`<div class="fmlv"><div style="font-size:54px">🧱</div><h3>توسيع المزرعة</h3><p>أضف 4 خانات جديدة لمزرعتك مقابل <b>${c} ${FM_COIN}</b></p><button class="fmbtn" id="fmyes" ${FM.s.coins<c?'disabled':''}>${FM.s.coins<c?'العملات لا تكفي':'وسّع الآن'}</button><button class="fmbtn alt" id="fmok">لاحقاً</button></div>`);
 $('#fmyes').onclick=()=>{if(FM.s.coins<c)return;fmCoins(-c);FM.s.own[fmK(bx,by)]=1;FM.s.bought++;fmSnd('lvl');fmXP(10);fmSave();fmCloseModal();for(let i=0;i<2;i++)for(let j=0;j<2;j++)fmBurst(bx*2+i,by*2+j,'✨',3)}}

/* ---------- واجهة HTML ---------- */
function fmHud(){if(!FM)return;const s=fmHome(),h=$('#fmhud');if(!h)return;const need=FM_NEED(s.lv);
 const mx=s.lv>=FM_MAXLV,lb=h.querySelector('.fmlvc b');lb.textContent=s.lv;lb.classList.toggle('w3',s.lv>=100);h.style.setProperty('--p',mx?1:Math.min(1,s.xp/need));h.querySelector('#fmxp').textContent=mx?'المستوى الأقصى':`${s.xp}/${need}`;h.querySelector('#fmco').textContent=s.coins.toLocaleString('en');
 const rd=fmAsHome(()=>s.orders.filter(o=>o&&fmOrdOk(o)).length),b=$('#fmbo');if(b)b.dataset.n=rd||''}
/* أقرب عنصر داخل اللعبة فقط: الصفحة نفسها (body) تستخدم سمات data-* بنفس الأسماء */
const fmCl=(e,sel)=>{const r=e.target.closest(sel),f=$('#fm');return r&&f&&f.contains(r)?r:null};
function fmToast(t){const d=document.createElement('div');d.className='fmtoast';d.textContent=t;$('#fm').appendChild(d);setTimeout(()=>d.remove(),2300)}
function fmSheet(cls,title,html){let sh=$('#fmsh');const isNew=!sh||!sh.classList.contains(cls);if(!sh){sh=document.createElement('div');sh.id='fmsh';$('#fm').appendChild(sh)}
 sh.className=cls+(isNew?' in':'');sh.innerHTML=`<div class="fmshh"><b>${title}</b><button class="fmx" id="fmshx" aria-label="إغلاق">${fmSvg('x',20)}</button></div><div class="fmshb">${html}</div>`;$('#fmshx').onclick=fmCloseSheet;fmTip(null);fmSeedBar(null)}
function fmCloseSheet(){const sh=$('#fmsh');if(sh){sh.classList.add('out');setTimeout(()=>sh.remove(),200)}FM.facAt=null}
function fmModal(html,conf){let m=$('#fmmd');if(m)m.remove();m=document.createElement('div');m.id='fmmd';m.innerHTML=`<div class="fmmdc">${html}</div>`;$('#fm').appendChild(m);const ok=$('#fmok');if(ok)ok.onclick=fmCloseModal;m.onclick=e=>{if(e.target===m)fmCloseModal()}}
function fmCloseModal(){const m=$('#fmmd');if(m)m.remove()}
function fmTip(x,y){let t=$('#fmtip');if(x==null){if(t)t.remove();FM.tip=null;return}if(!t){t=document.createElement('div');t.id='fmtip';$('#fm').appendChild(t)}FM.tip=[x,y];fmTipDraw(true)}
function fmTipDraw(full){const t=$('#fmtip');if(!t||!FM.tip)return;const [x,y]=FM.tip,o=FM.s.t[fmK(x,y)];if(!o){fmTip(null);return}const st=fmTileState(o);
 const name=o.k==='plot'?FM_IT[o.c]?FM_IT[o.c].n:'أرض':o.k==='an'?FM_AN[o.a].n:o.k==='tr'?FM_TR[o.tr].n:o.k==='fac'?FM_FAC[o.f].n:FM_DC[o.d].n;
 if(full){t.innerHTML=`<b>${name}</b><span id="fmtl"></span>${o.k==='plot'&&o.c&&!o.w&&st.st==='grow'&&!FM.visit?'<button class="fmbtn" id="fmwt">'+fmSvg('drop',18)+' اسقِ (أسرع 25%)</button>':''}`;const w=$('#fmwt');if(w)w.onclick=()=>{fmWater(x,y);fmTipDraw(true)}}
 const l=$('#fmtl');if(l)l.textContent=st.left!=null?fmFmt(st.left):st.st==='ready'?'جاهز ✓':o.k==='dc'?'زينة جميلة ✨':'';
 const z=fmSz(o),p=fmTop(x+z/2-.5,y+z/2-.5),[sx,sy]=fmW2S(p.x,p.y-FM_TH*.4-(z-1)*40);t.style.transform=`translate(${Math.round(sx)}px,${Math.round(sy)}px) translate(-50%,-100%)`;if(st.st==='ready')fmTip(null)}
function fmSeedBar(x,y){let b=$('#fmseed');if(x==null){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='fmseed';$('#fm').appendChild(b)}
 const l=FM.s.lv;b.innerHTML=`<p>ماذا تزرع؟ <small>(بعد الاختيار اسحب إصبعك فوق الأراضي لتزرعها كلها)</small></p><div>${Object.entries(FM_CROP).map(([k,c])=>`<button data-c="${k}" ${c.lv>l?'disabled':''}>${fmThumb('crop:'+k,40)}<b>${c.lv>l?fmSvg('lock',13)+' '+c.lv:FM_IT[k].n}</b><small>${c.lv>l?'':FM_COIN+c.c+' · '+fmFmt(c.t)}</small></button>`).join('')}</div>`;
 b.onclick=e=>{const c=fmCl(e,'[data-c]');if(!c||c.disabled)return;FM.seed=c.dataset.c;b.remove();fmSeedChip();fmAct(x,y,'plant')}}
function fmChip(id,html,onx){let c=$('#'+id);if(!html){if(c)c.remove();return}if(!c){c=document.createElement('div');c.id=id;c.className='fmchip';$('#fm').appendChild(c)}c.innerHTML=html+'<button class="fmx" aria-label="إنهاء">'+fmSvg('x',18)+'</button>';c.querySelector('.fmx').onclick=onx}
function fmSeedChip(){fmChip('fmsc',FM.seed?`${fmIcoH(FM.seed,24)} زراعة ${FM_IT[FM.seed].n}: اسحب على الأراضي`:'',()=>{FM.seed=null;fmSeedChip()})}
function fmPlaceChip(){const P=FM.place;fmChip('fmpc',P?`${fmSvg('pin',18)} ضع ${P.k==='plot'?'الأرض الزراعية':(P.k==='an'?FM_AN:P.k==='tr'?FM_TR:P.k==='fac'?FM_FAC:FM_DC)[P.v].n} في خانة فارغة`:'',()=>{FM.place=null;fmPlaceChip()})}
function fmMoveChip(){const mb=$('#fmbm');if(mb)mb.setAttribute('aria-pressed',FM.move?'true':'false');fmChip('fmmc',FM.move?(FM.sel?'اضغط خانة فارغة لنقله إليها <button class="fmbtn alt sm" id="fmdel">'+fmSvg('trash',16)+' إزالة</button>':fmSvg('hand',18)+' اختر شيئاً لتحريكه'):'',()=>{FM.move=false;FM.sel=null;fmMoveChip()});const d=$('#fmdel');if(d)d.onclick=()=>{const o=FM.s.t[FM.sel];if(!o)return;
 const nm=o.k==='plot'?'الأرض':o.k==='an'?FM_AN[o.a].n:o.k==='tr'?FM_TR[o.tr].n:o.k==='fac'?FM_FAC[o.f].n:FM_DC[o.d].n;fmModal(`<div class="fmlv"><h3>إزالة ${nm}؟</h3><p>لن تسترد ثمنه.</p><button class="fmbtn" id="fmyes">أزِل</button><button class="fmbtn alt" id="fmok">إلغاء</button></div>`);$('#fmyes').onclick=()=>{fmDel(FM.sel);FM.sel=null;fmSave();fmCloseModal();fmMoveChip()}}}


/* ---------- المؤثرات ---------- */
function fmFloat(x,y,txt,ico){FM.fx.push({k:'txt',x,y,txt,ico,t0:performance.now()})}
function fmBurst(x,y,e,n=8){for(let i=0;i<n;i++)FM.fx.push({k:'p',x,y,e,t0:performance.now(),a:Math.random()*Math.PI*2,v:.6+Math.random()*.9,s:.25+Math.random()*.2})}
function fmCoinRain(){for(let i=0;i<14;i++)setTimeout(()=>{const c=document.createElement('i');c.className='fmcoin';c.style.left=(20+Math.random()*60)+'%';$('#fm')&&$('#fm').appendChild(c);setTimeout(()=>c.remove(),1100)},i*45)}
function fmConfetti(){for(let i=0;i<40;i++){const c=document.createElement('i');c.className='fmconf';c.style.left=Math.random()*100+'%';c.style.background=['#ffd23f','#ff5d8f','#4cc9f0','#7ae582','#ff8c42'][i%5];c.style.animationDelay=Math.random()*.4+'s';$('#fm').appendChild(c);setTimeout(()=>c.remove(),2200)}}

/* ---------- الرسم ---------- */
function fmDia(c,x,y,ins,fill,stroke){const w=FM_TW/2*(1-ins),h=FM_TH/2*(1-ins),cy=y+FM_TH/2;c.beginPath();c.moveTo(x,cy-h);c.lineTo(x+w,cy);c.lineTo(x,cy+h);c.lineTo(x-w,cy);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.stroke()}}
/* ---------- الرسم الواقعي: خامات، نباتات وأشجار ومبانٍ مرسومة بالكود ---------- */
const fmRng=s=>()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296;
const fmCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const FM_TX={};
function fmDiaPath(x,cx,cy,w,h){x.beginPath();x.moveTo(cx,cy-h);x.lineTo(cx+w,cy);x.lineTo(cx,cy+h);x.lineTo(cx-w,cy);x.closePath()}
/* خامة العشب/الأرض البرية/التربة: تُرسم مرة واحدة لكل نوع */
function fmTex(kind,v){const key=kind+v;if(FM_TX[key])return FM_TX[key];const S=2,W=FM_TW,H=FM_TH,c=fmCv((W+4)*S,(H+4)*S),x=c.getContext('2d'),R=fmRng(97+v*131+kind.length*7);
 x.scale(S,S);x.translate(W/2+2,H/2+2);fmDiaPath(x,0,0,W/2+1.2,H/2+.6);x.clip();
 const P={grass:['#6cb23e','#5a9d33',['#80c64f','#4e8c2b','#8fd35d','#5fa437','#477f27']],wild:['#8fca5c','#82bf52',['#9ad466','#79b84a','#a6da72','#86c457','#6fae43']],
  soil:['#5a3519','#452812',['#673f20','#3a2210','#4f2f17','#76492a']],wet:['#3f2511','#321c0c',['#4a2c15','#28170a','#3a2210','#55331b']],hay:['#e4c67a','#cfae5e',['#f0d690','#c09a48','#d9b968','#b38a3a']]}[kind];
 const g=x.createLinearGradient(0,-H/2,0,H/2);g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);x.fillStyle=g;x.fillRect(-W/2-2,-H/2-2,W+4,H+4);
 if(kind==='soil'||kind==='wet'){for(let i=0;i<520;i++){x.fillStyle=P[2][R()*4|0];x.globalAlpha=.55;x.beginPath();x.arc((R()-.5)*W,(R()-.5)*H,.4+R()*1.1,0,7);x.fill()}x.globalAlpha=1;
  // أخاديد موازية لأحد محوري الخانة
  for(let f=.16;f<.95;f+=.17){const a=[-W/2*(1-f)+0,-H/2*(1-f)-H/2*f+H/2*f],L=[-W/2+W/2*f,-H/2*f+H/2*f];const sx=-W/2*f,sy=-H/2+H/2*f,ex=W/2-W/2*f,ey=H/2*f;
   x.strokeStyle=kind==='wet'?'rgba(25,12,4,.55)':'rgba(55,30,12,.55)';x.lineWidth=3.2;x.beginPath();x.moveTo(sx,sy);x.lineTo(ex,ey);x.stroke();
   x.strokeStyle=kind==='wet'?'rgba(140,100,70,.35)':'rgba(196,150,100,.5)';x.lineWidth=1.3;x.beginPath();x.moveTo(sx,sy-2.2);x.lineTo(ex,ey-2.2);x.stroke()}
  if(kind==='wet'){x.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<14;i++){x.beginPath();x.ellipse((R()-.5)*W*.7,(R()-.5)*H*.7,2+R()*5,1+R()*2,0,0,7);x.fill()}}}
 else{for(let i=0;i<420;i++){x.fillStyle=P[2][R()*P[2].length|0];x.globalAlpha=.45;x.beginPath();x.arc((R()-.5)*W,(R()-.5)*H,.4+R()*1.3,0,7);x.fill()}x.globalAlpha=1;
  const n=kind==='grass'?120:kind==='hay'?90:110;for(let i=0;i<n;i++){const px=(R()-.5)*W*.95,py=(R()-.5)*H*.95,h=2+R()*(kind==='grass'?5:3);x.strokeStyle=P[2][R()*P[2].length|0];x.lineWidth=kind==='hay'?1.2:.9;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+(R()-.5)*3,py-h*.6,px+(R()-.5)*(kind==='hay'?8:3),py-h);x.stroke()}
  if(kind==='grass'&&v%3===0)for(let i=0;i<3;i++){const px=(R()-.5)*W*.6,py=(R()-.5)*H*.5;x.fillStyle=['#fff','#ffe36e','#f7a8c8'][i];for(let k=0;k<5;k++){x.beginPath();x.arc(px+Math.cos(k*1.26)*1.4,py+Math.sin(k*1.26)*.8,.9,0,7);x.fill()}}
  if(kind==='wild')for(let i=0;i<4;i++){const px=(R()-.5)*W*.7,py=(R()-.5)*H*.6;x.fillStyle=['#fff6c8','#ffe36e','#f7b8d8','#ffffff'][i];for(let k=0;k<5;k++){x.beginPath();x.arc(px+Math.cos(k*1.26)*1.3,py+Math.sin(k*1.26)*.7,.8,0,7);x.fill()}}}
 return FM_TX[key]=c}
const fmTexDraw=(c,t,x,y,ins)=>{const s=1-(ins||0);c.drawImage(t,x-(FM_TW/2+2)*s,y+FM_TH/2-(FM_TH/2+2)*s,(FM_TW+4)*s,(FM_TH+4)*s)};

function fmBall(x,cx,cy,r,c1,c2){const g=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
/* ---------- المحاصيل: نبتات مستقلة في صفوف (القمح والذرة كرتونيان) ---------- */
function fmKLeafP(len,wid,ty){const p=new Path2D();p.moveTo(0,0);p.bezierCurveTo(len*.25,-wid*1.3,len*.75,ty-wid*1.1,len,ty);p.bezierCurveTo(len*.75,ty+wid*1.1,len*.25,wid*1.3,0,0);p.closePath();return p}
function fmKLeaf(x,ang,len,wid,col,o){o=o||{};const ty=(o.droop||0)*len,p=fmKLeafP(len,wid,ty),dk=fmShade(col,-.3),ln=fmShade(col,-.62);x.save();x.rotate(ang);x.fillStyle=col;x.fill(p);
 x.save();x.clip(p);x.fillStyle=dk;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(len*.5,ty*.25,len,ty);x.lineTo(len,ty+wid*3);x.lineTo(0,wid*3);x.fill();x.restore();
 x.strokeStyle=ln;x.lineWidth=o.lw||.75;x.lineJoin='round';x.stroke(p);if(o.rib!==false){x.strokeStyle=dk;x.lineWidth=.45;x.beginPath();x.moveTo(len*.12,0);x.quadraticCurveTo(len*.5,ty*.25,len*.82,ty*.67);x.stroke()}x.restore()}
function fmKBall(x,cx,cy,rx,ry,col,o){o=o||{};const dk=fmShade(col,-.3),ln=fmShade(col,-.62),p=new Path2D();p.ellipse(cx,cy,rx,ry,0,0,7);x.fillStyle=dk;x.fill(p);
 x.save();x.clip(p);x.fillStyle=col;x.beginPath();x.ellipse(cx-rx*.16,cy-ry*.18,rx*.9,ry*.86,0,0,7);x.fill();x.restore();
 if(o.hl!==false){x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(cx-rx*.42,cy-ry*.45,rx*.24,ry*.16,-.6,0,7);x.fill()}x.strokeStyle=ln;x.lineWidth=o.lw||.75;x.stroke(p)}
function fmKStem(x,ax,ay,bx,by,w,col){x.lineCap='round';x.strokeStyle=fmShade(col,-.6);x.lineWidth=w+1.2;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();x.strokeStyle=col;x.lineWidth=w;x.stroke()}
function fmKShadow(x,r){x.fillStyle='rgba(30,14,4,.32)';x.beginPath();x.ellipse(1,.6,r,r*.45,0,0,7);x.fill()}
const FMK_G='#5cc23a',FMK_G2='#4aae30';
function fmKWheat(x,b,R){fmKShadow(x,6);if(b===0){for(const a of [-.5,0,.5])fmKLeaf(x,-Math.PI/2+a,5,1.3,FMK_G);return}
 const dry=b===4,lc=dry?'#f6cc4a':b===3?'#b6cf4a':FMK_G;for(let i=0;i<5;i++)fmKLeaf(x,-Math.PI/2+(i-2)*.38,b===1?11:8,1.5,b===1?FMK_G:dry?'#e0b84a':'#64b83c',{droop:.25*Math.sign(i-2)});
 if(b===1)return;for(let i=0;i<7;i++){const a=(i-3)*.13,h=19+(i%2)*3,tx=Math.sin(a)*h,ty=-Math.cos(a)*h;fmKStem(x,0,0,tx,ty,.9,dry?'#e8c45a':'#7cc04e');
  x.save();x.translate(tx,ty);x.rotate(a+(dry?(i<3?-.3:.3):0));const p=new Path2D();p.ellipse(0,-3.6,1.9,4.4,0,0,7);x.fillStyle=lc;x.fill(p);x.strokeStyle=fmShade(lc,-.55);x.lineWidth=.7;x.stroke(p);
  x.strokeStyle=fmShade(lc,-.3);x.lineWidth=.45;for(let k=0;k<4;k++){x.beginPath();x.moveTo(-1.5,-1.2-k*1.8);x.lineTo(0,-.4-k*1.8);x.lineTo(1.5,-1.2-k*1.8);x.stroke()}
  if(b>=3){x.strokeStyle=fmShade(lc,-.4);x.lineWidth=.4;for(const d of [-1,0,1]){x.beginPath();x.moveTo(d*.8,-7.6);x.lineTo(d*2.2,-11);x.stroke()}}
  if(b===2){x.fillStyle='#fff7c0';for(const [px,py] of [[-2,-2],[2,-4],[-2,-6]]){x.beginPath();x.arc(px,py,.6,0,7);x.fill()}}x.restore()}}
function fmKCorn(x,b,R){fmKShadow(x,7);if(b===0){fmKLeaf(x,-Math.PI/2-.5,6,1.6,FMK_G);fmKLeaf(x,-Math.PI/2+.5,6,1.6,FMK_G2);return}
 const H=[0,16,32,38,38][b],dry=b===4;fmKStem(x,0,0,0,-H,2.2,dry?'#a9c05a':'#6dbb44');
 const nl=b===1?3:5;for(let i=0;i<nl;i++){const y=-H*(.15+i*.8/nl),sd=i%2?1:-1;x.save();x.translate(0,y);fmKLeaf(x,sd>0?-.55:Math.PI+.55,b===1?9:13-i,2.3,dry&&i<2?'#d8c065':i%2?FMK_G:FMK_G2,{droop:.42*-1*-1});x.restore()}
 if(b<2)return;x.strokeStyle='#8a6a2a';x.lineWidth=1.6;const tz=[[-3,-5],[-1.5,-6.5],[0,-7],[1.5,-6.5],[3,-5]];for(const [dx,dy] of tz){x.beginPath();x.moveTo(0,-H);x.lineTo(dx,-H+dy);x.stroke()}x.strokeStyle='#f0d77a';x.lineWidth=.8;for(const [dx,dy] of tz){x.beginPath();x.moveTo(0,-H);x.lineTo(dx,-H+dy);x.stroke()}
 x.save();x.translate(2,-H*.5);x.rotate(.4);
 if(dry){fmKLeaf(x,-Math.PI/2-.55,8,2,'#c9d07a',{rib:false});fmKLeaf(x,-Math.PI/2+.55,8,2,'#b5c060',{rib:false});const p=new Path2D();p.ellipse(0,-5,2.8,6,0,0,7);x.fillStyle='#ffd23f';x.fill(p);x.save();x.clip(p);x.fillStyle='#f0a91e';x.fillRect(.8,-12,3,13);x.fillStyle='rgba(200,120,10,.55)';for(let r=0;r<8;r++)for(let c=-1;c<=1;c++){x.beginPath();x.ellipse(c*1.5+(r%2)*.4,-10+r*1.45,.55,.45,0,0,7);x.fill()}x.restore();x.strokeStyle='#9a5c08';x.lineWidth=.75;x.stroke(p);x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(-1.2,-8,.5,1.6,0,0,7);x.fill()}
 else{fmKBall(x,0,-4,2.5,5.2,b===2?'#8fd65a':'#6dbb44');x.strokeStyle=b===2?'#f6eaa0':'#b0602a';x.lineWidth=.6;for(const d of [-1,0,1]){x.beginPath();x.moveTo(0,-9);x.quadraticCurveTo(d*1.6,-11.5,d*2.6,-11);x.stroke()}}
 x.restore()}
function fmLf(x,ang,len,wid,c1,c2,o){o=o||{};const dr=o.droop||0,ser=o.ser||0,ty=dr*len;x.save();x.rotate(ang);
 const g=x.createLinearGradient(0,-wid,0,wid);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.moveTo(0,0);
 if(ser){for(let i=1;i<=ser;i++){const f=i/(ser+1);x.lineTo(len*f,ty*f*f-wid*Math.sin(Math.PI*Math.pow(f,.8))*(i%2?1.12:.82))}x.lineTo(len,ty);for(let i=ser;i>=1;i--){const f=i/(ser+1);x.lineTo(len*f,ty*f*f+wid*Math.sin(Math.PI*Math.pow(f,.8))*(i%2?1.12:.82))}}
 else{x.bezierCurveTo(len*.3,-wid*1.25,len*.75,ty-wid*.9,len,ty);x.bezierCurveTo(len*.75,ty+wid*.9,len*.3,wid*1.25,0,0)}
 x.closePath();x.fill();x.strokeStyle=o.ol||'rgba(20,50,10,.55)';x.lineWidth=.32;x.lineJoin='round';x.stroke();if(o.rib!==false){x.strokeStyle=o.rib||'rgba(225,245,195,.5)';x.lineWidth=o.rw||.4;x.beginPath();x.moveTo(.4,0);x.quadraticCurveTo(len*.5,ty*.25,len*.9,ty*.81);x.stroke()}x.restore()}
function fmBlade(x,bx,by,dx,h,w,c1,c2,droop){const tx=bx+dx,ty=by-h+(droop||0),cx=bx+dx*.25,cy=by-h*1.05;const g=x.createLinearGradient(0,by,0,by-h);g.addColorStop(0,c2);g.addColorStop(1,c1);x.fillStyle=g;
 x.beginPath();x.moveTo(bx-w,by);x.quadraticCurveTo(cx-w*.5,cy,tx,ty);x.quadraticCurveTo(cx+w*.5,cy,bx+w,by);x.closePath();x.fill();x.strokeStyle='rgba(30,45,10,.4)';x.lineWidth=.25;x.stroke()}
function fmFr(x,cx,cy,rx,ry,c1,c2,c3,nh){const g=x.createRadialGradient(cx-rx*.35,cy-ry*.4,Math.min(rx,ry)*.1,cx,cy,Math.max(rx,ry)*1.05);g.addColorStop(0,c1);g.addColorStop(.55,c2);g.addColorStop(1,c3);x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();x.strokeStyle='rgba(40,15,5,.6)';x.lineWidth=.4;x.stroke();
 if(!nh){x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(cx-rx*.38,cy-ry*.42,rx*.22,ry*.14,-.6,0,7);x.fill()}}
function fmCalyx(x,cx,cy,r,col){x.strokeStyle=col||'#3f7a26';x.lineWidth=.7;x.lineCap='round';for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3;x.beginPath();x.moveTo(cx,cy);x.quadraticCurveTo(cx+Math.cos(a)*r*.6,cy+Math.sin(a)*r*.3-.6,cx+Math.cos(a)*r,cy+Math.sin(a)*r*.5)}x.stroke();x.fillStyle=col||'#3f7a26';x.fillRect(cx-.35,cy-1.8,.7,1.8)}
function fmCShadow(x,r){const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(25,12,4,.42)');g.addColorStop(1,'rgba(25,12,4,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,.5,r,r*.48,0,0,7);x.fill()}
function fmMound(x,r){x.fillStyle='#4a2b14';x.beginPath();x.ellipse(0,.3,r,r*.42,0,0,7);x.fill();x.fillStyle='rgba(160,110,70,.45)';x.beginPath();x.ellipse(-r*.25,-.2,r*.5,r*.18,0,0,7);x.fill()}
function fmTomato(x,b,R){const H=[6,16,26,30,30][b];fmCShadow(x,8);
 if(b>=1){const g=x.createLinearGradient(-.9,0,.9,0);g.addColorStop(0,'#8b6440');g.addColorStop(1,'#c9a06a');x.fillStyle=g;x.fillRect(2,-H-3,1.5,H+3);x.fillStyle='#6b4a2b';x.fillRect(2,-H-3,1.5,.8);
  x.strokeStyle='#efe3c0';x.lineWidth=.5;for(const f of [.35,.7]){x.beginPath();x.ellipse(1.6,-H*f,1.6,.6,0,0,7);x.stroke()}}
 // الساق المتعرّج
 x.strokeStyle='#4f8a30';x.lineWidth=1;x.beginPath();x.moveTo(0,0);for(let i=1;i<=5;i++)x.lineTo((i%2?.8:-.4),-H*i/5);x.stroke();
 // أوراق مركّبة مسننة
 const nl=b===0?2:8;for(let i=0;i<nl;i++){const y=-H*(.12+i*(.82/nl)),sd=i%2?1:-1,a=sd>0?-.25:Math.PI+.25,L=b===0?3.5:6+R()*2.2;
  x.save();x.translate(sd*.3,y);x.rotate(a);x.strokeStyle='#4f8a30';x.lineWidth=.4;x.beginPath();x.moveTo(0,0);x.lineTo(L*1.6,1.5);x.stroke();
  for(const [t,aa,sc] of [[.45,-.9,.7],[.45,.9,.7],[.85,-.7,.8],[.85,.7,.8],[1.1,.1,1]]){x.save();x.translate(L*1.6*t,1.5*t);fmLf(x,aa,L*.75*sc,L*.28*sc,i%3?'#62b83e':'#74c84a','#2f6a22',{ser:4,droop:.15,rib:'rgba(200,235,170,.4)'});x.restore()}x.restore()}
 if(b===2)for(let i=0;i<3;i++){const cx=(R()-.5)*8,cy=-H*(.35+R()*.45);for(let p=0;p<5;p++){const a=p/5*Math.PI*2;x.fillStyle='#ffd83a';x.beginPath();x.ellipse(cx+Math.cos(a)*1,cy+Math.sin(a)*1,.9,.45,a,0,7);x.fill()}x.fillStyle='#c79a10';x.beginPath();x.arc(cx,cy,.45,0,7);x.fill()}
 if(b>=3){const C=b===4?['#ff9a82','#e0301e','#8f1409']:['#d6ef9a','#8cc455','#4f8a2c'],C2=['#ffd08a','#f08a2a','#a8500e'];
  for(const [cx,cy] of [[-3.8,-H*.42],[4,-H*.55],[-2.8,-H*.74],[.8,-H*.28],[4.2,-H*.82]]){const cc=b===4&&R()<.2?C2:C,r=2.9+R()*.8;fmFr(x,cx,cy,r*1.08,r,cc[0],cc[1],cc[2]);fmCalyx(x,cx,cy-r*.85,1.8)}}}
function fmCarrot(x,b,R){const H=[5,10,14,16,16][b];fmMound(x,4.5);fmCShadow(x,6);
 if(b===4){// كتف الجزرة البرتقالي فوق التربة
  x.save();x.scale(1.35,1.35);  const g=x.createLinearGradient(-2.6,0,2.6,0);g.addColorStop(0,'#ffb35a');g.addColorStop(.6,'#f07f1c');g.addColorStop(1,'#b8520c');x.fillStyle=g;x.beginPath();x.moveTo(-2.6,1.2);x.lineTo(-2.4,-1.8);x.quadraticCurveTo(0,-3.2,2.4,-1.8);x.lineTo(2.6,1.2);x.quadraticCurveTo(0,2.2,-2.6,1.2);x.fill();
  x.strokeStyle='rgba(140,60,10,.55)';x.lineWidth=.3;for(const yy of [-.6,.5]){x.beginPath();x.moveTo(-2.4,yy);x.quadraticCurveTo(0,yy+.6,2.4,yy);x.stroke()}x.fillStyle='#5f8f2a';x.beginPath();x.ellipse(0,-2.1,1.4,.6,0,0,7);x.fill();x.restore()}
 // سعف ريشي
 const n=b===0?3:8;for(let i=0;i<n;i++){const a=-Math.PI/2+(i-(n-1)/2)*.24+(R()-.5)*.1,L=H*(.75+R()*.35),ex=Math.cos(a)*L,ey=-2+Math.sin(a)*L+(Math.abs(a+Math.PI/2))*3,cx=Math.cos(a)*L*.45,cy=-2+Math.sin(a)*L*.6;
  x.strokeStyle='#5a9a34';x.lineWidth=.45;x.beginPath();x.moveTo(0,-2);x.quadraticCurveTo(cx,cy,ex,ey);x.stroke();
  for(let j=3;j<=8;j++){const f=j/9,px=(1-f)*(1-f)*0+2*(1-f)*f*cx+f*f*ex,py=(1-f)*(1-f)*-2+2*(1-f)*f*cy+f*f*ey,sz=(1.9-f*.9);
   for(const s of [-1,1]){x.strokeStyle=j%2?'#6fbf45':'#4f9a30';x.lineWidth=.35;for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(px,py);x.lineTo(px+s*sz*Math.cos(a+1.2+k*.35)*-1,py-sz*.7+k*.3);x.stroke()}}}}}
function fmStraw(x,b,R){fmCShadow(x,8);
 if(b>=1){x.lineWidth=.35;for(let i=0;i<26;i++){const a=R()*Math.PI*2,r=3+R()*6,px=Math.cos(a)*r,py=Math.sin(a)*r*.45,an=R()*Math.PI;x.strokeStyle=['#e8cf86','#d2b061','#f1dea0'][i%3];x.beginPath();x.moveTo(px-Math.cos(an)*1.6,py-Math.sin(an)*.7);x.lineTo(px+Math.cos(an)*1.6,py+Math.sin(an)*.7);x.stroke()}}
 const n=b===0?2:6,L=[3,5,6.5,7,7][b];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+R()*.4,ex=Math.cos(a)*L*.55,ey=-L*.55+Math.sin(a)*L*.22;
  x.strokeStyle='#4f8a30';x.lineWidth=.45;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(ex*.3,-L*.7,ex,ey);x.stroke();
  x.save();x.translate(ex,ey);const s=b===0?.6:1;for(const aa of [-.7,0,.7]){fmLf(x,-Math.PI/2+Math.cos(a)*.9+aa,2.6*s,1.35*s,i%2?'#5fae42':'#6dbd4c','#2c6a24',{ser:5,rib:'rgba(20,60,15,.45)',droop:.1})}x.restore()}
 if(b===2)for(let i=0;i<3;i++){const a=R()*Math.PI*2,cx=Math.cos(a)*5,cy=-3+Math.sin(a)*2;x.fillStyle='#fff';for(let p=0;p<5;p++){x.beginPath();x.arc(cx+Math.cos(p*1.257)*.9,cy+Math.sin(p*1.257)*.55,.65,0,7);x.fill()}x.fillStyle='#f2c230';x.beginPath();x.arc(cx,cy,.45,0,7);x.fill()}
 if(b>=3)for(let i=0;i<4;i++){const a=.3+i*1.55+R()*.4,cx=Math.cos(a)*6.2,cy=Math.sin(a)*2.6+.5,rd=b===4;
  x.save();x.translate(cx,cy);const g=x.createRadialGradient(-.6,-.8,.2,0,0,2.4);g.addColorStop(0,rd?'#ff8a8a':'#f4f7d8');g.addColorStop(.6,rd?'#e3283a':'#cfe3a0');g.addColorStop(1,rd?'#8a0d1c':'#93b56a');x.fillStyle=g;
  x.beginPath();x.moveTo(-1.8,-1.2);x.quadraticCurveTo(0,-2.2,1.8,-1.2);x.quadraticCurveTo(1.6,1.6,0,2.8);x.quadraticCurveTo(-1.6,1.6,-1.8,-1.2);x.fill();
  x.fillStyle=rd?'#ffe08a':'#e6efc2';for(const [sx,sy] of [[-.9,-.4],[.2,-.6],[1,0],[-.4,.6],[.6,1],[0,1.8],[-1.1,.6]])x.fillRect(sx-.15,sy-.15,.3,.3);
  x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-.8,-.6,.4,.25,-.5,0,7);x.fill();fmCalyx(x,0,-1.5,1.6,'#3f8a2c');x.restore()}}
function fmClover(x,b,R){fmCShadow(x,8);const tre=(cx,cy,s,c1,c2)=>{x.strokeStyle='#4f8a30';x.lineWidth=.35;x.beginPath();x.moveTo(cx,cy+3*s);x.lineTo(cx,cy);x.stroke();
  for(const a of [-Math.PI/2,Math.PI/6,Math.PI*5/6]){const lx=cx+Math.cos(a)*1.45*s,ly=cy+Math.sin(a)*.95*s,g=x.createRadialGradient(lx-.5*s,ly-.5*s,.1,lx,ly,1.7*s);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.ellipse(lx,ly,1.5*s,1.1*s,a,0,7);x.fill();x.strokeStyle='rgba(20,50,10,.5)';x.lineWidth=.25;x.stroke();
   x.strokeStyle='rgba(235,255,220,.7)';x.lineWidth=.3;x.beginPath();x.moveTo(lx-Math.cos(a+1.2)*.7*s,ly-Math.sin(a+1.2)*.45*s);x.lineTo(lx+Math.cos(a)*.35*s,ly+Math.sin(a)*.25*s);x.lineTo(lx-Math.cos(a-1.2)*.7*s,ly-Math.sin(a-1.2)*.45*s);x.stroke()}};
 const n=[3,8,12,13,14][b],s=[.6,.9,1.05,1.05,1.1][b];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+R(),r=i?2.5+R()*3.6:0;tre(Math.cos(a)*r,-2-Math.sin(a)*r*.45-(b>1?2.5:0)*R(),s,i%2?'#8fdc5e':'#7ccf4e',i%2?'#3f8a2a':'#2f7a22')}
 if(b>=2){const m=b===2?3:b===3?4:7;for(let i=0;i<m;i++){const a=i/m*Math.PI*2+.5,cx=Math.cos(a)*(i?4.2:0),cy=-6.5-Math.sin(a)*1.6-R()*2;x.strokeStyle='#4f8a30';x.lineWidth=.4;x.beginPath();x.moveTo(cx,cy+5);x.lineTo(cx,cy);x.stroke();
  const pk=b===4?(i%3?['#ffd2ec','#f070b4','#a8336f']:['#ffffff','#f4e6f0','#b8a0b0']):b===3?(i%2?['#fff0f8','#f4b8d8','#b0708f']:['#ffffff','#eef2e0','#a8b090']):['#f4fae8','#d8ecc0','#90a870'];fmFr(x,cx,cy,1.9,2.1,pk[0],pk[1],pk[2]);
  for(let k=0;k<14;k++){const aa=k*2.4,rr=.35+(k/14)*1.35;x.fillStyle=k%3?pk[0]:pk[1];x.beginPath();x.ellipse(cx+Math.cos(aa)*rr,cy+Math.sin(aa)*rr*1.05-.2,.42,.62,aa,0,7);x.fill()}x.fillStyle='rgba(60,110,40,.8)';x.beginPath();x.ellipse(cx,cy+2,1.4,.45,0,0,Math.PI);x.fill()}}}
function fmCropTile(x,k,b,seed){const C=FM_C2[k],[fn,rows,cols,sc,sp]=C,P=[];
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const u=cols>1?-sp+c*2*sp/(cols-1):0,v=rows>1?-sp+r*2*sp/(rows-1):0;P.push([u-v,(u+v)/2,r*cols+c])}
 P.sort((a,b)=>a[1]-b[1]);for(const [px,py,i] of P){const R=fmRng(seed*131+i*7919+b*17),s=sc*(.88+R()*.24);x.save();x.translate(px+(R()-.5)*1.6,py+(R()-.5)*.8);x.scale(R()<.5?-s:s,s);fn(x,b,R);x.restore()}}
/* ---------- بقية المحاصيل بنفس الأسلوب (b: 0 بذرة، 1 نمو، 2 إزهار، 3 ثمر أخضر، 4 ناضج) ---------- */
function fmSeed(x,R,c1,c2){fmCShadow(x,4);x.strokeStyle='#4f8a30';x.lineWidth=.5;x.beginPath();x.moveTo(0,0);x.lineTo(0,-3);x.stroke();x.save();x.translate(0,-3);fmLf(x,-Math.PI/2-.8,4,1.7,c1||'#78cc4c',c2||'#2f6a22',{rib:false});fmLf(x,-Math.PI/2+.8,4,1.7,c1||'#78cc4c',c2||'#2f6a22',{rib:false});x.restore()}
function fmBack(n){return [...Array(n).keys()].sort((i,j)=>Math.sin(i/n*Math.PI*2)-Math.sin(j/n*Math.PI*2))}
function fmFlw(x,cx,cy,n,r,col,mid){for(let p=0;p<n;p++){const a=p/n*Math.PI*2;x.fillStyle=col;x.beginPath();x.ellipse(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.75,r*.85,r*.5,a,0,7);x.fill()}x.fillStyle=mid||'#e8c22a';x.beginPath();x.arc(cx,cy,r*.45,0,7);x.fill()}
function fmLobed(x,cx,cy,s,a,c1,c2){x.save();x.translate(cx,cy);for(const d of [-.75,.75,0])fmLf(x,a+d,4.2*s*(d?.8:1),1.6*s,c1,c2,{ser:5,droop:.1});x.restore()}
function fmCompound(x,a,L,c1,c2){x.save();x.rotate(a);x.strokeStyle='#4f8a30';x.lineWidth=.4;x.beginPath();x.moveTo(0,0);x.lineTo(L,0);x.stroke();for(const [t,aa,sc] of [[.4,-1,.6],[.4,1,.6],[.75,-.8,.7],[.75,.8,.7],[1,0,.85]]){x.save();x.translate(L*t,0);fmLf(x,aa,L*.5*sc,L*.22*sc,c1,c2,{rib:'rgba(220,240,190,.45)'});x.restore()}x.restore()}
function fmPod(x,cx,cy,len,w,ang,C){x.save();x.translate(cx,cy);x.rotate(ang);const g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,C[0]);g.addColorStop(.5,C[1]);g.addColorStop(1,C[2]);x.fillStyle=g;x.beginPath();x.moveTo(-w,0);x.bezierCurveTo(-w*1.1,len*.5,-w*.3,len*.9,w*.1,len);x.bezierCurveTo(w*.5,len*.8,w*1.1,len*.5,w,0);x.quadraticCurveTo(0,-w*.5,-w,0);x.fill();x.strokeStyle='rgba(50,10,5,.55)';x.lineWidth=.35;x.stroke();
 x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-w*.45,len*.3,w*.18,len*.22,0,0,7);x.fill();x.fillStyle='#3f7a26';x.beginPath();x.ellipse(0,-.2,w*.9,w*.4,0,0,7);x.fill();x.fillRect(-.3,-2,.6,2);x.restore()}
/* ورقة عريضة تتجه للخارج في المنظور المائل */
function fmOut(x,a,lift,L,W,c1,c2,o){const ang=Math.atan2(Math.sin(a)*.5-lift,Math.cos(a));fmLf(x,ang,L,W,c1,c2,o)}

function fmMint(x,b,R){if(!b)return fmSeed(x,R,'#6fd65e','#2a7a2a');fmCShadow(x,7);const H=[0,9,13,15,16][b],n=b===1?3:5;
 for(let i=0;i<n;i++){const d=i-(n-1)/2,bx=d*2.2,h=H*(.8+R()*.3),tx=bx+d*1.2;x.strokeStyle='#4f8a30';x.lineWidth=.6;x.beginPath();x.moveTo(bx*.4,0);x.lineTo(tx,-h);x.stroke();
  for(let j=0;j<4;j++){const f=.3+j*.22,px=bx*.4+(tx-bx*.4)*f,py=-h*f,L=3.8-j*.5;x.save();x.translate(px,py);fmLf(x,-.35,L,L*.5,'#6fd65e','#2a7a2a',{ser:4,rib:'rgba(20,80,20,.5)'});fmLf(x,Math.PI+.35,L,L*.5,'#62c852','#2a7a2a',{ser:4,rib:'rgba(20,80,20,.5)'});x.restore()}
  x.save();x.translate(tx,-h);fmLf(x,-Math.PI/2-.35,2.6,1.3,'#7ee06a','#2f8a2f',{ser:3});fmLf(x,-Math.PI/2+.35,2.6,1.3,'#7ee06a','#2f8a2f',{ser:3});
  if(b>=2&&i%2===0)for(let k=0;k<5;k++){x.fillStyle=k%2?'#dcbaf4':'#b78ae0';x.beginPath();x.ellipse(k%2?.5:-.5,-2-k,.75,.6,0,0,7);x.fill()}x.restore()}}

function fmPepper(x,b,R){if(!b)return fmSeed(x,R);fmCShadow(x,8);const H=[0,10,16,18,18][b];x.strokeStyle='#4f8a30';x.lineWidth=.9;x.beginPath();x.moveTo(0,0);x.lineTo(0,-H*.45);x.lineTo(-3,-H*.8);x.moveTo(0,-H*.45);x.lineTo(3,-H*.85);x.stroke();
 const n=b===1?6:12;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+R()*.3,r=(.4+R()*.6)*H*.32;x.save();x.translate(Math.cos(a)*r,-H*.62+Math.sin(a)*r*.7);fmLf(x,(Math.cos(a)>0?-.4:Math.PI+.4)+(R()-.5)*.6,4.5+R()*1.5,1.7,'#66c048','#245c1c',{droop:.2});x.restore()}
 if(b===2)for(let i=0;i<4;i++)fmFlw(x,(R()-.5)*9,-H*(.4+R()*.4),5,.75,'#ffffff','#e8d34a');
 if(b>=3)[[-4,-H*.5,.25],[3.5,-H*.55,-.2],[0,-H*.35,.05],[-1.5,-H*.75,.3]].forEach(([cx,cy,a],i)=>fmPod(x,cx,cy,6.5,1.6,a,b===4?(i===2?['#ffb04a','#f07a12','#a8450a']:['#ff6a4a','#d81e14','#8a0e08']):['#b8e486','#5fae38','#2f6a1c']))}

function fmMelon(x,b,R,pk){if(!b)return fmSeed(x,R);fmCShadow(x,10);const n=b===1?4:7;
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2+R()*.4,r=4+R()*5,cx=Math.cos(a)*r,cy=-1+Math.sin(a)*r*.45;x.strokeStyle='#4f8a30';x.lineWidth=.6;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(cx*.5,cy-2,cx,cy);x.stroke();fmLobed(x,cx,cy-1,(b===1?.85:1.05)*(pk?1.15:1),-Math.PI/2+(R()-.5)*.8,'#6cc24a','#2a6a20')}
 x.strokeStyle='#5f9a3a';x.lineWidth=.3;for(let i=0;i<3;i++){const cx=(R()-.5)*16,cy=(R()-.5)*5;x.beginPath();for(let k=0;k<12;k++){const aa=k*.8,rr=.3+k*.08;x.lineTo(cx+Math.cos(aa)*rr,cy+Math.sin(aa)*rr*.6)}x.stroke()}
 if(b===2)for(let i=0;i<3;i++)fmFlw(x,(R()-.5)*12,-2-R()*3,5,pk?1.1:.8,'#ffd83a','#e89a10');
 if(b<3)return;const cx=3;
 if(pk){const r=b===4?6:3.6,cy=1-r*.6,C=b===4?['#ffc060','#f07a12','#9a3e06']:['#d8ec8a','#8cc04a','#4a7a22'];for(const [ox,w] of [[-r*.55,.6],[r*.55,.6],[-r*.25,.6],[r*.25,.6],[0,.62]])fmFr(x,cx+ox,cy,r*w,r*.8,C[0],C[1],C[2],1);
  x.fillStyle='#5a6a2a';x.fillRect(cx-.6,cy-r*.8-2.4,1.2,3);x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(cx-r*.35,cy-r*.4,r*.18,r*.3,0,0,7);x.fill();return}
 const r=b===4?6.5:3.8,cy=1-r*.5;fmFr(x,cx,cy,r*1.3,r*.85,'#8fd06a','#4f9a34','#1f4f16',1);x.save();x.beginPath();x.ellipse(cx,cy,r*1.3,r*.85,0,0,7);x.clip();x.strokeStyle='rgba(20,60,15,.85)';x.lineWidth=r*.18;
 for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(cx+i*r*.36,cy-r);x.bezierCurveTo(cx+i*r*.3+r*.2,cy-r*.3,cx+i*r*.42-r*.2,cy+r*.3,cx+i*r*.36,cy+r);x.stroke()}x.restore();
 x.strokeStyle='rgba(20,50,10,.6)';x.lineWidth=.4;x.beginPath();x.ellipse(cx,cy,r*1.3,r*.85,0,0,7);x.stroke();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(cx-r*.5,cy-r*.45,r*.35,r*.15,-.3,0,7);x.fill()}
function fmPumpkin(x,b,R){fmMelon(x,b,R,1)}

function fmSunflC(x,b,R){if(!b)return fmSeed(x,R);fmCShadow(x,7);const H=[0,12,26,32,34][b],g=x.createLinearGradient(-1,0,1,0);g.addColorStop(0,'#3f7a26');g.addColorStop(1,'#7cc04e');x.fillStyle=g;x.beginPath();x.moveTo(-1.1,0);x.quadraticCurveTo(1,-H*.5,-.5,-H);x.lineTo(.5,-H);x.quadraticCurveTo(2,-H*.5,1.1,0);x.fill();
 const nl=b===1?3:5;for(let i=0;i<nl;i++){const sd=i%2?1:-1;x.save();x.translate(0,-H*(.12+i*.72/nl));fmLf(x,sd>0?-.15:Math.PI+.15,6+(nl-i)*.6,3,'#6cc24a','#2a6a20',{droop:.35,ser:6});x.restore()}
 if(b<2)return;x.save();x.translate(0,-H);x.rotate(.15);
 if(b===2){for(let i=0;i<8;i++){x.save();x.rotate(i/8*Math.PI*2);fmLf(x,0,2.6,.8,'#7cc04e','#3f7a26',{rib:false});x.restore()}fmFr(x,0,0,2.2,2,'#9ed86a','#4f9a30','#2a6a20',1)}
 else{const pr=b===4?8.5:6.5;for(const [col,off,len] of [['#f0a81e',.2,1],['#ffd23f',0,.9]])for(let i=0;i<16;i++){x.save();x.rotate(i/16*Math.PI*2+off);fmLf(x,0,pr*len,pr*.2,'#ffe066',col,{rib:false,ol:'rgba(150,90,0,.6)'});x.restore()}
  fmFr(x,0,0,pr*.48,pr*.44,'#8a5a2b','#5a3414','#2a160a',1);x.fillStyle='rgba(255,220,150,.35)';for(let i=0;i<18;i++){const a=i*2.4,r=Math.sqrt(i/18)*pr*.4;x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r*.9,.3,0,7);x.fill()}}x.restore()}

function fmLettuce(x,b,R){if(!b)return fmSeed(x,R,'#a6e070','#4f9a33');fmCShadow(x,8);const s=[0,.6,.8,.95,1.05][b];
 const ring=(n,L,W,c1,c2,lift,up,off)=>{for(const i of fmBack(n)){x.save();x.translate(0,-lift);fmOut(x,i/n*Math.PI*2+off,up,L*s,W*s,c1,c2,{ser:7,rib:'rgba(255,255,255,.55)',rw:.5});x.restore()}};
 ring(7,8,3.8,'#8fd85a','#3f8a2a',1,.25,0);ring(6,6.5,3.3,'#b4e682','#5fae3a',2.2,.6,.5);if(b>=2)ring(5,4.5,2.7,'#d8f4a8','#86c85a',3.4,1,.2);if(b>=3)fmFr(x,0,-4.8*s,3*s,2.4*s,'#f0ffd0','#b8e690','#78b84f')}

function fmPotato(x,b,R){if(!b)return fmSeed(x,R);fmCShadow(x,9);const H=[0,8,12,13,12][b],dry=b===4;
 if(dry)for(const [cx,cy,r] of [[-4.5,1.5,2.3],[4,2,2.5],[.5,3.2,2.1]]){fmFr(x,cx,cy,r*1.15,r*.85,'#f0c890','#c08a4a','#6b4420');x.fillStyle='rgba(90,55,25,.7)';x.beginPath();x.arc(cx+r*.3,cy-r*.1,.25,0,7);x.arc(cx-r*.4,cy+r*.3,.25,0,7);x.fill()}
 const n=b===1?6:10;for(let i=0;i<n;i++){const a=-Math.PI/2+(i/(n-1)-.5)*2.6+(R()-.5)*.3;x.save();x.translate(0,-H*.25);fmCompound(x,a,(5.5+R()*2)*(b===1?.8:1),dry&&i%3===0?'#c8c860':'#5cb83e','#245c1c');x.restore()}
 if(b===2||b===3)for(let i=0;i<4;i++)fmFlw(x,(R()-.5)*10,-H*.4-R()*H*.6,5,.85,i%2?'#f4ecff':'#d8c4f4','#ffd23f')}

function fmOnion(x,b,R,gl){if(!b)return fmSeed(x,R,'#8ccf6a','#3f8a3a');fmCShadow(x,6);const H=[0,10,15,17,16][b],dry=b===4,r=b===4?3.8:2.5;
 if(b>=3){if(gl){fmFr(x,0,-r*.5,r*1.05,r,'#ffffff','#ece4d6','#b8a890');x.strokeStyle='rgba(150,130,110,.6)';x.lineWidth=.3;for(const d of [-1,0,1]){x.beginPath();x.moveTo(d*r*.45,-r*1.4);x.quadraticCurveTo(d*r*.9,-r*.6,d*r*.45,r*.4);x.stroke()}}
  else{fmFr(x,0,-r*.55,r*1.05,r,'#f0b8dc','#a8357e','#5a1440');x.strokeStyle='rgba(90,20,60,.5)';x.lineWidth=.3;for(const d of [-1,1]){x.beginPath();x.moveTo(d*r*.4,-r*1.4);x.quadraticCurveTo(d*r*.95,-r*.6,d*r*.45,r*.35);x.stroke()}}}
 const n=gl?7:6,by=b>=3?-r*1.3:0;for(let i=0;i<n;i++){const d=i-(n-1)/2,h=H*(.75+R()*.35);fmBlade(x,d*.35,by,d*2.2+(R()-.5)*1.5,h,gl?.95:.8,dry?(gl?'#d6cc74':'#c0cc6e'):gl?'#a6d47a':'#8ad06a',dry?'#8a8a3a':gl?'#4f8a3a':'#3f8a3a',gl?h*.35:h*.1)}
 if(gl&&(b===2||b===3)){x.strokeStyle='#7fb85a';x.lineWidth=.55;x.beginPath();x.moveTo(0,by);x.quadraticCurveTo(2,-H-2,5,-H+1);x.quadraticCurveTo(7,-H+3,5,-H+4);x.stroke();fmFr(x,5,-H+4.8,.9,1.3,'#f4f8e0','#c8d8a0','#8aa860',1)}}
function fmGarlic(x,b,R){fmOnion(x,b,R,1)}

function fmEggplant(x,b,R){if(!b)return fmSeed(x,R);fmCShadow(x,9);const H=[0,10,16,18,18][b];x.strokeStyle='#5a4a6a';x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(0,-H*.7);x.moveTo(0,-H*.4);x.lineTo(-3.5,-H*.75);x.moveTo(0,-H*.45);x.lineTo(3.5,-H*.8);x.stroke();
 const n=b===1?5:9;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+R()*.4,r=(.3+R()*.7)*H*.35;x.save();x.translate(Math.cos(a)*r,-H*.6+Math.sin(a)*r*.6);fmLf(x,(Math.cos(a)>0?-.3:Math.PI+.3)+(R()-.5)*.5,6+R()*1.5,2.8,'#6ab84a','#2a5a22',{droop:.25,rib:'rgba(200,180,230,.5)'});x.restore()}
 if(b===2)for(let i=0;i<3;i++)fmFlw(x,(R()-.5)*9,-H*(.35+R()*.35),6,.85,'#b48ae0','#ffd23f');
 if(b>=3)for(const [cx,cy,a] of [[-4,-H*.45,.25],[3.5,-H*.5,-.2],[0,-H*.3,0]]){x.save();x.translate(cx,cy);x.rotate(a);const L=b===4?8.5:5,W=b===4?2.7:1.8,g=x.createLinearGradient(-W,0,W,0);g.addColorStop(0,b===4?'#a066d0':'#c8a8e8');g.addColorStop(.45,b===4?'#5a2080':'#9a70c0');g.addColorStop(1,b===4?'#2a0a40':'#6a4890');x.fillStyle=g;
  x.beginPath();x.moveTo(-W*.6,0);x.bezierCurveTo(-W*1.3,L*.5,-W*1.1,L,0,L);x.bezierCurveTo(W*1.1,L,W*1.3,L*.5,W*.6,0);x.closePath();x.fill();x.strokeStyle='rgba(30,5,40,.6)';x.lineWidth=.35;x.stroke();x.fillStyle='rgba(255,255,255,.65)';x.beginPath();x.ellipse(-W*.45,L*.45,W*.2,L*.25,0,0,7);x.fill();
  x.fillStyle='#4a7a2a';x.beginPath();x.moveTo(-W*.9,.4);x.lineTo(-W*.3,2);x.lineTo(0,.8);x.lineTo(W*.3,2);x.lineTo(W*.9,.4);x.quadraticCurveTo(0,-1,-W*.9,.4);x.fill();x.fillRect(-.35,-2,.7,2);x.restore()}}

function fmCucumber(x,b,R){if(!b)return fmSeed(x,R);fmCShadow(x,9);const H=[0,10,18,20,20][b];x.fillStyle='#b08a5a';x.strokeStyle='#5a3a1a';x.lineWidth=.4;for(const sx of [-5,5]){x.fillRect(sx-.7,-H-2,1.4,H+2);x.strokeRect(sx-.7,-H-2,1.4,H+2)}
 x.strokeStyle='rgba(240,230,200,.8)';x.lineWidth=.3;for(let i=1;i<5;i++){x.beginPath();x.moveTo(-5,-H*i/5);x.lineTo(5,-H*i/5);x.stroke()}for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(i*2.5,0);x.lineTo(i*2.5,-H);x.stroke()}
 x.strokeStyle='#4f8a30';x.lineWidth=.6;x.beginPath();x.moveTo(0,0);for(let i=1;i<=8;i++)x.lineTo(Math.sin(i*1.4)*3.5,-H*i/8);x.stroke();
 const n=b===1?4:8;for(let i=0;i<n;i++)fmLobed(x,Math.sin(i*1.9)*4,-H*(i+.5)/n,b===1?.8:1,-Math.PI/2+(i%2?.5:-.5),'#6cc24a','#2a6a20');
 if(b===2)for(let i=0;i<4;i++)fmFlw(x,(R()-.5)*10,-H*(.2+R()*.7),5,.8,'#ffd83a','#e89a10');
 if(b>=3)for(const [cx,cy,a] of [[-2.5,-H*.55,.15],[3,-H*.35,-.15],[0,-H*.8,.05]]){x.save();x.translate(cx,cy);x.rotate(a);const L=b===4?8.5:5,W=b===4?1.7:1.1,g=x.createLinearGradient(-W,0,W,0);g.addColorStop(0,'#8ac85a');g.addColorStop(.5,b===4?'#2f7a22':'#5fae38');g.addColorStop(1,'#1a4a12');x.fillStyle=g;x.beginPath();x.ellipse(0,L/2,W,L/2,0,0,7);x.fill();x.strokeStyle='rgba(10,40,5,.6)';x.lineWidth=.3;x.stroke();
  x.fillStyle='rgba(230,255,200,.75)';for(let k=0;k<5;k++){x.beginPath();x.arc((k%2?.5:-.5)*W,1+k*L/6,.22,0,7);x.fill()}x.fillStyle='#4a7a2a';x.fillRect(-.3,-1.2,.6,1.4);x.restore()}}

function fmBroccoli(x,b,R){if(!b)return fmSeed(x,R,'#8ab8a0','#3f6a5a');fmCShadow(x,9);const s=[0,.7,.9,1,1.05][b];
 for(const i of fmBack(7)){x.save();x.translate(0,-2);fmOut(x,i/7*Math.PI*2,.6,9*s,3.4*s,'#7fae8c','#2f5a48',{ser:6,droop:.2,rib:'rgba(230,245,235,.8)',rw:.6});x.restore()}
 if(b>=2){const r=[0,0,2.4,3.6,4.6][b];x.fillStyle='#8ab870';x.fillRect(-.8,-5,1.6,3);for(let i=15;i>=0;i--){const a=i*2.4,rr=Math.sqrt(i/16)*r;fmFr(x,Math.cos(a)*rr,-5-r*.4+Math.sin(a)*rr*.6-(1-rr/r)*r*.5,r*.4,r*.36,'#86cc62','#3a8a2a','#1a4a12',1)}}}

function fmGrape(x,b,R){if(!b)return fmSeed(x,R);fmCShadow(x,9);const H=[0,10,17,20,20][b];
 x.fillStyle='#8a6238';x.fillRect(-1,-H-2,2,H+2);x.fillStyle='#b08250';x.fillRect(-1,-H-2,.8,H+2);
 if(b>=2){x.strokeStyle='#8a6238';x.lineWidth=1;x.beginPath();x.moveTo(-9,-H*.8);x.lineTo(9,-H*.8);x.stroke()}
 x.strokeStyle='#6b4a2a';x.lineWidth=1.1;x.beginPath();x.moveTo(0,0);for(let k=0;k<=1.001;k+=.1)x.lineTo(Math.sin(k*9)*2,-H*k*.95);x.stroke();
 const n=b===1?6:15;for(let i=0;i<n;i++){const a=R()*Math.PI*2,r=Math.sqrt(R())*H*.42;x.save();x.translate(Math.cos(a)*r*1.15,-H*.64+Math.sin(a)*r*.7);fmLf(x,R()*Math.PI*2,4.2,2.4,i%3?'#5fae45':'#7cc35a','#2a5a26',{rib:false});x.restore()}
 if(b===2)for(let i=0;i<5;i++)fmFr(x,(R()-.5)*12,-H*(.4+R()*.4),.7,.9,'#f4f8d0','#d8e2a0','#9aa860',1);
 if(b>=3){const C=b===4?['#d2a8f0','#6a2c9a','#2e0f4a']:['#eef8c8','#a8cc6a','#5f8a30'];for(let q=0;q<3;q++){const cx=(q-1)*6.2+(R()-.5)*1.5,cy=-H*.58+(R()-.5)*3+(q===1?2:0);
  x.strokeStyle='#5a4020';x.lineWidth=.6;x.beginPath();x.moveTo(cx,cy-2);x.lineTo(cx+.5,cy-3.6);x.stroke();
  for(let row=0;row<4;row++)for(let j=0;j<=3-row;j++)fmFr(x,cx+(j-(3-row)/2)*1.9,cy+row*1.75,1.05,1.05,C[0],C[1],C[2],1)}}}
function fmBlueb(x,b,R){if(!b)return fmSeed(x,R);fmCShadow(x,9);const H=[0,10,16,18,18][b];x.strokeStyle='#7a5a3a';x.lineWidth=.8;for(const a of [-.5,-.15,.2,.5]){x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(Math.sin(a)*H*.3,-H*.5,Math.sin(a)*H*.6,-H*(.8+Math.cos(a)*.15));x.stroke()}
 const n=b===1?10:22;for(let i=0;i<n;i++){const a=R()*Math.PI*2,r=Math.sqrt(R())*H*.42;x.save();x.translate(Math.cos(a)*r,-H*.6+Math.sin(a)*r*.75);fmLf(x,R()*Math.PI*2,3,1.3,i%3?'#6ab85a':'#8ccc6a','#2a5a30',{rib:false});x.restore()}
 if(b===2)for(let i=0;i<5;i++)fmFr(x,(R()-.5)*12,-H*(.35+R()*.5),.8,1.1,'#ffffff','#f0e8e0','#c0b0a8',1);
 if(b>=3)for(let i=0;i<6;i++){const cx=(R()-.5)*13,cy=-H*(.3+R()*.55);for(let j=0;j<4;j++){const bx=cx+(j%2?1.3:-1.3)*(j>1?.4:1),by=cy+(j>1?1.6:0),C=b===4?['#a8c0ff','#3a54b8','#141e5a']:(j%2?['#f0f8d8','#c8dc9a','#8aa060']:['#f8d8e8','#d8a0c0','#a06080']);
  fmFr(x,bx,by,1.3,1.25,C[0],C[1],C[2],1);if(b===4){x.fillStyle='rgba(220,230,255,.35)';x.beginPath();x.arc(bx-.3,by-.3,.7,0,7);x.fill();x.fillStyle='#141e3a';x.beginPath();x.arc(bx,by-.95,.3,0,7);x.fill()}}}}

function fmPine(x,b,R){if(!b)return fmSeed(x,R,'#8ab87a','#3f6a3a');fmCShadow(x,9);const s=[0,.7,.9,1,1][b];
 for(const i of fmBack(12)){x.save();x.translate(0,-1);fmOut(x,i/12*Math.PI*2,.9,(8+(i%3))*s,1.1*s,i%2?'#7aa86a':'#8cb87a','#2f5a2a',{droop:.18,rib:'rgba(220,240,210,.5)'});x.restore()}
 if(b<2)return;const r=[0,0,1.6,2.8,3.5][b],cy=-6-r;x.fillStyle='#5a7a3a';x.fillRect(-.6,-6-r*.2,1.2,3);
 if(b===2)return fmFr(x,0,cy,r,r*1.2,'#ff9ab8','#d84a7a','#8a2050',1);
 fmFr(x,0,cy,r,r*1.35,b===4?'#ffe27a':'#b8d88a',b===4?'#e0a020':'#6a9a3a',b===4?'#8a5a08':'#2f5a22',1);x.save();x.beginPath();x.ellipse(0,cy,r,r*1.35,0,0,7);x.clip();x.strokeStyle=b===4?'rgba(120,70,0,.6)':'rgba(30,60,20,.55)';x.lineWidth=.3;
 for(let j=-4;j<=4;j++){x.beginPath();x.moveTo(-r,cy+j*1.4-r*.5);x.lineTo(r,cy+j*1.4+r*.5);x.stroke();x.beginPath();x.moveTo(-r,cy+j*1.4+r*.5);x.lineTo(r,cy+j*1.4-r*.5);x.stroke()}x.restore();
 x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-r*.4,cy-r*.4,r*.18,r*.4,0,0,7);x.fill();x.save();x.translate(0,cy-r*1.25);for(let j=0;j<7;j++)fmLf(x,-Math.PI/2+(j-3)*.32,(2.6+(3-Math.abs(j-3))*.5)*(r/3),.6,'#6a9a5a','#2f5a2a',{rib:false});x.restore()}

/* فطر القمر: فطر يضيء بالأزرق والبنفسجي عند النضج */
const FM_MOON={y:{st:['#fffaf0','#ece2cc','#bfae90'],gill:'#d8c8a8',cap:['#fbf4e4','#e2d2b0','#a89070']},
 b:{st:['#f4fcff','#d0e8f0','#8ab0c0'],gill:'#a8d8f0',cap:['#e8fcff','#38c8ff','#0a4898'],glow:'rgba(110,220,255,.42)'},
 p:{st:['#fbf4ff','#e4d4f0','#a890c0'],gill:'#d8b8f0',cap:['#f8e8ff','#b070ff','#4a1a90'],glow:'rgba(200,140,255,.4)'}};
function fmShroom(x,cx,cy,r,h,o,dots){const sw=r*.26,TAU=Math.PI*2;
 if(o.glow){const g=x.createRadialGradient(cx,cy-h-r*.2,0,cx,cy-h-r*.2,r*2.4);g.addColorStop(0,o.glow);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy-h-r*.2,r*2.4,0,TAU);x.fill()}
 const g=x.createLinearGradient(cx-sw,0,cx+sw,0);g.addColorStop(0,o.st[0]);g.addColorStop(.6,o.st[1]);g.addColorStop(1,o.st[2]);x.fillStyle=g;
 x.beginPath();x.moveTo(cx-sw*1.15,cy);x.quadraticCurveTo(cx-sw*.8,cy-h*.5,cx-sw*.85,cy-h);x.lineTo(cx+sw*.85,cy-h);x.quadraticCurveTo(cx+sw*.8,cy-h*.5,cx+sw*1.15,cy);x.quadraticCurveTo(cx,cy+sw*.5,cx-sw*1.15,cy);x.fill();
 const ty=cy-h,ch=r*.75;x.fillStyle=o.gill;x.beginPath();x.ellipse(cx,ty+.1,r*.97,r*.28,0,0,TAU);x.fill();
 x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=.12;for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(cx,ty+.15);x.lineTo(cx+i*r*.22,ty+r*.22*(1-Math.abs(i)/5));x.stroke()}
 const cg=x.createRadialGradient(cx-r*.35,ty-ch*.75,r*.08,cx,ty-ch*.2,r*1.15);cg.addColorStop(0,o.cap[0]);cg.addColorStop(.55,o.cap[1]);cg.addColorStop(1,o.cap[2]);x.fillStyle=cg;
 x.beginPath();x.moveTo(cx-r,ty);x.bezierCurveTo(cx-r*1.02,ty-ch*1.25,cx+r*1.02,ty-ch*1.25,cx+r,ty);x.quadraticCurveTo(cx,ty+r*.16,cx-r,ty);x.fill();x.strokeStyle='rgba(40,20,10,.25)';x.lineWidth=.15;x.stroke();
 if(dots){x.fillStyle='rgba(255,255,255,.85)';for(const [u,v,z] of [[-.5,-.45,.15],[.1,-.85,.13],[.55,-.4,.12],[-.15,-.35,.1],[.3,-.65,.08],[-.7,-.15,.08],[.75,-.12,.07]]){x.beginPath();x.ellipse(cx+u*r,ty+v*ch,z*r,z*r*.75,0,0,TAU);x.fill()}}
 x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(cx-r*.42,ty-ch*.62,r*.2,r*.1,-.5,0,TAU);x.fill()}
function fmMoonOne(x,cx,cy,r,p){fmShroom(x,cx,cy,r,r*1.55,p?FM_MOON.p:FM_MOON.b,1)}
const FM_MSP=[[0,-1.6,1],[-4.6,-.2,.78],[4.4,.2,.82],[-2.2,2.2,.62],[2.4,2.4,.66],[-6.4,2,.48],[6.4,2.3,.48],[0,4,.52],[-3.2,-3.2,.48],[3.2,-3,.52]];
function fmMoon(x,b,R){if(!b)return fmSeed(x,R,'#9ab08a','#4a5a3a');fmCShadow(x,10);
 for(let i=0;i<14;i++){const a=R()*Math.PI*2,r=2+R()*7;x.fillStyle=i%2?'#4f7a2a':'#6a9a38';x.beginPath();x.ellipse(Math.cos(a)*r,Math.sin(a)*r*.45,.9+R(),.45+R()*.4,0,0,7);x.fill()}
 const n=[0,4,7,9,10][b],k=[0,.45,.72,.95,1.05][b],P=FM_MSP.slice(0,n).map(([px,py,z])=>[px+(R()-.5),py+(R()-.5)*.6,z*(.85+R()*.3)]).sort((a,c)=>a[1]-c[1]);
 P.forEach(([px,py,z],i)=>{const r=4.3*z*k;fmShroom(x,px,py,r,r*1.55,b===4?(i%2?FM_MOON.p:FM_MOON.b):FM_MOON.y,b===4)})}

const FM_C2={wheat:[fmKWheat,3,4,1.3,19],corn:[fmKCorn,2,2,1.45,15],carrot:[fmCarrot,3,3,1.6,18],tomato:[fmTomato,2,2,1.55,15],mint:[fmMint,3,3,1.6,18],straw:[fmStraw,3,3,1.9,18],
 melon:[fmMelon,2,2,1.9,15],pepper:[fmPepper,2,2,2,15],sunfl:[fmSunflC,2,2,1.45,15],lettuce:[fmLettuce,3,3,1.7,18],potato:[fmPotato,3,3,1.8,18],onion:[fmOnion,3,4,1.6,19],
 eggplant:[fmEggplant,2,2,2,15],cucumber:[fmCucumber,2,2,1.9,15],broccoli:[fmBroccoli,3,3,1.75,18],pumpkin:[fmPumpkin,2,2,1.9,15],garlic:[fmGarlic,3,4,1.6,19],blueb:[fmBlueb,2,2,1.95,15],grape:[fmGrape,2,2,1.9,15],
 pine:[fmPine,3,3,1.7,18],moon:[fmMoon,2,2,1.8,15],clover:[fmClover,3,3,1.9,18]};
function fmCropSpr(k,b,v){return fmSpr('cp'+k+b+v,150,125,75,95,x=>fmCropTile(x,k,b,k.length*7+v),2)}

/* ---------- الأشجار ---------- */
function fmPalmRaw(c,x,y,s,t,ph,fruit){const sw=Math.sin(t*.9+ph)*.04,tx=x+12*s,ty=y-74*s;
 c.save();c.fillStyle='rgba(40,30,10,.2)';c.beginPath();c.ellipse(x+22*s,y+2,30*s,9*s,0,0,7);c.fill();c.restore();
 const g=c.createLinearGradient(x-5*s,0,x+5*s,0);g.addColorStop(0,'#6b4a2b');g.addColorStop(.5,'#9b7148');g.addColorStop(1,'#5a3c22');c.strokeStyle=g;c.lineCap='round';c.lineWidth=7*s;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-9*s,y-38*s,tx,ty);c.stroke();
 c.strokeStyle='rgba(50,30,12,.55)';c.lineWidth=1.2*s;for(let i=1;i<11;i++){const f=i/11,px=(1-f)*(1-f)*x+2*(1-f)*f*(x-9*s)+f*f*tx,py=(1-f)*(1-f)*y+2*(1-f)*f*(y-38*s)+f*f*ty;c.beginPath();c.moveTo(px-3.4*s,py);c.quadraticCurveTo(px,py+2*s,px+3.4*s,py);c.stroke()}
 if(fruit!=null)for(const d of [-1,1]){for(let i=0;i<7;i++){const fx=tx+d*(4+(i%3)*2.6)*s,fy=ty+(5+(i/3|0)*3)*s;fmBall(c,fx,fy,2.3*s,fruit?'#b0562a':'#f2cf5a',fruit?'#5e240c':'#c99a1e')}}
 c.lineCap='round';for(let i=0;i<9;i++){const a=i/9*Math.PI*2+sw*3,ex=tx+Math.cos(a)*44*s,ey=ty+Math.sin(a)*15*s+16*s,cx=tx+Math.cos(a)*24*s,cy=ty-12*s+Math.sin(a)*8*s;const back=Math.sin(a)<0;
  c.strokeStyle=back?'#3c7a26':'#4f9a33';c.lineWidth=2.2*s;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(cx,cy,ex,ey);c.stroke();
  c.lineWidth=1.3*s;for(let j=2;j<13;j++){const f=j/13,px=(1-f)*(1-f)*tx+2*(1-f)*f*cx+f*f*ex,py=(1-f)*(1-f)*ty+2*(1-f)*f*cy+f*f*ey,dx=2*(1-f)*(cx-tx)+2*f*(ex-cx),dy=2*(1-f)*(cy-ty)+2*f*(ey-cy),l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,ll=(9-6*f)*s;
   c.strokeStyle=j%2?(back?'#2f6b22':'#5fae3b'):(back?'#3c7a26':'#78c24a');c.beginPath();c.moveTo(px,py);c.lineTo(px+nx*ll+dx/l*2*s,py+ny*ll+5*s*f);c.stroke();c.beginPath();c.moveTo(px,py);c.lineTo(px-nx*ll+dx/l*2*s,py-ny*ll+5*s*f);c.stroke()}}
 fmBall(c,tx,ty,4*s,'#7a5a30','#4a3218')}
function fmTreeRaw(c,x,y,s,t,ph,fc,ripe){c.save();c.fillStyle='rgba(40,30,10,.22)';c.beginPath();c.ellipse(x+16*s,y+2,30*s,10*s,0,0,7);c.fill();c.restore();
 const g=c.createLinearGradient(x-4*s,0,x+4*s,0);g.addColorStop(0,'#5a3c22');g.addColorStop(1,'#8b6440');c.fillStyle=g;c.beginPath();c.moveTo(x-5*s,y);c.lineTo(x-2.5*s,y-34*s);c.lineTo(x+2.5*s,y-34*s);c.lineTo(x+5*s,y);c.fill();
 const sw=Math.sin(t*.8+ph)*1.2*s,B=[[0,-58,24],[-16,-48,17],[16,-48,17],[-9,-68,16],[10,-68,16],[0,-40,18]];for(const [dx,dy,r] of B){const cx=x+dx*s+sw,cy=y+dy*s,gr=c.createRadialGradient(cx-r*.35*s,cy-r*.45*s,r*.15*s,cx,cy,r*s);gr.addColorStop(0,'#7ec35a');gr.addColorStop(.6,'#4b9334');gr.addColorStop(1,'#2c6420');c.fillStyle=gr;c.beginPath();c.arc(cx,cy,r*s,0,7);c.fill()}
 const R=fmRng(Math.round(x*7+y*3));for(let i=0;i<9;i++){const a=R()*Math.PI*2,r=R()*20*s,cx=x+Math.cos(a)*r+sw,cy=y-56*s+Math.sin(a)*r*.8;if(ripe)fmBall(c,cx,cy,3*s,fc[0],fc[1]);else fmBall(c,cx,cy,1.8*s,'#a9d86a','#6aa83c')}}

/* ---------- السياج والمباني ---------- */
function fmFenceSegRaw(c,ax,ay,bx,by,h){h=h||15;c.lineCap='round';c.strokeStyle='#6d4a2a';c.lineWidth=2.4;for(const k of [.38,.75]){c.beginPath();c.moveTo(ax,ay-h*k);c.lineTo(bx,by-h*k);c.stroke()}c.strokeStyle='rgba(255,230,190,.35)';c.lineWidth=.8;c.beginPath();c.moveTo(ax,ay-h*.75-1);c.lineTo(bx,by-h*.75-1);c.stroke();
 for(const f of [0,.5,1]){const px=ax+(bx-ax)*f,py=ay+(by-ay)*f;c.fillStyle='#5a3c22';c.fillRect(px-1.8,py-h-2,3.6,h+2);c.fillStyle='#8b6440';c.fillRect(px-1.8,py-h-2,1.6,h+2)}}
function fmBox(c,cx,cy,w,h,H,cl,cr,top){c.fillStyle=cl;c.beginPath();c.moveTo(cx-w,cy);c.lineTo(cx,cy+h);c.lineTo(cx,cy+h-H);c.lineTo(cx-w,cy-H);c.fill();c.fillStyle=cr;c.beginPath();c.moveTo(cx+w,cy);c.lineTo(cx,cy+h);c.lineTo(cx,cy+h-H);c.lineTo(cx+w,cy-H);c.fill();if(top){c.fillStyle=top;fmDiaPath(c,cx,cy-H,w,h);c.fill()}}
function fmHouseRaw(c,x,y,col,e,t,busy,night,chim){const w=FM_TW*.33,h=FM_TH*.33,cy=y+FM_TH/2+4,H=40;
 c.fillStyle='rgba(30,20,5,.22)';c.beginPath();c.moveTo(x-w,cy);c.lineTo(x+w*1.9,cy-h*.2);c.lineTo(x+w*1.4,cy+h*1.2);c.lineTo(x,cy+h);c.fill();
 const gl=c.createLinearGradient(0,cy-H,0,cy+h);gl.addColorStop(0,'#f6ecd6');gl.addColorStop(1,'#dccaa3');const gr=c.createLinearGradient(0,cy-H,0,cy+h);gr.addColorStop(0,'#e2d1ac');gr.addColorStop(1,'#bfa77b');fmBox(c,x,cy,w,h,H,gl,gr);
 c.fillStyle='rgba(120,90,50,.35)';c.beginPath();c.moveTo(x-w,cy);c.lineTo(x,cy+h);c.lineTo(x,cy+h-5);c.lineTo(x-w,cy-5);c.fill();
 c.fillStyle='#6b4224';c.beginPath();c.moveTo(x-w*.62,cy+h*.38);c.lineTo(x-w*.22,cy+h*.78);c.lineTo(x-w*.22,cy+h*.78-23);c.lineTo(x-w*.62,cy+h*.38-23);c.fill();c.strokeStyle='#4a2c14';c.lineWidth=1;c.stroke();c.fillStyle='#e8c25a';c.beginPath();c.arc(x-w*.3,cy+h*.6-11,1.2,0,7);c.fill();
 const wl=night?'#ffd77a':'#9fd3ef';c.fillStyle=wl;c.beginPath();c.moveTo(x+w*.25,cy+h*.6-14);c.lineTo(x+w*.7,cy+h*.15-14);c.lineTo(x+w*.7,cy+h*.15-26);c.lineTo(x+w*.25,cy+h*.6-26);c.fill();c.strokeStyle='#f6ecd6';c.lineWidth=1.6;c.stroke();c.beginPath();c.moveTo(x+w*.475,cy+h*.375-14);c.lineTo(x+w*.475,cy+h*.375-26);c.stroke();
 if(night){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x+w*.48,cy-14,1,x+w*.48,cy-14,34);g.addColorStop(0,'rgba(255,200,90,.45)');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(x-20,cy-50,80,70);c.restore()}
 const o=7,ry=cy-H,RH=26,dk=fmShade(col,-.28);c.fillStyle=col;c.beginPath();c.moveTo(x-w-o,ry+2);c.lineTo(x,ry+h+o*.5+2);c.lineTo(x,ry-RH);c.lineTo(x-w*.12,ry-RH-h*.06);c.closePath();c.fill();
 c.fillStyle=dk;c.beginPath();c.moveTo(x+w+o,ry+2);c.lineTo(x,ry+h+o*.5+2);c.lineTo(x,ry-RH);c.closePath();c.fill();
 c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=1;for(let i=1;i<5;i++){const f=i/5;c.beginPath();c.moveTo(x-w-o+(w+o)*f*.0,ry+2-(RH+2)*f+(h*.5)*0);c.lineTo(x,ry+h+o*.5+2-(RH+h+o*.5+2)*f);c.stroke();c.beginPath();c.moveTo(x+w+o-(w+o)*0,ry+2-(RH+2)*f);c.lineTo(x,ry+h+o*.5+2-(RH+h+o*.5+2)*f);c.stroke()}
 c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,ry+h+o*.5+2);c.lineTo(x,ry-RH);c.stroke();
 if(chim){fmBox(c,x+w*.45,ry-RH*.35,5,2.5,16,'#b5654a','#8e4a35','#6b3324')}
 fmBall(c,x-w*.45,cy-H*.52,8.5,'#fff8e6','#e9d6aa');fmEmo(c,e,x-w*.45,cy-H*.52+7,12);}
function fmHiveRaw(c,x,y,t){const cy=y+FM_TH/2+6;c.fillStyle='rgba(30,20,5,.2)';c.beginPath();c.ellipse(x+8,cy+4,26,9,0,0,7);c.fill();
 fmBox(c,x,cy,13,6.5,13,'#f4ead2','#d9c9a4');fmBox(c,x,cy-14,13,6.5,13,'#efe2c2','#cfbd93');fmBox(c,x,cy-28,15,7.5,4,'#8b6440','#6b4a2b','#a37a52');
 c.fillStyle='#3a2410';c.beginPath();c.moveTo(x-9,cy-2);c.lineTo(x-4,cy+.5);c.lineTo(x-4,cy-1.5);c.lineTo(x-9,cy-4);c.fill();}
function fmShade(h,a){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(v+(a<0?v*a:(255-v)*a))));return`rgb(${f(r)},${f(g)},${f(b)})`}
function fmEmo(c,e,x,y,sz,a){const im=fmIco(e);c.save();c.translate(x,y);if(a){if(a.r)c.rotate(a.r);c.scale(a.sx||1,a.sy||1)}c.drawImage(im,-sz/2,-sz*.85,sz,sz);c.restore()}
function fmCoinC(c,x,y,r){fmBall(c,x,y,r,'#ffe27a','#d99312');c.strokeStyle='#b7790e';c.lineWidth=r*.18;c.beginPath();c.arc(x,y,r*.68,0,7);c.stroke()}
function fmBubbleRaw(c,x,y,e,p,t){const r=21,yy=y+Math.sin(t*4)*2.5;c.save();c.shadowColor='rgba(40,25,5,.3)';c.shadowBlur=10;c.shadowOffsetY=3;c.fillStyle='#fffdf6';c.beginPath();c.arc(x,yy,r,0,7);c.fill();c.beginPath();c.moveTo(x-7,yy+r-4);c.lineTo(x,yy+r+8);c.lineTo(x+7,yy+r-4);c.fill();c.restore();
 c.strokeStyle='#ead9b0';c.lineWidth=2;c.beginPath();c.arc(x,yy,r-1,0,7);c.stroke();
 if(p!=null){c.strokeStyle='#efe4c8';c.lineWidth=4;c.beginPath();c.arc(x,yy,r-5,0,7);c.stroke();c.strokeStyle='#3f9b3a';c.lineCap='round';c.beginPath();c.arc(x,yy,r-5,-Math.PI/2,-Math.PI/2+p*Math.PI*2);c.stroke()}
 if(e)fmEmo(c,e,x,yy+14,27)}
function fmSignRaw(c,x,y,txt){c.fillStyle='#5a3c22';c.fillRect(x-1.6,y-26,3.2,26);c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=4;c.shadowOffsetY=2;c.font='800 11px system-ui,sans-serif';const w=c.measureText(txt).width+26;const g=c.createLinearGradient(0,y-44,0,y-24);g.addColorStop(0,'#b98a5a');g.addColorStop(1,'#8b6440');c.fillStyle=g;c.beginPath();c.roundRect?c.roundRect(x-w/2,y-44,w,20,4):c.rect(x-w/2,y-44,w,20);c.fill();c.restore();
 c.textAlign='left';c.fillStyle='#fff8e6';c.fillText(txt,x-w/2+16,y-30);fmCoinC(c,x-w/2+9,y-34,4.5)}


/* ---------- صور مخزنة: تُرسم مرة واحدة ثم تُلصق كل إطار (يمنع التقطيع) ---------- */
const FM_SP={};
function fmSpr(key,w,h,ax,ay,fn,S){let s=FM_SP[key];if(!s){S=S||2.5;const cv=fmCv(Math.ceil(w*S),Math.ceil(h*S)),x=cv.getContext('2d');x.scale(S,S);x.translate(ax,ay);fn(x);s=FM_SP[key]={c:cv,w,h,ax,ay}}return s}
const fmSprDraw=(c,s,x,y)=>c.drawImage(s.c,x-s.ax,y-s.ay,s.w,s.h);
function fmTree(c,x,y,s,t,ph,fc,ripe){const sp=fmSpr('tr'+fc[0]+(ripe?1:0)+s,92*s,100*s,40*s,88*s,k=>fmTreeRaw(k,0,0,s,0,0,fc,ripe));c.save();c.translate(x,y);c.rotate(Math.sin(t*.8+ph)*.018);fmSprDraw(c,sp,0,0);c.restore()}
function fmPalm(c,x,y,s,t,ph,fruit){const sp=fmSpr('pa'+s+fruit,110*s,120*s,46*s,106*s,k=>fmPalmRaw(k,0,0,s,0,0,fruit),2);c.save();c.translate(x,y);c.transform(1,0,Math.sin(t*.9+ph)*.035,1,0,0);fmSprDraw(c,sp,0,0);c.restore()}
function fmHouse(c,x,y,col,e,t,busy,night,chim){fmSprDraw(c,fmSpr('h'+col+e+(night?1:0)+(chim?1:0),150,108,62,42,k=>fmHouseRaw(k,0,0,col,e,0,0,night,chim)),x,y);
 if(busy){const w=FM_TW*.33,h=FM_TH*.33,cy=y+FM_TH/2+4,ry=cy-40,RH=26,sx=chim?x+w*.45:x+w*.2,sy=chim?ry-RH*.35-18:ry-RH;for(let i=0;i<4;i++){const k=(t*.5+i/4)%1;c.fillStyle=`rgba(235,235,235,${.55*(1-k)})`;c.beginPath();c.arc(sx+Math.sin(k*6+i)*4+k*10,sy-k*44,4+k*9,0,7);c.fill()}}}
function fmHive(c,x,y,t){fmSprDraw(c,fmSpr('hive',62,64,24,10,k=>fmHiveRaw(k,0,0,0)),x,y);const cy=y+FM_TH/2+6;c.fillStyle='#f2c230';
 for(let i=0;i<6;i++){const a=t*(1.6+i*.3)+i*2,bx=x+Math.cos(a)*(16+i*2),by=cy-22+Math.sin(a*1.3)*9;c.fillStyle='#f2c230';c.fillRect(bx-2,by-1.2,4,2.4);c.fillStyle='#222';c.fillRect(bx-.4,by-1.3,.8,2.6);c.fillStyle='rgba(255,255,255,.7)';c.fillRect(bx-1.2,by-2.6,2.4,1.2)}}
function fmBubble(c,x,y,e,p,t){const yy=y+Math.sin(t*4)*2.5;fmSprDraw(c,fmSpr('b'+(e||''),70,80,35,35,k=>fmBubbleRaw(k,0,0,e,null,0)),x,yy);
 if(p!=null){c.strokeStyle='#efe4c8';c.lineWidth=4;c.beginPath();c.arc(x,yy,16,0,7);c.stroke();c.strokeStyle='#3f9b3a';c.lineCap='round';c.beginPath();c.arc(x,yy,16,-Math.PI/2,-Math.PI/2+p*Math.PI*2);c.stroke()}}
function fmSign(c,x,y,txt){fmSprDraw(c,fmSpr('s'+txt,100,56,50,52,k=>fmSignRaw(k,0,0,txt)),x,y)}
function fmFenceSeg(c,ax,ay,bx,by,h){const rus=!h;h=h||16;const dx=Math.round(bx-ax),dy=Math.round(by-ay),x0=Math.min(0,dx)-6,y0=Math.min(0,dy)-h-7;
 fmSprDraw(c,fmSpr('f'+(rus?'r':'')+dx+','+dy+','+h,Math.abs(dx)+12,Math.abs(dy)+h+13,-x0,-y0,k=>rus?fmFenceRus(k,0,0,dx,dy,h):fmFenceSegRaw(k,0,0,dx,dy,h),2),ax,ay)}
/* سياج ريفي: أعمدة وأخشاب متقاطعة ولوح علوي (حدود المزرعة) */
function fmFenceRus(c,ax,ay,bx,by,h){c.strokeStyle='rgba(30,50,10,.22)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(ax+2,ay+2);c.lineTo(bx+2,by+2);c.stroke();
 const P=[0,.5,1].map(f=>[ax+(bx-ax)*f,ay+(by-ay)*f]);
 for(let i=0;i<2;i++){const [x1,y1]=P[i],[x2,y2]=P[i+1];c.strokeStyle='#7a5330';c.lineWidth=2.6;c.beginPath();c.moveTo(x1,y1-2);c.lineTo(x2,y2-h+3);c.moveTo(x1,y1-h+3);c.lineTo(x2,y2-2);c.stroke();
  c.strokeStyle='rgba(255,220,170,.3)';c.lineWidth=.8;c.beginPath();c.moveTo(x1,y1-h+2);c.lineTo(x2,y2-3);c.stroke()}
 c.strokeStyle='#8b6239';c.lineWidth=3;c.beginPath();c.moveTo(ax,ay-h+1);c.lineTo(bx,by-h+1);c.stroke();c.strokeStyle='rgba(255,225,180,.4)';c.lineWidth=.9;c.beginPath();c.moveTo(ax,ay-h);c.lineTo(bx,by-h);c.stroke();
 for(const [px,py] of P){c.fillStyle='#5a3c22';c.fillRect(px-2.2,py-h-3,4.4,h+3);c.fillStyle='#94693f';c.fillRect(px-2.2,py-h-3,2,h+3);c.fillStyle='#b88b5a';c.beginPath();c.ellipse(px,py-h-3,2.2,1.1,0,0,7);c.fill()}}
const fmGrad=(key,w,h,stops,S)=>fmSpr(key,w,h,w/2,h/2,k=>{const g=k.createRadialGradient(0,0,0,0,0,w/2);stops.forEach(([o,col])=>g.addColorStop(o,col));k.scale(1,h/w);k.fillStyle=g;k.beginPath();k.arc(0,0,w/2,0,7);k.fill()},S||.35);
/* ---------- الحيوانات مرسومة كاملة (إطارات مخزنة) ---------- */
function fmRG(x,x0,y0,r0,x1,y1,r1,a,b,c3){const g=x.createRadialGradient(x0,y0,r0,x1,y1,r1);g.addColorStop(0,a);if(c3){g.addColorStop(.6,b);g.addColorStop(1,c3)}else g.addColorStop(1,b);return g}
function fmLegR(x,lx,ly,len,w,a,col,hoof){x.save();x.translate(lx,ly);x.rotate(a);x.fillStyle=col;x.beginPath();x.moveTo(-w/2,0);x.lineTo(w/2,0);x.lineTo(w*.42,len);x.lineTo(-w*.42,len);x.fill();if(hoof){x.fillStyle=hoof;x.fillRect(-w*.5,len-2.6,w,2.8)}x.restore()}
function fmChicken(x,f){const pk=f===4,s=[0,.35,0,-.35][f%4]||0;x.lineCap='round';
 x.strokeStyle='#e8962a';x.lineWidth=1.9;for(const [lx,a] of [[-3,s],[3,-s]]){const ex=lx+Math.sin(a)*9;x.beginPath();x.moveTo(lx,-9);x.lineTo(ex,0);x.stroke();x.lineWidth=1.3;x.beginPath();x.moveTo(ex-2.6,0);x.lineTo(ex+3.2,0);x.moveTo(ex,0);x.lineTo(ex+2,-1.6);x.stroke();x.lineWidth=1.9}
 for(const [a,c3,l] of [[-2.5,'#2a1c10',9],[-2.15,'#4a2e18',10],[-1.8,'#6b3c1c',8]]){x.save();x.translate(-10,-19);x.rotate(a);x.fillStyle=c3;x.beginPath();x.ellipse(l*.6,0,l,2.8,0,0,7);x.fill();x.restore()}
 x.save();x.translate(0,-16);x.rotate(pk?.28:0);x.fillStyle=fmRG(x,-3,-6,1,0,0,15,'#f6b773','#cc6a2e','#8a3e16');x.beginPath();x.ellipse(0,0,13,9.5,0,0,7);x.fill();
 x.fillStyle='rgba(255,230,190,.55)';x.beginPath();x.ellipse(8,1,4.5,6,.2,0,7);x.fill();
 x.fillStyle=fmRG(x,-3,-2,1,-2,0,9,'#b2582a','#7a3412');x.beginPath();x.ellipse(-2,0,8.5,5.4,-.2,0,7);x.fill();x.strokeStyle='rgba(60,25,8,.45)';x.lineWidth=.7;for(let i=0;i<3;i++){x.beginPath();x.arc(-6+i*3,1.5,3.2,.2,2.4);x.stroke()}x.restore();
 const hx=pk?15:10,hy=pk?-9:-27;x.fillStyle='#d47436';x.beginPath();x.moveTo(5,-23);x.quadraticCurveTo(hx-4,hy+1,hx-1,hy-3);x.lineTo(hx+3,hy+3);x.quadraticCurveTo(hx-1,hy+8,9,-14);x.fill();
 x.save();x.translate(hx,hy);x.rotate(pk?.6:0);x.fillStyle='#e0262f';for(let i=0;i<3;i++){x.beginPath();x.arc(-2.4+i*2.3,-5.4+(i===1?-1:0),2.1,0,7);x.fill()}
 x.fillStyle=fmRG(x,-1,-2,.5,0,0,6.5,'#f3a868','#c8622a');x.beginPath();x.arc(0,0,5.6,0,7);x.fill();
 x.fillStyle='#f2b51f';x.beginPath();x.moveTo(4.6,-1.6);x.lineTo(10,.2);x.lineTo(4.6,2);x.fill();x.fillStyle='#d9262f';x.beginPath();x.ellipse(4.2,4.6,1.6,2.6,0,0,7);x.fill();
 x.fillStyle='#1a0f08';x.beginPath();x.arc(2.2,-1.2,1.35,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(2.6,-1.7,.45,0,7);x.fill();x.restore()}
function fmCow(x,f){const gr=f===4,s=[0,.12,0,-.12][f%4]||0,lg='#d9d3c9';
 fmLegR(x,-16,-17,16,4.6,s,lg,'#4a3a30');fmLegR(x,15,-17,16,4.6,-s,lg,'#4a3a30');
 x.strokeStyle='#e7e1d7';x.lineWidth=1.8;x.lineCap='round';x.beginPath();x.moveTo(-25,-31);x.quadraticCurveTo(-31,-22,-28,-11);x.stroke();x.fillStyle='#2b2420';x.beginPath();x.ellipse(-28,-10,1.9,3.2,0,0,7);x.fill();
 x.fillStyle='#f2a7b0';x.beginPath();x.ellipse(-8,-14,5.5,3.4,0,0,7);x.fill();
 x.save();x.fillStyle=fmRG(x,-6,-36,3,0,-27,28,'#ffffff','#f1ede6','#cfc8bd');x.beginPath();x.ellipse(0,-27,26,12.5,0,0,7);x.fill();x.clip();x.fillStyle='#2b2420';
 for(const [a,b,rx,ry,r] of [[-14,-31,8,6.5,.3],[5,-21,9,5,-.2],[13,-36,6,4.5,0],[-3,-37,5,3,.5],[-22,-19,6,6,0]]){x.beginPath();x.ellipse(a,b,rx,ry,r,0,7);x.fill()}x.fillStyle='rgba(60,40,20,.1)';x.fillRect(-30,-21,60,10);x.restore();
 fmLegR(x,-10,-17,16,5,-s,'#fff','#3a2a20');fmLegR(x,20,-17,16,5,s,'#fff','#3a2a20');
 x.save();x.translate(24,gr?-17:-33);x.rotate(gr?.75:-.05);x.fillStyle='#e9e3da';x.beginPath();x.ellipse(-4,-5,5.5,2.3,-.5,0,7);x.fill();
 x.strokeStyle='#efe2bf';x.lineWidth=1.9;x.beginPath();x.moveTo(-1,-8);x.quadraticCurveTo(-4,-11,-3,-13.5);x.moveTo(4,-8);x.quadraticCurveTo(6,-11,6,-13.5);x.stroke();
 x.fillStyle=fmRG(x,0,-3,1,3,0,10,'#ffffff','#ddd6cb');x.beginPath();x.ellipse(3,0,7.5,9,-.3,0,7);x.fill();x.fillStyle='#2b2420';x.beginPath();x.ellipse(1,-4,4,3.5,.4,0,7);x.fill();
 x.fillStyle='#f0b3b6';x.beginPath();x.ellipse(7,6,6,4.6,-.3,0,7);x.fill();x.fillStyle='#8a4a4e';x.beginPath();x.arc(6,6.4,.9,0,7);x.arc(9.4,5.4,.9,0,7);x.fill();
 x.fillStyle='#1a120d';x.beginPath();x.arc(5.4,-1.8,1.5,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(5.9,-2.3,.5,0,7);x.fill();x.restore()}
function fmSheep(x,f){const gr=f===4,s=[0,.14,0,-.14][f%4]||0;
 fmLegR(x,-9,-12,12,3,s,'#2e2724');fmLegR(x,9,-12,12,3,-s,'#2e2724');
 const W=[[-11,-12,7],[-2,-11,7.5],[8,-12,7],[-14,-18,7],[13,-18,7],[-8,-25,8],[0,-27,8.5],[8,-25,8],[0,-19,10]];
 for(const [a,b,r] of W){x.fillStyle='#c9bfa9';x.beginPath();x.arc(a,b+1,r,0,7);x.fill()}
 for(const [a,b,r] of W){x.fillStyle=fmRG(x,a-r*.35,b-r*.45,r*.2,a,b,r,'#ffffff','#e6dfcf');x.beginPath();x.arc(a,b,r*.93,0,7);x.fill()}
 fmLegR(x,-5,-12,12,3.2,-s,'#3a3330');fmLegR(x,13,-12,12,3.2,s,'#3a3330');
 x.save();x.translate(17,gr?-11:-22);x.rotate(gr?.6:0);x.fillStyle='#2e2724';x.beginPath();x.ellipse(-3,-2,5,2.2,-.4,0,7);x.fill();
 x.fillStyle=fmRG(x,2,-1,.5,3,1,8,'#4a423e','#1e1a18');x.beginPath();x.ellipse(3,1,5.6,7.2,-.35,0,7);x.fill();
 x.fillStyle='#fff';for(const [a,b,r] of [[-1,-5,3.2],[2.5,-6.5,3],[-3,-2,2.4]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
 x.beginPath();x.arc(4.6,-.4,1.3,0,7);x.fill();x.fillStyle='#120e0c';x.beginPath();x.arc(5,-.2,.7,0,7);x.fill();x.restore()}
function fmCamel(x,f){const gr=f===4,s=[0,.12,0,-.12][f%4]||0,far='#b07a40',nr='#cf9a5c';
 fmLegR(x,-14,-31,31,4,s,far,'#6b4a28');fmLegR(x,12,-31,31,4,-s,far,'#6b4a28');
 x.strokeStyle='#a8743c';x.lineWidth=1.6;x.lineCap='round';x.beginPath();x.moveTo(-22,-38);x.quadraticCurveTo(-26,-30,-24,-22);x.stroke();
 const bg=fmRG(x,-6,-48,2,-2,-38,26,'#f0c88e','#d4a25e','#a8733a');x.fillStyle=bg;x.beginPath();x.ellipse(-4,-46,11.5,10.5,0,0,7);x.fill();x.beginPath();x.ellipse(-1,-38,22,10.5,0,0,7);x.fill();
 x.fillStyle='rgba(120,70,20,.18)';x.beginPath();x.ellipse(-1,-31,18,3.4,0,0,7);x.fill();
 fmLegR(x,-8,-31,31,4.4,-s,nr,'#6b4a28');fmLegR(x,18,-31,31,4.4,s,nr,'#6b4a28');
 const hx=gr?34:33,hy=gr?-17:-61;x.strokeStyle='#d6a466';x.lineWidth=8.5;x.beginPath();x.moveTo(15,-40);x.quadraticCurveTo(30,-38,hx-2,hy+3);x.stroke();
 x.save();x.translate(hx,hy);x.rotate(gr?1:.08);x.fillStyle='#b8834a';x.beginPath();x.ellipse(-3,-4,2,3.2,-.3,0,7);x.fill();
 x.fillStyle=fmRG(x,2,-2,1,4,0,10,'#efc68c','#c9925a');x.beginPath();x.ellipse(4,0,8.5,5.2,.12,0,7);x.fill();x.fillStyle='#b98250';x.beginPath();x.ellipse(10.5,1.6,3.6,3.3,0,0,7);x.fill();
 x.fillStyle='#4a3018';x.beginPath();x.arc(11.6,.6,.7,0,7);x.fill();x.strokeStyle='#4a3018';x.lineWidth=.8;x.beginPath();x.moveTo(9,3.6);x.lineTo(12.5,3.4);x.stroke();
 x.fillStyle='#1a120d';x.beginPath();x.arc(3.4,-1.4,1.3,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(3.8,-1.9,.45,0,7);x.fill();x.restore()}
const FM_ANF={chicken:[fmChicken,1.25],cow:[fmCow,.95],sheep:[fmSheep,1.1],camel:[fmCamel,.92]};
const fmAnSpr=(k,f)=>fmSpr('an'+k+f,90,82,40,76,x=>FM_ANF[k][0](x,f),3);

function fmDuckSpr(v,f){return fmSpr('duck'+v+f,64,56,32,40,k=>{const B=['#b8b3a6','#a97c4a','#fbf7ee'][v],H=['#1f7a52','#8e6034','#fbf7ee'][v],W=['#8d887c','#7d5a33','#e5ded0'][v];
 k.fillStyle='rgba(0,50,80,.22)';k.beginPath();k.ellipse(0,1,16,4.2,0,0,7);k.fill();
 if(f){k.translate(9,-3);k.rotate(.8);k.translate(-9,3)}
 k.fillStyle=B;k.beginPath();k.ellipse(0,-6,13.5,8,0,0,7);k.fill();k.beginPath();k.moveTo(-11,-9);k.lineTo(-19,-15);k.lineTo(-9,-4);k.fill();
 k.fillStyle=W;k.beginPath();k.ellipse(-2,-7,7.5,4.2,-.15,0,7);k.fill();
 k.fillStyle=B;k.beginPath();k.ellipse(9,-11,4.2,6.4,.25,0,7);k.fill();
 k.fillStyle=H;k.beginPath();k.arc(11,-16,5.6,0,7);k.fill();
 if(v===0){k.fillStyle='#fff';k.fillRect(6.6,-12.2,8.4,1.4)}
 k.fillStyle='#f2a21f';k.beginPath();k.ellipse(17.2,-14.8,4.4,2.1,.2,0,7);k.fill();k.fillStyle='#d9861a';k.fillRect(13,-14.2,8,.7);
 k.fillStyle='#161616';k.beginPath();k.arc(12.6,-17.2,1.05,0,7);k.fill();k.fillStyle='rgba(255,255,255,.45)';k.beginPath();k.ellipse(-3,-9.5,6,2,-.1,0,7);k.fill()},2)}
function fmDucks(c,pd,t){const D=[];for(let i=0;i<3;i++){const sp=.17+i*.045,u=t*sp+i*2.1,px=pd.x+Math.cos(u)*(58+i*7)-8+i*6,py=pd.y+31+Math.sin(u*1.07+i)*(21+i*2)+Math.sin(t*2.6+i)*.9;D.push([py,px,i,Math.sin(u)<0?1:-1,((t*.45+i*1.9)%7)<1.15?1:0])}
 D.sort((a,b)=>a[0]-b[0]);for(const [py,px,i,fl,dab] of D){c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=1.2;c.beginPath();c.ellipse(px-fl*11,py+1,14+Math.sin(t*3+i)*2,4.2,0,0,7);c.stroke();
  c.save();c.translate(px,py);c.scale(fl,1);fmSprDraw(c,fmDuckSpr(i,dab),0,0);c.restore()}}
function fmDuckPond(c,x,y,t,st){const pc=fmTop(x+1,y+1);c.save();c.translate(pc.x,pc.y);c.scale(.7,.7);const pd={x:0,y:-30};
 fmSprDraw(c,fmSpr('pond2',240,124,120,30,k=>{k.fillStyle='rgba(40,70,20,.25)';k.beginPath();k.ellipse(0,34,114,55,0,0,7);k.fill();k.fillStyle='#b89a60';k.beginPath();k.ellipse(0,30,112,54,0,0,7);k.fill();k.fillStyle='#cdb279';k.beginPath();k.ellipse(0,27,106,49,0,0,7);k.fill();
  const wg=k.createRadialGradient(-20,20,8,0,30,100);wg.addColorStop(0,'#7fd8ef');wg.addColorStop(.6,'#3fa9cf');wg.addColorStop(1,'#25799c');k.fillStyle=wg;k.beginPath();k.ellipse(0,30,96,43,0,0,7);k.fill();
  for(const [lx,ly] of [[36,26],[-48,40],[10,46]]){k.fillStyle='#4f9a33';k.beginPath();k.arc(lx,ly,6,.4,Math.PI*2-.1);k.lineTo(lx,ly);k.fill()}},1.5),pd.x,pd.y);
 for(let i=0;i<3;i++){const k=(t*.25+i/3)%1;c.strokeStyle=`rgba(255,255,255,${.35*(1-k)})`;c.lineWidth=1.5;c.beginPath();c.ellipse(pd.x-25+i*22,pd.y+28+i*5,8+k*30,3+k*12,0,0,7);c.stroke()}
 fmDucks(c,pd,t);
 c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(pd.x-30+Math.sin(t*.7)*8,pd.y+18,26,4,0,0,7);c.fill();
 c.lineCap='round';for(let i=0;i<14;i++){const a=Math.PI*.15+i*.16,rx=pd.x+Math.cos(a)*100,ry=pd.y+30+Math.sin(a)*48;c.strokeStyle=i%2?'#4f8a2c':'#6fae3f';c.lineWidth=1.6;c.beginPath();c.moveTo(rx,ry);c.quadraticCurveTo(rx+Math.sin(t+i)*2,ry-10,rx+Math.sin(t+i)*4,ry-20-(i%3)*5);c.stroke()}
 c.restore();if(!st)return;const by=pc.y-66;
 if(st.st==='ready')fmBubble(c,pc.x,by,FM_IT.degg.e,null,t);else if(st.st==='hungry')fmBubble(c,pc.x,by,FM_IT.lettuce.e,null,t*.3);else if(st.st==='work'&&FM&&FM.tip&&FM.tip[0]===x&&FM.tip[1]===y)fmBubble(c,pc.x,by,null,st.p,0)}
function fmAnimal(c,k,x,y,t,ph,mode){const sc=FM_ANF[k][1];let ox=0,oy=0,fl=1,f=0;
 if(mode==='walk'){const u=t*.3+ph,cu=Math.cos(u);ox=Math.sin(u)*15;oy=Math.sin(u*1.3)*3.5;fl=cu>=0?1:-1;f=Math.abs(cu)<.32?4:(t*7+ph|0)%4}
 else if(mode==='hungry')f=((t*.6+ph)%3)<1.2?4:0;else if(mode==='ready'){oy=-Math.abs(Math.sin(t*3+ph))*2.2}else f=((t*.25+ph)%4)<1?4:0;
 c.fillStyle='rgba(40,25,5,.22)';c.beginPath();c.ellipse(x+ox,y+oy+1,16*sc+(k==='cow'||k==='camel'?8:0),5.5*sc,0,0,7);c.fill();
 c.save();c.translate(x+ox,y+oy);c.scale(fl*sc,sc);fmSprDraw(c,fmAnSpr(k,f),0,0);c.restore()}

/* ---------- المرج حول المزرعة: بركة البط والأشجار ---------- */
/* البركة في قطعة مجاورة قطرياً للأرض المملوكة (لا تُشترى)، تُفضَّل التي فوق المزرعة لتظهر على شاشة الجوال، وتبقى في مكانها */
/* أشجار على الأرض غير المملوكة وحول حدود العالم؛ تُحسب مرة لكل تغيّر في المساحة */
function fmWoods(F){const own=Object.keys(F.s.own).sort().join(';')+'|'+!!F.visit;if(F.wd&&F.wd.k===own)return F.wd.l;const L=[],h=(x,y)=>fmRng(x*928371+y*1237+77)();
 for(let y=-3;y<FM_N+3;y++)for(let x=-3;x<FM_N+3;x++){const inW=x>=0&&y>=0&&x<FM_N&&y<FM_N,r=h(x,y),v=Math.floor(h(y,x)*6);
  if(!inW){if(r<.42)L.push([x,y,v]);continue}if(F.s.own[fmK(x/FM_BLK|0,y/FM_BLK|0)])continue;const bx=x/FM_BLK|0,by=y/FM_BLK|0;
  let nb=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(F.s.own[fmK((x+i)/FM_BLK|0,(y+j)/FM_BLK|0)]&&x+i>=0&&y+j>=0)nb=1;if(nb)continue;const ex=!F.visit&&fmCanExp(bx,by);if(ex&&(x===bx*FM_BLK+1&&y===by*FM_BLK+1))continue;if(r<(ex?.16:.34))L.push([x,y,v])}
 F.wd={k:own,l:L};return L}
function fmWoodRaw(c,v){const kind=v%3,sz=v<3?1:.8;c.scale(sz,sz);c.fillStyle='rgba(30,45,10,.25)';c.beginPath();c.ellipse(10,2,32,10,0,0,7);c.fill();
 const trunk=(w,h)=>{const g=c.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#5a3c22');g.addColorStop(1,'#8b6440');c.fillStyle=g;c.beginPath();c.moveTo(-w,0);c.lineTo(-w*.6,-h);c.lineTo(w*.6,-h);c.lineTo(w,0);c.fill()};
 if(kind===2){trunk(3.5,16);for(let i=0;i<4;i++){const y=-12-i*15,w=28-i*5.5,g=c.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#2a6326');g.addColorStop(.45,'#3f8a34');g.addColorStop(1,'#1f4f1c');c.fillStyle=g;c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+6,w,y);c.lineTo(0,y-28+i*2);c.closePath();c.fill();c.strokeStyle='rgba(15,40,10,.45)';c.lineWidth=1;c.stroke()}}
 else if(kind===1){for(const [dx,dy,r] of [[-14,-9,12],[14,-9,12],[0,-17,14],[-5,-6,11],[7,-5,11]])fmBall(c,dx,dy,r,'#86cc5e','#2f6a22');const R=fmRng(v*31+7);for(let i=0;i<6;i++){c.fillStyle=v===4?'#ff8fb8':'#fff3a8';c.beginPath();c.arc((R()-.5)*30,-6-R()*20,1.6,0,7);c.fill()}}
 else{trunk(5,34);for(const [dx,dy,r] of [[0,-40,18],[-16,-48,17],[16,-48,17],[0,-58,24],[-9,-70,16],[10,-70,16]]){const g=c.createRadialGradient(dx-r*.35,dy-r*.45,r*.15,dx,dy,r);g.addColorStop(0,'#8cd062');g.addColorStop(.6,'#4b9334');g.addColorStop(1,'#2c6420');c.fillStyle=g;c.beginPath();c.arc(dx,dy,r,0,7);c.fill()}}}
/* ---------- المشهد الكامل ---------- */
/* الأرض كلها صورة واحدة تُبنى فقط عند تغيّر المساحة المملوكة أو التقريب */
const FM_GX0=-FM_N*FM_TW/2-40,FM_GY0=-20,FM_GW=FM_N*FM_TW+80,FM_GH=FM_N*FM_TH+90,FM_QMAX=Math.floor(Math.sqrt(13e6/((FM_N*FM_TW+80)*(FM_N*FM_TH+90)))*4)/4;
function fmGround(c,F){const pn=performance.now();if(F.cam.z!==F.lz){F.lz=F.cam.z;F.zAt=pn}
 const q=Math.min(2,FM_QMAX,Math.max(.5,Math.round(F.cam.z*F.dpr*4)/4)),own=Object.keys(F.s.own).sort().join(';'),gl=F.gl;
 if(!gl||gl.own!==own||(gl.q!==q&&!F.pinching&&pn-F.zAt>250)){const cv=fmCv(Math.ceil(FM_GW*q),Math.ceil(FM_GH*q)),gx=cv.getContext('2d');gx.scale(q,q);gx.translate(-FM_GX0,-FM_GY0);
  for(let y=0;y<FM_N;y++)for(let x=0;x<FM_N;x++){const p=fmTop(x,y),own=fmOwned(x,y),v=((x*7+y*13)%4);fmTexDraw(gx,fmTex(own?'grass':'wild',v),p.x,p.y)}
  if(gl)gl.c.width=0;F.gl={c:cv,q,own}}
 c.drawImage(F.gl.c,FM_GX0,FM_GY0,FM_GW,FM_GH)}
function fmDraw(){const F=FM,c=F.ctx,W=F.W,H=F.H,z=F.cam.z,now=fmNow(),t=performance.now()/1000;
 c.setTransform(F.dpr,0,0,F.dpr,0,0);c.direction='ltr';c.imageSmoothingQuality='high';
 const night=false,dusk=false;/* بلا تعتيم ليلي: الشاشة مضيئة دائماً */
 const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#8fca5c');bg.addColorStop(1,'#82bf52');c.fillStyle=bg;c.fillRect(0,0,W,H);
 c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-F.cam.x,-F.cam.y);
 // خصل عشب متناثرة في المرج حول الأرض
 const M=fmTop(FM_N/2,FM_N/2);
 c.lineWidth=2;c.lineCap='round';for(let i=0;i<90;i++){const R=fmRng(i*77+5),sx=M.x+(R()-.5)*4200,sy=M.y+(R()-.5)*2600;c.strokeStyle=i%2?'rgba(70,130,40,.45)':'rgba(170,220,110,.5)';c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(sx-2,sy-6,sx-4,sy-10);c.moveTo(sx+3,sy);c.quadraticCurveTo(sx+3,sy-7,sx+5,sy-12);c.stroke()}
 fmGround(c,F);
 // ظلال الغيوم
 const cl=fmGrad('cloud',520,220,[[0,'rgba(30,40,20,.13)'],[.8,'rgba(30,40,20,.03)'],[1,'rgba(30,40,20,0)']]);for(let i=0;i<3;i++)fmSprDraw(c,cl,M.x-1400+((t*18+i*900)%2800),M.y-300+i*260);
 // قائمة الرسم بترتيب العمق: الكائنات + السياج حول الأرض المملوكة + لافتات التوسعة + أشجار الصحراء
 const Lst=[],own=fmOwned;
 for(let y=0;y<FM_N;y++)for(let x=0;x<FM_N;x++){if(!own(x,y))continue;const p=fmTop(x,y),T={x:p.x,y:p.y},Rv={x:p.x+FM_TW/2,y:p.y+FM_TH/2},Bv={x:p.x,y:p.y+FM_TH},Lv={x:p.x-FM_TW/2,y:p.y+FM_TH/2},d=x+y;
  if(!own(x,y-1))Lst.push([d+.05,()=>fmFenceSeg(c,T.x,T.y,Rv.x,Rv.y)]);if(!own(x-1,y))Lst.push([d+.05,()=>fmFenceSeg(c,Lv.x,Lv.y,T.x,T.y)]);
  if(!own(x+1,y))Lst.push([d+1.02,()=>fmFenceSeg(c,Rv.x,Rv.y,Bv.x,Bv.y)]);if(!own(x,y+1))Lst.push([d+1.02,()=>fmFenceSeg(c,Bv.x,Bv.y,Lv.x,Lv.y)])}
 for(let by=0;by<FM_N/FM_BLK;by++)for(let bx=0;bx<FM_N/FM_BLK;bx++)if(!FM.visit&&fmCanExp(bx,by)){const p=fmTop(bx*2+1,by*2+1);Lst.push([bx*2+by*2+2,()=>fmSign(c,p.x,p.y+4,String(fmExpCost()))])}
 for(const [x,y,v] of fmWoods(F)){const p=fmTop(x,y),sp=fmSpr('wd'+v,100,120,50,100,k=>fmWoodRaw(k,v),2);Lst.push([x+y+.5,()=>fmSprDraw(c,sp,p.x,p.y+FM_TH/2+4)])}
 for(const k of Object.keys(F.s.t)){const o=F.s.t[k];if(o.k==='pt')continue;const [x,y]=k.split(',').map(Number);Lst.push([x+y+.5+(fmSz(o)-1)*1.9,()=>fmDrawObj(c,x,y,o,now,t,night)])}
 Lst.sort((a,b)=>a[0]-b[0]);for(const [,f] of Lst)f();
 if((F.place||F.move&&F.sel)&&F.hover){const [x,y]=F.hover;if(x>=0&&y>=0&&x<FM_N&&y<FM_N){const P=F.place,z=P?(P.k==='an'&&FM_AN[P.v].sz||1):fmSz(F.s.t[F.sel]),p=fmTop(x+z/2,y+z/2),ok=fmFree(x,y,z,P?null:F.sel);c.save();c.globalAlpha=.5+Math.sin(t*6)*.12;fmDiaPath(c,p.x,p.y,FM_TW/2*z,FM_TH/2*z);c.fillStyle=ok?'#fffbe6':'#ff5a4a';c.fill();c.restore()}}
 // المؤثرات
 const pn=performance.now();F.fx=F.fx.filter(f=>{const k=(pn-f.t0)/1000,p=fmTop(f.x,f.y);
  if(f.k==='txt'){if(k>1.4)return false;c.globalAlpha=Math.min(1,2*(1.4-k));const yy=p.y-24-k*56;c.font='800 21px system-ui,sans-serif';c.textAlign='center';c.lineWidth=5;c.lineJoin='round';c.strokeStyle='rgba(40,25,10,.6)';c.strokeText(f.txt,p.x+12,yy);c.fillStyle='#fff';c.fillText(f.txt,p.x+12,yy);
   if(f.ico==='coin')fmCoinC(c,p.x-20,yy-7,9);else if(f.ico==='xp')fmStarC(c,p.x-20,yy-7,10);else if(f.ico)fmEmo(c,FM_IT[f.ico].e,p.x-20,yy+12,26);c.globalAlpha=1;return true}
  if(k>.9)return false;const d=k*90*f.v;c.globalAlpha=1-k/.9;fmEmo(c,f.e,p.x+Math.cos(f.a)*d,p.y+FM_TH/2-Math.sin(f.a)*d*.6-k*40+k*k*120,FM_TW*f.s);c.globalAlpha=1;return true});
 c.restore();
 const sky=night?'n':dusk?'d':'';if(F.sky!==sky){F.sky=sky;$('#fm').dataset.sky=sky}
 if(night){c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-F.cam.x,-F.cam.y);c.globalCompositeOperation='lighter';for(const k of Object.keys(F.s.t)){const o=F.s.t[k];if(o.k!=='dc'||!/lantern|fount|tent/.test(o.d))continue;const [x,y]=k.split(',').map(Number),p=fmTop(x,y);fmSprDraw(c,fmGrad('glow',180,180,[[0,'rgba(255,180,80,.32)'],[1,'rgba(255,190,90,0)']]),p.x,p.y+10)}c.restore()}
}
function fmStarC(c,x,y,r){c.save();c.translate(x,y);c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();const g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#ffe36e');g.addColorStop(1,'#f2a516');c.fillStyle=g;c.fill();c.strokeStyle='#c98510';c.lineWidth=1;c.stroke();c.restore()}

/* ---------- حركة المعامل ---------- */
function fmGear(c,x,y,r,a,col){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.strokeStyle='rgba(60,40,10,.5)';c.lineWidth=1;for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.fillRect(-1.4,-r-2,2.8,3.4)}c.beginPath();c.arc(0,0,r,0,7);c.fill();c.stroke();c.fillStyle='rgba(60,40,10,.55)';c.beginPath();c.arc(0,0,r*.38,0,7);c.fill();c.restore()}
/* ---------- رسم واقعي بأشكال هندسية: المعامل والزينة ---------- */
/* إحداثيات متساوية القياس محلية: u للأمام-يمين، v للأمام-يسار، z للأعلى. الأصل منتصف الخانة على الأرض */
const fmS=(u,v,z)=>[u-v,(u+v)/2-(z||0)];
function fmQ(c,col,...P){c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function fmQs(c,col,lw,...P){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
const fmLp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
function fmVG(c,y0,y1,a,b){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function fmHG(c,x0,x1,a,b,m){const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,a);if(m)g.addColorStop(.35,m);g.addColorStop(1,b);return g}
/* صندوق: الوجه الأيسر (+v) والأيمن (+u) والسطح */
function fmIB(c,u,v,z,a,b,H,top,L,R){const s=fmS;
 if(L)fmQ(c,L,s(u-a,v+b,z),s(u+a,v+b,z),s(u+a,v+b,z+H),s(u-a,v+b,z+H));
 if(R)fmQ(c,R,s(u+a,v-b,z),s(u+a,v+b,z),s(u+a,v+b,z+H),s(u+a,v-b,z+H));
 if(top)fmQ(c,top,s(u-a,v-b,z+H),s(u+a,v-b,z+H),s(u+a,v+b,z+H),s(u-a,v+b,z+H))}
/* نقطة على الوجه الأيسر/الأيمن لصندوق: k من 0 إلى 1 على عرض الوجه */
const fmFL=(u,v,a,b)=>(k,z)=>fmS(u-a+2*a*k,v+b,z),fmFR=(u,v,a,b)=>(k,z)=>fmS(u+a,v+b-2*b*k,z);
function fmWin(c,F,k0,k1,z0,z1,glass,frame,night,mull){const P=[F(k0,z0),F(k1,z0),F(k1,z1),F(k0,z1)];
 fmQ(c,frame,...P.map((p,i)=>[p[0]+(i===0||i===3?-1.3:1.3),p[1]+(i<2?1.3:-1.3)]));
 if(night){const g=c.createLinearGradient(0,P[3][1],0,P[0][1]);g.addColorStop(0,'#ffe9a8');g.addColorStop(1,'#ffb84d');fmQ(c,g,...P)}
 else{const g=c.createLinearGradient(0,P[3][1],0,P[0][1]);g.addColorStop(0,glass[0]);g.addColorStop(1,glass[1]);fmQ(c,g,...P);
  c.save();c.globalAlpha=.55;fmQ(c,'#ffffff',fmLp(P[3],P[2],.1),fmLp(P[3],P[2],.35),fmLp(P[0],P[1],.05),fmLp(P[0],P[1],-.2));c.restore()}
 if(mull!==0){c.strokeStyle=frame;c.lineWidth=1.1;const km=(k0+k1)/2,zm=(z0+z1)/2;fmQs(c,frame,1.1,F(km,z0),F(km,z1));fmQs(c,frame,1.1,F(k0,zm),F(k1,zm))}}
function fmShadowD(c,rx,ry,dx){c.save();c.translate(dx||0,4);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,2,0,0,rx);g.addColorStop(0,'rgba(35,22,5,.34)');g.addColorStop(1,'rgba(35,22,5,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,7);c.fill();c.restore()}
/* سقف جملوني: الجملون على الوجه الأيسر، والحافة العليا موازية لـ u */
function fmGable(c,u,v,z,a,b,RH,o,cBack,cFront,cGable,lines){const s=fmS,a2=a+o,b2=b+o;
 const L=s(u-a2,v+b2,z-1),F=s(u+a2,v+b2,z-1),R=s(u+a2,v-b2,z-1),B=s(u-a2,v-b2,z-1),m1=s(u-a2,v,z+RH),m2=s(u+a2,v,z+RH);
 fmQ(c,cBack,B,R,m2,m1);
 // واجهة الجملون الظاهرة (+u) تُغلق الفراغ بين الجدار والسقف
 const G1=s(u+a,v+b,z),G2=s(u+a,v-b,z),G3=s(u+a,v,z+RH-1);fmQ(c,cGable?fmShade(cGable,-.16):fmShade(cBack,-.1),[G1[0],G1[1]+1],[G2[0],G2[1]+1],G3);
 if(cGable){const W=s(u+a,v,z+RH*.45);c.fillStyle='rgba(40,30,20,.55)';c.beginPath();c.arc(W[0],W[1],2.6,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(W[0]-.6,W[1]-.6,1,0,7);c.fill()}
 fmQ(c,cFront,L,F,m2,m1);
 // سماكة الحافة (إفريز) لمظهر احترافي
 fmQ(c,fmShade(cFront,-.35),L,F,[F[0],F[1]+2.2],[L[0],L[1]+2.2]);fmQ(c,fmShade(cBack,-.3),F,R,[R[0],R[1]+2.2],[F[0],F[1]+2.2]);
 fmQs(c,fmShade(cFront,-.3),1.6,F,m2,R);
 if(lines){c.save();c.beginPath();c.moveTo(...L);c.lineTo(...F);c.lineTo(...m2);c.lineTo(...m1);c.closePath();c.clip();c.strokeStyle=lines;c.lineWidth=1;
  for(let i=1;i<7;i++){const k=i/7;fmQs(c,lines,1,fmLp(L,m1,k),fmLp(F,m2,k))}
  c.globalAlpha=.5;for(let i=1;i<14;i++){const k=i/14;fmQs(c,lines,.8,fmLp(L,F,k),fmLp(m1,m2,k))}c.restore()}
 fmQs(c,'rgba(255,255,255,.35)',1.4,m1,m2);fmQs(c,'rgba(0,0,0,.25)',1.2,L,F)}
/* قرميد/طوب على وجه */
function fmBricks(c,F,z0,z1,rows,cols,col){c.save();const P=[F(0,z0),F(1,z0),F(1,z1),F(0,z1)];c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
 for(let r=0;r<rows;r++){const z=z0+(z1-z0)*r/rows;fmQs(c,col,.8,F(0,z),F(1,z));for(let k=0;k<cols;k++){const kk=(k+(r%2?.5:0))/cols;if(kk<1)fmQs(c,col,.8,F(kk,z),F(kk,z+(z1-z0)/rows))}}c.restore()}
/* أسطوانة: (u,v) المركز، r نصف القطر، من z0 بارتفاع H */
function fmCyl(c,u,v,z0,r,H,side,top){const [x,y]=fmS(u,v,z0),ry=r/2;c.fillStyle=side;c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI);c.lineTo(x-r,y-H);c.ellipse(x,y-H,r,ry,0,Math.PI,0,true);c.closePath();c.fill();
 if(top){c.fillStyle=top;c.beginPath();c.ellipse(x,y-H,r,ry,0,0,7);c.fill()}}
const fmCylG=(c,u,v,r,a,b,m)=>{const x=fmS(u,v,0)[0];return fmHG(c,x-r,x+r,a,b,m)};

/* ================= المعامل ================= */
/* ألوان العصّارة حسب الفاكهة التي تُعصر: طماطم، فراولة، تمر */
const FM_JT={sauce:{wl:['#f2604c','#c9352a'],wr:['#d8402f','#a8261c'],bd:['#8e1c14','#74150f'],lq:['#ff5a4a','#b81d12','#ff3b2b'],tp:'#ff7a6b',bl:['#ff7a68','#c0221a'],gb:'#f6d2c8',bu:'255,205,195'},
 juice:{wl:['#ff7a96','#e0456a'],wr:['#ec5479','#c12f55'],bd:['#9a1f3f','#7d1832'],lq:['#ff6a8a','#c4153f','#ff4572'],tp:'#ff8fa8',bl:['#ff6b7f','#c8102e'],gb:'#ffd6e0',bu:'255,210,220'},
 dibs:{wl:['#b06a34','#86481c'],wr:['#985626','#6e3a14'],bd:['#4e2a0e','#3e200a'],lq:['#9a5420','#4a2208','#7a3c12'],tp:'#a8642e',bl:['#b8692b','#5a2a0c'],gb:'#ecd2b4',bu:'235,200,160'}};
function fmJT(o,st){if(o.f!=='juicer')return'';const q=o.q||[];if(!q.length)return'sauce';const r=FM_FAC.juicer.r[q[Math.min(st.done||0,q.length-1)]];return r&&FM_JT[r.o]?r.o:'sauce'}
function fmFacRaw(c,f,night,tn){const J=FM_JT[tn]||FM_JT.sauce;
 if(f==='bakery'){fmShadowD(c,62,28,6);
  const u=0,v=0,a=26,b=20,H=30;
  fmIB(c,u,v,0,a+1,b+1,4,null,'#8f8578','#6d6458');
  fmIB(c,u,v,4,a,b,H-4,null,fmVG(c,-60,20,'#d27250','#a94b2d'),fmVG(c,-60,20,'#ad5434','#80371f'));
  const FL=fmFL(u,v,a,b),FR=fmFR(u,v,a,b);fmBricks(c,FL,4,H,7,7,'rgba(255,220,190,.28)');fmBricks(c,FR,4,H,7,6,'rgba(255,220,190,.2)');
  // باب الفرن المقوّس مع اللهب
  const d0=FL(.18,4),d1=FL(.5,4),d2=FL(.5,19),d3=FL(.18,19);fmQ(c,'#e3d6c2',fmLp(d0,d1,-.12),fmLp(d1,d0,-.12),[d2[0]+2,d2[1]-5],[d3[0]-2,d3[1]-5]);
  const g=c.createRadialGradient((d0[0]+d1[0])/2,(d0[1]+d2[1])/2,1,(d0[0]+d1[0])/2,(d0[1]+d2[1])/2,14);g.addColorStop(0,'#ffe08a');g.addColorStop(.45,'#ff8a2a');g.addColorStop(1,'#5a1e08');
  c.fillStyle=g;c.beginPath();c.moveTo(...d0);c.lineTo(...d1);c.lineTo(...d2);c.quadraticCurveTo((d2[0]+d3[0])/2,(d2[1]+d3[1])/2-8,...d3);c.closePath();c.fill();
  // نافذة ومظلة مخططة
  fmWin(c,FR,.32,.78,13,25,['#bfe3f4','#7fb6d6'],'#f2e6d0',night);
  for(let i=0;i<6;i++){const k0=.26+i*.09,k1=k0+.09,p0=FR(k0,28),p1=FR(k1,28),o=[5,3];fmQ(c,i%2?'#fff6e6':'#c0392b',p0,p1,[p1[0]+o[0],p1[1]+o[1]+3],[p0[0]+o[0],p0[1]+o[1]+3])}
  // لافتة خشبية برغيف
  const sp=FL(.82,22);fmQ(c,'#6b4224',[sp[0]-9,sp[1]-5],[sp[0]+9,sp[1]+4],[sp[0]+9,sp[1]+13],[sp[0]-9,sp[1]+4]);fmBall(c,sp[0],sp[1]+4,4.2,'#f1c27d','#b8742e');
  fmGable(c,u,v,H,a,b,22,4,'#8f3422','#c2523a','#b65a3a','rgba(80,20,10,.45)');
  // مدخنة طوب
  fmIB(c,8,-6,H+6,4,4,22,'#3a2a22','#b0553a','#86391f');fmIB(c,8,-6,H+27,5,5,3,'#9a9086','#c9c0b4','#a39a8e');
 }
 else if(f==='dairy'){fmShadowD(c,64,28,8);
  const u=-6,v=4,a=22,b=18,H=28;
  fmIB(c,u,v,0,a+1,b+1,3,null,'#9aa4ae','#7d8791');
  fmIB(c,u,v,3,a,b,H-3,null,fmVG(c,-50,20,'#fbfaf6','#e1ddd3'),fmVG(c,-50,20,'#dcd8ce','#bdb8ac'));
  const FL=fmFL(u,v,a,b),FR=fmFR(u,v,a,b);
  // باب الحظيرة الأزرق مع إطار X
  const D=[FL(.22,3),FL(.62,3),FL(.62,21),FL(.22,21)];fmQ(c,'#3d6fb8',...D);fmQs(c,'#f4f2ec',1.6,D[0],D[2]);fmQs(c,'#f4f2ec',1.6,D[1],D[3]);fmQs(c,'#f4f2ec',2,D[0],D[1],D[2],D[3],D[0]);
  fmWin(c,FL,.75,.92,14,22,['#cfe9f7','#8cc0de'],'#3d6fb8',night);
  for(const k of [.15,.45,.75])fmWin(c,FR,k,k+.17,13,21,['#cfe9f7','#8cc0de'],'#3d6fb8',night,0);
  fmQ(c,'#3d6fb8',FL(0,H-4),FL(1,H-4),FL(1,H),FL(0,H));fmQ(c,'#2f5a98',FR(0,H-4),FR(1,H-4),FR(1,H),FR(0,H));
  fmGable(c,u,v,H,a,b,17,3,'#2c5591','#4a7fcc','#f0eee8','rgba(20,40,80,.35)');
  // صومعتان معدنيتان
  for(const [su,sv,r,h] of [[30,-14,10,58],[30,8,12,44]]){fmCyl(c,su,sv,0,r,h,fmCylG(c,su,sv,r,'#f4f7fa','#8794a2','#dfe6ec'));
   const [x,y]=fmS(su,sv,0);c.strokeStyle='rgba(70,85,100,.35)';c.lineWidth=1;for(let z=7;z<h;z+=8){c.beginPath();c.ellipse(x,y-z,r,r/2,0,0,Math.PI);c.stroke()}
   const dg=c.createRadialGradient(x-r*.35,y-h-r*.5,1,x,y-h,r*1.1);dg.addColorStop(0,'#ffffff');dg.addColorStop(1,'#7f8c99');c.fillStyle=dg;c.beginPath();c.ellipse(x,y-h,r,r/2,0,0,Math.PI);c.ellipse(x,y-h,r,r*.85,0,Math.PI,0);c.fill();
   fmQs(c,'#6c7884',1.2,[x+r*.55,y-2],[x+r*.55,y-h+2]);for(let z=4;z<h-2;z+=5)fmQs(c,'#6c7884',.9,[x+r*.4,y-z],[x+r*.7,y-z]);
   c.fillStyle='#3d6fb8';c.beginPath();c.ellipse(x,y-h*.62,r,r/2,0,0,Math.PI);c.lineTo(x-r,y-h*.62-4);c.ellipse(x,y-h*.62-4,r,r/2,0,Math.PI,0,true);c.fill()}
  fmQs(c,'#9aa4ae',3,fmS(20,-6,30),fmS(5,-6,30),fmS(5,-6,26));
  // جرّة حليب
  const [mx,my]=fmS(-4,30,0);c.fillStyle=fmHG(c,mx-4,mx+4,'#ffffff','#9aa6b2');c.fillRect(mx-4,my-11,8,11);c.fillStyle='#c8d0d8';c.fillRect(mx-2.5,my-14,5,3);
 }
 else if(f==='juicer'){fmShadowD(c,62,28,6);
  const u=-8,v=-2,a=22,b=20,H=30;
  fmIB(c,u,v,0,a,b,H,null,fmVG(c,-50,20,...J.wl),fmVG(c,-50,20,...J.wr));
  const FL=fmFL(u,v,a,b),FR=fmFR(u,v,a,b);
  fmQ(c,J.bd[0],FL(0,0),FL(1,0),FL(1,5),FL(0,5));fmQ(c,J.bd[1],FR(0,0),FR(1,0),FR(1,5),FR(0,5));
  // باب لفّاف
  const D=[FL(.2,0),FL(.6,0),FL(.6,20),FL(.2,20)];fmQ(c,'#9aa4ae',...D);for(let z=2;z<20;z+=2.5)fmQs(c,'rgba(60,70,80,.45)',.8,FL(.2,z),FL(.6,z));
  fmWin(c,FL,.72,.92,12,22,['#d7efe6','#9bcfbd'],'#fff1e0',night);fmWin(c,FR,.2,.48,12,22,['#d7efe6','#9bcfbd'],'#fff1e0',night);fmWin(c,FR,.58,.86,12,22,['#d7efe6','#9bcfbd'],'#fff1e0',night);
  // سقف معدني مموّج
  fmGable(c,u,v,H,a,b,14,3,'#7f8b96','#b4bec7',J.gb,null);
  {const s=fmS,a2=a+3,b2=b+3,L=s(u-a2,v+b2,H-1),F=s(u+a2,v+b2,H-1),m1=s(u-a2,v,H+14),m2=s(u+a2,v,H+14);for(let i=1;i<18;i++){const k=i/18;fmQs(c,i%2?'rgba(255,255,255,.45)':'rgba(60,70,80,.3)',1,fmLp(L,F,k),fmLp(m1,m2,k))}}
  // خزان عصير زجاجي
  const tu=24,tv=18,r=13,h=40,[x,y]=fmS(tu,tv,6);
  for(const [lu,lv] of [[-8,-8],[8,-8],[-8,8],[8,8]])fmQs(c,'#7f8b96',2,fmS(tu+lu*.7,tv+lv*.7,0),fmS(tu+lu*.7,tv+lv*.7,7));
  c.fillStyle='rgba(200,230,240,.35)';c.beginPath();c.ellipse(x,y,r,r/2,0,0,Math.PI);c.lineTo(x-r,y-h);c.ellipse(x,y-h,r,r/2,0,Math.PI,0,true);c.closePath();c.fill();
  const lv=h*.62,jg=fmHG(c,x-r,x+r,...J.lq);c.fillStyle=jg;c.beginPath();c.ellipse(x,y,r,r/2,0,0,Math.PI);c.lineTo(x-r,y-lv);c.ellipse(x,y-lv,r,r/2,0,Math.PI,0,true);c.closePath();c.fill();
  c.fillStyle=J.tp;c.beginPath();c.ellipse(x,y-lv,r,r/2,0,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2.2;c.beginPath();c.moveTo(x-r*.55,y-4);c.lineTo(x-r*.55,y-h+3);c.stroke();
  c.fillStyle=fmHG(c,x-r,x+r,'#e8edf1','#7f8b96');c.beginPath();c.ellipse(x,y-h,r+1,(r+1)/2,0,0,7);c.fill();c.fillStyle='#5f6b76';c.fillRect(x-1.5,y-h-7,3,6);
  fmQs(c,'#8b97a2',3,[x-r,y-h*.4],fmS(u+a,v+8,18));
  // صناديق برتقال
  for(const [cu,cv] of [[-2,26],[8,28]]){fmIB(c,cu,cv,0,5,4,6,'#b98a52','#a87843','#8b6235');const [ox,oy]=fmS(cu,cv,6);for(const [dx,dy] of [[-3,0],[0,-1],[3,0],[0,1.5]])fmBall(c,ox+dx,oy+dy-1.5,2.4,...J.bl)}
 }
 else if(f==='loom'){fmShadowD(c,66,30,4);
  const u=0,v=0,a=28,b=20,H=26;
  fmIB(c,u,v,0,a+1,b+1,4,null,'#8c8494','#6f6878');
  fmIB(c,u,v,4,a,b,H-4,null,fmVG(c,-50,20,'#e7e0ee','#c6bcd4'),fmVG(c,-50,20,'#c4b8d4','#a395b8'));
  const FL=fmFL(u,v,a,b),FR=fmFR(u,v,a,b);fmBricks(c,FL,4,H,5,8,'rgba(90,70,120,.18)');fmBricks(c,FR,4,H,5,6,'rgba(90,70,120,.14)');
  for(const k of [.08,.38,.68])fmWin(c,FL,k,k+.22,9,21,['#dfe9f7','#9fb2d6'],'#6c4b91',night);
  for(const k of [.12,.56])fmWin(c,FR,k,k+.3,9,21,['#dfe9f7','#9fb2d6'],'#6c4b91',night);
  // سقف منشاري بثلاث أسنان
  const P=(ka,kb,z)=>fmS(u-a+2*a*ka,v+b-2*b*kb,H+z);
  fmQ(c,'#6a5c80',P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0));
  for(let i=0;i<3;i++){const a0=i/3,a1=(i+1)/3,T=13;
   fmQ(c,i%2?'#77688e':'#7f7097',P(a0,0,0),P(a0,1,0),P(a1,1,T),P(a1,0,T));
   const gg=c.createLinearGradient(0,P(a1,0,T)[1],0,P(a1,0,0)[1]);gg.addColorStop(0,night?'#ffe3a0':'#d6ecff');gg.addColorStop(1,night?'#ffb84d':'#8fb7e0');
   fmQ(c,gg,P(a1,0,T),P(a1,1,T),P(a1,1,0),P(a1,0,0));for(let j=1;j<5;j++)fmQs(c,'#5d4a7a',.9,P(a1,j/5,0),P(a1,j/5,T));
   fmQ(c,'#d9cfe6',P(a0,0,0),P(a1,0,T),P(a1,0,0));fmQs(c,'#5d4a7a',1.2,P(a0,0,0),P(a1,0,T),P(a1,1,T))}
  fmQ(c,'#5d4a7a',P(0,0,0),P(1,0,0),[P(1,0,0)[0],P(1,0,0)[1]+2],[P(0,0,0)[0],P(0,0,0)[1]+2]);
  // بكرة خيط كبيرة
  const [sx,sy]=fmS(-10,30,0);c.fillStyle='#8b5a2b';c.beginPath();c.ellipse(sx,sy-1,9,4.5,0,0,7);c.fill();c.fillStyle=fmHG(c,sx-7,sx+7,'#c39be6','#6c3ea0','#a46bd1');c.fillRect(sx-7,sy-17,14,16);
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=.8;for(let z=3;z<16;z+=2.2){c.beginPath();c.moveTo(sx-7,sy-z);c.lineTo(sx+7,sy-z-1);c.stroke()}c.fillStyle='#a8743f';c.beginPath();c.ellipse(sx,sy-17,9,4.5,0,0,7);c.fill();c.fillStyle='#5a3a1e';c.beginPath();c.ellipse(sx,sy-17,2.5,1.3,0,0,7);c.fill();
 }
 else if(f==='candy'){fmShadowD(c,66,30,4);
  const u=-6,v=-2,a=24,b=20,H=30,s=fmS;
  fmIB(c,u,v,0,a+1,b+1,3,null,'#ffffff','#e8e2ee');
  fmIB(c,u,v,3,a,b,H-3,null,fmVG(c,-50,20,'#a4ecdb','#5cc7ad'),fmVG(c,-50,20,'#ffbdd5','#f07aa8'));
  const FL=fmFL(u,v,a,b),FR=fmFR(u,v,a,b);
  for(let i=0;i<10;i++){const k0=i/10,k1=(i+1)/10,cl=i%2?'#ffffff':'#ff4d7d';fmQ(c,cl,FL(k0,3),FL(k1,3),FL(k1,7),FL(k0,7));fmQ(c,cl,FR(k0,3),FR(k1,3),FR(k1,7),FR(k0,7))}
  const dc=['#ffffff','#ffe66d','#ff7aa8','#ffffff','#b48cff'];for(let i=0;i<8;i++)for(let j=0;j<3;j++){if((i+j)%2)continue;const p=FL(.06+i*.125,10+j*6.5);c.fillStyle=dc[(i*3+j)%5];c.beginPath();c.ellipse(p[0],p[1],1.9,1.4,-.45,0,7);c.fill()}
  {const p=FL(.5,19);c.fillStyle='#ffffff';c.beginPath();c.ellipse(p[0],p[1],7,6.2,-.45,0,7);c.fill();const g=c.createLinearGradient(0,p[1]-6,0,p[1]+6);g.addColorStop(0,night?'#fff0c0':'#e9f6fb');g.addColorStop(1,night?'#ffc86b':'#a9d8ec');c.fillStyle=g;c.beginPath();c.ellipse(p[0],p[1],5.2,4.6,-.45,0,7);c.fill();
   c.fillStyle='#ff5d8f';c.beginPath();c.arc(p[0]-1.5,p[1]+1,1.6,0,7);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(p[0]+1.8,p[1],1.5,0,7);c.fill()}
  const D=[FR(.3,7),FR(.62,7),FR(.62,22),FR(.3,22)];fmQ(c,'#ffffff',...D.map((p,i)=>[p[0]+(i===0||i===3?-1.3:1.3),p[1]+(i<2?1.3:-1.3)]));fmQ(c,'#c2457a',...D);
  fmQs(c,'rgba(255,255,255,.55)',1,fmLp(D[0],D[1],.5),fmLp(D[3],D[2],.5));{const p=fmLp(D[2],D[3],.5);c.fillStyle='#ffd23f';c.beginPath();c.arc(p[0],p[1]+4,2.2,0,7);c.fill()}
  fmWin(c,FR,.72,.92,12,21,['#e9f6fb','#bfe2f0'],'#ffffff',night);fmWin(c,FR,.06,.22,12,21,['#e9f6fb','#bfe2f0'],'#ffffff',night);
  fmGable(c,u,v,H,a,b,16,3,'#e64f86','#ff7fae','#fff0f6',null);
  {const a2=a+3,b2=b+3,L=s(u-a2,v+b2,H-1),F=s(u+a2,v+b2,H-1),m1=s(u-a2,v,H+16),m2=s(u+a2,v,H+16);for(let i=0;i<12;i+=2){const k0=i/12,k1=(i+1)/12;fmQ(c,'rgba(255,255,255,.85)',fmLp(L,F,k0),fmLp(L,F,k1),fmLp(m1,m2,Math.min(1,k1+.06)),fmLp(m1,m2,Math.min(1,k0+.06)))}
   for(let i=0;i<14;i++){const p=fmLp(L,F,(i+.5)/14);c.fillStyle='#ffffff';c.beginPath();c.arc(p[0],p[1]+1.8,1.9+(i%3===0?.9:0),0,Math.PI);c.fill()}
   const A=fmLp(m1,m2,.55);fmQs(c,'#ffffff',2,A,[A[0],A[1]-14]);const lx=A[0],ly=A[1]-20;const cols=['#ff5d8f','#ffd23f','#5fd0f0','#9b6bff'];for(let k=4;k>0;k--){c.fillStyle=cols[k%4];c.beginPath();c.arc(lx,ly,k*1.9,0,7);c.fill()}
   c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.2;c.beginPath();for(let k=0;k<3.2*Math.PI;k+=.2){const rr=k*.75;c.lineTo(lx+Math.cos(k)*rr,ly+Math.sin(k)*rr)}c.stroke();
   const Cc=fmLp(m1,m2,.15);c.fillStyle='#ff9ec4';c.beginPath();c.moveTo(Cc[0]-5,Cc[1]);c.lineTo(Cc[0]+5,Cc[1]);c.lineTo(Cc[0]+3.6,Cc[1]-7);c.lineTo(Cc[0]-3.6,Cc[1]-7);c.closePath();c.fill();
   c.fillStyle='#fff8f0';c.beginPath();c.ellipse(Cc[0],Cc[1]-8,5.6,4.2,0,Math.PI,0);c.fill();c.beginPath();c.ellipse(Cc[0],Cc[1]-11,3.6,3,0,Math.PI,0);c.fill();fmBall(c,Cc[0],Cc[1]-14.5,1.9,'#ff9a9a','#c0182a')}
  const tu=26,tv=16,r=11,h=30,[x,y]=s(tu,tv,4);
  c.fillStyle='rgba(225,240,250,.55)';c.beginPath();c.ellipse(x,y,r,r/2,0,0,Math.PI);c.lineTo(x-r,y-h);c.ellipse(x,y-h,r,r/2,0,Math.PI,0,true);c.closePath();c.fill();
  const lv=h*.7,jg=fmHG(c,x-r,x+r,'#c08ae8','#5a1f8a','#9a50d0');c.fillStyle=jg;c.beginPath();c.ellipse(x,y,r,r/2,0,0,Math.PI);c.lineTo(x-r,y-lv);c.ellipse(x,y-lv,r,r/2,0,Math.PI,0,true);c.closePath();c.fill();
  c.fillStyle='#b072e0';c.beginPath();c.ellipse(x,y-lv,r,r/2,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(x-r*.55,y-3);c.lineTo(x-r*.55,y-h+3);c.stroke();
  c.fillStyle='#ffffff';c.beginPath();c.ellipse(x,y-h-1,r+2.5,(r+2.5)/2,0,0,7);c.fill();c.save();c.beginPath();c.ellipse(x,y-h-1,r+2.5,(r+2.5)/2,0,0,7);c.clip();c.fillStyle='#e8394a';for(let i=-4;i<4;i++)for(let j=-2;j<2;j++)if((i+j)&1)c.fillRect(x+i*3.4,y-h-1+j*3.4,3.4,3.4);c.restore();
  fmQs(c,'#f0a0c0',3,[x-r,y-h*.45],FR(.02,20));
  for(const [lu,lv2,col] of [[-14,30,'#ff5d8f'],[2,33,'#5fd0f0']]){const [px,py]=s(lu,lv2,0);fmQs(c,'#ffffff',1.6,[px,py],[px,py-13]);c.fillStyle=col;c.beginPath();c.arc(px,py-16,4.6,0,7);c.fill();c.strokeStyle='#ffffff';c.lineWidth=1;c.beginPath();for(let k=0;k<2.6*Math.PI;k+=.25){const rr=k*.55;c.lineTo(px+Math.cos(k)*rr,py-16+Math.sin(k)*rr)}c.stroke()}
  for(const [gu,gv,col] of [[-4,28,'#ffd23f'],[-22,26,'#61d983'],[10,30,'#9b6bff'],[-8,34,'#ff9f43']]){const [px,py]=s(gu,gv,0);c.fillStyle=col;c.beginPath();c.ellipse(px,py,3.2,2.6,0,Math.PI,0);c.fill();c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.arc(px-1,py-1.4,.9,0,7);c.fill()}
 }
 else if(f==='sweets'){fmShadowD(c,60,28,4);
  const u=0,v=0,a=24,b=20,H=30;
  fmIB(c,u,v,0,a+1,b+1,3,null,'#f2f0ec','#d8d4cc');
  fmIB(c,u,v,3,a,b,H-3,null,fmVG(c,-50,20,'#fbd3e0','#efa9c0'),fmVG(c,-50,20,'#eeaec4','#d6829f'));
  const FL=fmFL(u,v,a,b),FR=fmFR(u,v,a,b);
  // واجهة عرض بالحلوى
  const W=[FL(.12,5),FL(.72,5),FL(.72,20),FL(.12,20)];fmQ(c,'#ffffff',...W.map((p,i)=>[p[0]+(i===0||i===3?-1.5:1.5),p[1]+(i<2?1.5:-1.5)]));
  const wg=c.createLinearGradient(0,W[3][1],0,W[0][1]);wg.addColorStop(0,night?'#fff0c0':'#e9f6fb');wg.addColorStop(1,night?'#ffc86b':'#bfe2f0');fmQ(c,wg,...W);
  const cols=['#ff5d8f','#ffd23f','#5fd0f0','#9b6bff','#61d983','#ff9f43'];for(let i=0;i<6;i++){const p=FL(.17+i*.095,8+(i%2)*4);fmBall(c,p[0],p[1],2.6,'#ffffff',cols[i])}
  {const p=FL(.42,13);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(p[0]-3,p[1]-9,6,9);}
  // باب زجاجي
  const D=[FR(.3,3),FR(.6,3),FR(.6,22),FR(.3,22)];fmQ(c,'#ffffff',...D);fmQ(c,night?'#ffd98a':'#bfe2f0',fmLp(D[0],D[1],.15),fmLp(D[0],D[1],.85),fmLp(D[3],D[2],.85),fmLp(D[3],D[2],.15));
  fmWin(c,FR,.7,.9,12,21,['#e9f6fb','#bfe2f0'],'#ffffff',night);
  // مظلة مخططة بحافة مقوّسة
  for(let i=0;i<8;i++){const k0=.06+i*.0875,k1=k0+.0875,p0=FL(k0,25),p1=FL(k1,25),o=[-6,4];const q0=[p0[0]+o[0],p0[1]+o[1]+3],q1=[p1[0]+o[0],p1[1]+o[1]+3];
   fmQ(c,i%2?'#ffffff':'#e84a7f',p0,p1,q1,q0);c.fillStyle=i%2?'#ffffff':'#e84a7f';c.beginPath();c.arc((q0[0]+q1[0])/2,(q0[1]+q1[1])/2,Math.hypot(q1[0]-q0[0],q1[1]-q0[1])/2,0,Math.PI);c.fill()}
  // سقف هرمي بلون النعناع
  const s=fmS,o=3,L=s(u-a-o,v+b+o,H),F=s(u+a+o,v+b+o,H),R=s(u+a+o,v-b-o,H),B=s(u-a-o,v-b-o,H),A=s(u,v,H+26);
  fmQ(c,'#4aa58c',B,R,A);fmQ(c,'#5cb89d',L,B,A);fmQ(c,'#86dcc1',L,F,A);fmQ(c,'#64c2a6',F,R,A);
  for(let i=1;i<5;i++){const k=i/5;fmQs(c,'rgba(255,255,255,.35)',1,fmLp(L,A,k),fmLp(F,A,k),fmLp(R,A,k))}
  // مصّاصة فوق القمة
  fmQs(c,'#ffffff',2,A,[A[0],A[1]-14]);const lx=A[0],ly=A[1]-19;c.fillStyle='#ff5d8f';c.beginPath();c.arc(lx,ly,6.5,0,7);c.fill();c.strokeStyle='#ffffff';c.lineWidth=1.6;c.beginPath();for(let k=0;k<3.2*Math.PI;k+=.2){const rr=k*.62;c.lineTo(lx+Math.cos(k)*rr,ly+Math.sin(k)*rr)}c.stroke();
 }}
/* نقاط الحركة لكل معمل (بإحداثيات الخانة) */
const FM_FA={bakery:{smoke:fmS(8,-6,60),door:fmFL(0,0,26,20)(.34,10),flag:fmS(-26,0,52)},
 dairy:{smoke:fmS(-6,4,50),door:fmFL(-6,4,22,18)(.42,12),flag:fmS(30,-14,64),vent:fmS(-6,4,46)},
 juicer:{door:fmFL(-8,-2,22,20)(.4,10),flag:fmS(-30,-2,46),tank:fmS(24,18,6)},
 loom:{door:fmFL(0,0,28,20)(.19,15),flag:fmS(-28,0,42),spool:fmS(-10,30,0)},
 sweets:{door:fmFR(0,0,24,20)(.45,12),flag:fmS(0,0,64)},
 candy:{door:fmFR(-6,-2,24,20)(.46,12),flag:fmS(-33,-2,40),jar:fmS(26,16,4)}};
function fmFac(c,x,y,f,night,tn){fmSprDraw(c,fmSpr('fac'+f+(night?1:0)+(tn||''),180,170,90,122,k=>fmFacRaw(k,f,night,tn),2.2),x,y)}
function fmFacAnim2(c,f,x,y,t,bz,sd,tn){const J=FM_JT[tn]||FM_JT.sauce;const A=FM_FA[f],P=p=>[x+p[0],y+p[1]];
 // راية ترفرف
 const [fx,fy]=P(A.flag);c.save();c.lineCap='round';c.strokeStyle='#4a3a2a';c.lineWidth=1.5;c.beginPath();c.moveTo(fx,fy);c.lineTo(fx,fy-15);c.stroke();
 const wv=Math.sin(t*4+sd)*2.2;c.fillStyle=tn?J.lq[0]:FM_FAC[f].col;c.beginPath();c.moveTo(fx,fy-15);c.quadraticCurveTo(fx+6,fy-16+wv,fx+12,fy-12+wv*1.4);c.quadraticCurveTo(fx+6,fy-9+wv,fx,fy-8);c.fill();c.restore();
 if(A.smoke&&bz){const [sx,sy]=P(A.smoke);for(let i=0;i<4;i++){const k=(t*.45+i/4)%1;c.fillStyle=`rgba(236,236,236,${.55*(1-k)})`;c.beginPath();c.arc(sx+Math.sin(k*6+i)*3+k*9,sy-k*40,3+k*8,0,7);c.fill()}}
 if(bz){const [dx,dy]=P(A.door);c.save();c.globalCompositeOperation='lighter';const a=.32+.15*Math.sin(t*9+sd)+.06*Math.sin(t*23),g=c.createRadialGradient(dx,dy,1,dx,dy,24);g.addColorStop(0,`rgba(255,175,70,${a})`);g.addColorStop(1,'rgba(255,175,70,0)');c.fillStyle=g;c.fillRect(dx-24,dy-24,48,48);c.restore()}
 if(f==='bakery'&&bz){const [dx,dy]=P(A.door);for(let i=0;i<3;i++){const fl=1+.35*Math.sin(t*14+i*2+sd);c.fillStyle=i===1?'#ffe066':'#ff8a2a';c.beginPath();c.ellipse(dx-4+i*4,dy+4,1.6*fl,3.6*fl,0,0,7);c.fill()}}
 else if(f==='dairy'){const [vx,vy]=P(A.vent);c.fillStyle='#b8c2cc';c.fillRect(vx-4,vy-6,8,6);c.fillStyle='#d9e0e6';c.beginPath();c.ellipse(vx,vy-6,4,2,0,0,7);c.fill();
  const sp=t*(bz?6:1)+sd;for(let i=0;i<3;i++){const ph=(sp+i*2.09)%(Math.PI*2),xx=vx+Math.cos(ph)*3.6;if(Math.sin(ph)>0){c.fillStyle='#6f7a85';c.fillRect(xx-.6,vy-6,1.2,6)}}
  const [lx,ly]=P(A.flag);c.fillStyle=(t*1.5+sd)%2<1?'#ff4d4d':'#7a1f1f';c.beginPath();c.arc(lx+2,ly+1,1.8,0,7);c.fill()}
 else if(f==='juicer'){const [tx,ty]=P(A.tank);const lv=40*.62+Math.sin(t*3+sd)*(bz?1.4:.5);c.save();c.beginPath();c.ellipse(tx,ty,13,6.5,0,0,Math.PI);c.lineTo(tx-13,ty-lv);c.lineTo(tx+13,ty-lv);c.closePath();c.clip();
  if(bz)for(let i=0;i<7;i++){const k=(t*.7+i/7)%1;c.fillStyle=`rgba(${J.bu},${.8*(1-k)})`;c.beginPath();c.arc(tx-8+((i*5)%16),ty-k*lv,1+(i%3)*.5,0,7);c.fill()}c.restore();
  c.fillStyle=J.tp;c.beginPath();c.ellipse(tx,ty-lv,12.5,6,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(tx-3+Math.sin(t*2)*2,ty-lv-1,5,1.6,0,0,7);c.fill()}
 else if(f==='loom'){const [sx,sy]=P(A.spool);c.save();c.beginPath();c.rect(sx-7,sy-17,14,16);c.clip();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;const off=(t*(bz?14:3))%4.4;for(let z=-4;z<20;z+=4.4){c.beginPath();c.moveTo(sx-7,sy-z-off);c.lineTo(sx+7,sy-z-off-1);c.stroke()}c.restore();
  if(bz){const [dx,dy]=P(A.door),k=(Math.sin(t*6+sd)+1)/2;c.fillStyle='#7a3fb0';c.fillRect(dx-7+k*12,dy-1,5,2.2);c.fillStyle='#ffffff';c.fillRect(dx-7+k*12,dy-1,1.6,2.2)}}
 else if(f==='candy'){const [jx,jy]=P(A.jar);for(let i=0;i<6;i++){const k=(t*(bz?.55:.2)+i/6)%1;c.fillStyle=['#ff7aa8','#ffd23f','#7ae5ff','#b87aff','#7aff9b','#ff9f43'][i];c.globalAlpha=1-k;c.beginPath();c.arc(jx-8+i*3.2+Math.sin(k*6+i)*3,jy-38-k*30,1.7,0,7);c.fill()}c.globalAlpha=1}
 else if(f==='sweets'){const [ax,ay]=P(A.flag);for(let i=0;i<5;i++){const k=(t*(bz?.5:.18)+i/5)%1;c.fillStyle=['#ff7aa8','#ffd23f','#7ae5ff','#b87aff','#7aff9b'][i];c.globalAlpha=1-k;c.beginPath();c.arc(ax-14+i*7+Math.sin(k*6+i)*3,ay+20-k*34,1.8,0,7);c.fill()}c.globalAlpha=1}}

/* ================= الزينة ================= */
function fmRockOne(c,x,y,s,seed,cols){const R=fmRng(seed),n=8,pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+R()*.3,r=s*(.78+R()*.3);pts.push([x+Math.cos(a)*r,y-s*.5+Math.sin(a)*r*(Math.sin(a)<0?.95:.45)])}
 const cx=x-s*.18,cy=y-s*.85;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],m=Math.atan2((p[1]+q[1])/2-cy,(p[0]+q[0])/2-cx),l=Math.cos(m+2.2);c.fillStyle=l>.35?cols[0]:l>-.2?cols[1]:l>-.7?cols[2]:cols[3];c.beginPath();c.moveTo(cx,cy);c.lineTo(...p);c.lineTo(...q);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=.6;c.stroke()}}
function fmTuft(c,x,y,s,col){c.strokeStyle=col||'#4f8f2c';c.lineWidth=1.3;c.lineCap='round';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*1.5,y);c.quadraticCurveTo(x+i*2.5,y-s*.6,x+i*3.6,y-s);c.stroke()}}
function fmTulip(c,x,y,h,col,lean){const tx=x+lean,ty=y-h;c.strokeStyle='#3f8a2c';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x,y-h*.5,tx,ty);c.stroke();
 c.fillStyle='#4f9a33';c.beginPath();c.ellipse(x-3,y-h*.35,2,6,-.5,0,7);c.fill();c.beginPath();c.ellipse(x+3,y-h*.3,1.8,5.5,.5,0,7);c.fill();
 const g=c.createLinearGradient(tx-4,ty-8,tx+4,ty+2);g.addColorStop(0,fmShade(col,.35));g.addColorStop(1,fmShade(col,-.25));c.fillStyle=g;
 c.beginPath();c.moveTo(tx-4.2,ty-6);c.quadraticCurveTo(tx-4.8,ty+2,tx,ty+2.2);c.quadraticCurveTo(tx+4.8,ty+2,tx+4.2,ty-6);c.lineTo(tx+2,ty-3.5);c.lineTo(tx,ty-7.5);c.lineTo(tx-2,ty-3.5);c.closePath();c.fill()}
function fmSunfl(c,x,y,h,s){c.strokeStyle='#4b8a2a';c.lineWidth=2.2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y-h*.5,x+1,y-h);c.stroke();c.fillStyle='#4f9a33';for(const [k,d] of [[.35,-1],[.55,1]]){c.beginPath();c.ellipse(x+d*6,y-h*k,6,3,d*.5,0,7);c.fill()}
 const hx=x+1,hy=y-h;for(let i=0;i<16;i++){const a=i/16*Math.PI*2;c.save();c.translate(hx+Math.cos(a)*6*s,hy+Math.sin(a)*5.4*s);c.rotate(a+Math.PI/2);c.fillStyle=i%2?'#ffd23f':'#f4b400';c.beginPath();c.ellipse(0,0,2.1*s,4.4*s,0,0,7);c.fill();c.restore()}
 const g=c.createRadialGradient(hx-1,hy-1,.5,hx,hy,4.6*s);g.addColorStop(0,'#8a5a20');g.addColorStop(1,'#3f2410');c.fillStyle=g;c.beginPath();c.ellipse(hx,hy,4.8*s,4.3*s,0,0,7);c.fill()}
function fmDecoRaw(c,d,night){
 if(d==='rock'){fmShadowD(c,36,14,2);const C=['#d8d2c7','#b6ad9f','#8f8678','#6f675c'];fmRockOne(c,10,-3,14,7,C);fmRockOne(c,-7,3,19,3,C);fmRockOne(c,15,8,9,11,C);fmRockOne(c,-20,10,6,5,C);fmTuft(c,-24,9,9);fmTuft(c,24,11,7,'#5d9e36');fmTuft(c,2,13,6)}
 else if(d==='flower'){fmShadowD(c,30,13,2);fmIB(c,0,0,0,18,10,7,'#5a3a1e',fmVG(c,-10,10,'#9a6838','#7a4c25'),fmVG(c,-10,10,'#7d522b','#5c3a1c'));
  const cols=['#e8344e','#ff8fb2','#ffd23f','#ffffff','#c13bd1','#ff6a3d'];let i=0;for(const vv of [-6,0,6])for(const uu of [-13,-4.5,4,12.5]){const [px,py]=fmS(uu,vv,7);fmTulip(c,px,py,14+((i*7)%5),cols[(i*5+vv)%6<0?0:(i*5+(vv+6))%6],((i*3)%5-2)*.8);i++}}
 else if(d==='sunf'){fmShadowD(c,26,11,2);c.fillStyle='#7a5a32';c.beginPath();c.ellipse(0,2,18,8,0,0,7);c.fill();fmSunfl(c,-9,3,36,1);fmSunfl(c,9,4,30,.9);fmSunfl(c,0,7,44,1.1);fmTuft(c,-16,7,7)}
 else if(d==='cactus'){fmShadowD(c,22,9,3);c.fillStyle='#d9b98a';c.beginPath();c.ellipse(0,3,16,7,0,0,7);c.fill();
  const body=(x,y,w,h)=>{const g=fmHG(c,x-w,x+w,'#7cc35a','#2f7a2e','#5aa845');c.fillStyle=g;c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w,y-h+w);c.arc(x,y-h+w,w,Math.PI,0);c.lineTo(x+w,y);c.closePath();c.fill();c.strokeStyle='rgba(20,70,20,.45)';c.lineWidth=.9;for(const k of [-.5,0,.5]){c.beginPath();c.moveTo(x+k*w,y);c.lineTo(x+k*w,y-h+w*.6);c.stroke()}
   c.fillStyle='rgba(255,255,240,.8)';for(let z=6;z<h-3;z+=6)for(const k of [-.75,.25])c.fillRect(x+k*w,y-z,1,1)};
  body(-12,-14,4,22);c.fillStyle='#4f9a3a';c.fillRect(-12,-16,8,6);body(11,-20,3.6,18);c.fillStyle='#3f8a32';c.fillRect(4,-22,8,5);body(0,2,6.5,46);
  c.fillStyle='#ff6fae';c.beginPath();c.arc(0,-44,2.6,0,7);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(0,-44,1,0,7);c.fill();
  for(const [x,y] of [[-12,6],[13,5],[5,8]])fmBall(c,x,y,1.8,'#cfc6b6','#8f8678')}
 else if(d==='lantern'){fmShadowD(c,16,7,2);fmIB(c,0,0,0,5,5,5,'#b9b0a2','#d6cfc3','#aaa194');c.fillStyle=fmHG(c,-2,2,'#5a5550','#1f1c1a');c.fillRect(-1.6,-48,3.2,44);
  for(const [y,w] of [[-20,4],[-42,3]]){c.fillStyle='#2b2723';c.fillRect(-w,y,w*2,1.6)}
  const y0=-50,lh=16;c.fillStyle='#2b2723';c.beginPath();c.moveTo(-7,y0);c.lineTo(7,y0);c.lineTo(5,y0+3);c.lineTo(-5,y0+3);c.fill();
  const gl=night?['#fff3c4','#ffb84d']:['#fbe7b5','#e0a84a'];for(const [x0,x1,sh] of [[-8,-3,.75],[-3,3,1],[3,8,.8]]){const g=c.createLinearGradient(0,y0-lh,0,y0);g.addColorStop(0,gl[0]);g.addColorStop(1,gl[1]);c.fillStyle=g;c.globalAlpha=sh;c.beginPath();c.moveTo(x0*.8,y0-lh);c.lineTo(x1*.8,y0-lh);c.lineTo(x1,y0-2);c.lineTo(x0,y0-2);c.fill();c.globalAlpha=1}
  c.strokeStyle='#2b2723';c.lineWidth=1.3;for(const x of [-8,-3,3,8]){c.beginPath();c.moveTo(x*.8,y0-lh);c.lineTo(x,y0-2);c.stroke()}
  c.fillStyle='#2b2723';c.beginPath();c.moveTo(-8,y0-lh);c.quadraticCurveTo(0,y0-lh-14,8,y0-lh);c.fill();c.fillStyle='#c9a24a';c.beginPath();c.arc(0,y0-lh-10,2,0,7);c.fill();
  c.strokeStyle='#c9a24a';c.lineWidth=1.4;c.beginPath();c.arc(1.2,y0-lh-16,3,.9,5.4);c.stroke()}
 else if(d==='bench'){fmShadowD(c,30,11,2);const W='#a0703f',Wd='#7a522b',Wl='#c08a52',I='#2e2a27';
  for(const uu of [-15,15])for(const vv of [-4,4])fmIB(c,uu,vv,0,1.2,1.2,9,null,I,'#4a4440');
  for(let k=0;k<4;k++){const vv=-5.5+k*3.6;fmIB(c,0,vv,9,20,1.4,1.6,Wl,W,Wd)}
  for(const uu of [-15,15])fmIB(c,uu,-6.5,9,1,1,13,null,I,'#4a4440');
  for(const z of [14,19]){const P=[fmS(-20,-6.5,z),fmS(20,-6.5,z),fmS(20,-6.5,z+3.6),fmS(-20,-6.5,z+3.6)];fmQ(c,W,...P);fmQs(c,Wd,.8,P[0],P[1])}
  for(const uu of [-17,17]){fmQs(c,I,1.6,fmS(uu,4,9),fmS(uu,4,15),fmS(uu,-6,17))}}
 else if(d==='tent'){fmShadowD(c,46,18,4);const s=fmS;
  fmQ(c,'#b84c2a',s(-10,18,0),s(12,18,0),s(14,32,0),s(-8,32,0));c.strokeStyle='#f1c27d';c.lineWidth=1;fmQs(c,'#f1c27d',1,s(-8,21,0),s(11,21,0));fmQs(c,'#f1c27d',1,s(-6,29,0),s(13,29,0));
  fmQ(c,'#1e1714',s(-28,16,0),s(28,16,0),s(28,16,8),s(-28,16,8));fmQ(c,'#2a211d',s(28,-16,0),s(28,16,0),s(28,16,8),s(28,-16,8));
  const fab=['#3b2f2a','#4a3c35'],str='#d8c3a0';
  fmQ(c,'#2c2320',s(-28,-16,8),s(28,-16,8),s(22,0,28),s(-22,0,28));
  const A=s(-28,16,8),B=s(28,16,8),C=s(22,0,28),D=s(-22,0,28);fmQ(c,fab[1],A,B,C,D);fmQ(c,fab[0],B,s(28,-16,8),C);
  c.save();c.beginPath();c.moveTo(...A);c.lineTo(...B);c.lineTo(...C);c.lineTo(...D);c.closePath();c.clip();for(const k of [.28,.36,.7,.78])fmQs(c,str,1.6,fmLp(A,D,k),fmLp(B,C,k));c.restore();
  fmQs(c,'rgba(255,255,255,.18)',1.4,C,D);
  fmQ(c,'#5a4740',s(-6,16,0),s(6,16,0),s(5,16,8),s(-5,16,8));
  for(const uu of [-28,0,28])fmQs(c,'#8b6440',1.6,s(uu,16,0),s(uu,16,9));
  for(const [uu,vv] of [[-28,16],[28,16],[28,-16]]){const p=s(uu,vv,8),q=s(uu+(uu>0?8:-8),vv+(vv>0?8:-8),0);fmQs(c,'rgba(240,225,190,.7)',.8,p,q)}}
 else if(d==='fount'){fmShadowD(c,40,16,2);const s=fmS;
  fmCyl(c,0,0,0,30,9,fmCylG(c,0,0,30,'#ece6da','#a99f90','#d8d0c2'),'#cfc6b6');const [x,y]=s(0,0,9);
  const wg=c.createRadialGradient(x-6,y-3,2,x,y,25);wg.addColorStop(0,'#9fe3f5');wg.addColorStop(1,'#2f8fbf');c.fillStyle=wg;c.beginPath();c.ellipse(x,y,25,12.5,0,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;c.beginPath();c.ellipse(x,y,16,8,0,0,7);c.stroke();
  fmCyl(c,0,0,9,4,16,fmCylG(c,0,0,4,'#ece6da','#a99f90'));
  const [bx,by]=s(0,0,25);c.fillStyle=fmHG(c,bx-13,bx+13,'#f0eadf','#a99f90','#d8d0c2');c.beginPath();c.ellipse(bx,by,13,6.5,0,0,Math.PI);c.quadraticCurveTo(bx,by+10,bx+13,by);c.fill();
  c.fillStyle='#d2c9b9';c.beginPath();c.ellipse(bx,by,13,6.5,0,0,7);c.fill();c.fillStyle='#62bfe0';c.beginPath();c.ellipse(bx,by,10.5,5,0,0,7);c.fill();
  fmCyl(c,0,0,25,2,7,'#cfc6b6','#e6dfd3')}
 else if(d==='hut'){fmShadowD(c,40,16,4);fmCyl(c,0,0,0,24,22,fmCylG(c,0,0,24,'#e7c79c','#9e7246','#d2ab7b'));
  const [x,y]=fmS(0,0,0);const R=fmRng(4);c.fillStyle='rgba(120,80,40,.25)';for(let i=0;i<40;i++){const a=R()*Math.PI,xx=x+Math.cos(a)*24*R(),yy=y+Math.sin(a)*12-R()*20;c.fillRect(xx,yy,1.4,1)}
  c.fillStyle='#4a2e18';c.beginPath();c.moveTo(x-6,y+11);c.lineTo(x-6,y-1);c.arc(x,y-1,6,Math.PI,0);c.lineTo(x+6,y+11);c.fill();c.fillStyle='#6b4224';c.fillRect(x-1,y-7,2,18);
  const ap=[x,y-62],yb=y-20,rx=31;const g=fmHG(c,x-rx,x+rx,'#f0d48b','#9c7a35','#d9b664');c.fillStyle=g;c.beginPath();c.moveTo(...ap);c.lineTo(x-rx,yb);c.ellipse(x,yb,rx,rx/2,0,Math.PI,0,true);c.closePath();c.fill();
  c.strokeStyle='rgba(110,80,30,.45)';c.lineWidth=.8;for(let i=0;i<=24;i++){const a=Math.PI*i/24,ex=x-Math.cos(a)*rx,ey=yb+Math.sin(a)*rx/2;c.beginPath();c.moveTo(ap[0],ap[1]);c.lineTo(ex,ey);c.stroke()}
  c.fillStyle='#c9a650';for(let i=0;i<=30;i++){const a=Math.PI*i/30,ex=x-Math.cos(a)*rx,ey=yb+Math.sin(a)*rx/2;c.beginPath();c.moveTo(ex-2,ey);c.lineTo(ex,ey+4+(i%2)*2);c.lineTo(ex+2,ey);c.fill()}
  c.fillStyle='#8b6440';c.beginPath();c.ellipse(ap[0],ap[1]+3,3,1.5,0,0,7);c.fill()}
 else if(d==='tractor'){fmShadowD(c,36,14,0);
  const wheel=(u,v,z,r,w,rim)=>{const [x,y]=fmS(u,v,z);c.save();c.transform(1,.5,0,1,x,y);c.fillStyle='#1d1b1a';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle='#3a3633';c.lineWidth=1.2;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;c.beginPath();c.moveTo(Math.cos(a)*(r-2.2),Math.sin(a)*(r-2.2));c.lineTo(Math.cos(a)*r,Math.sin(a)*r);c.stroke()}
   c.fillStyle=rim;c.beginPath();c.arc(0,0,r*.55,0,7);c.fill();c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(0,0,r*.25,0,7);c.fill();c.restore()};
  wheel(-12,-9,12,12,0,'#e3b02a');wheel(14,-8,6,6,0,'#e3b02a');
  fmIB(c,0,0,4,18,6,5,'#4a4440','#3a3633','#2a2725');
  fmIB(c,8,0,9,10,5.5,10,'#e0452f',fmVG(c,-30,0,'#e74c35','#b22d1c'),fmVG(c,-30,0,'#c43a26','#8f2214'));
  {const F=fmFR(8,0,10,5.5);for(let i=0;i<5;i++)fmQs(c,'#2a2725',1,F(.15,11+i*1.6),F(.85,11+i*1.6));const h1=F(.15,16),h2=F(.85,16);fmBall(c,h1[0],h1[1],1.6,'#ffffff','#ffd23f');fmBall(c,h2[0],h2[1],1.6,'#ffffff','#ffd23f')}
  fmQs(c,'#cfd4d8',2.2,fmS(12,-2,19),fmS(12,-2,34));fmQs(c,'#2a2725',2.6,fmS(12,-2,33),fmS(12,-2,36));
  fmIB(c,-10,0,9,7,6,8,null,'#c43a26','#8f2214');fmIB(c,-10,0,17,7,6,2,'#3a3633','#2a2725','#2a2725');
  for(const [uu,vv] of [[-17,-6],[-3,-6],[-17,6],[-3,6]])fmQs(c,'#2a2725',1.4,fmS(uu,vv,19),fmS(uu,vv,35));
  {const g='rgba(190,225,240,.45)';fmQ(c,g,fmS(-17,6,19),fmS(-3,6,19),fmS(-3,6,35),fmS(-17,6,35));fmQ(c,g,fmS(-3,-6,19),fmS(-3,6,19),fmS(-3,6,35),fmS(-3,-6,35))}
  fmIB(c,-10,0,35,8.5,7.5,2.2,'#fbf7ee','#e6e0d2','#cfc8b8');
  wheel(-12,9,12,12,0,'#ffc533');wheel(14,8,6,6,0,'#ffc533')}}
function fmDeco(c,x,y,d,night){fmSprDraw(c,fmSpr('dc'+d+(d==='lantern'&&night?1:0),140,140,70,104,k=>fmDecoRaw(k,d,night),2.2),x,y)}

/* أرض الزراعة: الأراضي المتجاورة تصير حقلاً واحداً، وحوله حافة عشب. m: جيران من نوع أرض (يمين،أمام،خلف،يسار) */
function fmPlotSpr(m,wet,v){return fmSpr('pl'+m+wet+v,144,104,72,50,c=>fmPlotRaw(c,m,wet,v),2)}
function fmPlotRaw(c,m,wet,v){const w=64,h=32,H=6,R=fmRng(v*7919+13),L2=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],
 T=[0,-h],Rv=[w,0],B=[0,h],Lv=[-w,0],nR=m&1,nB=m&2,nT=m&4,nL=m&8,top=wet?'#3a2210':'#5d381b';
 const quad=(P,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(...P[0]);for(const q of P.slice(1))c.lineTo(...q);c.closePath();c.fill()};
 if(!nB)quad([Lv,B,[0,h+H],[-w,H]],wet?'#2e1a0b':'#5a3519');if(!nR)quad([B,Rv,[w,H],[0,h+H]],wet?'#22130a':'#452812');
 quad([T,Rv,B,Lv],top);c.strokeStyle=top;c.lineWidth=1.2;c.stroke();
 c.save();c.clip();const cl=wet?['#24140a','#4a2c15','#2e1a0b']:['#82532d','#46290f','#93623a','#6b4222'];
 for(let i=0;i<5;i++){const f=(i+.5)/5,a=L2(T,Lv,f),b=L2(Rv,B,f);c.lineCap='round';c.strokeStyle=wet?'rgba(10,5,2,.75)':'rgba(35,18,6,.8)';c.lineWidth=5.6;c.beginPath();c.moveTo(a[0]+1,a[1]+2.2);c.lineTo(b[0]+1,b[1]+2.2);c.stroke();
  c.strokeStyle=wet?'#4a2c15':'#774a27';c.lineWidth=3.6;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();c.strokeStyle=wet?'rgba(110,80,45,.3)':'rgba(200,150,100,.4)';c.lineWidth=1.1;c.beginPath();c.moveTo(a[0],a[1]-1.2);c.lineTo(b[0],b[1]-1.2);c.stroke()}
 for(let i=0;i<45;i++){const u=R()*2-1,q=R()*2-1;if(Math.abs(u)+Math.abs(q)>.9)continue;c.fillStyle=cl[R()*cl.length|0];c.beginPath();c.ellipse(u*w,q*h,1+R()*1.6,.8+R()*1.1,0,0,7);c.fill()}
 c.restore();const col=['#4f8f2a','#6fb33f','#5aa034'];c.lineCap='round';
 const tuft=(a,b)=>{for(let i=0;i<7;i++){const p=L2(a,b,(i+.5)/7+(R()-.5)*.06);for(let j=0;j<3;j++){const dx=(j-1)*2.2,hh=4+R()*4;c.strokeStyle=col[R()*3|0];c.lineWidth=1.5;c.beginPath();c.moveTo(p[0]+dx,p[1]+1);c.quadraticCurveTo(p[0]+dx+(j-1)*1.5,p[1]-hh*.6,p[0]+dx+(j-1)*2.6,p[1]-hh);c.stroke()}}};
 if(!nT)tuft(T,Rv);if(!nL)tuft(Lv,T);if(!nB)tuft([-w,H],[0,h+H]);if(!nR)tuft([0,h+H],[w,H])}
function fmDrawObj(c,x,y,o,now,t,night){const p=fmTop(x,y),cx=p.x,cy=p.y+FM_TH/2,st=fmTileState(o,now),sel=FM.sel===fmK(x,y);
 if(o.k==='plot'){const P=(i,j)=>{const q=FM.s.t[fmK(x+i,y+j)];return q&&q.k==='plot'?1:0};fmSprDraw(c,fmPlotSpr(P(1,0)|P(0,1)<<1|P(0,-1)<<2|P(-1,0)<<3,o.w&&st.st==='grow'?1:0,(x*3+y*5)&3),cx,cy);
  if(o.c){const rd=st.st==='ready',b=rd?4:st.p<.2?0:st.p<.45?1:st.p<.75?2:3;
   c.save();c.translate(cx,cy+(rd?-Math.abs(Math.sin(t*3+x))*1.2:0));c.transform(1,0,Math.sin(t*1.7+x+y)*.035,1,0,0);fmSprDraw(c,fmCropSpr(o.c,b,(x+y)&1),0,0);c.restore();
   if(rd&&((t*1.3+x*.7+y*.3)%2.6)<.5){const k=((t*1.3+x*.7+y*.3)%2.6)/.5;c.save();c.globalAlpha=1-k;fmStarC(c,cx+16,cy-30-k*10,4+k*3);c.restore()}}}
 else if(o.k==='an'){const A=FM_AN[o.a];
  if(o.a==='duck'){fmDuckPond(c,x,y,t,st);return}
  if(o.a==='bee'){fmHive(c,cx,p.y,t);if(st.st==='ready')fmBubble(c,cx,cy-76,FM_IT[A.out].e,null,t);return}
  fmTexDraw(c,fmTex('hay',(x+y)%3),cx,p.y,.12);const ins=.12,w=FM_TW/2*(1-ins),h=FM_TH/2*(1-ins),T={x:cx,y:cy-h},Rv={x:cx+w,y:cy},Bv={x:cx,y:cy+h},Lv={x:cx-w,y:cy};
  fmFenceSeg(c,Lv.x,Lv.y,T.x,T.y,11);fmFenceSeg(c,T.x,T.y,Rv.x,Rv.y,11);
  c.fillStyle='#8b6440';c.beginPath();c.moveTo(cx+w*.35,cy-h*.55);c.lineTo(cx+w*.7,cy-h*.2);c.lineTo(cx+w*.7,cy-h*.2-5);c.lineTo(cx+w*.35,cy-h*.55-5);c.fill();c.fillStyle='#5fb7d9';c.beginPath();c.moveTo(cx+w*.38,cy-h*.6-5);c.lineTo(cx+w*.68,cy-h*.3-5);c.lineTo(cx+w*.63,cy-h*.3-7);c.lineTo(cx+w*.33,cy-h*.6-7);c.fill();
  fmAnimal(c,o.a,cx,cy+8,t,x*1.7+y*2.3,st.st==='work'?'walk':st.st);
  fmFenceSeg(c,Rv.x,Rv.y,Bv.x,Bv.y,11);fmFenceSeg(c,Bv.x,Bv.y,Lv.x,Lv.y,11);
  if(st.st==='ready')fmBubble(c,cx,cy-68,FM_IT[A.out].e,null,t);else if(st.st==='hungry')fmBubble(c,cx,cy-64,FM_IT[A.feed].e,null,t*.3);else if(st.st==='work'&&FM.tip&&FM.tip[0]===x&&FM.tip[1]===y)fmBubble(c,cx,cy-64,null,st.p,0)}
 else if(o.k==='tr'){const T=FM_TR[o.tr],rd=st.st==='ready';if(o.tr==='palm')fmPalm(c,cx,cy+8,.95,t,x+y,rd?1:st.p>.5?0:null);else fmTree(c,cx,cy+8,.95,t,x+y,o.tr==='apple'?['#ff6b5a','#b5201a']:['#ffb347','#e06a10'],rd||st.p>.6);if(rd)fmBubble(c,cx,cy-96,FM_IT[T.out].e,null,t)}
 else if(o.k==='fac'){const Fc=FM_FAC[o.f];const bz=st.st==='work'||!!st.cur,pu=bz?Math.sin(t*7+x)*.007:0;c.save();c.translate(cx,cy+16);c.scale(1+pu,1-pu);c.translate(-cx,-cy-16);const tn=fmJT(o,st);fmFac(c,cx,cy,o.f,night,tn);c.restore();fmFacAnim2(c,o.f,cx,cy,t,bz,x,tn);if(st.st==='ready')fmBubble(c,cx,cy-100,FM_IT[fmRecipe(o.f,o.q[0]).o].e,null,t);else if(st.st==='idle')fmBubble(c,cx,cy-96,'💤',null,t*.3)}
 else if(o.k==='dc'&&o.d==='camelD')fmAnimal(c,'camel',cx,cy+8,t,x+y,'idle');
 else if(o.k==='dc'){const tr=o.d==='tractor',ox=tr?Math.sin(t*.45+x)*16:0,fl=tr?(Math.cos(t*.45+x)>=0?1:-1):1,sw=(o.d==='flower'||o.d==='sunf')?Math.sin(t*2+x*2)*.03:0;
  c.save();c.translate(cx+ox,cy-(tr?Math.abs(Math.sin(t*9))*.8:0));c.scale(fl,1);if(sw)c.transform(1,0,sw,1,0,0);fmDeco(c,0,0,o.d,night);c.restore();
  if(o.d==='fount')for(let i=0;i<10;i++){const k=(t*.9+i*.1)%1,px=cx+(i%5-2)*6*k,py=cy-34-(1-(2*k-1)**2)*(14+(i%3)*5)+k*14;c.fillStyle=`rgba(200,240,255,${.9-k*.6})`;c.beginPath();c.arc(px,py,1.6,0,7);c.fill()}
  if(o.d==='lantern'&&night){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(cx,cy-58,2,cx,cy-58,40);g.addColorStop(0,'rgba(255,200,100,.5)');g.addColorStop(1,'rgba(255,200,100,0)');c.fillStyle=g;c.fillRect(cx-40,cy-98,80,80);c.restore()}}
 if(sel){c.save();fmDiaPath(c,cx,cy,FM_TW/2,FM_TH/2);c.lineWidth=7;c.strokeStyle='rgba(255,255,255,.35)';c.stroke();c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.restore()}}

function fmLoop(){if(!FM)return;if(!document.hidden){const pn=performance.now();if(FM.lt){const dt=pn-FM.lt;if(dt<200)FM.ft=FM.ft?FM.ft*.94+dt*.06:dt;if(FM.fr%90===89&&FM.ft>22&&FM.q>1){FM.q-=.5;fmResize()}}FM.lt=pn;
  if(FM.camT){const c=FM.cam;c.x+=(FM.camT.x-c.x)*.15;c.y+=(FM.camT.y-c.y)*.15;if(Math.hypot(FM.camT.x-c.x,FM.camT.y-c.y)<2)FM.camT=null;fmClamp()}fmDraw();if(FM.tip)fmTipDraw(false);if(++FM.fr%30===0){fmOrdersTick();const at=$('[data-at]');if(at)document.querySelectorAll('[data-at]').forEach(e=>e.textContent=fmFmt(+e.dataset.at-fmNow()));const q=$('#fmqt');if(q&&FM.facAt){const o=FM.s.t[fmK(...FM.facAt)];if(o){const st=fmTileState(o);q.textContent=st.st==='work'||st.cur?'⏳ '+fmFmt((st.cur||st).left):st.st==='ready'?'جاهز! اضغط المصنع للجمع':'المصنع ينتظر'}}}}FM.raf=requestAnimationFrame(fmLoop)}

/* ---------- اللمس والكاميرا ---------- */
function fmClamp(){const c=FM.cam,cx=fmTop(FM_N/2,FM_N/2);c.z=Math.max(.42,Math.min(1.7,c.z));const rx=FM_N*FM_TW/2*.8,ry=FM_N*FM_TH/2*.9;c.x=Math.max(cx.x-rx,Math.min(cx.x+rx,c.x));c.y=Math.max(cx.y-ry+FM_TH,Math.min(cx.y+ry+FM_TH,c.y))}
function fmInput(cv){const P=new Map();let drag=null,pinch=null;
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{FM.camT=null;cv.setPointerCapture(e.pointerId);const p=pos(e);P.set(e.pointerId,p);fmSnd&&FM.ac&&FM.ac.resume&&FM.ac.resume();
  if(P.size===2){FM.pinching=1;const [a,b]=[...P.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:FM.cam.z};drag=null;return}
  const [x,y]=fmS2T(...p);FM.hover=[x,y];drag={sx:p[0],sy:p[1],cx:FM.cam.x,cy:FM.cam.y,moved:false,mode:null,seen:new Set([fmK(...fmRoot(x,y))]),x,y};
  // هل بدأ السحب على شيء قابل للتفاعل المتتابع؟
  let o=FM.s.t[fmK(x,y)];if(o&&o.k==='pt')o=FM.s.t[o.p];if(!fmOwned(x,y)||FM.move||FM.visit)return;
  if(FM.tool)drag.mode='tool';
  else if(FM.place){if(FM.place.k==='plot'&&!o)drag.mode='place'}
  else if(o){const st=fmTileState(o);
   if(st.st==='ready'&&o.k!=='fac')drag.mode='harvest';else if(o.k==='plot'&&st.st==='empty'&&FM.seed)drag.mode='plant';else if(o.k==='an'&&st.st==='hungry')drag.mode='feed';else if(o.k==='plot'&&st.st==='grow'&&!o.w&&FM.s.tut>=1)drag.mode='water'}
  if(drag.mode&&drag.mode!=='water')drag.did=fmAct(x,y,drag.mode)?1:0};
 cv.onpointermove=e=>{if(!P.has(e.pointerId)){const p=pos(e);FM.hover=fmS2T(...p);return}const p=pos(e);P.set(e.pointerId,p);
  if(pinch&&P.size>=2){const [a,b]=[...P.values()];FM.cam.z=pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d;fmClamp();return}
  if(!drag)return;const dx=p[0]-drag.sx,dy=p[1]-drag.sy;if(Math.hypot(dx,dy)>8)drag.moved=true;const [x,y]=fmS2T(...p);FM.hover=[x,y];
  if(drag.mode&&drag.moved){const k=fmK(...fmRoot(x,y));if(!drag.seen.has(k)){drag.seen.add(k);if(drag.mode==='water'&&!drag.did){fmWater(drag.x,drag.y);drag.did=1}fmAct(x,y,drag.mode)}return}
  if(drag.moved){FM.cam.x=drag.cx-dx/FM.cam.z;FM.cam.y=drag.cy-dy/FM.cam.z;fmClamp();fmTip(null)}};
 const up=e=>{P.delete(e.pointerId);if(pinch){if(P.size<2){pinch=null;FM.pinching=0}drag=null;return}if(!drag)return;const d=drag;drag=null;if(!d.moved&&!d.did){fmSeedBar(null);fmAct(d.x,d.y,'tap')}};
 cv.onpointerup=up;cv.onpointercancel=e=>{P.delete(e.pointerId);drag=null;pinch=null;FM.pinching=0};
 cv.onwheel=e=>{e.preventDefault();FM.cam.z*=e.deltaY<0?1.1:.9;fmClamp()}}
function fmResize(){if(!FM)return;const cv=FM.cv,dpr=Math.min(FM.q||2,window.devicePixelRatio||1),r=cv.getBoundingClientRect();FM.W=r.width;FM.H=r.height;FM.dpr=dpr;cv.width=r.width*dpr;cv.height=r.height*dpr}

/* ---------- ملء الشاشة ---------- */
const fmIOS=()=>/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const fmStandalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
function fmFull(){const el=document.documentElement,fs=document.fullscreenElement||document.webkitFullscreenElement;
 if(fs){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
 const rq=el.requestFullscreen||el.webkitRequestFullscreen;if(rq&&!fmIOS()){Promise.resolve(rq.call(el,{navigationUI:'hide'})).catch(()=>fmA2HS());return}
 if(fmStandalone()){fmToast('أنت في وضع ملء الشاشة بالفعل ✓');return}fmA2HS()}
function fmA2HS(){fmModal(`<div class="fmlv"><div style="font-size:50px">📲</div><h3>العب بملء الشاشة على الآيفون</h3><ol class="fmsteps"><li>اضغط زر المشاركة <b class="fmshare"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></b> أسفل سفاري</li><li>اختر <b>«إضافة إلى الشاشة الرئيسية»</b></li><li>افتح wego من الأيقونة الجديدة 🎉</li></ol><p class="fmhint">ستفتح الألعاب كلها كتطبيق بلا شريط المتصفح.</p><button class="fmbtn" id="fmok">فهمت</button></div>`)}

/* ---------- الفتح والإغلاق ---------- */

function fmBarMain(){const b=$('#fmbar');if(!b)return;b.className='';b.innerHTML=`<button id="fmbs" aria-label="المتجر">${fmSvg('cart',24)}<span>المتجر</span></button><button id="fmbt" aria-label="الأدوات">${fmSvg('tools',24)}<span>الأدوات</span></button><button id="fmbo" aria-label="الطلبات" data-n="">${fmSvg('list',24)}<span>الطلبات</span></button><button id="fmbb" aria-label="المخزن">${fmSvg('barn',24)}<span>المخزن</span></button><button id="fmbm" aria-label="تحريك" aria-pressed="false">${fmSvg('hand',24)}<span>تحريك</span></button>`;
 $('#fmbs').onclick=()=>fmShop();$('#fmbt').onclick=fmTools;$('#fmbo').onclick=fmOrders;$('#fmbb').onclick=fmBarn;$('#fmbm').onclick=()=>{FM.move=!FM.move;FM.sel=null;FM.place=null;FM.seed=null;FM.tool=null;fmToolChip();fmPlaceChip();fmSeedChip();fmMoveChip();fmCloseSheet()};fmHud()}
function fmOpen(){if(FM)return;const s=fmLoad();
 const d=document.createElement('div');d.id='fm';d.dir='rtl';d.innerHTML=`<canvas id="fmcv" aria-label="المزرعة السعيدة"></canvas>
 <div id="fmhud"><div class="fmlvc" aria-label="المستوى"><b>1</b></div><div class="fmstat"><span class="fmname">مزرعة ${fmEsc((typeof PF!=='undefined'&&PF.n)||'ويقو')}</span><span class="fmxpb"><i></i><em id="fmxp"></em></span></div><div class="fmco">${FM_COIN}<b id="fmco">0</b></div>
 <div class="fmtr"><button id="fmex" aria-label="خروج">${fmSvg('x')}</button></div></div>
 <div id="fmside" class="fmtr"><button id="fmcl" data-s="off" aria-label="الحفظ">${fmSvg('cloud')}</button><button id="fmsn" aria-label="الصوت">${fmSvg(LS.get('wg-farm-mute',0)?'mute':'vol')}</button><button id="fmfs" aria-label="ملء الشاشة">${fmSvg('full')}</button><button id="fmct" aria-label="المدينة">${fmSvg('city')}</button><button id="fmdg" aria-label="المكافأة اليومية">${fmSvg('gift')}</button></div>
 <div id="fmbar"></div></div>`;
 document.body.appendChild(d);document.body.classList.add('fmon');
 const cv=$('#fmcv');FM={s,cv,ctx:cv.getContext('2d'),cam:{x:0,y:0,z:1},fx:[],fr:0,q:2};const m=fmCenter(s);FM.cam.x=m.x;FM.cam.y=m.y+FM_TH*.5;FM.cam.z=Math.min(1.1,Math.max(.6,innerWidth/850));
 fmResize();fmInput(cv);addEventListener('resize',fmResize);fmBarMain();fmHud();
 $('#fmfs').onclick=fmFull;$('#fmcl').onclick=fmCloudSheet;$('#fmct').onclick=fmCity;$('#fmdg').onclick=fmDaily;$('#fmsn').onclick=fmAudSheet;$('#fmex').onclick=fmClose;
 if(fmStandalone()&&!(document.fullscreenEnabled&&!fmIOS()))$('#fmfs').style.display='none';
 FM.vis=()=>{fmAudVis();if(document.hidden){LS.set('wg-farm',fmHome());if(FM.cst==='sync')fmBeacon()}};document.addEventListener('visibilitychange',FM.vis);fmOrdersTick();fmLoop();fmMusicInit();fmDBadge();FM.dT=setInterval(fmDBadge,30000);setTimeout(()=>{if(FM&&!FM.visit&&!fmDState().got&&!$('#fmmd')&&!$('#fmsh'))fmDaily()},1500);fmCloudSt('off');fmCloudPull().then(fmInbox)}
function fmClose(){if(!FM)return;fmAudStop();clearInterval(FM.dT);if(FM.visit)fmVisitExit(true);LS.set('wg-farm',FM.s);clearTimeout(FM.cT);if(FM.cst==='sync')fmBeacon();cancelAnimationFrame(FM.raf);removeEventListener('resize',fmResize);document.removeEventListener('visibilitychange',FM.vis);
 const fs=document.fullscreenElement||document.webkitFullscreenElement;if(fs)(document.exitFullscreen||document.webkitExitFullscreen).call(document);
 const d=$('#fm');if(d)d.remove();document.body.classList.remove('fmon');FM=null;if(typeof hub==='function')hub()}
const FM_TH_={};
function fmThumb(id,sz){sz=sz||56;const [k,v]=id.split(':');if(!/^(plot|crop|tr|fac|an|dc)$/.test(k))return'';
 if(!FM_TH_[id]){const c=fmCv(160,160),x=c.getContext('2d'),t=0;
  if(k==='plot'){x.translate(80,76);x.scale(1.1,1.1);fmSprDraw(x,fmPlotSpr(0,0,1),0,0)}
  else if(k==='crop'){x.translate(80,108);x.scale(1.12,1.12);fmCropTile(x,v,4,v.length*7)}
  else if(k==='tr'){x.translate(80,150);if(v==='palm')fmPalm(x,-8,0,1.3,t,0,1);else fmTree(x,0,0,1.45,t,0,v==='apple'?['#ff6b5a','#b5201a']:['#ffb347','#e06a10'],1)}
  else if(k==='fac'){x.translate(80,124);x.scale(1.08,1.08);fmFac(x,0,0,v,0)}
  else if(k==='dc'&&v!=='camelD'){x.translate(80,112);x.scale(1.45,1.45);fmDeco(x,0,0,v,0)}
  else if(v==='duck'){x.translate(80,86);x.scale(.8,.8);fmDuckPond(x,-1,-1,1,{st:'idle'})}
  else if(v==='bee'){x.translate(80,96);x.scale(2.3,2.3);fmHive(x,0,-FM_TH/2-6,1)}
  else{const a=k==='dc'?'camel':v,sc={chicken:3,cow:1.9,sheep:2.4,camel:1.85}[a];x.translate(a==='camel'?66:76,146);x.scale(sc,sc);fmSprDraw(x,fmAnSpr(a,0),0,0)}
  FM_TH_[id]=c.toDataURL()}
 return`<img class="fmi" src="${FM_TH_[id]}" width="${sz}" height="${sz}" alt="">`}
function fmMiniArt(){const D=[],E={'0,0':'🌾','1,0':'🌾','0,1':'🌾','2,1':'🐔','1,1':'🍅','0,2':'🌴','2,2':'🚜','1,2':'🌷','2,0':'🐄'};
 for(let y=0;y<3;y++)for(let x=0;x<3;x++){const cx=66+(x-y)*22,cy=22+(x+y)*11,soil=(x+y)%2===0&&x<2&&y<2;D.push(`<path d="M${cx} ${cy}l22 11-22 11-22-11z" fill="${soil?'#9a6738':'#7cc653'}" stroke="${soil?'#7a4f29':'#63ab43'}"/>`)}
 const L=Object.entries(E).map(([k,e])=>{const [x,y]=k.split(',').map(Number);return`<b style="left:${66+(x-y)*22}px;top:${22+(x+y)*11}px;animation-delay:${(x+y)*.25}s">${e}</b>`}).join('');
 return`<div class="fmmini"><svg viewBox="0 0 132 110" width="132" height="110"><path d="M0 0" /><path d="M66 22l66 33v8l-66 33-66-33v-8z" fill="#8b5e34"/>${D.join('')}</svg>${L}</div>`}
