/* ================= تشكيلة الأحلام: المنطق المشترك (السيرفر والصفحة عبر /xi.js) ================= */
/* الخطط: المراكز [الرمز، الخط D/M/F، x%، y%] (المرمى أسفل الملعب)، o ترتيب الاختيار (الحارس ثم الدفاع ثم الوسط ثم الهجوم)، b أثر الخطة [دفاع، وسط، هجوم] */
const XI_FM=[
  {n:'4-3-3',d:'هجومية',b:[0,0,2],o:[0,2,3,1,4,6,5,7,9,8,10],s:[['GK','G',50,90],['LB','D',12,66],['CB','D',36,71],['CB','D',64,71],['RB','D',88,66],['CM','M',21,44],['DM','M',50,49],['CM','M',79,44],['LW','F',16,21],['ST','F',50,14],['RW','F',84,21]]},
  {n:'4-4-2',d:'متوازنة',b:[1,0,1],o:[0,2,3,1,4,6,7,5,8,9,10],s:[['GK','G',50,90],['LB','D',12,66],['CB','D',36,71],['CB','D',64,71],['RB','D',88,66],['LM','M',12,39],['CM','M',37,45],['CM','M',63,45],['RM','M',88,39],['ST','F',35,15],['ST','F',65,15]]},
  {n:'3-5-2',d:'سيطرة على الوسط',b:[-1,2,0],o:[0,2,1,3,6,5,7,4,8,9,10],s:[['GK','G',50,90],['CB','D',24,70],['CB','D',50,69],['CB','D',76,70],['LWB','M',11,40],['CM','M',30,44],['DM','M',50,48],['CM','M',70,44],['RWB','M',89,40],['ST','F',35,15],['ST','F',65,15]]},
  {n:'4-2-3-1',d:'دفاع ووسط',b:[1,1.5,0],o:[0,2,3,1,4,5,6,7,8,10,9],s:[['GK','G',50,90],['LB','D',12,66],['CB','D',36,71],['CB','D',64,71],['RB','D',88,66],['DM','M',35,51],['DM','M',65,51],['AM','M',50,33],['LW','F',15,24],['ST','F',50,12],['RW','F',85,24]]}];
