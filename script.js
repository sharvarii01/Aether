/* ==========================================================================
   AETHER — Data-Driven Atmospheric Weather Dashboard (Week 2)
   JavaScript: Central weather data object, dynamic DOM rendering,
   weather emoji helper, °C/°F conversion, city search & theme switching.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. SAMPLE WEATHER DATA (All temperatures are ALWAYS stored in Celsius)
     ------------------------------------------------------------------------ */
  const sampleWeather = {
    city: "Vadodara",
    country: "India",
    timeZone: "Asia/Kolkata",
    date: "Monday, 21 December",
    temp: 29,
    condition: "Partly Cloudy",
    feelsLike: 31,
    high: 32,
    low: 22,
    windSpeed: "12 km/h",
    humidity: "64%",
    sunrise: "06:58 AM",
    sunset: "06:03 PM",
    description:
      "Soft afternoon haze drifting over warm skies with a light westerly breeze.",
    daily: [
      { day: "Monday", condition: "Cloudy", max: 29, min: 22 },
      { day: "Tuesday", condition: "Sunny", max: 31, min: 23 },
      { day: "Wednesday", condition: "Cloudy", max: 28, min: 21 },
      { day: "Thursday", condition: "Rainy", max: 26, min: 20 },
      { day: "Friday", condition: "Sunny", max: 32, min: 24 },
      { day: "Saturday", condition: "Cloudy", max: 27, min: 21 },
      { day: "Sunday", condition: "Sunny", max: 30, min: 22 }
    ]
  };

  /* Matching browser chrome theme-color per weather atmosphere */
  const THEME_COLORS = {
    sunny: "#0d3a6b",
    cloudy: "#273444",
    rainy: "#0d1824",
    stormy: "#090d13",
    snowy: "#c1d2e2",
    night: "#040811"
  };

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  // Active temperature unit ("C" or "F") — never mutates sampleWeather
  let unit = "C";

  // Separate display copy so city searches never overwrite sampleWeather
  let displayedWeather = { ...sampleWeather };

  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const headerLocationEl = document.getElementById("header-location");
  const headerTimeEl = document.getElementById("header-time");

  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("city-search");
  const searchStatusEl = document.getElementById("search-status");

  const currentDateEl = document.getElementById("current-date");
  const currentLocationEl = document.getElementById("current-location");
  const currentTempEl = document.getElementById("current-temp");
  const currentTempValueEl = document.getElementById("current-temp-value");
  const currentTempUnitLabelEl = document.getElementById("current-temp-unit-label");
  const currentConditionEmojiEl = document.getElementById("current-condition-emoji");
  const currentConditionEl = document.getElementById("current-condition");
  const currentFeelsEl = document.getElementById("current-feels");
  const currentHighEl = document.getElementById("current-high");
  const currentLowEl = document.getElementById("current-low");
  const currentDescriptionEl = document.getElementById("current-description");
  const currentWindEl = document.getElementById("current-wind");
  const currentHumidityEl = document.getElementById("current-humidity");
  const currentSunriseEl = document.getElementById("current-sunrise");
  const currentSunsetEl = document.getElementById("current-sunset");

  const forecastRowEl = document.getElementById("forecast-row");
  const unitButtons = Array.from(document.querySelectorAll(".unit-btn"));
  const atmosphereButtons = Array.from(document.querySelectorAll(".atmosphere-btn"));
  const contrastToggle = document.getElementById("contrast-toggle");
  const motionToggle = document.getElementById("motion-toggle");

  /* ------------------------------------------------------------------------
     3. HELPER FUNCTIONS
     ------------------------------------------------------------------------ */

  /**
   * Convert a Celsius temperature to Fahrenheit (rounded whole number).
   * Formula: F = (C × 9/5) + 32
   */
  function toFahrenheit(c) {
    return Math.round((c * 9) / 5 + 32);
  }

  /**
   * Convert a stored Celsius value only for display based on current unit.
   */
  function getDisplayTemp(celsius) {
    if (unit === "F") {
      return toFahrenheit(celsius);
    }
    return Math.round(celsius);
  }

  /**
   * Return a weather emoji for any condition label (case-insensitive).
   */
  function getWeatherEmoji(condition) {
    const normalized = String(condition || "").trim().toLowerCase();

    if (normalized.includes("partly")) return "🌤️";
    if (normalized.includes("sun") || normalized.includes("clear day")) return "☀️";
    if (normalized.includes("storm") || normalized.includes("thunder")) return "⛈️";
    if (normalized.includes("rain") || normalized.includes("shower")) return "🌧️";
    if (normalized.includes("snow")) return "❄️";
    if (normalized.includes("night")) return "🌙";
    if (normalized.includes("cloud") || normalized.includes("overcast")) return "☁️";

    return "🌤️";
  }

  /**
   * Map a weather condition string to one of the existing Week 1 CSS themes.
   */
  function getThemeFromCondition(condition) {
    const normalized = String(condition || "").trim().toLowerCase();

    if (normalized.includes("storm") || normalized.includes("thunder")) return "stormy";
    if (normalized.includes("rain") || normalized.includes("shower")) return "rainy";
    if (normalized.includes("snow")) return "snowy";
    if (normalized.includes("night")) return "night";
    if (normalized.includes("partly") || normalized.includes("cloud") || normalized.includes("overcast")) {
      return "cloudy";
    }
    if (normalized.includes("sun") || normalized.includes("clear")) return "sunny";

    return "cloudy";
  }

  /**
   * Update the active atmospheric background layer and matching UI buttons.
   */
  function setAtmosphere(theme) {
    if (!THEME_COLORS[theme]) return;

    root.setAttribute("data-weather", theme);

    if (themeMeta) {
      themeMeta.setAttribute("content", THEME_COLORS[theme]);
    }

    atmosphereButtons.forEach((button) => {
      const isActive = button.dataset.weatherBtn === theme;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  /**
   * Format local clock time for the header using the active timezone.
   */
  function formatLocalTime(timeZone) {
    try {
      return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone
      }).format(new Date());
    } catch (error) {
      return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });
    }
  }

  function updateClock() {
    const now = new Date();
    headerTimeEl.textContent = formatLocalTime(displayedWeather.timeZone);
    headerTimeEl.setAttribute("datetime", now.toISOString());
  }

  function triggerTempEntrance() {
    currentTempEl.classList.remove("is-updating");
    /* Force reflow so re-adding the class replays the subtle entrance */
    void currentTempEl.offsetWidth;
    currentTempEl.classList.add("is-updating");
  }

  /**
   * Update the status line below the search bar cleanly.
   */
  function setSearchStatus(message, isError) {
    searchStatusEl.textContent = message;
    searchStatusEl.classList.toggle("is-error", Boolean(isError));
  }

  /* ------------------------------------------------------------------------
     4. DYNAMIC RENDERING FUNCTIONS
     ------------------------------------------------------------------------ */

  /**
   * Dynamically render the current weather hero section from a data object.
   */
  function renderCurrent(data) {
    const locationLabel = data.country
      ? `${data.city}, ${data.country}`
      : data.city;
    const shortLabel = data.country === "India"
      ? `${data.city}, IN`
      : locationLabel;
    const unitName = unit === "F" ? "degrees Fahrenheit" : "degrees Celsius";

    headerLocationEl.textContent = shortLabel;
    currentDateEl.textContent = data.date;
    currentLocationEl.textContent = locationLabel;

    currentTempValueEl.textContent = String(getDisplayTemp(data.temp));
    currentTempUnitLabelEl.textContent = unitName;

    currentConditionEmojiEl.textContent = getWeatherEmoji(data.condition);
    currentConditionEl.textContent = data.condition;

    currentFeelsEl.textContent = `${getDisplayTemp(data.feelsLike)}°`;
    currentHighEl.textContent = `${getDisplayTemp(data.high)}°`;
    currentLowEl.textContent = `${getDisplayTemp(data.low)}°`;

    currentDescriptionEl.textContent = data.description;
    currentWindEl.textContent = data.windSpeed;
    currentHumidityEl.textContent = data.humidity;
    currentSunriseEl.textContent = data.sunrise;
    currentSunsetEl.textContent = data.sunset;

    // Stretch goal: match the atmospheric theme to the current condition
    setAtmosphere(getThemeFromCondition(data.condition));
  }

  /**
   * Dynamically generate all seven forecast cards from the daily array.
   * Reuses the existing .forecast-card class to preserve Week 1 styling.
   */
  function renderForecast(days) {
    const cardsMarkup = days
      .map((day, index) => {
        const emoji = getWeatherEmoji(day.condition);
        const maxTemp = getDisplayTemp(day.max);
        const minTemp = getDisplayTemp(day.min);
        const currentAttr = index === 0 ? ' aria-current="date"' : "";

        return `
          <article class="forecast-card" role="listitem"${currentAttr}>
            <p class="forecast-day">${day.day}</p>
            <span class="weather-emoji forecast-emoji" aria-hidden="true">${emoji}</span>
            <p class="forecast-condition">${day.condition}</p>
            <p class="forecast-temps">
              <span class="temp-high"><span class="sr-only">High </span>${maxTemp}°</span>
              <span class="temp-low"><span class="sr-only">Low </span>${minTemp}°</span>
            </p>
          </article>
        `;
      })
      .join("");

    forecastRowEl.innerHTML = cardsMarkup;
  }

  /**
   * Render both current conditions and the 7-day forecast together.
   */
  function renderDashboard() {
    renderCurrent(displayedWeather);
    renderForecast(sampleWeather.daily);
    updateClock();
  }

  /* ------------------------------------------------------------------------
     5. EVENT LISTENERS
     ------------------------------------------------------------------------ */

  /* Functional city search (updates displayed city using sample data) */
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredCity = searchInput.value.trim();

    if (!enteredCity) {
      setSearchStatus("Please enter a city name before searching.", true);
      searchInput.focus();
      return;
    }

    const isDefaultCity =
      enteredCity.toLowerCase() === sampleWeather.city.toLowerCase();

    displayedWeather = {
      ...sampleWeather,
      city: isDefaultCity ? sampleWeather.city : enteredCity,
      country: isDefaultCity ? sampleWeather.country : ""
    };

    renderCurrent(displayedWeather);
    triggerTempEntrance();

    const displayName = displayedWeather.country
      ? `${displayedWeather.city}, ${displayedWeather.country}`
      : displayedWeather.city;

    setSearchStatus(
      `Showing sample weather data for ${displayName}.`,
      false
    );
  });

  /* Celsius / Fahrenheit unit toggle (re-renders without mutating source data) */
  unitButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const nextUnit = button.dataset.unit;
      if (nextUnit === unit) return;

      unit = nextUnit;

      unitButtons.forEach((btn) => {
        const isSelected = btn.dataset.unit === unit;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      renderCurrent(displayedWeather);
      renderForecast(sampleWeather.daily);
      triggerTempEntrance();
    });
  });

  /* Manual atmosphere theme preview buttons (preserved from Week 1) */
  atmosphereButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const theme = button.dataset.weatherBtn;
      setAtmosphere(theme);

      const themeName = theme.charAt(0).toUpperCase() + theme.slice(1);
      setSearchStatus(`Atmosphere set to ${themeName}.`, false);
    });
  });

  /* Accessible higher-contrast preference toggle */
  contrastToggle.addEventListener("click", function () {
    const isHighContrast = root.getAttribute("data-contrast") === "high";
    const nextState = isHighContrast ? "standard" : "high";

    root.setAttribute("data-contrast", nextState);
    contrastToggle.setAttribute("aria-pressed", String(!isHighContrast));
  });

  /* Accessible reduced-motion preference toggle */
  motionToggle.addEventListener("click", function () {
    const isReduced = root.getAttribute("data-motion") === "reduced";
    const nextState = isReduced ? "full" : "reduced";

    root.setAttribute("data-motion", nextState);
    motionToggle.setAttribute("aria-pressed", String(!isReduced));
  });

  /* Sync initial reduced-motion toggle state with OS preference */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (prefersReducedMotion.matches) {
    root.setAttribute("data-motion", "reduced");
    motionToggle.setAttribute("aria-pressed", "true");
  }

  /* ------------------------------------------------------------------------
     6. INITIALIZATION
     ------------------------------------------------------------------------ */
  renderDashboard();
  setSearchStatus(
    `Showing sample weather data for ${sampleWeather.city}, ${sampleWeather.country}.`,
    false
  );
  window.setInterval(updateClock, 60000);
})();
