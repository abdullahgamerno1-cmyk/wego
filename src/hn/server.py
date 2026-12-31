# يضيف منطق الحنيكة الذهبية إلى worker.js بعد xi/server.py (مناطق بعلامات، تُستبدل في كل مرة)
import re
S=SRC+'hn/'
W=WORKER
s=open(W).read();rd=lambda f:open(S+f).read()
def region(s,tag,anchor,body):
    m=re.search(r'[ ]*/\*'+tag+r'\*/.*?/\*END'+tag+r'\*/\n\n?',s,re.S)
    if m: return s[:m.start()]+body+s[m.end():]
    assert s.count(anchor)==1,(tag,s.count(anchor)); return s.replace(anchor,body+anchor)
def once(s,a,b):
    if b in s: return s
    assert s.count(a)==1,(s.count(a),a[:80]); return s.replace(a,b)
s=region(s,'HNSHARED','export class Room {','/*HNSHARED*/\n'+rd('shared.js')+rd('tiers.js')+'/*ENDHNSHARED*/\n\n')
s=region(s,'HNROOM','  gdClear() {',rd('room.js'))
s=region(s,'HNHAND',"      } else if (m.e === 'gstart') {",rd('handlers.js'))
s=once(s,"    this.au = null;           // حالة المزاد\n","    this.au = null;           // حالة المزاد\n    this.hn = null;           // حالة الحنيكة الذهبية\n")
s=once(s,"d.status === 'lobby') this.auReset();\n","d.status === 'lobby') this.auReset();\n        if (S.room.game === 'hn' && d.status === 'lobby') this.hnReset();\n")
if "this.gdClear(); this.hnClear();" not in s: s=once(s,"this.gdClear(); this.xiClear();","this.gdClear(); this.hnClear(); this.xiClear();")
s=once(s,"        else if (this.au && this.au.p.includes(id)) this.au.gone","        else if (this.hn && this.hn.ph === 'play' && this.hn.p.includes(id)) this.hnNext(this.hn.p.find((x) => x !== id));\n        else if (this.au && this.au.p.includes(id)) this.au.gone") if 'this.hnNext(this.hn.p.find' not in s else s
s=once(s,"    if (u.pathname === '/xi.js') {","    if (u.pathname === '/hn.js') {          // درجات الأجوبة ومنطق الحنيكة الذهبية، تُحمَّل عند فتح اللعبة فقط\n      return new Response(hnJs(), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });\n    }\n    if (u.pathname === '/xi.js') {") if "'/hn.js'" not in s else s
open(W,'w').write(s);print('hn server ok')
