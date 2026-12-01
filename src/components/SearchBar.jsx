import { useState } from "react";
import { motion } from "framer-motion";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
    setCity("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search city..."
        className="flex-1 rounded-xl border border-white/30 bg-white/20 px-4 py-3 text-inherit shadow-lg backdrop-blur-md outline-none placeholder:text-inherit placeholder:opacity-60 focus:border-white/70 focus:bg-white/30"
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
  );
}

export default SearchBar;