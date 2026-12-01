import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather(city) {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        throw new Error(
          res.status === 404 ? "City not found" : "Something went wrong"
        );
      }

      const data = await res.json();
      setWeather(data);
      localStorage.setItem("lastCity", data.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) {
      fetchWeather(savedCity);
    }
  }, []);

  return (
    <main className="min-h-screen bg-sky-100 px-4 py-16">
      <div className="mx-auto max-w-md">
        <h1 className="mb-6 text-center text-3xl font-bold">Weather App</h1>

        <SearchBar onSearch={fetchWeather} />

        {loading && <p className="mt-6 text-center">Loading...</p>}
        {error && <p className="mt-6 text-center text-red-600">{error}</p>}
        {weather && <WeatherCard data={weather} />}
      </div>
    </main>
  );
}

export default App;