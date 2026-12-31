# يضيف منطق تشكيلة الأحلام إلى worker.js (مناطق محددة بعلامات، تُستبدل في كل مرة)
import json,re
S=SRC
W=WORKER
s=open(W).read()
R_=json.load(open(S+'xi/ratings.json'))
P_=json.load(open(S+'xi/roles.json'))   # المراكز الحقيقية لكل لاعب مُقيَّم
shared=open(S+'xi/shared.js').read()
blk='/*XISHARED*/\nconst XR = '+json.dumps(R_,separators=(',',':'))+';\nconst XP = '+json.dumps(P_,separators=(',',':'))+';\n'+shared+"""let XI_JS = null;   // يُبنى مرة واحدة: تقييمات اللاعبين ومنطق تشكيلة الأحلام للصفحة
const xiJs = () => XI_JS || (XI_JS = 'var __name=window.__name||(f=>f);const XR=' + JSON.stringify(XR) + ';const XP=' + JSON.stringify(XP) + ';const XI_FM=' + JSON.stringify(XI_FM) + ';const XI_RL=' + JSON.stringify(XI_RL) + ';const XI_SN=' + JSON.stringify(XI_SN) + ';const XI_SS=' + JSON.stringify(XI_SS) + ';const XI_PT=' + XI_PT + ';const AU_B=' + AU_B + ';const XI_PL={};\\n'
  + [XI_rng, XI_sd, XI_pool, XI_luck, XI_offers, XI_team, XI_sim, AU_new, AU_next, AU_sell, AU_bid, AU_pass, AU_tick, AU_val].map((f) => f.toString()).join('\\n'));
/*ENDXISHARED*/

"""
room=open(S+'xi/room.js').read()
hand=open(S+'xi/handlers.js').read()
def region(s,tag,anchor,body):
    m=re.search(r'/\*'+tag+r'\*/.*?/\*END'+tag+r'\*/\n\n?',s,re.S)
    if m: return s[:m.start()]+body.lstrip(' ')+s[m.end():]
    assert s.count(anchor)==1,(tag,s.count(anchor))
    return s.replace(anchor,body+anchor)
def once(s,a,b):
    if b in s: return s
    assert s.count(a)==1,(s.count(a),a[:80]); return s.replace(a,b)
s=region(s,'XISHARED','export class Room {',blk)
s=region(s,'XIROOM','  gdClear() {',room)
s=region(s,'XIHAND',"      } else if (m.e === 'gstart') {",hand)
s=once(s,"    this.gd = null;           // حالة مواجهة الشبكة الذهبية\n","    this.gd = null;           // حالة مواجهة الشبكة الذهبية\n    this.xi = null;           // حالة مواجهة تشكيلة الأحلام\n")
s=once(s,"        if (S.room.game === 'gd' && d.status === 'lobby') this.gdReset();\n","        if (S.room.game === 'gd' && d.status === 'lobby') this.gdReset();\n        if (S.room.game === 'xi' && d.status === 'lobby') this.xiReset();\n")
s=once(s,"        else if (this.gd && this.gd.ph === 'play' && this.gd.p.includes(id))","        else if (this.xi && this.xi.ph === 'draft' && this.xi.p.includes(id)) this.xiFill(this.xi.p.indexOf(id));\n        else if (this.gd && this.gd.ph === 'play' && this.gd.p.includes(id))")
s=once(s,"    if (u.pathname === '/gp.js') {","    if (u.pathname === '/xi.js') {          // تقييمات ومنطق تشكيلة الأحلام تُحمَّل عند فتح اللعبة فقط\n      return new Response(xiJs(), { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });\n    }\n    if (u.pathname === '/gp.js') {")
s=once(s,"    this.xi = null;           // حالة مواجهة تشكيلة الأحلام\n","    this.xi = null;           // حالة مواجهة تشكيلة الأحلام\n    this.au = null;           // حالة المزاد\n")
s=once(s,"d.status === 'lobby') this.xiReset();\n","d.status === 'lobby') this.xiReset();\n        if (S.room.game === 'au' && d.status === 'lobby') this.auReset();\n")
if 'this.auClear(); S.room.status' not in s: s=once(s,"this.xiClear(); S.room.status = 'closed';","this.xiClear(); this.auClear(); S.room.status = 'closed';")
s=once(s,"        else if (this.xi && this.xi.ph === 'draft' && this.xi.p.includes(id))","        else if (this.au && this.au.p.includes(id)) this.au.gone[this.au.p.indexOf(id)] = 1;\n        else if (this.xi && this.xi.ph === 'draft' && this.xi.p.includes(id))")
s=once(s,"        this.socks.set(ws, id);\n        if (S.room.game === 'balls') { if","        this.socks.set(ws, id);\n        if (this.au && this.au.p.includes(id)) this.au.gone[this.au.p.indexOf(id)] = 0;\n        if (S.room.game === 'balls') { if")
open(W,'w').write(s)
print('server ok')
