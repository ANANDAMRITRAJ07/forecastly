import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function SearchBar({ onSearch, onSelect, theme }) {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapperRef = useRef(null);

  // Fetch suggestions (debounced, and cancelled if you keep typing)
  useEffect(() => {
    const q = city.trim();

    if (q.length < 2) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
            q
          )}&limit=5&appid=${API_KEY}`,
          { signal: controller.signal }
        );
        if (!res.ok) return;

        const data = await res.json();

        // Remove duplicates that have the same label
        const seen = new Set();
        const unique = data
          .map((p) => ({
            label: [p.name, p.state, p.country].filter(Boolean).join(", "),
            lat: p.lat,
            lon: p.lon,
          }))
          .filter((p) => !seen.has(p.label) && seen.add(p.label));

        setSuggestions(unique);
        setActive(-1);
        setOpen(true);
      } catch {
        // Aborted or network error: just show no suggestions
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [city]);

  // Close the dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function pick(place) {
    onSelect(place.lat, place.lon);
    setCity("");
    setSuggestions([]);
    setOpen(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (open && active >= 0 && suggestions[active]) {
      pick(suggestions[active]);
      return;
    }

    if (!city.trim()) return;
    onSearch(city.trim());
    setCity("");
    setSuggestions([]);
    setOpen(false);
  }

  function handleKeyDown(e) {
    if (!open || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={wrapperRef} className="relative z-20">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder="Search city..."
          autoComplete="off"
          className={`flex-1 rounded-xl border px-4 py-3 text-inherit shadow-lg backdrop-blur-md outline-none placeholder:text-inherit placeholder:opacity-70 focus:border-white ${theme.card}`}
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          className="rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 shadow-lg"
        >
          Search
        </motion.button>
      </form>

      <AnimatePresence>
        {open && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-xl bg-white text-slate-900 shadow-2xl"
          >
            {suggestions.map((place, i) => (
              <li key={place.label}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(place)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-2 px-4 py-3 text-left text-sm ${
                    i === active ? "bg-sky-100" : ""
                  }`}
                >
                  <span>📍</span>
                  <span>{place.label}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchBar;