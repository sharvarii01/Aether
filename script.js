/* ==========================================================================
   AETHER — Premium Atmospheric Weather Dashboard
   JavaScript: Sample city search, theme switching, unit conversion,
   and accessibility preference controls (no external APIs or libraries).
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. PREDEFINED SAMPLE WEATHER DATA (temperatures stored in Celsius)
     ------------------------------------------------------------------------ */
  const WEATHER_DATA = {
    vadodara: {
      city: "Vadodara",
      country: "India",
      shortLocation: "Vadodara, IN",
      timeZone: "Asia/Kolkata",
      date: "Monday, 21 December",
      tempC: 29,
      feelsLikeC: 31,
      highC: 32,
      lowC: 22,
      condition: "Partly Cloudy",
      icon: "icon-partly-cloudy",
      weather: "cloudy",
      description:
        "Soft afternoon haze drifting over warm skies with a light westerly breeze.",
      wind: "12 km/h",
      humidity: "64%",
      sunrise: "06:58 AM",
      sunset: "06:03 PM",
      forecast: [
        { day: "Monday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 29, lowC: 22 },
        { day: "Tuesday", condition: "Sunny", icon: "icon-sunny", highC: 31, lowC: 23 },
        { day: "Wednesday", condition: "Cloudy", icon: "icon-cloudy", highC: 28, lowC: 21 },
        { day: "Thursday", condition: "Rainy", icon: "icon-rainy", highC: 26, lowC: 20 },
        { day: "Friday", condition: "Sunny", icon: "icon-sunny", highC: 32, lowC: 24 },
        { day: "Saturday", condition: "Cloudy", icon: "icon-cloudy", highC: 27, lowC: 21 },
        { day: "Sunday", condition: "Sunny", icon: "icon-sunny", highC: 30, lowC: 22 }
      ]
    },
    dubai: {
      city: "Dubai",
      country: "UAE",
      shortLocation: "Dubai, AE",
      timeZone: "Asia/Dubai",
      date: "Monday, 21 December",
      tempC: 34,
      feelsLikeC: 36,
      highC: 35,
      lowC: 24,
      condition: "Sunny",
      icon: "icon-sunny",
      weather: "sunny",
      description:
        "Clear golden light across an open horizon with dry desert air and steady warmth.",
      wind: "16 km/h",
      humidity: "38%",
      sunrise: "07:03 AM",
      sunset: "05:37 PM",
      forecast: [
        { day: "Monday", condition: "Sunny", icon: "icon-sunny", highC: 35, lowC: 24 },
        { day: "Tuesday", condition: "Sunny", icon: "icon-sunny", highC: 34, lowC: 23 },
        { day: "Wednesday", condition: "Sunny", icon: "icon-sunny", highC: 33, lowC: 22 },
        { day: "Thursday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 32, lowC: 22 },
        { day: "Friday", condition: "Sunny", icon: "icon-sunny", highC: 34, lowC: 23 },
        { day: "Saturday", condition: "Sunny", icon: "icon-sunny", highC: 35, lowC: 24 },
        { day: "Sunday", condition: "Sunny", icon: "icon-sunny", highC: 33, lowC: 23 }
      ]
    },
    london: {
      city: "London",
      country: "United Kingdom",
      shortLocation: "London, UK",
      timeZone: "Europe/London",
      date: "Monday, 21 December",
      tempC: 11,
      feelsLikeC: 9,
      highC: 12,
      lowC: 7,
      condition: "Rainy",
      icon: "icon-rainy",
      weather: "rainy",
      description:
        "Steady light rain drifting over slate rooftops with cool, damp evening air.",
      wind: "19 km/h",
      humidity: "86%",
      sunrise: "08:04 AM",
      sunset: "03:53 PM",
      forecast: [
        { day: "Monday", condition: "Rainy", icon: "icon-rainy", highC: 12, lowC: 7 },
        { day: "Tuesday", condition: "Cloudy", icon: "icon-cloudy", highC: 11, lowC: 6 },
        { day: "Wednesday", condition: "Rainy", icon: "icon-rainy", highC: 10, lowC: 5 },
        { day: "Thursday", condition: "Cloudy", icon: "icon-cloudy", highC: 10, lowC: 6 },
        { day: "Friday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 12, lowC: 7 },
        { day: "Saturday", condition: "Rainy", icon: "icon-rainy", highC: 11, lowC: 6 },
        { day: "Sunday", condition: "Cloudy", icon: "icon-cloudy", highC: 10, lowC: 5 }
      ]
    },
    mumbai: {
      city: "Mumbai",
      country: "India",
      shortLocation: "Mumbai, IN",
      timeZone: "Asia/Kolkata",
      date: "Monday, 21 December",
      tempC: 27,
      feelsLikeC: 30,
      highC: 29,
      lowC: 24,
      condition: "Stormy",
      icon: "icon-stormy",
      weather: "stormy",
      description:
        "Dark coastal cloud banks rolling inland with occasional distant lightning and gusty winds.",
      wind: "28 km/h",
      humidity: "84%",
      sunrise: "07:08 AM",
      sunset: "06:06 PM",
      forecast: [
        { day: "Monday", condition: "Stormy", icon: "icon-stormy", highC: 29, lowC: 24 },
        { day: "Tuesday", condition: "Rainy", icon: "icon-rainy", highC: 28, lowC: 23 },
        { day: "Wednesday", condition: "Cloudy", icon: "icon-cloudy", highC: 29, lowC: 24 },
        { day: "Thursday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 30, lowC: 24 },
        { day: "Friday", condition: "Sunny", icon: "icon-sunny", highC: 31, lowC: 25 },
        { day: "Saturday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 30, lowC: 24 },
        { day: "Sunday", condition: "Rainy", icon: "icon-rainy", highC: 28, lowC: 23 }
      ]
    },
    reykjavik: {
      city: "Reykjavik",
      country: "Iceland",
      shortLocation: "Reykjavik, IS",
      timeZone: "Atlantic/Reykjavik",
      date: "Monday, 21 December",
      tempC: -2,
      feelsLikeC: -6,
      highC: 0,
      lowC: -5,
      condition: "Snowy",
      icon: "icon-snowy",
      weather: "snowy",
      description:
        "Quiet snowfall under pale northern twilight with crisp, still air along the harbor.",
      wind: "14 km/h",
      humidity: "78%",
      sunrise: "11:22 AM",
      sunset: "03:29 PM",
      forecast: [
        { day: "Monday", condition: "Snowy", icon: "icon-snowy", highC: 0, lowC: -5 },
        { day: "Tuesday", condition: "Snowy", icon: "icon-snowy", highC: -1, lowC: -6 },
        { day: "Wednesday", condition: "Cloudy", icon: "icon-cloudy", highC: 1, lowC: -4 },
        { day: "Thursday", condition: "Snowy", icon: "icon-snowy", highC: -2, lowC: -7 },
        { day: "Friday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 1, lowC: -4 },
        { day: "Saturday", condition: "Cloudy", icon: "icon-cloudy", highC: 2, lowC: -3 },
        { day: "Sunday", condition: "Snowy", icon: "icon-snowy", highC: 0, lowC: -5 }
      ]
    },
    tokyo: {
      city: "Tokyo",
      country: "Japan",
      shortLocation: "Tokyo, JP",
      timeZone: "Asia/Tokyo",
      date: "Monday, 21 December",
      tempC: 14,
      feelsLikeC: 13,
      highC: 17,
      lowC: 9,
      condition: "Clear Night",
      icon: "icon-night",
      weather: "night",
      description:
        "Calm, starlit sky over the bay with crisp visibility and a gentle cool breeze.",
      wind: "9 km/h",
      humidity: "52%",
      sunrise: "06:47 AM",
      sunset: "04:32 PM",
      forecast: [
        { day: "Monday", condition: "Clear Night", icon: "icon-night", highC: 17, lowC: 9 },
        { day: "Tuesday", condition: "Sunny", icon: "icon-sunny", highC: 18, lowC: 10 },
        { day: "Wednesday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 16, lowC: 9 },
        { day: "Thursday", condition: "Cloudy", icon: "icon-cloudy", highC: 15, lowC: 8 },
        { day: "Friday", condition: "Rainy", icon: "icon-rainy", highC: 13, lowC: 7 },
        { day: "Saturday", condition: "Sunny", icon: "icon-sunny", highC: 16, lowC: 8 },
        { day: "Sunday", condition: "Sunny", icon: "icon-sunny", highC: 17, lowC: 9 }
      ]
    },
    zurich: {
      city: "Zurich",
      country: "Switzerland",
      shortLocation: "Zurich, CH",
      timeZone: "Europe/Zurich",
      date: "Monday, 21 December",
      tempC: 6,
      feelsLikeC: 4,
      highC: 8,
      lowC: 2,
      condition: "Cloudy",
      icon: "icon-cloudy",
      weather: "cloudy",
      description:
        "Layered winter clouds settling softly above the lake with calm, cool conditions.",
      wind: "10 km/h",
      humidity: "74%",
      sunrise: "08:11 AM",
      sunset: "04:39 PM",
      forecast: [
        { day: "Monday", condition: "Cloudy", icon: "icon-cloudy", highC: 8, lowC: 2 },
        { day: "Tuesday", condition: "Snowy", icon: "icon-snowy", highC: 4, lowC: -1 },
        { day: "Wednesday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 6, lowC: 1 },
        { day: "Thursday", condition: "Cloudy", icon: "icon-cloudy", highC: 7, lowC: 2 },
        { day: "Friday", condition: "Rainy", icon: "icon-rainy", highC: 8, lowC: 3 },
        { day: "Saturday", condition: "Snowy", icon: "icon-snowy", highC: 3, lowC: -2 },
        { day: "Sunday", condition: "Sunny", icon: "icon-sunny", highC: 5, lowC: -1 }
      ]
    },
    bengaluru: {
      city: "Bengaluru",
      country: "India",
      shortLocation: "Bengaluru, IN",
      timeZone: "Asia/Kolkata",
      date: "Monday, 21 December",
      tempC: 25,
      feelsLikeC: 26,
      highC: 27,
      lowC: 17,
      condition: "Sunny",
      icon: "icon-sunny",
      weather: "sunny",
      description:
        "Crisp sunlight filtering through tree-lined streets with comfortable, breezy air.",
      wind: "13 km/h",
      humidity: "55%",
      sunrise: "06:36 AM",
      sunset: "05:59 PM",
      forecast: [
        { day: "Monday", condition: "Sunny", icon: "icon-sunny", highC: 27, lowC: 17 },
        { day: "Tuesday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 26, lowC: 16 },
        { day: "Wednesday", condition: "Sunny", icon: "icon-sunny", highC: 28, lowC: 17 },
        { day: "Thursday", condition: "Sunny", icon: "icon-sunny", highC: 27, lowC: 17 },
        { day: "Friday", condition: "Cloudy", icon: "icon-cloudy", highC: 25, lowC: 16 },
        { day: "Saturday", condition: "Partly Cloudy", icon: "icon-partly-cloudy", highC: 26, lowC: 17 },
        { day: "Sunday", condition: "Sunny", icon: "icon-sunny", highC: 27, lowC: 17 }
      ]
    }
  };

  /* Matching browser chrome theme-color per weather state */
  const THEME_COLORS = {
    sunny: "#0d3a6b",
    cloudy: "#273444",
    rainy: "#0d1824",
    stormy: "#090d13",
    snowy: "#c1d2e2",
    night: "#040811"
  };

  const AVAILABLE_CITIES = Object.values(WEATHER_DATA)
    .map((item) => item.city)
    .join(", ");

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  let activeCityKey = "vadodara";
  let activeUnit = "c";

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
  const currentConditionIconEl = document.querySelector("#current-condition-icon use");
  const currentConditionEl = document.getElementById("current-condition");
  const currentFeelsEl = document.getElementById("current-feels");
  const currentHighEl = document.getElementById("current-high");
  const currentLowEl = document.getElementById("current-low");
  const currentDescriptionEl = document.getElementById("current-description");
  const currentWindEl = document.getElementById("current-wind");
  const currentHumidityEl = document.getElementById("current-humidity");
  const currentSunriseEl = document.getElementById("current-sunrise");
  const currentSunsetEl = document.getElementById("current-sunset");

  const forecastCards = Array.from(document.querySelectorAll(".forecast-card"));
  const unitButtons = Array.from(document.querySelectorAll(".unit-btn"));
  const atmosphereButtons = Array.from(document.querySelectorAll(".atmosphere-btn"));
  const contrastToggle = document.getElementById("contrast-toggle");
  const motionToggle = document.getElementById("motion-toggle");

  /* ------------------------------------------------------------------------
     3. HELPER FUNCTIONS
     ------------------------------------------------------------------------ */
  function convertTemp(celsius) {
    if (activeUnit === "f") {
      return Math.round((celsius * 9) / 5 + 32);
    }
    return Math.round(celsius);
  }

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
    const cityData = WEATHER_DATA[activeCityKey];
    const now = new Date();
    headerTimeEl.textContent = formatLocalTime(cityData.timeZone);
    headerTimeEl.setAttribute("datetime", now.toISOString());
  }

  function setAtmosphere(weather) {
    if (!THEME_COLORS[weather]) return;

    root.setAttribute("data-weather", weather);

    if (themeMeta) {
      themeMeta.setAttribute("content", THEME_COLORS[weather]);
    }

    atmosphereButtons.forEach((button) => {
      const isActive = button.dataset.weatherBtn === weather;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function triggerTempEntrance() {
    currentTempEl.classList.remove("is-updating");
    /* Force reflow so re-adding the class replays the subtle entrance */
    void currentTempEl.offsetWidth;
    currentTempEl.classList.add("is-updating");
  }

  function renderTemperatures(cityData) {
    const unitName = activeUnit === "f" ? "degrees Fahrenheit" : "degrees Celsius";

    currentTempValueEl.textContent = String(convertTemp(cityData.tempC));
    currentTempUnitLabelEl.textContent = unitName;
    currentFeelsEl.textContent = convertTemp(cityData.feelsLikeC) + "°";
    currentHighEl.textContent = convertTemp(cityData.highC) + "°";
    currentLowEl.textContent = convertTemp(cityData.lowC) + "°";

    forecastCards.forEach((card, index) => {
      const dayData = cityData.forecast[index];
      if (!dayData) return;

      const highEl = card.querySelector(".temp-high");
      const lowEl = card.querySelector(".temp-low");

      if (highEl) {
        highEl.innerHTML =
          '<span class="sr-only">High </span>' + convertTemp(dayData.highC) + "°";
      }
      if (lowEl) {
        lowEl.innerHTML =
          '<span class="sr-only">Low </span>' + convertTemp(dayData.lowC) + "°";
      }
    });
  }

  function renderCity(cityKey, announceUpdate) {
    const cityData = WEATHER_DATA[cityKey];
    if (!cityData) return;

    activeCityKey = cityKey;

    headerLocationEl.textContent = cityData.shortLocation;
    currentDateEl.textContent = cityData.date;
    currentLocationEl.textContent = cityData.city + ", " + cityData.country;
    currentConditionEl.textContent = cityData.condition;
    currentDescriptionEl.textContent = cityData.description;
    currentWindEl.textContent = cityData.wind;
    currentHumidityEl.textContent = cityData.humidity;
    currentSunriseEl.textContent = cityData.sunrise;
    currentSunsetEl.textContent = cityData.sunset;

    if (currentConditionIconEl) {
      currentConditionIconEl.setAttribute("href", "#" + cityData.icon);
    }

    forecastCards.forEach((card, index) => {
      const dayData = cityData.forecast[index];
      if (!dayData) return;

      const dayEl = card.querySelector(".forecast-day");
      const condEl = card.querySelector(".forecast-condition");
      const iconUse = card.querySelector(".forecast-icon use");

      if (dayEl) dayEl.textContent = dayData.day;
      if (condEl) condEl.textContent = dayData.condition;
      if (iconUse) iconUse.setAttribute("href", "#" + dayData.icon);
    });

    renderTemperatures(cityData);
    setAtmosphere(cityData.weather);
    updateClock();

    if (announceUpdate) {
      triggerTempEntrance();
      searchStatusEl.textContent =
        "Showing sample conditions for " + cityData.city + ", " + cityData.country + ".";
    }
  }

  /* ------------------------------------------------------------------------
     4. EVENT LISTENERS
     ------------------------------------------------------------------------ */

  /* Search against predefined sample cities */
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const rawQuery = searchInput.value.trim();
    const normalized = rawQuery.toLowerCase();

    if (!normalized) {
      searchStatusEl.textContent =
        "Enter a city name to explore. Available: " + AVAILABLE_CITIES + ".";
      searchInput.focus();
      return;
    }

    const matchedKey = Object.keys(WEATHER_DATA).find((key) => {
      const entry = WEATHER_DATA[key];
      return (
        key === normalized ||
        entry.city.toLowerCase() === normalized ||
        entry.city.toLowerCase().startsWith(normalized)
      );
    });

    if (matchedKey) {
      searchInput.value = WEATHER_DATA[matchedKey].city;
      renderCity(matchedKey, true);
    } else {
      searchStatusEl.textContent =
        '"' + rawQuery + '" is not in the sample dataset. Try: ' + AVAILABLE_CITIES + ".";
    }
  });

  /* Temperature unit conversion (°C / °F) */
  unitButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const nextUnit = button.dataset.unit;
      if (nextUnit === activeUnit) return;

      activeUnit = nextUnit;

      unitButtons.forEach((btn) => {
        const isSelected = btn.dataset.unit === activeUnit;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      renderTemperatures(WEATHER_DATA[activeCityKey]);
      triggerTempEntrance();
    });
  });

  /* Preview weather atmosphere themes */
  atmosphereButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const weather = button.dataset.weatherBtn;
      setAtmosphere(weather);
      searchStatusEl.textContent =
        "Atmosphere set to " + weather.charAt(0).toUpperCase() + weather.slice(1) + ".";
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

  /* Initialize clock and refresh every minute */
  updateClock();
  window.setInterval(updateClock, 60000);
})();
