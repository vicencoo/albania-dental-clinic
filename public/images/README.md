# Images

All photos are optimized WebP (quality 70, long edge ≤ 1400 px); `next/image` serves
smaller responsive sizes automatically. Keep new files light: export WebP, ≤ 1600 px,
aim for < 150 KB per photo.

| Folder        | Contents                                                        |
| ------------- | --------------------------------------------------------------- |
| `brand/`      | Logo mark and full logo (PNG with transparency)                 |
| `flags/`      | Language-switcher flags (64 px)                                  |
| `clinic/`     | Exterior, reception, waiting room, treatment rooms, CBCT, X-ray |
| `lab/`        | Milling unit, printer/furnace, CAD designs, technicians at work |
| `team/`       | Team portraits, Dr. Donela Dede at her desk and her certificates |
| `../videos/`  | Lab clips (H.264, no audio) with WebP posters                   |

## Still needed

- **results/** — before/after photos per case: `case-N-before.webp` and `case-N-after.webp`,
  same framing and lighting, **only with signed written patient consent**
  (add the case in `src/content/results.ts`).
- **apartments/** — photos of the clinic's apartments (any names), then list them in
  `src/content/apartments.ts` (`apartmentImages`).
- **discover/** — one photo per place on Discover Albania, picked up automatically:
  `riviera.webp`, `tirana.webp`, `vlora.webp`, `berat.webp` (`.jpg`/`.png` also work).
  Use photos you own or that are licensed for commercial use.
