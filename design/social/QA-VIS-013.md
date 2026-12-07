# VIS-013 — Quality assurance and publication verification

Current version: **v1.1** (typographic correction). Status: **pre-deployment QA completed in the repository.
Live social previews NOT yet verified** (the site is not published).

## 1. Technical quality (verified 2026-12-07, v1.1)

| Check | Result |
|---|---|
| Format (magic bytes, `file`, Pillow decode) | JPEG/JFIF 1.01, progressive, 3 components, 4:4:4; decodes without error |
| Dimensions | 1200 × 630 (1.905:1; target ≈ 1.91:1) |
| MIME type to serve | `image/jpeg` (matches `og:image:type`) |
| File size | 197,206 bytes (< 500 KB) |
| Embedded metadata | None (no EXIF/XMP/ICC/comment segments) |
| Stored as real Git binary | Yes: no LFS (`.gitattributes` marks `*.jpg`/`*.png` as `binary` only), not Base64, not an external URL |
| Checksums | All three files match `design/social/VIS-013.sha256` (`sha256sum -c`) |
| Original master preserved | `archive/visuals/VIS-013-master.png` unchanged (SHA-256 `dec51a82…aae4`, as in v1.0) |
| Reproducibility | Both scripts re-run: v1.1 master and derivative reproduced with 0 pixel difference |
| Metadata references | All three image URLs in `sciographic-head-meta.html` point to `/assets/og/sciographic-social-v1.jpg`; no stale `.png` reference |
| Deployment isolation | `deploy/assemble-public.sh` → `dist/` contains only `assets/og/sciographic-social-v1.jpg`; forbidden paths rejected (tested with archive/, design/, docs/, build/, `..`, globs) |
| Overwrite protection | The SVG rendering job writes only to `build/` (CI artifact, git-ignored); the checksum job fails on any change to the approved files |
| Runtime dependencies | None added (numpy/Pillow are CI-only, for the reproducibility job) |

## 2. Visual quality (verified 2026-12-07, v1.1)

| Check | Result |
|---|---|
| Spelling throughout the artwork | All five text lines are correct: "SCIOGRAPHIC.COM" / "Sciographic —" / "The Intelligence of Indirect Evidence" / "Exploring the relationship between" / "light, shadow, structure and intelligence." |
| Correction seamlessness | Inspected at 1:1, 4× nearest-neighbour, and with a 6–8× contrast stretch of the background. The inserted "l" is the artwork's own glyph (rim and anti-aliasing included), letter spacing matches the font's other stem pairs (6 px), and there are no ghosts, halos, seams or grain discontinuities at the old glyph positions. Evidence: `archive/visuals/qa/VIS-013-v1.1-correction-detail.png` |
| Fidelity to approved composition | Master: 0.66 % of pixels changed, all inside the subtitle line's box. Derivative vs v1.0: PSNR 96.3 dB outside the subtitle line. Geometry, light beams, illumination, colours and the other text unchanged |
| Line centring | v1.1 line centre x = 1388.0 versus 1387.5 in v1.0 (master pixels) |
| Typography legibility | Domain wordmark, serif title and sans subtitle crisp at 1:1; all readable at 360 px feed width |
| Colour integrity | 4:4:4 encoding, so no chroma bleeding on the orchid/lilac edges; colour chunks preserved in the master |
| Compression artifacts | None visible at 1:1 in gradients, beams or type |
| Safe margins | Title top at y 42; subtitle bottom at y 600 (30 px margin); text x 372–840. All text lies inside the centred 630 × 630 square, so square thumbnails (WhatsApp, Telegram) keep it |
| Mobile scale | `archive/visuals/qa/VIS-013-v1.1-qa-mobile-and-square.jpg` |
| Side-by-side v1.0 / v1.1 | `archive/visuals/qa/VIS-013-v1.1-qa-v1.0-vs-v1.1-derivative.jpg` |

Observation: the bottom margin (30 px, 4.8 %) is the tightest edge; it remains inside every major platform's 1.91:1 frame.

## 3. Publication verification procedure (to perform after deployment)

Prerequisites: homepage published with `sciographic-head-meta.html` in its initial HTML; image deployed at
`https://sciographic.com/assets/og/sciographic-social-v1.jpg`.

### 3.1 Server checks

```sh
curl -sSI https://sciographic.com/assets/og/sciographic-social-v1.jpg   # expect: HTTP 200, content-type: image/jpeg, content-length: 197206
curl -sS https://sciographic.com/assets/og/sciographic-social-v1.jpg | sha256sum   # expect 783d40cb…d0ae
curl -sS https://sciographic.com/ | grep -E 'og:|twitter:|canonical'               # metadata present in initial HTML
for p in archive/visuals/VIS-013-master.png design/social/README.md docs/provenance/VISUAL-ASSET-PROVENANCE-REGISTER.md; do curl -s -o /dev/null -w "%{http_code} $p\n" https://sciographic.com/$p; done   # expect 404 for each (deployment isolation)
curl -sS https://sciographic.com/robots.txt                                        # must not disallow / or /assets/og/
# Crawler user agents must also receive 200 (no Cloudflare challenge / bot block / auth):
for ua in facebookexternalhit/1.1 LinkedInBot/1.0 Twitterbot/1.0 WhatsApp/2 TelegramBot; do
  printf '%s ' "$ua"; curl -s -o /dev/null -w '%{http_code} %{content_type}\n' -A "$ua" https://sciographic.com/assets/og/sciographic-social-v1.jpg
done
```

Also confirm in Cloudflare (read-only review; no changes authorised here): Bot Fight Mode / Super Bot Fight Mode,
WAF custom rules and any Access policy do not challenge the crawlers above on `/` and `/assets/og/*`.

### 3.2 Platform checks

| Platform | Tool / method | Pass criterion |
|---|---|---|
| Facebook | Sharing Debugger (developers.facebook.com/tools/debug) → "Scrape Again" | Large image card, correct title/description, no warnings on `og:image` |
| LinkedIn | Post Inspector (linkedin.com/post-inspector) | Image, title, description displayed; image not cropped incorrectly |
| X | Compose a post (draft) with the URL — X's standalone Card Validator no longer renders previews | `summary_large_image` card with image |
| WhatsApp | Send the URL in a private chat | Thumbnail + title; note WhatsApp caches per URL — append `?v=1` for a fresh fetch if needed |
| Telegram | Send the URL to @WebpageBot to refresh, then in a chat | Large preview with image, title, description |

Record results (date, platform, screenshot) below. Until then, no live preview may be claimed.

| Date | Platform | Result | Evidence |
|---|---|---|---|
| — | — | Pending deployment | — |
