# يضيف الحنيكة الذهبية إلى page.html بعد المزاد
S=SRC
s=open(S+'page.html').read()
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
R('</style><script src="/gsap.js">',open(S+'hn/hn.css').read().replace('/*PAL*/',open(S+'hn/pal.css').read())+'</style><script src="/gsap.js">')
R('/* بطاقة كرات الصندوق في الرئيسية: كرات حقيقية تتحرك وتتصادم */',open(S+'hn/client.js').read()+'\n\n/* بطاقة كرات الصندوق في الرئيسية: كرات حقيقية تتحرك وتتصادم */')
R("art:auArt(),on:1,go:auMenu}];","art:auArt(),on:1,go:auMenu},\n  {n:'الحنيكة <i>الذهبية</i>',d:'شبكة بشرطين لكل خانة. اكتب اسماً ما يتوقعه أحد وخذ 100 نقطة.',art:hnArt(),on:1,go:hnMenu}];")
R("if(r.game==='au')return auRoute(prev,r);","if(r.game==='au')return auRoute(prev,r);if(r.game==='hn')return hnRoute(prev,r);")
R("if(R.status==='lobby')xiLobbyList();else auNames()}","if(R.status==='lobby')xiLobbyList();else auNames()}if(R&&R.game==='hn'){if(R.status==='lobby')hnLobbyList();else hnTop()}")
R("R.game==='gd'?'gd':","R.game==='gd'?'gd':R.game==='hn'?'hn':")
R("else if(q('.gdg,#gdl'))t='gd'","else if(q('.hng'))t='hn';else if(q('.gdg,#gdl'))t='gd'")
R("m.content=t==='balls'?'#000000':'#0e0914'","m.content=t==='balls'?'#000000':t==='hn'?'#1a3218':'#0e0914'")
R("try{xiStop();XV.room=null;XV.mode=''}catch(e){}","try{hnStop();HV.room=null;HV.mode=''}catch(e){}try{xiStop();XV.room=null;XV.mode=''}catch(e){}")
R("emitP('gskip',","emitP(R&&R.game==='hn'?'hskip':'gskip',")
open(S+'page.html','w').write(s);print('hn ok',len(s))
