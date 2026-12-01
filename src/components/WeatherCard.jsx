import { motion } from "framer-motion";
import AnimatedNumber from "./AnimatedNumber";

function WeatherCard({ data, unit, theme }) {
  const { name, sys, main, weather, wind } = data;
  const icon = weather[0].icon;

  const toUnit = (c) => Math.round(unit === "C" ? c : (c * 9) / 5 + 32);
  const windSpeed =
    unit === "C"
      ? `${wind.speed} m/s`
      : `${(wind.speed * 2.237).toFixed(1)} mph`;

  const stats = [
    { emoji: "🌡️", label: "Feels like", value: `${toUnit(main.feels_like)}°${unit}` },
    { emoji: "💧", label: "Humidity", value: `${main.humidity}%` },
    { emoji: "💨", label: "Wind", value: windSpeed },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className={`mt-6 rounded-3xl border p-6 text-center shadow-2xl backdrop-blur-xl ${theme.card}`}
    >
      <h2 className="text-2xl font-semibold">
        {name}, {sys.country}
      </h2>

      <motion.img
        src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
        alt={weather[0].description}
        className="mx-auto h-32 w-32 drop-shadow-xl"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <p className="text-6xl font-bold">
        <AnimatedNumber value={toUnit(main.temp)} />°{unit}
      </p>
      <p className={`mt-1 font-medium capitalize ${theme.muted}`}>
        {weather[0].description}
      </p>

      <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            whileHover={{ scale: 1.07, y: -3 }}
            className={`rounded-2xl p-3 ${theme.tile}`}
          >
            <p className="text-xl">{s.emoji}</p>
            <p className={theme.muted}>{s.label}</p>
            <p className="font-semibold">{s.value}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default WeatherCard;