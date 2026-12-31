# يضيف مواجهة «أعلى لو أقل» أونلاين إلى page.html بعد خلية النجوم
S=SRC
s=open(S+'page.html').read();rd=lambda f:open(S+f).read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
R('</style><script src="/gsap.js">',rd('al/duel.css')+'</style><script src="/gsap.js">')
A='/* بطاقة كرات الصندوق في الرئيسية: كرات حقيقية تتحرك وتتصادم */';R(A,rd('al/duel.js')+'\n\n'+A)
R("if(r.game==='hx')return hxRoute(prev,r);","if(r.game==='hx')return hxRoute(prev,r);if(r.game==='al')return alRoute(prev,r);")
R("if(R.status==='lobby')hxLobbyList();else hxTop()}","if(R.status==='lobby')hxLobbyList();else hxTop()}if(R&&R.game==='al'){if(R.status==='lobby')alLobbyList();else aldTop()}")
R("['hn','lk','hx'].includes(R.game)","['hn','lk','hx','al'].includes(R.game)")
R("try{hxStop();HXV.room=null;","try{aldStop();ALD.room=null;hxStop();HXV.room=null;")
open(S+'page.html','w').write(s);print('al ok',len(s))
