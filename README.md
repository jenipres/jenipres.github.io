# JP-PORT-001 — Jenico Preston | Electrical Engineering Portfolio

**v1.0.0 deployment package — approved content/design; production acceptance pending.**

Ten static HTML pages, custom scarlet-and-black design, JP integrated-circuit logo, system-aware light/dark mode, three completed engineering case studies and a separate coming-soon Spring 2027 guitar pedal capstone. No backend, build step, framework, database or required external scripts.

## Quick start (Windows)

Extract this ZIP. Open PowerShell in the `engineering-portfolio` folder (the folder that contains `docs`), then:

```powershell
py -m http.server 8000 --directory docs
```

Visit http://localhost:8000/ (Ctrl+C stops the server). Replace `py` with `python` if necessary. Use HTTP rather than opening index.html directly; the website uses root-relative links.

## Deploy to GitHub Pages

Before uploading anything to a public repo, confirm permission to publish team-derived figures and the included report, review the public résumé/contact details, and confirm the original project repositories are approved for linking. No raw Smart Glasses software, private captures or full FPGA team report is included. Public repositories expose files outside `docs` too.

1. Sign in as `jenipres`. Create an empty public repository named exactly `jenipres.github.io` (if it already exists, inspect/back up its contents and integrate changes rather than overwriting it).
2. In PowerShell from this extracted project folder, use the following commands **for a new, empty repository only**. Git must be installed and authenticated. Set Git identity if needed; use your GitHub no-reply email if desired.

```powershell
git init -b main
git add .
git commit -m "chore: prepare portfolio v1.0.0"
git remote add origin https://github.com/jenipres/jenipres.github.io.git
git push -u origin main
```

3. In the repository, select **Settings → Pages**. Under Build and deployment choose **Deploy from a branch**, branch `main`, folder `/docs`, then Save. The `docs/.nojekyll` file is included.
4. When GitHub shows a successful deployment, open `https://jenipres.github.io/`. Check every page, résumé PDF, videos, links, theme persistence, images and mobile layout. Enable Enforce HTTPS when available. Verify an invalid URL shows the custom 404 page.
5. Follow `DEPLOYMENT.md` for a custom domain and final acceptance. No custom domain is registered or configured in this archive. Canonical URLs, social metadata and sitemap use the intended GitHub user-site origin. The site is indexable when published (404 excluded).
6. After final production acceptance, tag the actual verified commit `v1.0.0` and publish a GitHub release. Do not describe the site as fully verified before the outstanding tests pass.

## Repository structure

- `docs/` — complete static website, production publishing directory
- `engineering-docs/` — approved planning register and content provenance (not full original planning documents)
- `tests/` — reproducible static, HTTP and browser checks and verification notes
- `DEPLOYMENT.md` — detailed publishing and post-launch checklist
- `CHANGELOG.md` — development history

Fonts intentionally retain the approved preview's system fallbacks; the named preferred fonts are not bundled. The custom domain, cross-browser tests, complete WCAG audit, field performance and external video verification remain outstanding. See `tests/validation-results.md`.
