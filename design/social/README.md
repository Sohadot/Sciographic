# VIS-013 — Sciographic Social Identity

Visual identity: Mineral Chiaroscuro — Amethyst Edition V2.1.

## Authoritative artwork

The owner-approved raster artwork is the authoritative social identity for Sciographic.com.

| Role | Path | Format | Size | Deployed |
|---|---|---|---|---|
| Production social image (Open Graph / X) | `assets/og/sciographic-social-v1.jpg` | JPEG, 1200 × 630 | 197,174 bytes | Yes, at `https://sciographic.com/assets/og/sciographic-social-v1.jpg` |
| Archival master | `archive/visuals/VIS-013-master.png` | PNG, 2752 × 1440 | 3,677,331 bytes | **No**: must stay outside the published site |
| Vector alternative (historical) | `design/social/sciographic-social-v1.svg` | SVG, 1200 × 630 | — | No |

Checksums: `design/social/VIS-013.sha256`. Provenance: `docs/provenance/VISUAL-ASSET-PROVENANCE-REGISTER.md`.
Quality assurance and publication verification: `design/social/QA-VIS-013.md`.

## Vector alternative (historical design artifact)

`sciographic-social-v1.svg` is an earlier, programmatic interpretation of the owner-supplied visual reference.
It does **not** replace the approved raster and is not a social crawler target. The CI workflow still renders it,
but only as a downloadable CI artifact under `build/`; it never writes to `assets/og/`.

## Overwrite protection

`.github/workflows/social-card.yml` (job `verify-approved-image`) fails if either the production JPEG or the
archival master differs from the recorded SHA-256, if the JPEG is not 1200 × 630 or carries EXIF/ICC/comment
segments, or if the metadata snippet stops pointing at the JPEG. Replacing the image therefore requires a
deliberate, reviewed update of the checksum file and the provenance register.

## Metadata for the future homepage

The conceptual homepage does not exist yet. The complete, approved `<head>` metadata is prepared in
[`sciographic-head-meta.html`](sciographic-head-meta.html) for integration when the homepage is built.
It must be present in the initial server-delivered HTML (crawlers do not execute JavaScript).

## Deployment requirements (for the future site build)

- Publish `assets/og/sciographic-social-v1.jpg` at exactly `/assets/og/sciographic-social-v1.jpg`.
- Do **not** publish `archive/`, `design/` or `docs/`. Deploy from a dedicated output directory rather than the
  repository root (`archive/**` is also marked `export-ignore` in `.gitattributes`).
- The image URL must return HTTP 200 with `Content-Type: image/jpeg`, without authentication, redirects to
  challenge pages, or `robots.txt` disallow rules affecting `/assets/og/` or `/`.

No deployment, DNS or Cloudflare change is authorised or made by this design task.
