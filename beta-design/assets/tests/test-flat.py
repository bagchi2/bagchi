from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, quote
from urllib.request import urlopen, Request
import json,re,subprocess,tempfile,threading,http.server,functools
root=Path(__file__).resolve().parents[2]
refs=set();missing=[];scripts=0
def check(v,base=None):
 if not v or v.startswith(('#','https:','http:','mailto:','tel:','data:','blob:','javascript:','${')):return
 v=v.split('#')[0].split('?')[0]
 if not v or len(v)>450: return
 p=((base or root)/v).resolve()
 if not p.is_relative_to(root):missing.append(v+' (outside root)');return
 if p.is_dir():missing.append(v+' (directory reference)');return
 if not p.is_file():missing.append(v);return
 refs.add(p.relative_to(root).as_posix())
class Parser(HTMLParser):
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag in ('script','img','video','source','iframe'):check(a.get('src'))
  if tag=='video':check(a.get('poster'))
  if tag in ('a','link'):check(a.get('href'))
pages=list(root.glob('*.html'))
assert sorted(p.name for p in pages)==sorted(['index.html','web-developer.html','app-developer.html','ui-ux-designer.html','graphic-designer.html','photographer.html','ability-card.html','legal.html'])
assert sorted(p.name for p in root.iterdir() if p.is_dir())==['assets']
for f in pages:
 s=f.read_text();Parser().feed(s);refs.add(f.name)
 for p in re.findall(r'url\(\s*["\x27]?([^"\x27)]+)',s):
  if not p.startswith(('data:', '%23','#')) and len(p)<250:check(p)
 for p in re.findall(r'(?<=["\x27])(assets/[^"\x27\n]+?\.(?:webp|mp4|woff2|mjs|js|ico|png|jpg))(?=["\x27])',s):check(p)
 assert not re.search(r'["\x27](?:web-developer|app-developer|ui-ux-designer|graphic-designer|photographer|ability-card|legal)/["\x27]',s)
 for m in re.finditer(r'<script\b([^>]*)>(.*?)</script>',s,re.S|re.I):
  a,b=m.groups()
  if 'application/ld+json' in a or 'importmap' in a:json.loads(b);continue
  if not b.strip():continue
  with tempfile.NamedTemporaryFile('w',suffix='.mjs' if 'type="module"' in a else '.js') as t:
   t.write(b);t.flush();subprocess.run(['node','--check',t.name],check=True,capture_output=True)
  scripts+=1
# Exact gallery data paths and the 3D engine's active layered card textures.
for f in [root/'content.js',root/'assets/js/photos.js']:
 for p in re.findall(r'"(assets/media/[^"]+\.(?:webp|mp4))"',f.read_text()):check(p)
for p in re.findall(r'\bat\("([\w.-]+\.webp)"\)',(root/'ability-card.html').read_text()):check('assets/ability-card/'+p)
for f in (root/'assets/vendor/three').rglob('*.js'):
 for p in re.findall(r'(?:from\s*|import\s*)["\x27](\.[^"\x27]+\.js)["\x27]',f.read_text()):check(p,f.parent)
for f in [root/'config.js',root/'content.js',*(root/'assets/js').glob('*.js')]:
 subprocess.run(['node','--check',str(f)],check=True,capture_output=True)
assert not missing,sorted(set(missing))
assert 'location.protocol !== "file:"' in (root/'index.html').read_text()
assert 'index.html#works' in (root/'index.html').read_text()
assert 'allow-scripts allow-same-origin' in (root/'index.html').read_text()
# Test same files over HTTP as if deployed. All referenced pages/media served directly.
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(server.server_port)+'/'
try:
 with urlopen(base) as r:
  h=r.read().decode();assert r.status==200 and '<title>' in h and 'Directory listing for' not in h
 for p in sorted(refs):
  with urlopen(Request(base+quote(p),method="GET" if p.endswith(".html") else "HEAD")) as r:
   assert r.status==200,p
   if p.endswith('.html'):
    assert 'text/html' in r.headers.get('Content-Type','') and 'Directory listing for' not in r.read().decode(errors='replace'),p
 print(f'PASS: root is index.html, {len(pages)} flat HTML routes, {len(refs)} distinct HTTP resources (all 200), {scripts} inline JS syntax checks, no folder-based navigation.')
finally:server.shutdown()
