# DevSee v0.1 website screenshots

Six portrait screenshots of the Flutter UI Prototype, version **0.1.0+1**, for the independent DevSee website and future promotional materials. All six requested screens were accessible.

## Capture

Captured on 2026-11-30 (São Paulo) from the existing local Flutter Web release in `devsee-app/build/web/`. A loopback HTTP server served the build at its compiled base path, `/DevSee/`. Microsoft Edge 158.0.4370.45 on Windows ran in headless mode using a fresh browser context with mobile and touch emulation, a 360 × 800 CSS-pixel viewport, device pixel ratio 3, default text scaling, English UI and the app’s dark theme.

Open the hash routes listed in [the manifest](manifest.json) under the build base path. For DevLogs, open the MyGarden project, scroll to **View DevLogs** and activate it. Capture only the viewport at device scale after rendering settles. The captured frames were stable across consecutive samples. All originals are lossless **1080 × 2400 PNGs (9:20)**. The contact sheet alone uses scaled thumbnails.

## Files

| Screen | Original PNG | Bytes | Lossless WebP | Bytes |
| --- | --- | ---: | --- | ---: |
| Home Feed | `assets-originals/screenshots/v0.1/home-feed.png` | 866,454 | `src/assets/screenshots/v0.1/home-feed.webp` | 578,184 |
| Explore | `assets-originals/screenshots/v0.1/explore.png` | 1,532,772 | `src/assets/screenshots/v0.1/explore.webp` | 1,027,250 |
| Code Sharing | `assets-originals/screenshots/v0.1/code-sharing.png` | 168,902 | `src/assets/screenshots/v0.1/code-sharing.webp` | 57,524 |
| Projects | `assets-originals/screenshots/v0.1/projects.png` | 370,814 | `src/assets/screenshots/v0.1/projects.webp` | 184,892 |
| DevLogs | `assets-originals/screenshots/v0.1/devlogs.png` | 889,769 | `src/assets/screenshots/v0.1/devlogs.webp` | 572,668 |
| Profile | `assets-originals/screenshots/v0.1/profile.png` | 899,032 | `src/assets/screenshots/v0.1/profile.webp` | 602,578 |

The PNG collection totals **4,727,743 bytes**. The WebP collection totals **3,023,096 bytes**, saving **36.1%**. These totals exclude the review sheet and documentation. Pillow encoded the WebP files losslessly and verified identical decoded RGBA pixels at full resolution for every pair.

[Review the six screens](screenshot-overview.png) in a three-column, two-row grid. [The manifest](manifest.json) records each capture’s route, dimensions, timestamp, byte counts, SHA-256 hashes, recommended placement and validation status.

## Review notes

Each original was visually inspected for the intended screen, legibility, navigation, stable layout and absence of browser chrome, development overlays and private credentials. The captures show the existing fictional demo data. User-authored text retains its original English or Portuguese. The code snippet scrolls horizontally in the original mobile UI. Content continues below the viewport on scrollable screens.

These captures represent Flutter Web under mobile emulation. Native Android status bars, insets and platform rendering can differ. Flutter detected Windows and Edge. The configured Android emulator uses x86_64 and the available release APK targets ARM64.

## Use in the website

The six website-ready WebP files are in `src/assets/screenshots/v0.1/` relative to the devsee-website project root. Use their existing filenames in Astro or React image imports, and supply descriptive alt text for the screen and its content. Retain the PNGs in assets-originals/screenshots/v0.1/ at full resolution for design and future exports. The contact sheet is for internal review.
