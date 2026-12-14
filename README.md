# Astronomy · YPM 电子天文馆

An open-source electronic planetarium for Chinese-speaking astronomy learners, published with GitHub Pages.

**Live site:** https://yepeimiao.github.io/Astronomy/

## Features
- Interactive starry-sky home page with astronomy facts
- Solar-system planets explorer (`planets.html`)
- Deep-space objects (`deep-space.html`)
- Astrophotography gallery (`astro-photography.html`)
- Pure HTML/CSS/JavaScript, no build step, works offline after load

## Run locally
```bash
git clone https://github.com/YEPEIMIAO/Astronomy.git
cd Astronomy
python3 -m http.server 8000
# open http://localhost:8000
```

## Roadmap
- Interactive sky map and constellation finder
- Real NASA imagery with attribution
- Mobile-first redesign and accessibility pass
- English interface

## License
MIT

## v2 (2026-12)
- Rebuilt home page: deep-space tech theme, glassmorphism panels, star-chart grid, glowing outlines
- Saturn rendered with pure CSS gradients (no external texture, no broken images)
- Canvas starfield with twinkle, drift and occasional meteors
- Astronomy-facts carousel with progress bar, pause, prev/next and keyboard support
- Fully responsive; other pages share the unified theme

## v2.1 (2026-12)
- Home-page Saturn is now a real-time 3D model (Three.js, bundled locally in `assets/`):
  textured sphere + alpha-mapped rings, axial tilt, self-rotation, drag-to-rotate with
  inertia, warm sunlight with planet/ring shadows
- Saturn textures (`assets/2k_saturn.jpg`, `assets/2k_saturn_ring_alpha.png`) by
  [Solar System Scope](https://www.solarsystemscope.com/textures/), licensed CC BY 4.0

## v3 (2026-12)
- Full-screen deep-space hero: nebula layers with mouse/scroll parallax, staggered
  entrance animation, huge gradient headline, 3D Saturn as the hero visual
- Scroll storytelling: chapter headline, photo showcase cards (moon/sun/Jupiter)
  with hover zoom, facts panel, closing quote; reveal-on-scroll via IntersectionObserver
- Performance: transform/opacity-only animation, rAF-throttled parallax, lazy images,
  off-screen Saturn rendering paused, prefers-reduced-motion respected, mobile layout

## v3.1 (2026-12)

- All secondary pages rebuilt in the homepage deep-space style, with richer
  planet / deep-space / astrophotography content and mobile layouts.
- Gallery captions now flow below each photo instead of overlaying it, so
  card text is never clipped on the right.
- Homepage hero now cycles Saturn, Jupiter, Mars, Venus, Mercury, Earth and
  the Moon as local-texture 3D spheres, with arrows, dots, swipe and synced data.
- Planet and Moon textures: [Solar System Scope](https://www.solarsystemscope.com/textures/),
  licensed CC BY 4.0.

## v3.2 (2026-12)
- Deep-space and planet cards now use real NASA/ESA/ESO photography
  (via Wikimedia Commons, stored locally in `assets/real/` at 1280px),
  replacing CSS gradient placeholders. Per-image credits and licences
  (public domain / CC BY / CC BY-SA / CC0) are shown under each photo;
  Eris uses an ESO artist's impression, labelled as such.
- Homepage hero widened for large screens: 1720px shell, larger
  left-aligned headline, bigger 3D celestial stage on the right.
