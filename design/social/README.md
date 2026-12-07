# VIS-013 — Sciographic Social Identity

Visual identity: Mineral Chiaroscuro — Amethyst Edition V2.1.

## Authoritative artwork — VIS-013 v1.1

The owner-approved raster artwork, with the v1.1 typographic correction ("intelligence"), is the authoritative social identity.

| Role | Path | Format | Size | Deployed |
|---|---|---|---|---|
| Production social image (Open Graph / X), v1.1 | `assets/og/sciographic-social-v1.jpg` | JPEG, 1200 × 630 | 197,206 bytes | Yes, at `https://sciographic.com/assets/og/sciographic-social-v1.jpg` |
| Corrected master, v1.1 | `archive/visuals/VIS-013-v1.1-master.png` | PNG, 2752 × 1440 | 3,490,218 bytes | **No** |
| Original master, v1.0 (unchanged) | `archive/visuals/VIS-013-master.png` | PNG, 2752 × 1440 | 3,677,331 bytes | **No** |
| Vector alternative (historical) | `design/social/sciographic-social-v1.svg` | SVG, 1200 × 630 | — | No |

Checksums: `design/social/VIS-013.sha256`. Provenance and the exact v1.1 correction record:
`docs/provenance/VISUAL-ASSET-PROVENANCE-REGISTER.md`. QA and publication verification: `design/social/QA-VIS-013.md`.

Reproduction (numpy 2.5.3, Pillow 13.0.0):

```sh
python3 design/social/tools/vis013_v1_1_correct_typography.py archive/visuals/VIS-013-master.png archive/visuals/VIS-013-v1.1-master.png
python3 design/social/tools/vis013_make_derivative.py archive/visuals/VIS-013-v1.1-master.png assets/og/sciographic-social-v1.jpg
```

## Vector alternative (historical design artifact)

`sciographic-social-v1.svg` is an earlier, programmatic interpretation of the owner-supplied visual reference.
It does **not** replace the approved raster and is not a social crawler target. The CI workflow still renders it,
but only as a downloadable CI artifact under `build/`; it never writes to `assets/og/`.

## Overwrite protection

`.github/workflows/social-card.yml` (job `verify-approved-image`) fails if the production JPEG or either
master differs from the recorded SHA-256, if the JPEG is not 1200 × 630 or carries EXIF/ICC/comment
segments, or if the metadata snippet stops pointing at the JPEG. Replacing the image therefore requires a
deliberate, reviewed update of the checksum file and the provenance register.

## Metadata for the future homepage

The conceptual homepage does not exist yet. The complete, approved `<head>` metadata is prepared in
[`sciographic-head-meta.html`](sciographic-head-meta.html) for integration when the homepage is built.
It must be present in the initial server-delivered HTML (crawlers do not execute JavaScript).

## Deployment requirements (for the future site build)

Publication uses an explicit allowlist (`deploy/public-allowlist.txt`) assembled into `dist/` by
`deploy/assemble-public.sh`; only `dist/` may be published. `archive/`, `design/`, `docs/` and `build/` are never
part of the public artifact. `.gitattributes export-ignore` is **not** relied on, because it does not affect
GitHub Pages or Cloudflare Pages. Full strategy and platform settings: `deploy/README.md`.

- The image must be served at exactly `/assets/og/sciographic-social-v1.jpg`, returning HTTP 200 with
  `Content-Type: image/jpeg`, without authentication, challenge pages, or `robots.txt` rules blocking `/` or `/assets/og/`.

No deployment, DNS or Cloudflare change is authorised or made by this design task.
