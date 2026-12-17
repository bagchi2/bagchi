"""Final deployment pass. Preserve canonical URLs while making runtime paths portable."""
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, urljoin
from posixpath import relpath
from lxml import html, etree
import re

VERSION='3.0.1'
ORIGIN='https://bagchi.org'
FILE_PREVIEW_JS=r"""(function(){if(location.protocol!=='file:')return;document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(h))return;try{var u=new URL(h,location.href);if(u.protocol==='file:'&&u.pathname.endsWith('/')){u.pathname+='index.html';a.href=u.href}}catch(e){}})})();"""
# This helper is intentionally an independent final pass and is safe to rerun.
def make_portable(root):
    root=Path(root)
    assets=root/'source'/'assets'
    for p in sorted(root.rglob('index.html')):
        if 'development' in p.relative_to(root).parts:
            continue
        doc=html.document_fromstring(p.read_text(encoding='utf-8'))
        head=doc.find('head');body=doc.find('body')
        if head is None or body is None:continue
        dirpath=p.parent.relative_to(root).as_posix()
        prefix='./' if dirpath=='.' else '../'*len(p.parent.relative_to(root).parts)
        path='/' if dirpath=='.' else '/'+dirpath+'/'
        doc.set('data-root',prefix)
        # All local assets and page navigation are now document-relative.
        # Keep canonical/hreflang/schema URLs and external assets absolute.
        for el in doc.xpath('//*[@href or @src or @poster or @action]'):
            for attr in ('href','src','poster','action'):
                val=el.get(attr)
                if not val or val.startswith(('#','//')):continue
                u=urlsplit(val)
                if u.scheme or u.netloc:continue
                absolute=urlsplit(urljoin(ORIGIN+path,val))
                ap=absolute.path
                if not ap.startswith('/'):continue
                target=ap.lstrip('/')
                relative=prefix+target
                # root folders retain a trailing slash, as desired on the live host.
                if ap=='/':relative=prefix
                # Cache-bust local CSS and JS. This doesn't alter canonical pages.
                query=absolute.query
                if target.startswith('source/assets/') and target.endswith(('.css','.js')):
                    query='v='+VERSION
                el.set(attr,urlunsplit(('', '', relative, query,absolute.fragment)))
        # Opening the downloaded HTML from disk still permits full-page navigation.
        for old in doc.xpath('//script[@id="local-file-navigation"]'):old.getparent().remove(old)
        preview=etree.Element('script',id='local-file-navigation')
        preview.text=FILE_PREVIEW_JS
        body.append(preview)
        if 'service-page' in (body.get('class') or '').split():
            # Protect the complete existing layout if a server blocks a CSS file
            # or only an individual HTML is being previewed. These templates
            # are inert until the corresponding linked stylesheet fails.
            for old in doc.xpath('//template[starts-with(@id,"css-recovery-")]'):
                old.getparent().remove(old)
            for link in head.xpath('./link[@rel="stylesheet"]'):
                href=link.get('href','')
                file=Path(urlsplit(href).path).name
                if file not in ('site.css','service-page.css'):continue
                ident='css-recovery-'+file.replace('.','-')
                template=etree.Element('template',id=ident)
                style=etree.SubElement(template,'style')
                style.text=(assets/file).read_text(encoding='utf-8')
                link.addprevious(template)
                link.set('onerror',f"this.onerror=null;var t=document.getElementById('{ident}');if(t)this.after(t.content.cloneNode(true));")
            for link in head.xpath('./link[contains(@href,"font-awesome")]'):
                link.set('onerror',"document.documentElement.classList.add('no-icon-font')")
            # Inline JS recovery is inert unless the service JS has failed to load.
            for old in doc.xpath('//template[@id="js-recovery-service"]'):
                old.getparent().remove(old)
            for script in body.xpath('./script[contains(@src,"service-page.js")]'):
                # This is a plain-text script payload; copy it into a script only on load error.
                template=etree.Element('template',id='js-recovery-service')
                payload=etree.SubElement(template,'script',type='text/plain')
                payload.text=(assets/'service-page.js').read_text(encoding='utf-8')
                script.addprevious(template)
                script.set('onerror',"this.onerror=null;var t=document.getElementById('js-recovery-service');if(t){var s=document.createElement('script');s.text=t.content.querySelector('script').textContent;this.after(s)}")
        p.write_text(html.tostring(doc,method='html',encoding='unicode',doctype='<!DOCTYPE html>'),encoding='utf-8')
    # 404 may be served at arbitrary URL path: keep its root-relative home link deliberately.
    print('Portable relative paths and fallback applied to all production index pages.')

if __name__=='__main__':
    import sys
    make_portable(sys.argv[1])
