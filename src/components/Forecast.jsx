import { motion } from "framer-motion";

function groupByDay(list, tzOffset) {
  const days = {};

  list.forEach((item) => {
    const local = new Date((item.dt + tzOffset) * 1000);
    const key = local.toISOString().slice(0, 10);

    if (!days[key]) days[key] = { key, temps: [], items: [] };

    days[key].temps.push(item.main.temp);
    days[key].items.push({
      hour: local.getUTCHours(),
      icon: item.weather[0].icon,
      description: item.weather[0].description,
    });
  });

  return Object.values(days).map((day) => {
    const midday = day.items.reduce((best, cur) =>
      Math.abs(cur.hour - 12) < Math.abs(best.hour - 12) ? cur : best
    );

    return {
      key: day.key,
      min: Math.min(...day.temps),
      max: Math.max(...day.temps),
      icon: midday.icon.replace("n", "d"),
      description: midday.description,
    };
  });
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 140, damping: 14 } },
};

function Forecast({ data, unit, theme }) {
  const days = groupByDay(data.list, data.city.timezone).slice(0, 5);
  const convert = (c) => Math.round(unit === "C" ? c : (c * 9) / 5 + 32);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mt-4 grid grid-cols-5 gap-2"
    >
      {days.map((day, index) => (
        <motion.div
          key={day.key}
          variants={item}
          whileHover={{ y: -6, scale: 1.06 }}
          className={`rounded-2xl border p-2 text-center text-sm shadow-lg backdrop-blur-md ${theme.card}`}
        >
          <p className="font-semibold">
            {index === 0
              ? "Today"
              : new Date(day.key + "T00:00:00Z").toLocaleDateString("en-US", {
                  weekday: "short",
                  timeZone: "UTC",
                })}
          </p>
          <img
            src={`https://openweathermap.org/img/wn/${day.icon}.png`}
            alt={day.description}
            className="mx-auto drop-shadow"
          />
          <p className="font-bold">{convert(day.max)}°</p>
          <p className={`font-medium ${theme.muted}`}>{convert(day.min)}°</p>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default Forecast;