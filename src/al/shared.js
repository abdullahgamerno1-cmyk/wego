/* ---------- أعلى لو أقل: الأسئلة وتوليدها (نفس الكود في الصفحة والسيرفر) ---------- */
const alUn=(n,s,d,p,m,o)=>{const r=n%100;return n===1?s:n===2?d:n+' '+(r<3?o:r<11?p:m)};   // تمييز العدد
/* نوع السؤال: القيمة، وأقل فرق مقبول في البداية ثم في الآخر، والكلام */
const AL_T={y:{q:'من وُلد أولاً؟',v:r=>-GD[r[0]][4],g:[6,1],f:v=>'مواليد '+-v},
 r:{q:'من تقييمه أعلى؟',v:r=>r[5]<0?null:r[5],g:[6,2],f:v=>'تقييم '+v},
 n:{q:'من لعب لأندية أكثر؟',v:r=>r[1]<0?null:r[1],g:[4,2],f:v=>alUn(v,'نادٍ واحد','ناديان','أندية','نادياً','نادٍ')},
 g:{q:'من سجّل أهدافاً أكثر مع منتخبه؟',v:r=>r[2]<0?null:r[2],g:[25,6],f:v=>v?alUn(v,'هدف واحد','هدفان','أهداف','هدفاً','هدف'):'بلا أهداف'},
 c:{q:'من لعب مباريات أكثر مع منتخبه؟',v:r=>r[3]<0?null:r[3],g:[45,12],f:v=>v?alUn(v,'مباراة واحدة','مباراتان','مباريات','مباراة','مباراة'):'بلا مباريات'},
 h:{q:'من الأطول؟',v:r=>r[4]<0?null:r[4],g:[12,5],f:v=>v+' سم'}};
const alRow=k=>AL.find(r=>r[0]===k);
/* سؤال جديد بعد n جواب صحيح: keep اللاعب الباقي. الأسماء تبدأ بالأشهر، والفرق يضيق */
function alGen(n,keep,seen,last,R){const min=n<4?95:n<8?80:n<14?68:58,z=Math.min(1,n/14),pool=AL.filter(r=>HN_V[r[0]]>=min&&!seen.includes(r[0])),pk=l=>l[Math.floor(R()*l.length)];
 for(let i=0;i<400;i++){const a=keep==null?pk(pool):alRow(keep),t=pk(Object.keys(AL_T).filter(x=>x!==last)),T=AL_T[t],b=pk(pool);if(!a||!b||a===b)continue;const x=T.v(a),y=T.v(b);if(x==null||y==null)continue;const g=Math.round(T.g[0]+(T.g[1]-T.g[0])*z),d=Math.abs(x-y);if(d>=g&&(i>200||d<=g*4))return{a:a[0],b:b[0],t}}
 return keep==null?null:alGen(n,null,seen.slice(-40),last,R)}
/* المواجهة: AL_N أسئلة، ثم سؤال حاسم حتى AL_X عند التعادل. الصحيح نقطة، والأسرع بين الصحيحين نقطة زيادة */
const AL_N=10,AL_X=15,AL_W=10000;
function alWin(q){const T=AL_T[q.t];return T.v(alRow(q.a))>T.v(alRow(q.b))?'a':'b'}
/* pk: جواب كل لاعب، first: من جاوب أولاً */
function alPts(q,pk,first){const w=alWin(q),ok=pk.map((x)=>x===w);return ok.map((g,i)=>g?(first===i||!ok[1-i]?2:1):0)}