/* المراكز الحقيقية المقبولة لكل خانة (رموز XP): L ظهير أيسر، R ظهير أيمن، C قلب دفاع، D ارتكاز، M وسط، A صانع ألعاب، W جناح أيسر، E جناح أيمن، S رأس حربة */
const XI_RL={GK:'G',LB:'L',CB:'C',RB:'R',DM:'D',CM:'M',AM:'A',LM:'W',RM:'E',LWB:'L',RWB:'R',LW:'W',RW:'E',ST:'S'};
const XI_SN={GK:'حارس المرمى',LB:'الظهير الأيسر',CB:'قلب الدفاع',RB:'الظهير الأيمن',DM:'لاعب الارتكاز',CM:'لاعب الوسط',AM:'صانع الألعاب',LM:'الوسط الأيسر',RM:'الوسط الأيمن',LWB:'الظهير المتقدم الأيسر',RWB:'الظهير المتقدم الأيمن',LW:'الجناح الأيسر',ST:'رأس الحربة',RW:'الجناح الأيمن'};
const XI_SS={GK:'حارس',LB:'ظ.أيسر',CB:'م.دفاع',RB:'ظ.أيمن',DM:'ارتكاز',CM:'وسط',AM:'صانع',LM:'و.أيسر',RM:'و.أيمن',LWB:'ظ.أيسر',RWB:'ظ.أيمن',LW:'ج.أيسر',ST:'هجوم',RW:'ج.أيمن'};
const XI_PT=15000;
function XI_rng(s){let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function XI_sd(seed,side,n){return(seed^Math.imul(side+1,2654435761)^Math.imul(n+7,40503))>>>0}
const XI_PL={};
/* لاعبو الخانة حسب مراكزهم الحقيقية، من الأعلى تقييماً */
function XI_pool(c){return XI_PL[c]||(XI_PL[c]=GD.map((p,i)=>i).filter((i)=>XR[i]&&XP[i]&&[...XI_RL[c]].some((r)=>XP[i].includes(r))).sort((a,b)=>XR[b]-XR[a]||a-b))}
/* بطاقة الحظ: لاعب عشوائي لنفس المركز من كل المشاهير */
function XI_luck(R,f,slot,excl){const pool=XI_pool(XI_FM[f].s[slot][0]).filter((k)=>!excl.includes(k));return pool.length?pool[Math.floor(R()*pool.length)]:-1}
/* 4 خيارات للمركز: واحد من نجوم المركز، وواحد ممتاز، والبقية من كل المشاهير */
function XI_offers(seed,f,slot,excl){const R=XI_rng(seed),all=XI_pool(XI_FM[f].s[slot][0]),a=Math.max(12,Math.round(all.length*.14)),b=a+Math.max(16,Math.round(all.length*.25)),out=[];
  const take=(l)=>{l=l.filter((k)=>!excl.includes(k)&&!out.includes(k));if(l.length)out.push(l[Math.floor(R()*l.length)])};
  take(all.slice(0,a));take(all.slice(a,b));take(all);take(all);
  for(let i=out.length-1;i>0;i--){const j=Math.floor(R()*(i+1));const t=out[i];out[i]=out[j];out[j]=t}
  return out}
function XI_team(t,f){const F=XI_FM[f],r=(i)=>t[i]>=0?XR[t[i]]:45,av=(c)=>{const a=F.s.map((x,i)=>i).filter((i)=>F.s[i][1]===c);return a.reduce((s,i)=>s+r(i),0)/a.length};
  let s=0;for(let i=0;i<11;i++)s+=r(i);
  return{gk:r(0),def:av('D')+F.b[0],mid:av('M')+F.b[1],att:av('F')+F.b[2],ovr:Math.round(s/11)}}
/* محاكاة المباراة: نفس البذرة ونفس التشكيلتين والخطتين = نفس المباراة دائماً */
function XI_sim(seed,A,B,fa,fb){const R=XI_rng(seed^0x9e3779b9),SL=[XI_FM[fa].s,XI_FM[fb].s],T=[XI_team(A,fa),XI_team(B,fb)],tm=[A,B],ev=[],g=[0,0],sh=[0,0],on=[0,0],pts={};
  const add=(s,i,v)=>{const k=s+':'+i;pts[k]=(pts[k]||0)+v};
  const pa=Math.min(.68,Math.max(.32,.5+(T[0].mid-T[1].mid)*.02));
  const who=(s,w,no)=>{const c=[];let tot=0;for(let i=1;i<11;i++){if(i===no)continue;const v=w[SL[s][i][1]]*Math.pow((XR[tm[s][i]]||60)/80,3);c.push([i,v]);tot+=v}
    let x=R()*tot;for(const e of c){x-=e[1];if(x<=0)return e[0]}return c[c.length-1][0]};
  const n=17+Math.floor(R()*8),mins=[];for(let i=0;i<n;i++)mins.push(1+Math.floor(R()*90));mins.sort((a,b)=>a-b);
  let ht=false;
  for(const m of mins){
    if(!ht&&m>45){ev.push({m:45,t:'ht',g:[g[0],g[1]]});ht=true}
    const s=R()<pa?0:1,o=1-s,a=T[s],d=T[o],x=R();
    const p=Math.min(.34,Math.max(.04,.125+(a.att-(d.def*.6+d.gk*.4))*.014));
    const k=who(s,{D:1,M:3.2,F:7});sh[s]++;
    if(x<p){const as=R()<.82?who(s,{D:1.6,M:5,F:3},k):-1;g[s]++;on[s]++;add(s,k,3);if(as>=0)add(s,as,2);ev.push({m,t:'goal',s,k,as,g:[g[0],g[1]]})}
    else if(x<p+.33){on[s]++;add(o,0,1);ev.push({m,t:'save',s,k})}
    else if(x<p+.4)ev.push({m,t:'post',s,k});
    else ev.push({m,t:'miss',s,k})}
  if(!ht)ev.push({m:45,t:'ht',g:[g[0],g[1]]});
  const nc=1+Math.floor(R()*3);for(let i=0;i<nc;i++){const s=R()<.5?0:1;ev.push({m:5+Math.floor(R()*84),t:'card',s,k:1+Math.floor(R()*10)})}
  ev.sort((a,b)=>a.m-b.m||(a.t==='ht'?1:0)-(b.t==='ht'?1:0));
  ev.push({m:90,t:'ft',g:[g[0],g[1]]});
  let pen=null,w=g[0]>g[1]?0:g[1]>g[0]?1:-1;
  if(w<0){pen={k:[],g:[0,0]};const ord=(s)=>[9,10,8,7,6,5,4,3,2,1].sort((a,b)=>XR[tm[s][b]]-XR[tm[s][a]]).concat(0);const oo=[ord(0),ord(1)];
    for(let r=0;r<16;r++){for(let s=0;s<2;s++){const ti=oo[s][r%11],ok=R()<Math.min(.92,Math.max(.55,.76+(XR[tm[s][ti]]-XR[tm[1-s][0]])*.007));if(ok)pen.g[s]++;pen.k.push({s,k:ti,ok:ok?1:0})}
      const done=r+1,left=Math.max(0,5-done);
      if(done<5){if(pen.g[0]+left<pen.g[1]||pen.g[1]+left<pen.g[0])break}else if(pen.g[0]!==pen.g[1])break}
    w=pen.g[0]>pen.g[1]?0:1}
  let mv=null,best=-1;for(let i=0;i<11;i++){const v=(pts[w+':'+i]||0)+XR[tm[w][i]]/40;if(v>best){best=v;mv=i}}
  return{ev,g,sh,on,pos:[Math.round(pa*100),100-Math.round(pa*100)],pen,w,mv,T}}
/* ================= المزاد: 11 مزاداً، في كل واحد نجم وبديل مخفي: الفائز يدفع ويأخذ النجم والخاسر يأخذ البديل مجاناً ================= */
const AU_B=100;   // ميزانية كل فريق بالمليون
/* a.lots: [الخانة، النجم، البديل] بترتيب عشوائي */
function AU_new(seed,f){const R=XI_rng(seed^0x51ed270b),sl=XI_FM[f].s.map((x,i)=>i),used=[],lots=[];
  for(let i=10;i>0;i--){const j=Math.floor(R()*(i+1));const t=sl[i];sl[i]=sl[j];sl[j]=t}
  for(const s of sl){const all=XI_pool(XI_FM[f].s[s][0]),p=all.filter((k)=>!used.includes(k)),c=Math.max(14,Math.round(all.length*(R()<.6?.16:.4))),top=p.slice(0,c),k=top[Math.floor(R()*top.length)];
    /* البديل المخفي: 22% قوي (قريب من النجم أو أقوى منه)، 28% جيد، والباقي لاعب عادي */
    const x=R(),[mn,mx]=x<.22?[-1,4]:x<.5?[-6,-2]:[-14,-6];let lo=p.filter((i)=>i!==k&&XR[i]>=XR[k]+mn&&XR[i]<=XR[k]+mx);if(!lo.length)lo=p.filter((i)=>i!==k&&XR[i]<XR[k]).slice(-20);
    const z=lo[Math.floor(R()*lo.length)];used.push(k,z);lots.push([s,k,z])}
  return{seed,f,lots,n:-1,lot:null,pr:0,hi:-1,end:0,st:0,b:[AU_B,AU_B],t:[Array(11).fill(-1),Array(11).fill(-1)],sold:null,ph:'bid'}}
function AU_next(a,now){a.n++;a.sold=null;if(a.n>10){a.ph='done';a.lot=null;return}a.lot=a.lots[a.n];a.pr=0;a.hi=-1;a.ph='bid';a.st=now;a.end=now+12000}
/* w الفائز، pr الثمن، free: لم يزايد أحد فحسمتها القرعة */
function AU_sell(a,w,pr,free,now){const o=1-w,l=a.lot;a.b[w]-=pr;a.t[w][l[0]]=l[1];a.t[o][l[0]]=l[2];a.sold={w,pr,free:free?1:0};a.ph='sold';a.end=now+4400}
function AU_bid(a,s,v,now){if(a.ph!=='bid'||a.hi===s||!Number.isInteger(v)||v<=a.pr||v>a.b[s])return 0;a.pr=v;a.hi=s;a.end=now+7000;if(a.b[1-s]<=v)AU_sell(a,s,v,0,now);return 1}
function AU_pass(a,s,now){if(a.ph!=='bid'||a.hi===s)return 0;const o=1-s;AU_sell(a,o,a.hi===o?a.pr:Math.min(1,a.b[o]),0,now);return 1}
/* تُستدعى بانتظام: تنهي المزاد عند انتهاء الوقت وتفتح التالي. ترجع 1 إذا تغيّر شيء */
function AU_tick(a,now){if(a.ph==='sold'){if(now<a.end)return 0;AU_next(a,now);return 1}
  if(a.ph!=='bid')return 0;
  if(a.hi<0&&now-a.st>3000&&(a.b[0]<1||a.b[1]<1)){const none=a.b[0]<1&&a.b[1]<1,w=none?XI_rng(a.seed+a.n)()<.5?0:1:a.b[0]<1?1:0;AU_sell(a,w,none?0:1,none,now);return 1}
  if(now<a.end)return 0;
  if(a.hi>=0)AU_sell(a,a.hi,a.pr,0,now);else AU_sell(a,XI_rng(a.seed+a.n)()<.5?0:1,0,1,now);return 1}
/* أقصى مبلغ يدفعه الكمبيوتر في المزاد الحالي: حسب قوة النجم (لا يعرف البديل المخفي) وما بقي من المال والمزادات */
function AU_val(a,s,lv,R){const g=Math.max(1.5,(XR[a.lot[1]]-77)*.5),left=11-a.n,m=[0,[.35,.6],[.65,.65],[.9,.5]][lv];
  let v=a.b[s]/left*Math.pow(g/5.3,1.3)*(m[0]+R()*m[1])*(left>1?1.12:3);return Math.max(1,Math.min(a.b[s],Math.round(lv>1?Math.min(v,a.b[1-s]+1):v)))}
