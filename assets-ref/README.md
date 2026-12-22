# assets-ref: source images

Drop **your own or licensed** source images here, then run:

```
npm run assets            # process changed slots
npm run assets -- --force # rebuild everything
```

The script writes optimized files to `public/assets/` and an audit to `assets-ref/AUDIT.md`.
Any slot without a valid source gets a generated placeholder, so the site never shows a broken image.

## Slot checklist

| Done | Slot | Output | Size (px) | What to supply |
|---|---|---|---|---|
| [ ] | `hero-showcase` | `/assets/hero-showcase.webp` | 1920×1080 | Wide living-room / TV scene, dark, subject on the right (headline sits center-left) |
| [ ] | `vod-1` | `/assets/vod-1.webp` | 600×900 | Poster art (2:3). Must be original or licensed key art |
| [ ] | `vod-2` | `/assets/vod-2.webp` | 600×900 | Poster art (2:3) |
| [ ] | `vod-3` | `/assets/vod-3.webp` | 600×900 | Poster art (2:3) |
| [ ] | `vod-4` | `/assets/vod-4.webp` | 600×900 | Poster art (2:3) |
| [ ] | `feature-1` | `/assets/feature-1.webp` | 800×450 | "Snelle servers" illustration (16:9) |
| [ ] | `feature-2` | `/assets/feature-2.webp` | 800×450 | "4K / Full HD" illustration (16:9) |
| [ ] | `feature-3` | `/assets/feature-3.webp` | 800×450 | "Live support" illustration (16:9) |
| [ ] | `devices-banner` | `/assets/devices-banner.webp` | 1200×800 | TV + laptop + tablet + phone mockup, transparent or #111 background |
| [ ] | `channels-grid` | `/assets/channels-grid.webp` | 1600×640 | Wide strip of 5 sport/entertainment tiles |
| [ ] | `brand-logo` | `/assets/brand-logo.svg` | 240×64 | Your own logo, **SVG only** |

## Naming

Either name the file after the slot (`hero-showcase.jpg`, `vod-1.png`, `vod-1-final.webp`…)
or map it in `manifest.json` (copy `manifest.example.json`). The manifest also records
licensing so the audit can mark anything unverified as **Replace before launch**.

Accepted formats: jpg, png, webp, avif, gif, tiff, svg. Images are cropped to the slot size
with smart (attention-based) cropping; smaller images are upscaled and flagged in the audit.

> Do not use posters, logos or screenshots taken from other sites or streaming services
> unless you hold the rights. They will show up as "Replace before launch".
