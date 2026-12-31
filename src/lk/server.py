# يضيف «سلسلة اللاعبين» و«أعلى لو أقل» إلى worker.js بعد hn/server.py (مناطق بعلامات، تُستبدل في كل مرة)
import re
S=SRC
W=WORKER
s=open(W).read();rd=lambda f:open(S+f).read()
def region(s,tag,anchor,body):
    m=re.search(r'[ ]*/\*'+tag+r'\*/.*?/\*END'+tag+r'\*/\n\n?',s,re.S)
    if m: return s[:m.start()]+body+s[m.end():]
    assert s.count(anchor)==1,(tag,s.count(anchor)); return s.replace(anchor,body+anchor)
def once(s,a,b):
    if b in s: return s
    assert s.count(a)==1,(s.count(a),a[:80]); return s.replace(a,b)
al='/* أعلى لو أقل: [رقم اللاعب في GD، الأندية، أهداف دولية، مباريات دولية، الطول، التقييم]، و-1 لا توجد معلومة */\nconst AL='+rd('al/al.json')+';\n'+rd('al/shared.js')
s=region(s,'LKSHARED','export class Room {','/*LKSHARED*/\n'+rd('lk/shared.js')+rd('lk/tail.js')+al+'/*ENDLKSHARED*/\n\n')
s=region(s,'LKROOM','  gdClear() {',rd('lk/room.js'))
s=region(s,'LKHAND',"      } else if (m.e === 'gstart') {",rd('lk/handlers.js'))
s=once(s,"    this.hn = null;           // حالة الحنيكة الذهبية\n","    this.hn = null;           // حالة الحنيكة الذهبية\n    this.lk = null;           // حالة سلسلة اللاعبين\n")
s=once(s,"d.status === 'lobby') this.hnReset();\n","d.status === 'lobby') this.hnReset();\n        if (S.room.game === 'lk' && d.status === 'lobby') this.lkReset();\n")
if 'this.hnClear(); this.lkClear();' not in s: s=once(s,"this.gdClear(); this.hnClear();","this.gdClear(); this.hnClear(); this.lkClear();")
if 'this.lk.p.includes(id)) {' not in s: s=once(s,"        else if (this.hn && this.hn.ph === 'play'","        else if (this.lk && this.lk.ph === 'play' && this.lk.p.includes(id)) { this.lk.a.turn = this.lk.p.indexOf(id); LK_miss(this.lk.a); this.lkEnd(); }\n        else if (this.hn && this.hn.ph === 'play'")
if "'/lk.js'" not in s: s=once(s,"    if (u.pathname === '/hn.js') {","    if (u.pathname === '/lk.js' || u.pathname === '/al.js') {   // منطق سلسلة اللاعبين، وأرقام أعلى لو أقل\n      return new Response(u.pathname === '/lk.js' ? lkJs() : 'window.AL=' + JSON.stringify(AL), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });\n    }\n    if (u.pathname === '/hn.js') {")
open(W,'w').write(s);print('lk server ok')
