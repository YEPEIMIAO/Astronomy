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
