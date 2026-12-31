/* ================= خلية النجوم: 18 خلية سداسية، تكتب لاعباً فتتلون كل خلية تنطبق عليه (مشتركة بين الصفحة والسيرفر عبر /hx.js) ================= */
const HX_X=3,HX_H=2,HX_R=6,HX_T=30000;   // المحاولات الخاطئة، والتلميحات، وأدوار كل لاعب في المواجهة ووقت الدور
/* الخلايا صفاً صفاً (3 و4 و5 و4 و3) بلا خلية الوسط التي تعرض النقاط */
const HX_P=[];for(let r=-2;r<=2;r++)for(let q=Math.max(-2,-2-r);q<=Math.min(2,2-r);q++)if(q||r)HX_P.push([q,r]);
const HX_NB=HX_P.map(([q,r])=>HX_P.map(([a,b],j)=>[a-q,b-r,j]).filter(([a,b])=>Math.max(Math.abs(a),Math.abs(b),Math.abs(a+b))===1).map((x)=>x[2]));
/* المناطق حسب المنتخب */
const HX_RG={A:['السعودية','مصر','المغرب','الجزائر','تونس','العراق','سوريا','الأردن','لبنان','فلسطين','الكويت','قطر','البحرين','الإمارات','عمان','ليبيا','السودان','موريتانيا','جزر القمر'],
 S:['البرازيل','الأرجنتين','الأوروغواي','كولومبيا','تشيلي','البيرو','باراغواي','الإكوادور','بوليفيا','فنزويلا'],
 F:['مصر','المغرب','الجزائر','تونس','ليبيا','السودان','موريتانيا','جزر القمر','نيجيريا','السنغال','ساحل العاج','الكاميرون','غانا','مالي','غينيا','الغابون','ليبيريا','توغو','جنوب أفريقيا','الكونغو الديمقراطية','الكونغو','كينيا','بوركينا فاسو','بنين','أفريقيا الوسطى','زامبيا','سيراليون','الرأس الأخضر','غينيا الاستوائية','أنغولا','بوروندي','زيمبابوي','غامبيا','سيشل','مدغشقر','تنزانيا','غينيا بيساو','النيجر','ساو تومي وبرينسيب']};
const HX_IX={};
function HX_list(c){return HX_IX[c]||(HX_IX[c]=c[0]==='a'&&HX_A[c.slice(2)]?HX_A[c.slice(2)]:c[0]==='r'?GD.map((p,k)=>k).filter((k)=>HX_RG[c.slice(2)].includes(GD[k][2])):GD_list(c))}
const HX_SX={};
function HX_and(a,b){const t=a<b?a+'&'+b:b+'&'+a;if(HX_SX[t])return HX_SX[t];const s=new Set(HX_list(b));return HX_SX[t]=HX_list(a).filter((k)=>s.has(k))}
/* الشروط الممكنة: أندية، منتخبات، مناطق، دوريات، بطولات، أعمار ومراكز */
const HX_C1='برشلونة،ريال مدريد،ميلان،إنتر ميلان،تشيلسي،آرسنال،مانشستر يونايتد،يوفنتوس،بايرن ميونخ،مانشستر سيتي،ليفربول،روما،باريس سان جيرمان،أتلتيكو مدريد،بوروسيا دورتموند،نابولي،توتنهام،الهلال،النصر،الاتحاد،الأهلي السعودي'.split('،');
const HX_C2=HX_C1.concat('باير ليفركوزن،مارسيليا،موناكو،ليون،أياكس،نيوكاسل يونايتد،سانتوس،فلامنغو،بوكا جونيورز،ريفر بليت'.split('،'));
const HX_N1='إسبانيا،البرازيل،الأرجنتين،البرتغال،فرنسا،إنجلترا،هولندا،إيطاليا،ألمانيا،السعودية،كرواتيا،بلجيكا'.split('،'),HX_N2=HX_N1.concat('المغرب،الأوروغواي،مصر،السنغال،نيجيريا،الجزائر،ساحل العاج،كولومبيا،السويد،الدنمارك،بولندا،اليابان'.split('،'));
const HX_LV={1:{n:'سهل',c:HX_C1.slice(0,17),t:HX_N1.slice(0,9),a:'WCE',min:9},2:{n:'متوسط',c:HX_C1,t:HX_N1,a:'WCEAN',min:6},3:{n:'صعب',c:HX_C2,t:HX_N2,a:'WCEANSB',min:3}};
/* خليتان متجاورتان: بينهما أجوبة كافية ومعروفة، ولا تكون إحداهما نتيجة للثانية */
function HX_ok(a,b,min){if(a===b||('nrpy'.includes(a[0])&&a[0]===b[0])||(a[0]!==b[0]&&'nr'.includes(a[0])&&'nr'.includes(b[0])))return false;
 const L=HX_and(a,b);if(L.length<min||L.length>=.85*Math.min(HX_list(a).length,HX_list(b).length))return false;let f=0;for(const k of L)if(HN_V[k]>=54&&++f>=Math.min(3,min-1))return true;return false}
