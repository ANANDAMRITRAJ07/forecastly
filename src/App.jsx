import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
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
        fetchByQuery(`lat=${latitude}&lon=${longitude}`);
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
    <main className={`min-h-screen px-4 py-16 ${theme.bg} ${theme.text}`}>
      <div className="mx-auto max-w-md">
        <h1 className="mb-6 text-center text-3xl font-bold">Weather App</h1>

        <SearchBar onSearch={fetchWeather} />

        <button
          onClick={fetchByLocation}
          className="mt-3 w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow hover:bg-slate-50"
        >
          📍 Use my location
        </button>

        {loading && <p className="mt-6 text-center">Loading...</p>}
        {error && (
          <p className="mt-6 rounded-lg bg-white p-3 text-center text-red-600 shadow">
            {error}
          </p>
        )}

        {weather && (
          <>
            <button
              onClick={toggleUnit}
              className="mt-4 rounded-lg bg-white px-4 py-1 text-sm font-medium text-slate-900 shadow"
            >
              Switch to °{unit === "C" ? "F" : "C"}
            </button>
            <WeatherCard data={weather} unit={unit} />
            {forecast && <Forecast data={forecast} unit={unit} />}
          </>
        )}
      </div>
    </main>
  );
}

export default App;