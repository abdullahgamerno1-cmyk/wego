# يضيف «خلية النجوم» إلى page.html بعد سلسلة اللاعبين وأعلى لو أقل
S=SRC
s=open(S+'page.html').read();rd=lambda f:open(S+f).read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
assert ':is(.gc.g10,.gc.g11,.gc.g12)' in s
s=s.replace(':is(.gc.g10,.gc.g11,.gc.g12)',':is(.gc.g10,.gc.g11,.gc.g12,.gc.g13)')
R('</style><script src="/gsap.js">',rd('hx/hx.css')+'</style><script src="/gsap.js">')
A='/* بطاقة كرات الصندوق في الرئيسية: كرات حقيقية تتحرك وتتصادم */';R(A,rd('hx/client.js')+'\n\n'+A)
R("art:alArt(),on:1,go:alMenu}];","art:alArt(),on:1,go:alMenu},\n  {n:'خلية <i>النجوم</i>',d:'اكتب اسم لاعب، فتتلوّن كل الخلايا التي تنطبق عليه. كم لاعباً يكفيك لتملأ الخلية؟',art:hxArt(),on:1,go:hxMenu}];")
R("if(r.game==='lk')return lkRoute(prev,r);","if(r.game==='lk')return lkRoute(prev,r);if(r.game==='hx')return hxRoute(prev,r);")
R("if(R.status==='lobby')lkLobbyList();else lkTop()}","if(R.status==='lobby')lkLobbyList();else lkTop()}if(R&&R.game==='hx'){if(R.status==='lobby')hxLobbyList();else hxTop()}")
R("R.game==='hn'||R.game==='lk'?'hn'","['hn','lk','hx'].includes(R.game)?'hn'")
R("q('.alg')?'al':''","q('.alg')?'al':q('.hxg')?'hx':''")
R("pl==='lk'?'#321d60':","pl==='lk'?'#321d60':pl==='hx'?'#202d68':")
R("LKV.mode='';alStop()}catch(e){}","LKV.mode='';alStop()}catch(e){}try{hxStop();HXV.room=null;HXV.mode=''}catch(e){}")
open(S+'page.html','w').write(s);print('hx ok',len(s))