/* نفس البذرة تعطي نفس اللوحة دائماً */
function HX_gen(seed,lv){let a=seed>>>0;const R=()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296},V=HX_LV[lv]||HX_LV[2];
 const sh=(l)=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
 const P=[...V.c.map((x)=>'c:'+x),...V.t.map((x)=>'n:'+x),'r:A','r:S','r:F',...[...'ESIGF'].map((x)=>'l:'+x),...[...V.a].map((x)=>'a:'+x),'y:b','y:c','y:d','p:M','p:D','p:F'];
 for(let t=0;t<200;t++){const left={c:8,n:3,r:1,l:2,a:3,y:1},ty=(c)=>c[0]==='p'?'y':c[0],D=sh(P),g=Array(18).fill('');let bad=0;
  // من الداخل إلى الأطراف، وكل بطاقة تناسب جيرانها، والأندية تسد مكان أي نوع لا يصلح
  for(const i of sh([4,5,8,9,12,13]).concat(sh([0,1,2,3,6,7,10,11,14,15,16,17]))){const fit=(c)=>!g.includes(c)&&HX_NB[i].every((j)=>!g[j]||HX_ok(g[j],c,V.min)),k=sh(Object.keys(left).flatMap((x)=>Array(left[x]).fill(x)));
   let c;for(const x of [...new Set(k)])if(c=D.find((d)=>ty(d)===x&&fit(d))){left[x]--;break}if(!c)c=D.find((d)=>d[0]==='c'&&fit(d));if(!c){bad=1;break}g[i]=c}
  if(!bad&&g.filter((c)=>c[0]==='c').length<=10)return{seed,lv,g}}
 return null}
const HX_pts=(n)=>n*(n+1)/2;
const HX_SS={};
function HX_ST(c){return HX_SS[c]||(HX_SS[c]=new Set(HX_list(c)))}
/* الخلايا الفاضية التي تنطبق على اللاعب k */
function HX_cells(a,k){return a.g.map((c,i)=>i).filter((i)=>!a.own[i]&&HX_ST(a.g[i]).has(k))}
/* عدد الخلايا الفاضية لكل لاعب لم يُستخدم */
function HX_map(a){const m=new Map();a.g.forEach((c,i)=>{if(!a.own[i])for(const k of HX_list(c))m.set(k,(m.get(k)||0)+1)});for(const k of a.used)m.delete(k);return m}
/* أشهر لاعب من الذين يأخذون أكثر الخلايا (التلميح) */
function HX_best(a){const L=[...HX_map(a)].filter(([k])=>HN_V[k]>=54),x=Math.max(...L.map((e)=>e[1]));return L.filter((e)=>e[1]>=Math.max(1,x-2)).sort((p,q)=>HN_V[q[0]]-HN_V[p[0]]).map((e)=>({k:e[0],n:e[1]}))}
/* duel: مواجهة لاعبين، وإلا فردي بثلاث محاولات خاطئة */
function HX_new(b,duel){return{seed:b.seed,lv:b.lv,g:b.g,own:Array(18).fill(null),used:[],log:[],turn:0,n:0,miss:0,duel:duel?1:0,sc:[0,0],end:0}}
/* جواب w: اللاعب k يأخذ كل خلية فاضية تنطبق عليه. ok=0 مرفوض بلا خسارة، r=good أو bad */
function HX_move(a,w,k){if(a.end||a.turn!==w)return{ok:0,why:'ليس دورك'};if(!GD[k]||!GD[k][5])return{ok:0,why:'لاعب غير معروف'};if(a.used.includes(k))return{ok:0,why:'هذا اللاعب مستخدم'};
 const c=HX_cells(a,k),p=HX_pts(c.length);if(!c.length&&a.g.some((x)=>HX_ST(x).has(k)))return{ok:0,why:'كل خلاياه مأخوذة، جرّب لاعباً غيره'};
 if(c.length){a.sc[w]+=p;a.used.push(k);a.log.push({w,c,k,p});for(const i of c)a.own[i]={w,m:a.log.length-1}}else a.miss++;HX_next(a);return{ok:1,r:c.length?'good':'bad',p,c}}
function HX_next(a){a.n++;if(a.duel){a.turn=1-a.turn;if(a.n>=HX_R*2)a.end=1}else if(a.miss>=HX_X)a.end=1;if(a.own.every(Boolean))a.end=1}
/* الكمبيوتر: s احتمال أن يبحث عن خلية أو خليتين أو ثلاث… */
const HX_CPU={1:{n:'مبتدئ',p:.72,s:[.6,.3,.1],f:80},2:{n:'محترف',p:.86,s:[.15,.4,.35,.1],f:60},3:{n:'أسطورة',p:.96,s:[0,.1,.35,.35,.2],f:54}};
function HX_cpu(a,cl,R){const C=HX_CPU[cl],pk=(l)=>l[Math.floor(R()*l.length)],m=HX_map(a);
 if(R()>=C.p){const B=GD.map((p,k)=>k).filter((k)=>HN_V[k]>=75&&GD[k][5]&&!a.used.includes(k)&&!a.g.some((c)=>HX_ST(c).has(k)));if(B.length)return pk(B)}
 let x=R(),n=1;for(const p of C.s){if(x<p)break;x-=p;n++}for(const f of [C.f,54,0]){const L=[...m].filter(([k])=>HN_V[k]>=f&&GD[k][5]);for(let d=0;d<18;d++)for(const t of [n-d,n+d]){const M=L.filter((e)=>e[1]===t);if(t>0&&M.length)return pk(M)[0]}}
 return-1}
