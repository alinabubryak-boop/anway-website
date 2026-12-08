# ANWAY — official website

Premium techno-style site for DJ ANWAY: music, live videos, gallery, booking. Live at https://anway.com.ua (GitHub Pages, HTTPS enforced).

Static site, no build step and no third-party requests except YouTube embeds/thumbnails.

| Path | What |
|---|---|
| `index.html` | markup + CSS (fonts declared inline, strict Content-Security-Policy in `<head>`) |
| `js/app.js` | site logic: languages (UA/EN), sound, lasers, set player, logo intro, live stage, music, gallery, booking |
| `js/portrait.js` | the About portrait point cloud (three.js), loaded only when that block comes near |
| `vendor/three.module.min.js` | three.js, self-hosted |
| `fonts/` | Archivo, Inter Tight, Unbounded (cyrillic) — self-hosted woff2 |
| `img/` | photos (1280px); `img/m/` — 720px copies served to phones |
| `media/` | hero loop, hero audio (KISS FM session), live clips with posters |
| `press/` | press kit ZIP |
| `robots.txt`, `sitemap.xml`, `404.html` | search engines and missing pages |

Editing content:
- Texts in both languages: the `T` object at the top of `js/app.js`.
- YouTube mixes: the `mixes` array (video ID, title, genre).
- Gallery: the `photos` array — file names from `img/`; add a 720px copy to `img/m/` too.

Security note: scripts must stay in files under `js/`. The CSP allows only same-origin scripts plus the hash of the one-line inline script in `<head>`; if that line changes, update its `sha256-…` in the CSP.
