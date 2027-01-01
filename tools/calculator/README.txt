BAGCHI CALCULATORS v1.0.0
========================
Original static site: HTML5, CSS3 and vanilla JavaScript. No PHP, database,
server runtime, paid API, login system or external frontend library.

PUBLISH
-------
1. Extract the ZIP. The index.html is located directly in the archive root.
2. Open index.html in your browser for a local preview.
3. To deploy, place all extracted website files (including assets, manifest,
   sw.js, .nojekyll) in your GitHub Pages publishing root. Configure Pages to
   deploy from your repository branch (or upload the files to another static
   host). Use HTTPS for the PWA and clipboard functions.
4. IMPORTANT: the provisional base URL is
   https://bagchi.net/tools/calculators/
   It was selected as a placeholder, not verified as a deployed location.
   If you host at a different domain or path, replace the provisional base
   URL in all HTML canonicals, JSON-LD, sitemap.xml, robots.txt and 404.html.
   The optional source builder below can do this for you.
5. Upload the sitemap.xml URL to Search Console after verifying the domain.

OPTIONAL DEVELOPMENT (NOT REQUIRED FOR HOSTING)
-----------------------------------------------
The _source folder contains the generator and editable site configuration.
Change brand and baseUrl in _source/config.js, then run:
    node _source/build.js
This is an optional local development operation only. The ZIP is already
built; GitHub Pages does not run Node, use a database, or execute a server.

Calculation definitions: assets/tools.js
UI and behavior: assets/styles.css, assets/app.js
Article generator: _source/build.js, _source/workbook.js
Manual review feature: _source/config.js has an empty reviews object.
Only enter genuine reviews with consent. Rebuild and only real visible
ratings/reviews are emitted in WebApplication JSON-LD. No fake rating or
aggregate is published by default.

SCOPE / QUALITY
---------------
204 tools; 215 HTML pages; 213 indexable sitemap URLs.
81 finance, 23 health, 45 math, 55 everyday tools.
195 named calculator concepts from the reference catalog; 9 original additions
or replacements: Body Measurement Ratio, EMI, GST, SIP, Fixed Deposit,
Recurring Deposit, Profit and Loss, CGPA to Percentage, Negative Marking.

The specialized reference health tools omitted are: Ideal Weight, Pregnancy
Weight Gain, Healthy Weight, Body Type (replaced with Body Measurement Ratio),
BAC, Army Body Fat, Anorexic BMI, Weight Watcher Points, and Overweight.
Some included tools have narrower scope than the reference website, including
manual-rate tax/benefit/currency estimates, body-fat component conversion,
manual golf differential, shoe/bra measurement conversions, and a limited
molecular formula parser. See each tool's note and calculator-audit.csv.

Each calculator page has 12 FAQ entries and a pre-rendered 2000+ word
guide/workbook (FAQ excluded from word count). These are programmatically
assembled original editorial drafts with computed examples and shared
explanatory templates, not 204 individually human-written articles. Review
for relevance, unnecessary repetition, factual precision and SEO quality
before publication. Category and support pages contain shorter purpose-specific
content rather than repetitive long calculator articles.

No claim of Google rich-result eligibility is made. Valid schema alone does
not guarantee FAQ or review stars in search. Do not add invented reviews.
Live financial data, exact tax or government benefit rules and professional
health or engineering decisions require independently verified inputs.

Validation: 204 default formula tests; 37 known-answer fixture tests; static
link, HTML ID, FAQ, JSON-LD and sitemap checks. A real Chromium browser was
not available in the execution environment, so visual and cross-browser UI
testing is still needed before public launch. UI interaction tests were not
completed. Test mobile widths, keyboard navigation, saved tools, downloads,
offline caching and print on your target browser.

Offline support caches the homepage/assets and pages visited successfully
over HTTPS. It does not pre-cache every calculator and is not a guarantee
that every page is available before the first connected visit.
