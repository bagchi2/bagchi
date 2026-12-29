# Authorized original portfolio — v2.1.0 (flat HTML)

## Open the website
Extract **all** files first, keeping the asset folders intact. Open the actual `index.html` file, not the extracted folder's path or the ZIP preview. Every HTML page is at the root, not in a separate folder.

For the full original iframe and Three.js WebGL experience, serve via HTTP instead of file://:
- Windows: double-click `START-PREVIEW.bat` if Python is installed. It opens localhost:8000/index.html. Close the server window when finished.
- Alternative: open a terminal in this folder and run `python -m http.server 8000`, then open http://localhost:8000/index.html.
- Production: upload all extracted contents to your static hosting root or subdirectory. GitHub Pages / Cloudflare Pages need no build, no database, no API. On cPanel/Apache the provided .htaccess sets index.html as the directory index.

Direct file opening uses native scrolling and the source's original layered CSS ability-card fallback because browser file:// restrictions may affect external ES modules, WebGL texture loading and framed local pages. Doors still animate then navigate to the corresponding flat HTML file. Under HTTP, Lenis and the original embedded door and WebGL card code remain enabled.

## Structure
- index.html — real homepage; no redirect to home/ or a directory.
- web-developer.html, app-developer.html, ui-ux-designer.html, graphic-designer.html, photographer.html — original service galleries.
- ability-card.html — original 3D scene, active assets, shader code and Three.js imports.
- legal.html — original privacy/credits layout.
- config.js — contact email, form endpoint, currency and budgets, domain, optional analytics.
- content.js — project data arrays and photo entries.
- assets/ — font files, original card textures, project images and video, JavaScript, vendor packages and tests. No pages are nested within this folder.

The allowed original reference site content and design were preserved. Color, layout, typography and original animation logic remain as in v2.0.0; only navigation, relative paths and portability were changed. Font data fallbacks use the exact same original font files. Scroll sections now use index.html#home, #works, #about. Standalone room links return to index.html#works. History and iframe targets now point to actual .html files, including on refresh.

## Customize and publish
Original identity/portraits and client content remain as requested; replace them with your own accurate and authorized portfolio before publishing. Edit the HTML source and content.js. Set your contact email/endpoint in config.js. The original five-step enquiry remains; if not configured, it downloads a brief instead of sending to the original owner. Old analytics/account integration is disconnected. If using a custom endpoint, validate/rate-limit server-side and update the privacy notice. Preview pages default to noindex; change static metadata and configure the domain before publication. Licences are in assets/licenses.txt.

## Tests and limitations
Run `python assets/tests/test-flat.py` and `node assets/tests/enquiry-smoke.cjs`. These validate the actual flat routes and HTTP serving, references and JS parse, plus questionnaire logic. The environment does not have working Chromium, so a physical browser visual render and full GPU workflow were not verified. The previous package's dormant shrine helper assets are still unavailable (31 source URLs returned 404), while active ability card textures and imports are included.
