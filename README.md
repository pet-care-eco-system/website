# GhelaPets Website

Static single-page website for **GhelaPets** (zero build step).

## Structure

- `index.html` — single-page semantic markup and metadata
- `terms.html` — user acceptance terms, liability protections, and account/pet deletion conditions
- `privacy.html` — privacy policy draft (Google Sign-In data & deletion rules)
- `robots.txt` & `sitemap.xml` — search-engine indexing config (update placeholder domain before launch)
- `styles.css` — responsive editorial styling and theme tokens
- `script.js` — mobile nav, scroll reveals, and interactive pet switcher
- `assets/logo.png` — active GhelaPets logo (Option 6d, 512×512 PNG)
- `assets/favicon.png` — compact favicon (64×64 PNG)
- `assets/hero-pets.webp` / `hero-pets.png` — hero editorial illustration (WebP 33 KB + PNG fallback)
- `assets/logo-options/` — archived logo explorations

## Local Preview

```bash
cd website
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
