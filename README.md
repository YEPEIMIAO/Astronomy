# Astronomy · YPM 电子天文馆

[![Live Site](https://img.shields.io/badge/live-yepeimiao.github.io%2FAstronomy-38bdf8?style=flat-square)](https://yepeimiao.github.io/Astronomy/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/YEPEIMIAO/Astronomy?style=flat-square)](https://github.com/YEPEIMIAO/Astronomy/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/YEPEIMIAO/Astronomy?style=flat-square)](https://github.com/YEPEIMIAO/Astronomy/forks)
[![Last commit](https://img.shields.io/github/last-commit/YEPEIMIAO/Astronomy?style=flat-square)](https://github.com/YEPEIMIAO/Astronomy/commits/main)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=three.js&logoColor=white)

An open-source electronic planetarium for Chinese-speaking astronomy learners, published with GitHub Pages.

**Live site:** https://yepeimiao.github.io/Astronomy/


## Screenshot / 作品展示

![Moon close-up photographed by the author](photos/moon/2.1__3556x5429___100___-Topaz_DeNoise_AI.jpg)

*月球特写 — 作者亲自拍摄处理，网站画廊中可点开放大查看原图细节。*
*Lunar close-up by the author; open the gallery on the live site to zoom into the original.*

## Features
- 🌌 Full-screen deep-space hero with nebula parallax, starfield canvas and meteors
- 🪐 Interactive 3D celestial carousel (Saturn, Jupiter, Mars, Venus, Mercury, Earth, Moon):
  drag to rotate, swipe/arrows/dots to switch, live data panel, local textures
- 📸 Astrophotography gallery of the author's own Moon / Sun / Jupiter photos,
  categorized, lossless originals, fullscreen zoom viewer (scroll / pinch / drag)
- 🔭 Planet tour and deep-space catalog with real NASA/ESA/ESO imagery and credits
- 💡 55 astronomy facts carousel with progress bar and keyboard support
- 🌐 Chinese / English language toggle (top-right button, remembered via localStorage)
- 🛠 Local work management & upload pages (browser-local storage)
- 📱 Fully responsive, performance-tuned (resize-safe rendering), no build step,
  pure HTML/CSS/JavaScript, works offline after load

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
- ~~English interface~~ ✅ shipped (中文 / EN toggle)

## License / 许可
- **Code / 代码:** MIT (see [LICENSE](LICENSE)).
- **Author's astrophotos / 作者天文照片** (`photos/`): © YPM电子天文馆，保留所有权利。未经许可不得复制、转载或商用；网页水印仅为署名提示，不构成授权。
  All rights reserved. No copying, reposting or commercial use without permission.
- **Third-party imagery / 第三方图片** (`assets/`): NASA/ESA/ESO and Solar System Scope material remains under its original licence, credited per image.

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
