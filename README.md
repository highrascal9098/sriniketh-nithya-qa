# Unnamed — QA automation team

**Live site:** <https://highrascal9098.github.io/sriniketh-nithya-qa/>

A hand-built, static one-page site for a two-person QA automation team.
The primary offer is a fixed-scope **2-week suite audit**; every primary CTA
points to it.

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

1. **Replace the contact email.** `hello@example.com` is a placeholder and appears in three places in `index.html`:
   - the mobile menu footer
   - the contact section's direct email link
   - the main contact button's `mailto:` link (also pre-fills the audit request subject and body)
2. **Check the photo.** It lives in `assets/`:
   - `assets/sriniketh.jpg`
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
│   └── sriniketh.jpg
├── .github/workflows/pages.yml
├── .nojekyll
└── README.md
```

## Open source

Four public repos show how we build and audit:

- [playwright-ts-framework](https://github.com/highrascal9098/playwright-ts-framework) — Reference Playwright + TypeScript framework: typed fixtures, page objects, Zod API contracts, and CI against TodoMVC and JSONPlaceholder.
- [qa-flake-audit](https://github.com/highrascal9098/qa-flake-audit) — Flakiness audit CLI: scans suites for waitForTimeout, .only, networkidle, brittle selectors, random data, and retries; Markdown or JSON report.
- [qa-audit-playbook](https://github.com/highrascal9098/qa-audit-playbook) — Audit playbook & templates: test strategy, audit report, sprint checklist, Playwright code review, release readiness.
- [qa-agent-kit](https://github.com/highrascal9098/qa-agent-kit) — QA agent kit: AGENTS.md, skills, prompts, Playwright MCP config, and guardrails so an AI agent can inspect and QA a project.

All MIT licensed. No invented metrics or clients.

**Service brochure:** [qa-service-brochure](https://github.com/highrascal9098/qa-service-brochure) — 3-page, dark-mode, print-ready A4 PDF, linked from the contact section and footer.

## Notes

- All links use relative paths, so the site works from a GitHub Pages project subpath.
- The design is intentionally editorial: Instrument Serif for display, IBM Plex Sans for body, IBM Plex Mono for labels and code.
- Motion respects `prefers-reduced-motion`.
- The contact form is intentionally a `mailto:` link; there is no backend to maintain.
