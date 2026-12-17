from pathlib import Path
from lxml import html
from urllib.parse import urljoin,urlsplit
from collections import Counter
import csv
R=Path(__file__).resolve().parents[2];BASE='https://bagchi.org/'
locs=list(csv.DictReader((R/'source/development/locations.tsv').open(),delimiter='|'))
assert len(locs)==32
prefix={'bn':'','en':'en/','hi':'hi/'}
titles={'bn':'আমার পরিষেবার এলাকা','en':'My Service Locations','hi':'मेरे सेवा क्षेत्र'}
counts=Counter();links_count=0
for p in R.glob('**/index.html'):
    if 'source' in p.relative_to(R).parts:continue
    tree=html.parse(str(p));lang=tree.getroot().get('lang')
    canonical=tree.xpath('//link[@rel="canonical"]/@href')[0]
    section=tree.xpath('//section[@class="service-areas-section"]')
    assert len(section)==1,p
    sec=section[0]
    assert sec.getnext().tag=='footer',p
    assert sec.xpath('./div/h2/text()')==[titles[lang]],p
    assert len(tree.xpath('//link[contains(@href,"service-locations.css?v=5.2.0")]'))==1,p
    items=sec.xpath('.//ul[@class="service-areas-grid"]/li/a[@class="service-area-card"]')
    actual=[(urljoin(canonical,a.get('href')),a.xpath('./span[@class="service-area-name"]')[0].text_content()) for a in items]
    expected=[(BASE+prefix[lang]+'locations/'+loc['slug']+'/',loc[lang]) for loc in locs]
    # Existing directory labels are the single source of truth (including localized aliases).
    footer=[(urljoin(canonical,a.get('href')),a.text_content().strip()) for a in tree.xpath('//footer//ul[@class="location-list"]/li/a')]
    assert len(items)==32 and actual==footer,p
    assert {url for url,name in actual}=={url for url,name in expected},p
    assert len(set(url for url,name in actual))==32,p
    for url,name in actual:
        assert name.strip() and (R/urlsplit(url).path.lstrip('/')/'index.html').is_file(),(p,url)
    marked=[urljoin(canonical,a.get('href')) for a in items if a.get('aria-current')=='page']
    assert marked==([canonical] if '/locations/' in canonical else []),p
    counts[lang]+=1;links_count+=len(items)
assert counts=={'bn':53,'en':53,'hi':53}
assert links_count==5088
err=html.parse(str(R/'404.html'))
assert err.xpath('//meta[@name="robots"]/@content')==['noindex']
assert len(err.xpath('//section[@class="service-areas-section"]//a'))==32
assert all(a.startswith('/locations/') for a in err.xpath('//section[@class="service-areas-section"]//a/@href'))
print('PASS: 159 content pages in 3 languages, 5,088 direct links, 32 links on noindex 404, exact footer placement and current-location highlights.')
