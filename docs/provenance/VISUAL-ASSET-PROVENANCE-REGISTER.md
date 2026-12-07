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
| Version | v1 |
| Intended usage | Open Graph / X (Twitter) `summary_large_image` sharing image for `https://sciographic.com/`; social previews on LinkedIn, X, Facebook, WhatsApp, Telegram |
| Visible text in artwork | "SCIOGRAPHIC.COM"; "Sciographic — The Intelligence of Indirect Evidence"; "Exploring the relationship between light, shadow, structure and inteligence." (spelling as rendered in the artwork — see Known issues) |

### Source and approval

| Field | Status |
|---|---|
| Source | Supplied by the asset owner (SOHADOT) as an attachment to the VIS-013 integration assignment, 2026-12-07. Sender's file name: `1000087382.png`. |
| Owner-provided status | Owner-provided. Stored byte-identical to the file as received in the working session. Whether that file is byte-identical to the owner's own original (i.e. not re-encoded in transit) has not been verified. |
| Artistic approval | Approved by the asset owner (stated in the assignment). |
| Creation method | Unknown / not documented. No embedded creation metadata is present (PNG chunks: `sRGB`, `gAMA`, `cHRM` only). |
| Copyright and usage rights | **Not verified.** No author, licence, tool terms or rights documentation has been supplied. No claim of copyright ownership, licence, originality or exclusive rights is made in this register. To be completed by the owner before commercial or exclusive-rights reliance. |

### Files

| Role | Repository path | Format | Dimensions | Bytes | SHA-256 |
|---|---|---|---|---|---|
| Archival master | `archive/visuals/VIS-013-master.png` | PNG, 8-bit RGBA, non-interlaced, sRGB | 2752 × 1440 (1.911:1) | 3,677,331 | `dec51a825654d63b0ada7e85029b77c7a972b999b570f94c24355264ff7aaae4` |
| Production derivative | `assets/og/sciographic-social-v1.jpg` | JPEG (JFIF 1.01), progressive, baseline 8-bit, 3 components, 4:4:4, quality 95 | 1200 × 630 (1.905:1) | 197,174 | `ad75bc2fb1f26dd74b96b93469994ffa06e394a65104199d69fb25e92c035101` |

Machine-checkable checksums: `design/social/VIS-013.sha256` (verified in CI by `.github/workflows/social-card.yml`).
The master is excluded from the public deployment artifact (see `archive/visuals/README.md`).

### Optimization methodology (master → derivative)

1. **Alpha removal.** The master is RGBA, but only 1,908 pixels (the left part of the final row, y = 1439) have alpha 218; all others are fully opaque. Their RGB values match neighbouring pixels, so alpha was discarded (RGB kept) rather than composited onto a colour.
2. **Aspect-ratio fit.** 2752 × 1440 (1.911:1) → 1200 × 630 (1.905:1). The full height is kept; a centred horizontal crop of 4.57 px per side of the master (0.33 % of width, ≈ 2 px per side at output size) removes the ratio difference. No distortion, no padding; nothing of compositional content is lost (the edges are background gradient).
3. **Resampling.** Single-pass Lanczos resample (Pillow 13.0.0, `resize(..., LANCZOS, box=crop)`), sub-pixel accurate.
4. **Encoding.** JPEG quality 95, chroma subsampling 4:4:4 (no colour subsampling, protecting the orchid edges and the lilac serif type), Huffman-optimised, progressive.
5. **Metadata.** No EXIF, XMP, ICC or comment segments written (JFIF header only; untagged JPEG is interpreted as sRGB, matching the master's sRGB chunk).
6. **Choice of quality.** All tested settings were far below the 500 KB target (q86 4:2:0 = 79 KB … q94 4:4:4 = 175 KB). Quality 95 / 4:4:4 was selected for fidelity: PSNR 45.7 dB against the lossless resample.

### Verification evidence

See `design/social/QA-VIS-013.md` and `archive/visuals/qa/`.

### Known issues

- The artwork's own subtitle reads **"inteligence"** (single *l*). This is part of the approved pixels and has **not** been altered, per the instruction not to redesign the artwork. The metadata text uses the correct spelling "intelligence". A corrected artwork, if desired, should come from the owner as VIS-013 v1.1 / v2.

### Version history

| Version | Date | Change | Reference |
|---|---|---|---|
| SVG alternative | 2026-12-07 | Programmatic vector interpretation of the owner's reference (`design/social/sciographic-social-v1.svg`). Retained as a historical design artifact; not the approved identity. | PR #1, commit `95a8a51` |
| v1 | 2026-12-07 | Owner-approved raster integrated: master archived, 1200 × 630 JPEG derivative produced, metadata prepared, CI checksum guard added. | PR #1 (branch `design/vis-013-social-card`) |
