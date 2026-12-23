# Flip Clock PWA

A self-contained split-flap clock that looks like a small table clock. One HTML
file holds all of the markup, CSS and JavaScript; a service worker, manifest and
four icons are the only other files.

> **Part of the homelab.** This clock began as a page inside the homelab's
> self-hosted service catalog. This repo pulls it out into a standalone static
> app so the homelab project can be shown on its own and later published without
> carrying any backend or cluster code.
> Status: publish-ready; this checkout has no remote configured.

## Features

- **Device time only.** No time API, font, library or network call for the time.
- **Offline after the first visit.** `clock-sw.js` precaches the page, manifest
  and icons. Navigations are network-first with a cached fallback.
- **Installable.** `clock.webmanifest` plus SVG/PNG icons give it a standalone
  window and home-screen icon on Android Chrome; iOS uses *Add to Home Screen*.
- **Stays awake.** Screen Wake Lock is on by default and reacquired when the tab
  becomes visible. Toggle it off in settings to save battery.
- **Full screen** from the gear menu, with an *Exit full screen* state.
- **Per-device settings** in `localStorage` under `flipclock.settings`: 12/24
  hour, seconds, date, theme and wake lock. Nothing is written to a server.
- **Every screen size.** Cards scale from a 320px phone up to large desktop
  displays. Hidden date/seconds let the HH:MM cards grow into the free space.
- **Themes for every screen.** Classic flip-clock styles (Classic, Wood, Steel,
  Ink) plus **Digital**, a plain black-and-white table digital watch look with
  high-contrast digits and no scene background. Ghibli-inspired colour palettes
  (Totoro, Spirited, Howl) and hand-drawn SVG scenes are also available:
  **Sunlit Table**, **Forest Glade** (mossy stone pedestal), **Mountain Hut**
  (porch crate), **Rainy Café** (iron rack above a mug), **River Pier** (wooden
  boards over the water), **Starlit Balcony** (wrought-iron rail),
  **Sakura Dusk** (a Japan-inspired torii gate and cherry blossoms at dusk) and
  **Retro Racer** (a cars-inspired sunset highway dashboard).
  Each scene shifts the clock slightly and gives it a matching shelf or halo,
  so it feels placed in the illustration rather than floating over it. Soft
  CSS-only motion — drifting dust, fireflies, steam, rain, lanterns, twinkling
  stars, falling petals and speed lines — brings each scene to life and stops under
  reduced-motion settings.
  Fan-made artwork and palettes only — no official Studio Ghibli art or characters.

## Run locally

```sh
python3 -m http.server 8000
```

Open the loopback address printed by the server. The loopback origin is treated
as a secure context, so the service worker registers and you can test
install/offline behaviour without a certificate. On a phone, serve the folder
over HTTPS — plain-HTTP LAN URLs cannot register a service worker.

## Deploy

There is no build step. Copy these files to any static host. All URLs are
relative, so the app works from a site root or a project subpath:

```text
.nojekyll
index.html
clock-sw.js
clock.webmanifest
clock-icon.svg
clock-icon-180.png
clock-icon-192.png
clock-icon-512.png
sunlit-table.svg
forest-glade.svg
mountain-hut.svg
rainy-cafe.svg
river-pier.svg
starlit-balcony.svg
sakura-dusk.svg
retro-racer.svg
```

On GitHub Pages, keep the empty `.nojekyll` file so the folder is published
as-is instead of being processed by Jekyll. Pages already provides HTTPS,
serves `.webmanifest` as `application/manifest+json`, and serves JavaScript with
a valid MIME type, so no custom headers or `Service-Worker-Allowed` rule are
needed: the worker sits in the same directory as its scope.

Whenever `index.html`, the manifest or an icon changes, bump `CACHE` in
`clock-sw.js` so old caches are deleted on activation.

## Files

| File | Purpose |
| --- | --- |
| `.nojekyll` | Tells GitHub Pages to publish the folder as-is |
| `index.html` | The whole clock: HTML, CSS, theme palettes and JS |
| `clock-sw.js` | Offline precache and network-first page navigation |
| `clock.webmanifest` | PWA name, standalone display, icons and scope |
| `clock-icon*.png`, `clock-icon.svg` | Home-screen and maskable icons |
| `sunlit-table.svg` | Sunlit Table background illustration |
| `forest-glade.svg`, `mountain-hut.svg`, `rainy-cafe.svg`, `river-pier.svg`, `starlit-balcony.svg` | Five more Ghibli-inspired scenes |
| `sakura-dusk.svg` | Japan-inspired torii gate and cherry-blossom scene |
| `retro-racer.svg` | Cars-inspired retro highway/dashboard scene |
| `README.md` | This file |
