# Nathan Sandland's Maker Portfolio

Static portfolio site for [makerportfolio.sandlands.org](https://makerportfolio.sandlands.org/), hosted on GitHub Pages.

## Structure

- `index.html` — Single-page semantic HTML portfolio with all 9 projects
- `styles.css` — Responsive dark-theme stylesheet
- `lightbox.js` — Lightweight native `<dialog>` photo viewer
- `images/` — Optimized, EXIF-stripped WebP images (plus `800w` responsive variants)
- `favicon.svg` — Minimalist SVG monogram icon

## Pointing `makerportfolio.sandlands.org` to GitHub Pages

1. At your DNS provider for `sandlands.org`, set a `CNAME` record:
   - **Host / Name:** `makerportfolio`
   - **Target / Value:** `nsandland.github.io`
2. In GitHub **Settings → Pages → Custom domain**, enter `makerportfolio.sandlands.org`, save, and check **Enforce HTTPS** once DNS propagates.
