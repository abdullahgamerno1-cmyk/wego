# يضيف «سلسلة اللاعبين» و«أعلى لو أقل» إلى page.html بعد الحنيكة
S=SRC
s=open(S+'page.html').read();rd=lambda f:open(S+f).read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
hc=rd('hn/hn.css').split('/*PAL*/\n')[1];assert hc.split('\n')[0] in s
i=s.index(hc);s=s[:i]+hc.replace('.gc.g10',':is(.gc.g10,.gc.g11,.gc.g12)')+s[i+len(hc):]
R('</style><script src="/gsap.js">',rd('lk/lk.css')+'</style><script src="/gsap.js">')
A='/* بطاقة كرات الصندوق في الرئيسية: كرات حقيقية تتحرك وتتصادم */';R(A,rd('lk/client.js')+'\n'+rd('al/shared.js')+rd('al/client.js')+'\n\n'+A)
R("art:hnArt(),on:1,go:hnMenu}];","art:hnArt(),on:1,go:hnMenu},\n  {n:'سلسلة <i>اللاعبين</i>',d:'نيمار، بعده ميسي، بعده راموس… كمّل السلسلة بلاعب من نفس النادي خلال 15 ثانية.',art:lkArt(),on:1,go:lkMenu},\n  {n:'أعلى <i>لو أقل</i>',d:'لاعبان وسؤال واحد. كم جواباً صحيحاً تقدر عليه على التوالي؟',art:alArt(),on:1,go:alMenu}];")
R("if(r.game==='hn')return hnRoute(prev,r);","if(r.game==='hn')return hnRoute(prev,r);if(r.game==='lk')return lkRoute(prev,r);")
R("if(R.status==='lobby')hnLobbyList();else hnTop()}","if(R.status==='lobby')hnLobbyList();else hnTop()}if(R&&R.game==='lk'){if(R.status==='lobby')lkLobbyList();else lkTop()}")
R("R.game==='hn'?'hn':R.game==='xi'","R.game==='hn'||R.game==='lk'?'hn':R.game==='xi'")
R("if(document.body.dataset.t!==t){document.body.dataset.t=t;","const pl=t!=='hn'?'':q('.lkg')?'lk':q('.alg')?'al':'';if(document.body.dataset.t!==t||(document.body.dataset.p||'')!==pl){document.body.dataset.t=t;document.body.dataset.p=pl;")
R("t==='hn'?'#1a3218'","pl==='lk'?'#321d60':pl==='al'?'#5a1f13':t==='hn'?'#1a3218'")
R("try{hnStop();HV.room=null;HV.mode=''}catch(e){}","try{hnStop();HV.room=null;HV.mode=''}catch(e){}try{lkStop();LKV.room=null;LKV.mode='';alStop()}catch(e){}")
R(".gdsug li,.gdhb,",".gdsug li,.gdhb,.lkhb,")
open(S+'page.html','w').write(s);print('lk ok',len(s))
