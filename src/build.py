# يبني worker.js من ملفات src. التشغيل من أي مكان:  python src/build.py
# يعمل على نسخة مؤقتة، ولا يستبدل worker.js إلا إذا نجح كل شيء.
import builtins, json, os, runpy, shutil, subprocess, sys

SRC = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/') + '/'
OUT = os.path.normpath(SRC + '../worker.js')
TMP = SRC + '.worker.tmp.js'

_open = builtins.open
def open_utf8(f, mode='r', *a, **k):      # ويندوز: UTF-8 وأسطر \n دائماً
    if 'b' not in mode and not a:
        k.setdefault('encoding', 'utf-8')
        k.setdefault('newline', '\n' if 'w' in mode else None)
    return _open(f, mode, *a, **k)
builtins.open = open_utf8
if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')

def check(f):
    if subprocess.run(['node', '--check', f]).returncode: sys.exit('خطأ في صياغة ' + f)

def set_line(start, value):               # يستبدل سطراً كاملاً يبدأ بـ start
    L = open(TMP).read().split('\n')
    at = [i for i, x in enumerate(L) if x.startswith(start)]
    assert len(at) == 1, (start, len(at))
    L[at[0]] = start + value + ';'
    open(TMP, 'w').write('\n'.join(L))

js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))

try:
    for f in ['fm/client.js', 'xi/client.js', 'xi/auction.js', 'xi/shared.js', 'hn/client.js', 'hn/shared.js',
              'lk/client.js', 'lk/shared.js', 'al/client.js', 'al/shared.js', 'al/duel.js', 'hx/client.js', 'hx/shared.js']:
        check(SRC + f)
    shutil.copyfile(OUT, TMP)
    set_line('const GD=', js(json.load(open(SRC + 'gd/players.json'))))
    for f in ['fm/integrate', 'xi/integrate', 'xi/server', 'hn/integrate', 'hn/server', 'lk/integrate', 'lk/server',
              'hx/integrate', 'hx/server', 'al/integrate', 'al/server', 'adm/server']:   # الترتيب مهم
        runpy.run_path(SRC + f + '.py', {'SRC': SRC, 'WORKER': TMP})
    set_line('const PAGE = ', js(open(SRC + 'page.html').read()))
    check(TMP)
    shutil.copyfile(TMP, OUT)
    print('تم البناء: worker.js')
finally:
    for f in (TMP, SRC + 'page.html'):
        if os.path.exists(f): os.remove(f)
