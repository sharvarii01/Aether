# AETHER

**Weather, beautifully understood.**

AETHER is a calm, editorial weather dashboard built with semantic HTML5, modern CSS3, and vanilla JavaScript. Started as a Week 1 static layout assignment and upgraded in Week 2 into a data-driven JavaScript application, it demonstrates strong frontend fundamentals without any frameworks, libraries, or external APIs.

## Technologies Used

- **HTML5** — Semantic landmarks, empty dynamic data containers, accessible form labelling, ARIA attributes, and inline SVG utility icons.
- **CSS3** — Custom properties (`:root`), Flexbox layouts, layered gradient backgrounds, CSS-only weather illustration, keyframe animations, and responsive media queries.
- **Vanilla JavaScript** — Central weather data object, dynamic DOM rendering with template literals, weather emoji helper, Celsius/Fahrenheit conversion, city search validation, and weather-based theme switching.

## Features

### Week 1 Foundation
- **Six Cinematic Atmospheric Themes** — Smooth opacity cross-fades between **Sunny**, **Cloudy**, **Rainy**, **Stormy**, **Snowy**, and **Night** backgrounds, complete with CSS sunlight glow, drifting clouds, rain streaks, subtle lightning flashes, snowfall, and twinkling stars.
- **CSS-Only Hero Weather Illustration** — A sculpted orb composition that adapts visually to the active weather condition.
- **Accessibility First** — Skip link, visible focus rings, screen-reader-only context, high-contrast theme toggle, and reduced-motion support (both automatic via `prefers-reduced-motion` and via the header toggle).
- **Responsive Design** — Balanced wide layout on desktop with comfortable touch targets and horizontally scrollable forecast cards on tablet/mobile.

### Week 2 Upgrades (Data-Driven JavaScript)
- **Central Sample Weather Object (`sampleWeather`)** — Stores current weather details for Vadodara, India and a seven-day `daily` forecast array, with all temperatures kept strictly in Celsius.
- **Dynamic Current Weather Rendering (`renderCurrent`)** — Populates the hero card, condition emoji, temperature range, and atmospheric metrics from JavaScript instead of hard-coded HTML.
- **Dynamic Seven-Day Forecast (`renderForecast`)** — Generates all seven `.forecast-card` elements using `Array.prototype.map()` and template literals into an empty forecast container.
- **Weather Emoji Helper (`getWeatherEmoji`)** — Maps conditions (case-insensitively) to clean weather emojis across both the hero section and forecast cards.
- **Celsius / Fahrenheit Toggle (`unit`, `toFahrenheit`)** — Converts every displayed temperature on the page using `Math.round((c * 9) / 5 + 32)` while keeping original Celsius values untouched in `sampleWeather`.
- **Functional City Search** — Uses `event.preventDefault()` and `.trim()`, shows a friendly validation message on empty submission, and updates the displayed city name using sample weather data.
- **Weather-Based Atmospheric Themes** — Automatically syncs the active background sky and orb illustration to the current weather condition (with manual atmosphere preview controls preserved).

## How to Run Locally

No build step or installation is required.

1. Download or clone this repository.
2. Open `index.html` directly in any modern web browser.
3. Optionally, serve the folder using a local static server (such as the VS Code Live Server extension or Node.js).

## Project Structure

```text
Aether/
├── index.html   # Semantic HTML5 shell and dynamic weather containers
├── style.css    # Design tokens, atmospheric backgrounds, layout & animations
├── script.js    # sampleWeather data object, rendering functions & interactions
└── README.md    # Project overview and usage documentation
```

## Assignment Learning Outcomes

### Week 1
- Structuring accessible, semantic HTML5 pages with proper heading hierarchy and landmarks.
- Building a maintainable design system using CSS custom properties (`:root`).
- Using Flexbox effectively for page headers, detail strips, and responsive forecast rows.
- Crafting smooth, GPU-friendly animations using `transform` and `opacity` while respecting `prefers-reduced-motion`.
- Maintaining strict separation of concerns with zero inline styles and readable code.

### Week 2
- Modelling structured data with JavaScript objects and arrays (`sampleWeather` and `daily`).
- Separating data from presentation using reusable DOM rendering functions (`renderCurrent`, `renderForecast`).
- Generating dynamic HTML cleanly with template literals and `map().join("")`.
- Performing pure, non-mutating temperature conversion (`unit`, `toFahrenheit`) to avoid rounding drift on repeated toggles.
- Handling form submissions, input trimming, empty-field validation, and event-driven UI updates cleanly.

---

Made by Sharvari
