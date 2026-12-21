# AETHER

**Weather, beautifully understood.**

AETHER is a calm, editorial weather dashboard built with semantic HTML5, modern CSS3, and minimal vanilla JavaScript. Designed as a Week 1 frontend assignment, it demonstrates strong fundamentals—responsive Flexbox layouts, reusable CSS variables, accessible controls, and layered atmospheric motion—without any frameworks, libraries, or external APIs.

## Technologies Used

- **HTML5** — Semantic landmarks, accessible form labelling, ARIA attributes, and inline SVG icon symbols.
- **CSS3** — Custom properties (`:root`), Flexbox layouts, layered gradient backgrounds, CSS-only weather illustration, keyframe animations, and responsive media queries.
- **Vanilla JavaScript** — Sample city search, atmosphere theme switching, Celsius/Fahrenheit conversion, and accessibility preference toggles.

## Features

- **Six Cinematic Atmospheric Themes** — Smooth opacity cross-fades between **Sunny**, **Cloudy**, **Rainy**, **Stormy**, **Snowy**, and **Night** backgrounds, complete with CSS sunlight glow, drifting clouds, rain streaks, subtle lightning flashes, snowfall, and twinkling stars.
- **CSS-Only Hero Weather Illustration** — A sculpted orb composition that adapts visually to the active weather condition.
- **Sample City Search** — Search against a curated offline dataset (`Vadodara`, `Dubai`, `London`, `Mumbai`, `Reykjavik`, `Tokyo`, `Zurich`, `Bengaluru`) with polite live status announcements.
- **Current Weather Hero** — Prominent temperature typography, condition summary, feels-like, daily high/low, wind speed, humidity, sunrise, and sunset.
- **Seven-Day Forecast** — Seven consistent cards sharing a single `.forecast-card` class, laid out with Flexbox on desktop and smooth horizontal scrolling on tablet/mobile.
- **Temperature Unit Conversion** — Toggle seamlessly between Celsius (`°C`) and Fahrenheit (`°F`).
- **Accessibility First** — Skip link, visible focus rings, screen-reader-only context, high-contrast theme toggle, and reduced-motion support (both automatic via `prefers-reduced-motion` and via the header toggle).

## How to Run Locally

No build step or installation is required.

1. Download or clone this repository.
2. Open `index.html` directly in any modern web browser.
3. Optionally, serve the folder using a local static server (such as the VS Code Live Server extension or `python -m http.server`).

## Project Structure

```text
Aether/
├── index.html   # Semantic HTML5 markup and SVG icon sprite
├── style.css    # Design tokens, atmospheric backgrounds, layout & animations
├── script.js    # Sample weather data and lightweight UI interactions
└── README.md    # Project overview and usage documentation
```

## Assignment Learning Outcomes

- Structuring accessible, semantic HTML5 pages with proper heading hierarchy and landmarks.
- Building a maintainable design system using CSS custom properties (`:root`).
- Using Flexbox effectively for page headers, detail strips, and responsive forecast rows.
- Crafting smooth, GPU-friendly animations using `transform` and `opacity` while respecting `prefers-reduced-motion`.
- Maintaining strict separation of concerns with zero inline styles and readable, beginner-friendly JavaScript.

---

Made by Sharvari
