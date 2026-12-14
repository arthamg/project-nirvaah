# Project Nirvaah

**Water without barriers.** A documentary-style project website for Artham Gupta's foot-powered reverse osmosis initiative.

## Run locally
No packages, API keys or build step are required. Open `index.html` or run:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages
In this repository, go to Settings → Pages. Choose Deploy from a branch, select main and /(root), then Save. GitHub will show the live URL after deployment. The expected URL is https://arthamg.github.io/project-nirvaah/ (not verified as live yet).

## Structure
- `index.html`: semantic sections, original evidence links, illustrative engineering SVG.
- `styles.css`: responsive editorial design, mobile layout and reduced-motion styling.
- `site.js`: photo gallery, accessible dialog, mobile menu, click-to-load film.
- `EVIDENCE.md`: source inventory and limitations.

## Evidence and limitations
The original photos, three short clips, summary film, and three PDF records are linked from the supplied publicly shared Google Drive archive. Images use Drive thumbnail URLs; the film uses Drive's preview player. Original links are provided when previews are unavailable. This is a dependency on Drive's sharing and preview behavior; local optimized copies would improve reliability.

The reported 10,000+ reach is attributed to the community testimonial from Popatrao Pawar. The system diagram is conceptual, not a certified engineering drawing. The two other PDF records and full audiovisual content have not been independently interpreted. No unsupported water safety, deployment or fundraising metrics are asserted. Review photo permissions and redact personal contact details from any documents before hosting local copies.

The site is AI-assisted portfolio presentation, not the original engineering source code. Browser rendering and media playback have not yet been verified in a live deployment.
