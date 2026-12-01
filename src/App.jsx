import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import WeatherBackground from "./components/WeatherBackground";
import { getTheme } from "./utils/getTheme";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState(() => localStorage.getItem("unit") || "C");

  const theme = getTheme(weather);

  async function fetchForecast(lat, lon) {
    try {
      const res = await fetch(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      if (res.ok) {
        setForecast(await res.json());
      }
    } catch {
      // Forecast is a bonus: if it fails, the main card still works
    }
  }

  async function fetchByQuery(query) {
    setLoading(true);
    setError("");
    setWeather(null);
    setForecast(null);

    try {
      const res = await fetch(
        `${BASE_URL}/weather?${query}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        throw new Error(
          res.status === 404 ? "City not found" : "Something went wrong"
        );
      }

      const data = await res.json();
      setWeather(data);
      localStorage.setItem("lastCity", data.name);

      await fetchForecast(data.coord.lat, data.coord.lon);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fetchWeather(city) {
    return fetchByQuery(`q=${encodeURIComponent(city)}`);
  }

  function fetchByCoords(lat, lon) {
    return fetchByQuery(`lat=${lat}&lon=${lon}`);
  }

  function fetchByLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchByCoords(latitude, longitude);
      },
      (err) => {
        setLoading(false);
        setError(
          err.code === err.PERMISSION_DENIED
            ? "Location permission denied"
            : "Could not get your location"
        );
      }
    );
  }

  function toggleUnit() {
    const next = unit === "C" ? "F" : "C";
    setUnit(next);
    localStorage.setItem("unit", next);
  }

  useEffect(() => {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) {
      fetchWeather(savedCity);
    }
  }, []);

  return (
    <main className={`relative min-h-screen px-4 py-16 ${theme.text}`}>
      <WeatherBackground theme={theme} />

      <div className="relative z-10 mx-auto max-w-md">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-center text-4xl font-extrabold drop-shadow"
        >
          Weather App ⛅
        </motion.h1>

        <SearchBar
          onSearch={fetchWeather}
          onSelect={fetchByCoords}
          theme={theme}
        />

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={fetchByLocation}
          className={`mt-3 w-full rounded-xl border px-4 py-2 text-sm font-semibold shadow-lg backdrop-blur-md ${theme.card}`}
        >
          📍 Use my location
        </motion.button>

        {loading && (
          <div className="mt-10 flex justify-center">
            <motion.div
              className="h-10 w-10 rounded-full border-4 border-current/25 border-t-current"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
          </div>
        )}

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: [0, -8, 8, -6, 6, 0] }}
            transition={{ duration: 0.5 }}
            className="mt-6 rounded-xl bg-white p-3 text-center font-medium text-red-600 shadow-lg"
          >
            {error}
          </motion.p>
        )}

        {weather && (
          <>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleUnit}
              className={`mt-4 rounded-full border px-4 py-1 text-sm font-semibold shadow backdrop-blur-md ${theme.card}`}
            >
              Switch to °{unit === "C" ? "F" : "C"}
            </motion.button>
            <WeatherCard data={weather} unit={unit} theme={theme} />
            {forecast && <Forecast data={forecast} unit={unit} theme={theme} />}
          </>
        )}
      </div>
    </main>
  );
}

export default App;