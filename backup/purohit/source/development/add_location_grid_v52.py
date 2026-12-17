from pathlib import Path
from lxml import html
from html import escape
from urllib.parse import urljoin, urlsplit
import re

ROOT=Path(__file__).resolve().parents[2]
BASE='https://bagchi.org/'
TITLES={'bn':'আমার পরিষেবার এলাকা','en':'My Service Locations','hi':'मेरे सेवा क्षेत्र'}
VERSION='5.2.0'
CSS='source/assets/service-locations.css?v='+VERSION

def section_for(lang, links, canonical):
    entries=[]
    for href,name in links:
        active=' aria-current="page"' if urljoin(canonical,href)==canonical else ''
        entries.append(f'    <li><a class="service-area-card" href="{escape(href,quote=True)}"{active}><span class="service-area-pin" aria-hidden="true"></span><span class="service-area-name">{escape(name)}</span><span class="service-area-arrow" aria-hidden="true"></span></a></li>')
    return ('<!-- V5.2: Static multilingual service areas -->\n'
            '<section class="service-areas-section" aria-labelledby="service-areas-title">\n'
            '  <div class="service-areas-inner">\n'
            f'  <h2 class="service-areas-heading" id="service-areas-title">{TITLES[lang]}</h2>\n'
            '  <ul class="service-areas-grid">\n'+'\n'.join(entries)+'\n'
            '  </ul>\n  </div>\n</section>\n')

def links_for(tree):
    return [(a.get('href'),a.text_content().strip()) for a in tree.xpath('//footer//ul[@class="location-list"]/li/a')]

def add_pages():
    pages=0
    for p in ROOT.glob('**/index.html'):
        if 'source' in p.relative_to(ROOT).parts:continue
        text=p.read_text()
        if 'class="service-areas-section"' in text:continue
        tree=html.parse(str(p))
        lang=tree.getroot().get('lang')
        links=links_for(tree)
        assert len(links)==32 and len(set(h for h,_ in links))==32,p
        canonical=tree.xpath('//link[@rel="canonical"]/@href')[0]
        existing_css=tree.xpath('//link[contains(@href,"source/assets/v5-site.css")]/@href')[0]
        css=existing_css.split('source/assets/v5-site.css')[0]+CSS
        assert text.count('</head>')==1 and len(re.findall(r'<footer(?:\s|>)',text))==1,p
        text=text.replace('</head>',f'<link rel="stylesheet" href="{escape(css,quote=True)}">\n</head>',1)
        text=re.sub(r'(?=<footer(?:\s|>))',lambda _:section_for(lang,links,canonical),text,count=1)
        p.write_text(text)
        pages+=1
    return pages

def add_error_page():
    p=ROOT/'404.html';text=p.read_text()
    if 'class="service-areas-section"' in text:return
    # 404 has no footer. Offer the same Bengali directory under the existing
    # error message, and use root-relative links so recovery works at any path.
    home=html.parse(str(ROOT/'index.html'))
    links=[(urlsplit(urljoin(BASE,h)).path,name) for h,name in links_for(home)]
    section=section_for('bn',links,BASE+'404.html')
    text=text.replace('</head>',f'<link rel="stylesheet" href="/{CSS}"><style>body{{padding:40px 0 0;gap:40px}}main{{padding:0 16px}}.service-areas-section{{align-self:end}}</style></head>')
    text=text.replace('</body>',section+'</body>')
    p.write_text(text)

if __name__=='__main__':
    print('Location sections added to',add_pages(),'indexable pages.')
    add_error_page()
    print('Added recovery links to noindex 404 error page.')
