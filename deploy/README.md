# Deployment isolation — Sciographic.com

`.gitattributes export-ignore` affects only `git archive`. It does **not** stop GitHub Pages or
Cloudflare Pages from publishing files, so isolation is enforced by building a dedicated output directory.

## Strategy: explicit allowlist → `dist/`

1. `deploy/public-allowlist.txt` lists, file by file, everything that may be public.
2. `sh deploy/assemble-public.sh` copies exactly those files into `dist/`. It rejects any entry under
   `archive/`, `design/`, `docs/`, `build/`, `deploy/`, `dist/`, `.github/` or `.git/`, as well as absolute paths, `..`, globs,
   symlinks and missing files, and then checks that `dist/` contains exactly the allowlisted files.
3. Only `dist/` is published. `dist/` and `build/` are git-ignored and never committed.

CI (`.github/workflows/social-card.yml`, job `deployment-isolation`) runs the assembly on every relevant change
and fails if `archive/`, `design/`, `docs/`, `build/`, `deploy/` or `.github/` appear in `dist/`.

Current public artifact: `dist/assets/og/sciographic-social-v1.jpg` only (the homepage does not exist yet).

## Platform settings to use when publication is authorised (not applied — no deployment is authorised now)

| Platform | Setting |
|---|---|
| Cloudflare Pages (Git integration) | Build command: `sh deploy/assemble-public.sh` · Build output directory: `dist` · Never the repository root `/` |
| Cloudflare Pages (direct upload / Wrangler) | Upload `dist/` only: `wrangler pages deploy dist` |
| GitHub Pages | Source: **GitHub Actions** (not "Deploy from a branch", which publishes the branch root). Workflow: run `sh deploy/assemble-public.sh`, then `actions/upload-pages-artifact` with `path: dist` |

Forbidden configurations: publishing from the repository root, from `main` / `docs/` via branch-based Pages,
or any build output directory other than `dist`.

After the first deployment, confirm isolation live: `https://sciographic.com/archive/visuals/VIS-013-master.png`,
`/design/social/README.md` and `/docs/provenance/VISUAL-ASSET-PROVENANCE-REGISTER.md` must return 404.
