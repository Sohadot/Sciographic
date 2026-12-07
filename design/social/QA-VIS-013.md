# VIS-013 — Quality assurance and publication verification

Status: **pre-deployment QA completed in the repository. Live social previews NOT yet verified** (the site is not published).

## 1. Technical quality (verified 2026-12-07)

| Check | Result |
|---|---|
| Format (magic bytes, `file`, Pillow decode) | JPEG/JFIF 1.01, progressive, 3 components — decodes without error |
| Dimensions | 1200 × 630 (1.905:1; target ≈ 1.91:1) |
| MIME type to serve | `image/jpeg` (matches `og:image:type`) |
| File size | 197,174 bytes (< 500 KB) |
| Embedded metadata | None (no EXIF/XMP/ICC/comment segments) |
| Stored as real Git binary | Yes — no LFS (`.gitattributes` marks `*.jpg`/`*.png` as `binary` only), not Base64, not an external URL |
| Checksums | Match `design/social/VIS-013.sha256` (`sha256sum -c`) |
| Metadata references | All three image URLs in `sciographic-head-meta.html` point to `/assets/og/sciographic-social-v1.jpg`; no stale `.png` reference |
| Overwrite protection | The SVG rendering job writes only to `build/` (CI artifact); the checksum job fails on any change to the approved files |
| Runtime dependencies | None added |

## 2. Visual quality (verified 2026-12-07)

| Check | Result |
|---|---|
| Fidelity to approved artwork | PSNR 45.7 dB vs lossless resample; max 30 × 30 px block mean-colour deviation 0.54 / 255; global mean RGB (16.8, 63.3, 86.4) identical to the master within 0.1 |
| Composition | Full height kept; only 0.33 % of width cropped (edge background). Geometry, light beam and illumination point unchanged |
| Typography legibility | Domain wordmark, serif title and sans subtitle crisp at 1:1; all three readable at 360 px feed width |
| Colour integrity | 4:4:4 encoding — no chroma bleeding on orchid/lilac edges |
| Compression artifacts | None visible at 1:1 in gradients, beams or type |
| Safe margins | Text bounding box: x 372–840, y 42–600. Top 42 px, bottom 30 px, sides ≥ 360 px. All text lies inside the centred 630 × 630 square, so square thumbnails (WhatsApp, Telegram) keep it |
| Mobile scale | See `archive/visuals/qa/VIS-013-qa-mobile-and-square.jpg` |
| Side-by-side | See `archive/visuals/qa/VIS-013-qa-master-vs-derivative.jpg` |

Known issue (not altered, owner decision): artwork text reads "inteligence".
Observation: the bottom margin (30 px, 4.8 %) is the tightest edge; it remains inside every major platform's 1.91:1 frame.

## 3. Publication verification procedure (to perform after deployment)

Prerequisites: homepage published with `sciographic-head-meta.html` in its initial HTML; image deployed at
`https://sciographic.com/assets/og/sciographic-social-v1.jpg`.

### 3.1 Server checks

```sh
curl -sSI https://sciographic.com/assets/og/sciographic-social-v1.jpg   # expect: HTTP 200, content-type: image/jpeg, content-length: 197174
curl -sS https://sciographic.com/assets/og/sciographic-social-v1.jpg | sha256sum   # expect ad75bc2f…5101
curl -sS https://sciographic.com/ | grep -E 'og:|twitter:|canonical'               # metadata present in initial HTML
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
