# Deployment isolation — Sciographic.com

Only `dist/` is ever published. It is built from an explicit allowlist; nothing else in the repository ships.

## Strategy: explicit allowlist → `dist/`

1. `deploy/public-allowlist.txt` lists, file by file, everything that may be public.
2. `sh deploy/assemble-public.sh` copies exactly those files into `dist/`. It rejects any entry under
   `archive/`, `design/`, `docs/`, `build/`, `deploy/`, `dist/`, `.github/` or `.git/`, as well as absolute paths, `..`, globs,
   symlinks and missing files, and then checks that `dist/` contains exactly the allowlisted files.
3. Only `dist/` is published. `dist/` and `build/` are git-ignored and never committed.

CI (`.github/workflows/social-card.yml`, job `deployment-isolation`) runs the assembly on every relevant change
and fails if `archive/`, `design/`, `docs/`, `build/`, `deploy/` or `.github/` appear in `dist/`.

Current public artifact: the single-page site — `index.html`, `robots.txt`, `sitemap.xml`, favicons,
`assets/css/`, `assets/js/`, the self-hosted fonts with their OFL licence texts, the hero images under `assets/img/`,
the approved social image `assets/og/sciographic-social-v1.jpg`, and `_headers` (Cloudflare Pages response headers:
a strict Content-Security-Policy with no inline script or style, `nosniff`, referrer and permissions policies, cache lifetimes).

CI job `site-checks` validates `dist/index.html`, confirms that every local reference (including CSS `url()`s and
in-page anchors) resolves inside `dist/`, that the Open Graph / X metadata in the initial HTML points to the approved
1200×630 image, and that the JSON-LD parses.

## Platform settings to use when publication is authorised (not applied — no deployment is authorised now)

| Platform | Setting |
|---|---|
| Cloudflare Pages (Git integration) | Build command: `sh deploy/assemble-public.sh` · Build output directory: `dist` · Never the repository root `/` |
| Cloudflare Pages (direct upload / Wrangler) | Upload `dist/` only: `wrangler pages deploy dist` |
| GitHub Pages | Source: **GitHub Actions** (not "Deploy from a branch", which publishes the branch root). Workflow: run `sh deploy/assemble-public.sh`, then `actions/upload-pages-artifact` with `path: dist` |

Forbidden configurations: publishing from the repository root, from `main` / `docs/` via branch-based Pages,
or any build output directory other than `dist`.

After the first deployment, confirm isolation live: `/deploy/README.md`, `/deploy/public-allowlist.txt` and
`/.github/workflows/social-card.yml` must return 404.

## Repository content rule

Deployment isolation is not information protection. This repository holds only public website and engineering files:
CI job `repository-guard` fails if any tracked file does not match `deploy/tracked-paths.txt`, if a file exceeds
1.5 MB, or if a path looks like a master, QA or provenance record. Internal documents, research, QA reports,
provenance records and artwork masters are kept in the private Google Drive environment.
The approved social image is pinned by `deploy/approved-assets.sha256` (job `verify-approved-image`).
