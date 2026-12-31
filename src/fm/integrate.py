S=SRC
s=open(S+'page.base.html').read()
css=open(S+'fm/fm.css').read();js=open(S+'fm/client.js').read()
def R(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(s.count(a),a[:80])
    s=s.replace(a,b)
R('</style><script src="/gsap.js">',css+'</style><script src="/gsap.js">')
R('/* بطاقة كرات الصندوق في الرئيسية: كرات حقيقية تتحرك وتتصادم */',js+'\n\n/* بطاقة كرات الصندوق في الرئيسية: كرات حقيقية تتحرك وتتصادم */')
R("art:`<div class='gdmini'>${gdMiniArt()}</div>`,on:1,go:gdMenu}];","art:`<div class='gdmini'>${gdMiniArt()}</div>`,on:1,go:gdMenu},\n  {n:'المزرعة السعيدة',d:'ازرع واحصد بإصبعك، ربِّ الدجاج والأبقار والنحل، اصنع الخبز والجبن، ولبِّ طلبات أهل القرية. تُلعب بملء الشاشة على الجوال.',art:fmMiniArt(),on:1,go:fmOpen}];")
open(S+'page.html','w').write(s)
print('ok',len(s))
