# Sriniketh & Nithya — QA contract team

**Live site:** <https://highrascal9098.github.io/sriniketh-nithya-qa/>

A hand-built, static one-page site for a two-person QA automation contract team.

- **Sriniketh** — QA Architect (Playwright + TypeScript)
- **Nithya** — Business Manager

No framework, no build step, no trackers. Just HTML, CSS, and a small amount of JavaScript.

## Preview locally

From this folder:

```powershell
python -m http.server 8080
```

Then open <http://localhost:8080>.

You can also open `index.html` directly in a browser, but a local server is closer to how GitHub Pages serves it.

## Editing the site

The repo deploys automatically on every push to `main` via GitHub Actions.

1. **Replace the contact email.** `hello@example.com` is a placeholder and appears in two places in `index.html`:
   - the mobile menu footer
   - the main contact button (`mailto:` link)
2. **Check the photos.** They live in `assets/`:
   - `assets/sriniketh.jpg`
   - `assets/nithya.jpg`
3. **Update availability** if needed. The site currently says “Booking Jan 2027” in the header, contact copy, and OG image.
4. **Optional:** add LinkedIn URLs next to the contact section once you have them.
5. **Optional:** regenerate `assets/og.png` if the headline or availability changes.

## Deploying

The repo includes `.github/workflows/pages.yml`, which publishes the site to GitHub Pages on every push to `main`.

In the GitHub repo:

1. Go to **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).

The site is available at:

```
https://highrascal9098.github.io/sriniketh-nithya-qa/
```

## Structure

```
.
├── index.html
├── assets/
│   ├── styles.css
│   ├── main.js
│   ├── favicon.svg
│   ├── og.png
│   ├── sriniketh.jpg
│   └── nithya.jpg
├── .github/workflows/pages.yml
├── .nojekyll
└── README.md
```

## Notes

- All links use relative paths, so the site works from a GitHub Pages project subpath.
- The design is intentionally editorial: Instrument Serif for display, IBM Plex Sans for body, IBM Plex Mono for labels and code.
- Motion respects `prefers-reduced-motion`.
- The contact form is intentionally a `mailto:` link; there is no backend to maintain.
