# يضيف «خلية النجوم» إلى worker.js بعد lk/server.py (مناطق بعلامات، تُستبدل في كل مرة)
import re
S=SRC+'hx/'
W=WORKER
s=open(W).read();rd=lambda f:open(S+f).read()
def region(s,tag,anchor,body):
    m=re.search(r'[ ]*/\*'+tag+r'\*/.*?/\*END'+tag+r'\*/\n\n?',s,re.S)
    if m: return s[:m.start()]+body+s[m.end():]
    assert s.count(anchor)==1,(tag,s.count(anchor)); return s.replace(anchor,body+anchor)
def once(s,a,b,mark):
    if mark in s: return s
    assert s.count(a)==1,(s.count(a),a[:80]); return s.replace(a,b)
al='/* أبطال القارات (أرقام اللاعبين في GD): E اليورو، A كوبا أمريكا، N كأس أفريقيا، S كأس آسيا */\nconst HX_A='+rd('win.json')+';\n'
s=region(s,'HXSHARED','export class Room {','/*HXSHARED*/\n'+al+rd('shared.js')+rd('tail.js')+'/*ENDHXSHARED*/\n\n')
s=region(s,'HXROOM','  gdClear() {',rd('room.js'))
s=region(s,'HXHAND',"      } else if (m.e === 'gstart') {",rd('handlers.js'))
a="    this.lk = null;           // حالة سلسلة اللاعبين\n";s=once(s,a,a+"    this.hx = null;           // حالة خلية النجوم\n","this.hx = null;           //")
a="d.status === 'lobby') this.lkReset();\n";s=once(s,a,a+"        if (S.room.game === 'hx' && d.status === 'lobby') this.hxReset();\n","'lobby') this.hxReset()")
s=once(s,"this.hnClear(); this.lkClear();","this.hnClear(); this.lkClear(); this.hxClear();","this.lkClear(); this.hxClear();")
s=once(s,"        else if (this.lk && this.lk.ph === 'play'","        else if (this.hx && this.hx.ph === 'play' && this.hx.p.includes(id)) this.hxEnd(this.hx.p.find((x) => x !== id));\n        else if (this.lk && this.lk.ph === 'play'","this.hxEnd(this.hx.p.find")
s=once(s,"    if (u.pathname === '/hn.js') {","    if (u.pathname === '/hx.js') {          // لوحات خلية النجوم ومنطقها\n      return new Response(hxJs(), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });\n    }\n    if (u.pathname === '/hn.js') {","'/hx.js'")
open(W,'w').write(s);print('hx server ok')
