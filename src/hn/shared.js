/* ================= الحنيكة الذهبية: كلما كان الجواب أصعب زادت نقاطه (مشتركة بين الصفحة والسيرفر عبر /hn.js) ================= */
const HN_P=[50,100],HN_R=6;   // نقاط الدرجتين محنك وحنيوك، وعدد أدوار كل لاعب
/* درجة الجواب حسب الخانة L: أشهر أسمائها (الربع، وبحد أقصى 3) والنجوم العالميون 0 محنك، وكل من بعدهم 1 حنيوك */
function HN_lv(k,L){const s=HN_V[k],n=L.length;if(s<(n<=6?54:43))return 1;if(s>=95)return 0;const m=Math.max(1,Math.min(3,Math.round(n/4)));let up=0;for(const q of L)if(HN_V[q]>s&&++up>=m)return 1;return 0}
/* شبكة بلا أندية الدوري البرتغالي: يجرّب البذور التالية حتى يجدها، ونفس البذرة تعطي نفس الشبكة */
const HN_NO=['c:بنفيكا','c:بورتو'],HN_H=2;   // HN_H: عدد التلميحات في كل لعبة
function HN_gen(seed,lv){for(let t=0;t<60;t++){const g=GD_gen((seed+t)>>>0,lv);if(g&&!g.rows.concat(g.cols).some((c)=>HN_NO.includes(c)))return g}return null}
function HN_new(seed,g){return{seed,g,own:Array(9).fill(null),used:[],turn:0,n:0,end:0}}
/* هل بقي للاعب w جواب في الخانة c؟ خانة فاضية، أو خانة خصمه بجواب أصعب */
function HN_can(a,w,c){const o=a.own[c],L=a.g.ans[c];if(o&&o.w===w)return false;return L.some((k)=>!a.used.includes(k)&&(!o||HN_lv(k,L)>o.v))}
/* حركة: ok=0 مرفوضة ولا تحسب دوراً. r: good صحيح، weak صحيح لكنه ليس أصعب، bad خطأ */
function HN_move(a,w,c,k){if(a.end||a.turn!==w||!(c>=0&&c<9)||!GD[k]||!GD[k][5])return{ok:0,why:'ليس دورك'};
 const o=a.own[c];if(o&&o.w===w)return{ok:0,why:'هذه خانتك'};
 if(!HN_can(a,w,c))return{ok:0,why:'لا يوجد جواب أصعب لهذه الخانة'};
 if(a.used.includes(k))return{ok:0,why:'هذا اللاعب مستخدم'};
 const L=a.g.ans[c],good=L.includes(k),v=good?HN_lv(k,L):-1,weak=good&&o&&v<=o.v;
 if(good&&!weak){a.own[c]={w,k,v};a.used.push(k)}
 const r={ok:1,r:!good?'bad':weak?'weak':'good',v,st:good&&!weak&&o?1:0};HN_pass(a);return r}
/* ينتقل الدور، وتنتهي المباراة بعد 6 أدوار لكل لاعب أو إذا لم تبقَ خانة يلعبها صاحب الدور */
function HN_pass(a){a.n++;a.turn=1-a.turn;if(a.n>=HN_R*2||![0,1,2,3,4,5,6,7,8].some((c)=>HN_can(a,a.turn,c)))a.end=1}
function HN_sum(a){return[0,1].map((w)=>a.own.reduce((s,o)=>s+(o&&o.w===w?HN_P[o.v]:0),0))}
/* الكمبيوتر: يختار خانة ثم جواباً قريباً من درجته المعتادة */
const HN_CPU={1:{n:'مبتدئ',p:.55,h:.06},2:{n:'محترف',p:.72,h:.25},3:{n:'حنيوك',p:.88,h:.5}};
function HN_cpu(a,w,cl,R){const C=HN_CPU[cl],all=[0,1,2,3,4,5,6,7,8].filter((c)=>HN_can(a,w,c)),em=all.filter((c)=>!a.own[c]),st=all.filter((c)=>a.own[c]).sort((x,y)=>a.own[y].v-a.own[x].v);
 const steal=st.length&&(!em.length||R()<.12+cl*.08),c=steal?st[Math.floor(R()*Math.min(3,st.length))]:em[Math.floor(R()*em.length)],L=a.g.ans[c],o=a.own[c];
 const t=R()<C.h?1:0;   // هل يحاول جواب حنيوك؟
 if(R()<C.p*(L.length<8?.85:1)){const f=L.filter((k)=>!a.used.includes(k)&&(!o||HN_lv(k,L)>o.v)),b=Math.min(...f.map((k)=>Math.abs(HN_lv(k,L)-t))),z=f.filter((k)=>Math.abs(HN_lv(k,L)-t)===b);return{c,k:z[Math.floor(R()*z.length)]}}
 const r=GD_list(a.g.rows[Math.floor(c/3)]).filter((k)=>!L.includes(k)&&!a.used.includes(k)&&HN_V[k]>=54);return{c,k:r.length?r[Math.floor(R()*r.length)]:GD_list(a.g.cols[c%3]).find((k)=>!L.includes(k))}}
