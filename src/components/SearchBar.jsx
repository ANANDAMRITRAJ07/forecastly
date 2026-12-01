import { useState } from "react";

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
        className="flex-1 rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-sky-500"
      />
      <button
        type="submit"
        className="rounded-lg bg-sky-600 px-5 py-2 font-medium text-white hover:bg-sky-700"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;