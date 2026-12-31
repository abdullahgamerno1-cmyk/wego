# يضيف مواجهة «أعلى لو أقل» إلى worker.js بعد hx/server.py. الأسئلة نفسها (al/shared.js) تدخل من lk/server.py
S=SRC
src=open(S+'hx/server.py').read().split("al='/* أبطال")[0].replace("S=SRC+'hx/'","S=SRC+'al/'")
exec(src)
s=region(s,'ALROOM','  gdClear() {',rd('room.js'))
s=region(s,'ALHAND',"      } else if (m.e === 'gstart') {",rd('handlers.js'))
a="    this.hx = null;           // حالة خلية النجوم\n";s=once(s,a,a+"    this.al = null;           // حالة أعلى لو أقل\n","this.al = null;           //")
a="d.status === 'lobby') this.hxReset();\n";s=once(s,a,a+"        if (S.room.game === 'al' && d.status === 'lobby') this.alReset();\n","'lobby') this.alReset()")
s=once(s,"this.lkClear(); this.hxClear();","this.lkClear(); this.hxClear(); this.alClear();","this.hxClear(); this.alClear();")
s=once(s,"        else if (this.hx && this.hx.ph === 'play'","        else if (this.al && this.al.ph !== 'end' && this.al.p.includes(id)) this.alEnd(this.al.p.find((x) => x !== id));\n        else if (this.hx && this.hx.ph === 'play'","this.alEnd(this.al.p.find")
open(W,'w').write(s);print('al server ok')
