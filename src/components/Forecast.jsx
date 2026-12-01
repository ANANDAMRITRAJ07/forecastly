function groupByDay(list, tzOffset) {
  const days = {};

  list.forEach((item) => {
    // Shift the timestamp by the city's offset so UTC getters give local time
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
    // Use the reading closest to midday as the day's icon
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

function Forecast({ data, unit }) {
  const days = groupByDay(data.list, data.city.timezone).slice(0, 5);
  const convert = (c) => Math.round(unit === "C" ? c : (c * 9) / 5 + 32);

  return (
    <div className="mt-6 grid grid-cols-5 gap-2">
      {days.map((day, index) => (
        <div
          key={day.key}
          className="rounded-xl bg-white p-3 text-center text-sm shadow"
        >
          <p className="font-medium">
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
            className="mx-auto"
          />
          <p className="font-semibold">{convert(day.max)}°</p>
          <p className="text-slate-500">{convert(day.min)}°</p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;