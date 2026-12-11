# PORT-008 — Deployment execution checklist | v1.0.0 package

## Release gate (before pushing to a public repository)

- [ ] Confirm permission to publish team-derived figures, individual report and source links; inspect every included file. The owner approved content/design, but third-party rights have not been independently established.
- [ ] Confirm the public phone, email, redacted résumé, headshot and contact links are intended for public distribution.
- [ ] Keep a separate backup of original project material and the ZIP. Enable GitHub and registrar 2FA.
- [ ] Verify GitHub user-site repository name is `jenipres.github.io`. If it exists, preserve previous work; do not force push.

## Initial deployment

Follow README.md. The source is `main` → `/docs`. The initial origin is `https://jenipres.github.io`; no CNAME is supplied, and no domain purchase or GitHub changes were made. Do not use a project-site repository with a subpath unless you adapt root-relative links.

## Custom domain (optional initial step; mandatory for original PORT-002 production acceptance)

1. Select and register a domain in your own account. `jenicopreston.com` was suggested, not verified for availability or price.
2. Verify ownership in GitHub account Settings → Pages using the TXT record GitHub supplies. Keep that verification record in DNS.
3. In repository Settings → Pages, set the custom domain. Follow GitHub's current instructions to configure apex and/or www DNS records at the registrar. Do not use wildcard records. For a www subdomain the CNAME target is `jenipres.github.io` (no URL scheme/path). GitHub's Pages settings create the CNAME file for a branch deployment; keep it when updating source.
4. When the domain resolves correctly and GitHub issues the certificate, enable Enforce HTTPS. Test both apex and www if configured and confirm redirection to the preferred origin.
5. Pull the GitHub commit containing CNAME. Update canonical URLs, social URLs, sitemap and robots.txt to match the verified preferred HTTPS origin. From the project root run, replacing the example with the actual configured domain:

```powershell
py tests/set_site_origin.py https://example.com
```

Review the changes, commit and push. Do not use the example domain in production. Recheck the sitemap and canonical metadata.

Official references:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https

## Production verification / final release gate

- [ ] All nine indexable pages and custom 404 respond correctly; direct nested URLs and assets work.
- [ ] Verify light/dark system detection, manual selection, persistence after refresh and page navigation; test storage unavailable and reduced motion.
- [ ] Verify responsive layout across PORT-007 widths and Chrome, Edge, Firefox, Safari, Android and iOS; record versions and results.
- [ ] Verify image links without JS and modal enlargement with JS; keyboard focus and Escape behavior.
- [ ] Download and inspect the redacted résumé, test contact links and both LinkedIn videos in a real browser.
- [ ] Run Lighthouse and manual WCAG 2.2 AA review (keyboard, screen reader, contrast, reflow, labels, focus, etc.). Record scores and defects; do not infer WCAG conformance from automated scores.
- [ ] Check sitemap, canonical URLs, robots.txt and HTTPS, including mixed-content warnings and custom domain/DNS. Field Core Web Vitals need real traffic and remain pending until enough data exists.
- [ ] Complete the original 94 requirement traceability records plus FR-023 for Capstone; resolve blocking defects, document optional deferrals and approve release.
- [ ] Create a Git tag and GitHub release for the verified commit only:

```powershell
git tag -a v1.0.0 -m "Engineering Portfolio v1.0.0"
git push origin v1.0.0
```

- [ ] Add verified URL to LinkedIn, résumé, GitHub profile and applications.

## Maintenance

Monthly: check links/security notifications. Quarterly: résumé, project content, accessibility/performance and browser checks. Annually: domain renewal, account recovery and backups. For updates, develop on a separate branch, test, merge verified changes and publish versioned releases. Revert a problematic release with Git and verify recovery; never rely on deletion of a commit to revoke exposed credentials. Retain independent backups.
