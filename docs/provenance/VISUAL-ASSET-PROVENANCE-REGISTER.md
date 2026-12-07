# Visual Asset Provenance Register — Sciographic.com

Records the identity, origin, processing and verification status of each visual asset.
Statements are limited to what has been verified; unknown facts are recorded as unknown.

---

## VIS-013 — Sciographic Social Identity

### Identity

| Field | Value |
|---|---|
| Asset ID | VIS-013 |
| Asset name | Sciographic Social Identity |
| Visual identity | Mineral Chiaroscuro — Amethyst Edition V2.1 |
| Current version | **v1.1** (typographic correction of v1.0) |
| Intended usage | Open Graph / X (Twitter) `summary_large_image` sharing image for `https://sciographic.com/`; social previews on LinkedIn, X, Facebook, WhatsApp, Telegram |
| Visible text (v1.1) | "SCIOGRAPHIC.COM"; "Sciographic —"; "The Intelligence of Indirect Evidence"; "Exploring the relationship between"; "light, shadow, structure and intelligence." |

### Source and approval

| Field | Status |
|---|---|
| Source | v1.0 supplied by the asset owner (SOHADOT) as an attachment to the VIS-013 integration assignment, 2026-12-07. Sender's file name: `1000087382.png`. |
| Owner-provided status | Owner-provided. v1.0 is stored byte-identical to the file as received in the working session. Whether that file is byte-identical to the owner's own original (i.e. not re-encoded in transit) has not been verified. |
| Artistic approval | v1.0 approved by the asset owner. v1.1 correction ordered by the owner in "VIS-013 Final Corrective Quality Gate V1.1"; visual sign-off of the v1.1 pixels is **pending owner inspection**. |
| Creation method | v1.0: unknown / not documented. No embedded creation metadata (PNG ancillary chunks: `sRGB`, `sBIT` only). v1.1: algorithmic glyph re-setting of v1.0 (see Correction). |
| Copyright and usage rights | **Pending — not verified.** No author, licence, tool terms or rights documentation has been supplied. No claim of copyright ownership, licence, originality or exclusive rights is made in this register. To be completed by the owner before commercial or exclusive-rights reliance. |

### Files

| Role | Repository path | Format | Dimensions | Bytes | SHA-256 |
|---|---|---|---|---|---|
| Original master (v1.0, unchanged) | `archive/visuals/VIS-013-master.png` | PNG, 8-bit RGBA, sRGB | 2752 × 1440 | 3,677,331 | `dec51a825654d63b0ada7e85029b77c7a972b999b570f94c24355264ff7aaae4` |
| Corrected master (v1.1) | `archive/visuals/VIS-013-v1.1-master.png` | PNG, 8-bit RGBA, sRGB (`sRGB`, `sBIT` chunks carried over) | 2752 × 1440 | 3,490,218 | `690ce0ef0602da9103440482f67d323f8c47ef1297091fcfd37d4eb66470a242` |
| Production derivative (v1.1) | `assets/og/sciographic-social-v1.jpg` | JPEG/JFIF 1.01, progressive, 4:4:4, quality 95, no metadata | 1200 × 630 | 197,206 | `783d40cb07acf00c3dcdcf0a52859a7e669e1ace97cfa857a130273e1b95d0ae` |
| Superseded derivative (v1.0) | `assets/og/sciographic-social-v1.jpg` at commit `6f45f3d` (Git history only) | as above | 1200 × 630 | 197,174 | `ad75bc2fb1f26dd74b96b93469994ffa06e394a65104199d69fb25e92c035101` |

The production file name and URL are unchanged (`/assets/og/sciographic-social-v1.jpg`): the site has never been
published, so no crawler cache holds v1.0. Machine-checkable checksums: `design/social/VIS-013.sha256`, verified in CI.
Masters are excluded from the public deployment artifact (`deploy/README.md`).

### v1.1 correction — exact record

