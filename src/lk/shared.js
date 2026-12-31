/* ================= سلسلة اللاعبين: كل لاعب جديد لعب لنادٍ لعب له السابق (مشتركة بين الصفحة والسيرفر عبر /lk.js) ================= */
const LK_T=15000,LK_U=2,LK_H=2;   // وقت الدور، وكم مرة يُستخدم النادي قبل أن يحترق، والتلميحات
const LK_c=(k)=>GD[k]&&GD[k][5]?GD[k][5].split('|'):[];
/* log: حلقات السلسلة بالترتيب {w صاحبها أو -1 للبداية، k اللاعب، c النادي الرابط} */
function LK_new(){return{turn:0,cur:-1,used:[],u:{},log:[],n:0,sc:[0,0],end:0,win:-1}}
/* أندية اللاعب k التي لم تحترق بعد */
const LK_free=(a,k)=>LK_c(k).filter((c)=>(a.u[c]||0)<LK_U);
/* النادي الذي يربط لاعبين: الأقل استخداماً، أو '' */
function LK_via(a,x,y){const B=LK_c(y);return LK_free(a,x).filter((c)=>B.includes(c)).sort((p,q)=>(a.u[p]||0)-(a.u[q]||0))[0]||''}
/* كل من يصلح جواباً بعد اللاعب الحالي */
function LK_opts(a){const s=new Set();for(const c of LK_free(a,a.cur))for(const k of GD_list('c:'+c))if(!a.used.includes(k))s.add(k);return[...s]}
const LK_top=(a,n)=>LK_opts(a).sort((x,y)=>HN_V[y]-HN_V[x]).slice(0,n);
/* لاعب بداية مشهور له نادِيان على الأقل ما زالا متاحين */
function LK_start(a,R){for(const [f,m] of [[70,2],[54,2],[40,1],[0,1]]){const L=[];for(let k=0;k<GD.length;k++)if(HN_V[k]>=f&&!a.used.includes(k)&&LK_free(a,k).length>=m)L.push(k);if(L.length){const k=a.cur=L[Math.floor(R()*L.length)];a.used.push(k);a.log.push({w:-1,k,c:''});if(LK_opts(a).length)return}}a.end=1}
/* جواب: ok=0 مرفوض، r=good حلقة جديدة عبر النادي c، r=bad لا رابط ولا ينتقل الدور (c نادٍ مشترك لكنه احترق). dead=1 أُغلق الطريق فبدأت السلسلة من لاعب جديد */
function LK_move(a,w,k,R){if(a.end||a.turn!==w||!LK_c(k).length)return{ok:0,why:'ليس دورك'};
 if(a.used.includes(k))return{ok:0,why:'هذا اللاعب مستخدم'};
 const c=LK_via(a,a.cur,k);if(!c)return{ok:1,r:'bad',c:LK_c(a.cur).find((x)=>LK_c(k).includes(x))||''};
 a.u[c]=(a.u[c]||0)+1;a.used.push(k);a.cur=k;a.n++;a.sc[w]++;a.log.push({w,k,c});a.turn=1-w;const r={ok:1,r:'good',c,dead:0};if(!LK_opts(a).length){r.dead=1;LK_start(a,R)}return r}
/* انتهى وقت صاحب الدور: يخسر */
function LK_miss(a){a.end=1;a.win=1-a.turn}
/* الكمبيوتر: يعرف أو لا يعرف (-1)، وكلما طالت السلسلة صعب عليه */
const LK_CPU={1:{n:'مبتدئ',p:.86,t:.06},2:{n:'محترف',p:.93,t:.2},3:{n:'أسطورة',p:.975,t:.6}};
function LK_cpu(a,cl,R){const C=LK_CPU[cl];if(R()>C.p-a.n*.002)return-1;const L=LK_top(a,1e4);return L[Math.floor(R()*Math.max(1,Math.min(L.length,Math.max(4,Math.round(L.length*C.t)))))]}
