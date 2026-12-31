import re,json
S=SRC
W=WORKER
L=open(W).read().split('\n')
head,s=L[0:2],'\n'.join(L[2:])
H=open(S+'adm/hash.txt').read().strip()
page=open(S+'adm/page.html').read()
def once(a,b):
    global s
    if b in s: return
    assert s.count(a)==1,a[:80]; s=s.replace(a,b)
gift="""    /*FMGIFT*/
    if (u.pathname === '/fm/gift') {      // هدية من المدير: مستوى و/أو عملات تصل اللاعب عند فتح مزرعته
      const dg = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('wego-admin:' + String(b.pw || '')));
      if ([...new Uint8Array(dg)].map(x => x.toString(16).padStart(2, '0')).join('') !== FM_ADMIN_H) return J({ e: 'pw' }, 403);
      if (!(await st.get('farm'))) return J({ e: 'none' }, 404);
      const lv = Math.max(0, Math.min(100, b.lv | 0)), c = Math.max(0, Math.min(1e6, b.c | 0));
      if (!lv && !c) return J({ e: 'empty' }, 400);
      const g = (await st.get('gift')) || { lv: 0, c: 0 };
      g.lv = Math.max(g.lv, lv); g.c = Math.min(1e7, g.c + c); g.at = Date.now();
      await st.put('gift', g);
      return J({ ok: 1, gift: g });
    }
    /*ENDFMGIFT*/
"""
once("    if (!/^[a-z0-9]{16}$/.test(b.k)) return J({ e: 'id' }, 400);\n",gift+"    if (!/^[a-z0-9]{16}$/.test(b.k)) return J({ e: 'id' }, 400);\n")
once("if (u.pathname === '/fm/inbox') { const ib = (await st.get('ib')) || { n: 0, by: {} }; if (ib.n) await st.delete('ib'); return J(ib); }",
     "if (u.pathname === '/fm/inbox') { const ib = (await st.get('ib')) || { n: 0, by: {} }; if (ib.n) await st.delete('ib'); const gf = await st.get('gift'); if (gf) await st.delete('gift'); return J(gf ? Object.assign(ib, { gift: gf }) : ib); }")
once("['/fm/save', '/fm/load', '/fm/pub', '/fm/help', '/fm/inbox']","['/fm/save', '/fm/load', '/fm/pub', '/fm/help', '/fm/inbox', '/fm/gift']")
# صفحة المدير وبصمة كلمة السر
s=re.sub(r"\n/\*FMADMIN\*/.*?/\*ENDFMADMIN\*/","",s,flags=re.S)
once("\nexport default {","\n/*FMADMIN*/\nconst FM_ADMIN_H = '"+H+"';   // بصمة كلمة سر المدير (كلمة السر نفسها لا تُحفظ هنا)\nconst FM_ADMIN_PAGE = "+json.dumps(page,ensure_ascii=False)+";\n/*ENDFMADMIN*/\nexport default {")
once("    if (u.pathname === '/gd.js') {","    if (u.pathname === '/wego-admin') {     // صفحة هدايا المدير\n      return new Response(FM_ADMIN_PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' } });\n    }\n    if (u.pathname === '/gd.js') {")
open(W,'w').write('\n'.join(head)+'\n'+s)
print('ok')