- **Defect:** line 2 of the subtitle read "light, shadow, structure and **inteligence**." (single *l*).
- **Correction:** "light, shadow, structure and **intelligence**."
- **Method** (script: `design/social/tools/vis013_v1_1_correct_typography.py`, deterministic):
  1. Working box: master x 975–1804, y 1329–1386 (subtitle line 2 only; glyphs at y 1338–1374, x 1001–1774). No pixel outside this box is touched.
  2. Glyph layer: pixels > 12 levels brighter than the column median, limited to rows 1336–1378, dilated 6 px horizontally and 4 px vertically so the layer includes anti-aliasing **and** the dark rim the original type rendering has around each letter.
  3. Background under the line: harmonic (Laplace) fill from the surrounding original pixels. Glyph layer = original − background.
  4. Re-setting: the glyph layer is moved in **whole pixels** (no resampling, no redrawing). "light … intel" moves −6 px and "ligence." moves +7 px. The artwork's own "l" therefore appears twice, 13 px apart. 13 px is the measured advance of that "l" (l→i pitch in "inteligence" and in "light"), so the new "ll" has the same 6 px gap as the font's other stem pairs.
  5. Centring: the line spans x 995–1781 (centre 1388.0) versus x 1001–1774 (centre 1387.5) in v1.0, so it remains centred on the same axis as line 1.
  6. Vacated pixels get the reconstructed background plus film grain taken from the text-free rows directly below (y 1382–1439, same columns).
  7. Alpha channel and PNG colour chunks are carried over unchanged.
- **Extent:** 26,250 pixels changed (0.66 % of the master), all within x 989–1787, y 1334–1379. Typography, font, size, colour, lighting, composition and every other text line are unchanged.
- **Derivative:** regenerated from the v1.1 master by `design/social/tools/vis013_make_derivative.py`, the same procedure as v1.0 (that script reproduces the v1.0 JPEG byte-for-byte from the v1.0 master). Outside the subtitle line the v1.1 derivative matches v1.0 at PSNR 96.3 dB; pixels differing by more than 2 levels are confined to x 429–783, y 576–607.
- **Reproducibility:** CI job `reproduce-v1-1` re-runs both scripts (numpy 2.5.3, Pillow 13.0.0) and requires a decoded-pixel match within one level. Local result: exact match (0).

### Derivative methodology (master → 1200 × 630)

Full height kept; centred horizontal crop of 4.571 px per side of the master (0.33 % of width) to reach exactly 1200:630;
single Lanczos resample (Pillow 13.0.0); alpha discarded (only the 1,908-pixel bottom-row edge has alpha 218, with
RGB matching its neighbours); JPEG quality 95, 4:4:4 chroma, Huffman-optimised, progressive; no EXIF/XMP/ICC/comment.

### Verification evidence

`design/social/QA-VIS-013.md` and `archive/visuals/qa/`.

### Version history

| Version | Date | Change | Reference |
|---|---|---|---|
| SVG alternative | 2026-12-07 | Programmatic vector interpretation of the owner's reference (`design/social/sciographic-social-v1.svg`). Retained as a historical design artifact; not the approved identity. | PR #1, commit `95a8a51` |
| v1.0 | 2026-12-07 | Owner-approved raster integrated: master archived, 1200 × 630 JPEG derivative, metadata prepared, CI checksum guard. Artwork text contained "inteligence". | PR #1, commits `6f45f3d`, `a0ad112`, `82d0ead` |
| v1.1 | 2026-12-07 | Typographic correction "inteligence" → "intelligence"; new v1.1 master and derivative; v1.0 master retained unchanged; reproducibility and deployment-isolation checks added. | PR #1 (see the PR for the commit) |

Correction to the v1.0 record: the v1.0 entry listed the master's PNG chunks as `sRGB`, `gAMA`, `cHRM`. A direct
chunk parse shows `sRGB` and `sBIT` only (the gAMA value shown by some tools is implied by `sRGB`).
