function WeatherCard({ data, unit }) {
  const { name, sys, main, weather, wind } = data;
  const icon = weather[0].icon;

  const convert = (c) => Math.round(unit === "C" ? c : (c * 9) / 5 + 32);
  const windSpeed =
    unit === "C"
      ? `${wind.speed} m/s`
      : `${(wind.speed * 2.237).toFixed(1)} mph`;

  return (
    <div className="mt-6 rounded-2xl bg-white p-6 text-center shadow-lg">
      <h2 className="text-2xl font-semibold">
        {name}, {sys.country}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={weather[0].description}
        className="mx-auto"
      />

      <p className="text-5xl font-bold">
        {convert(main.temp)}°{unit}
      </p>
      <p className="mt-1 capitalize text-slate-500">{weather[0].description}</p>

      <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-slate-500">Feels like</p>
          <p className="font-semibold">
            {convert(main.feels_like)}°{unit}
          </p>
        </div>
        <div>
          <p className="text-slate-500">Humidity</p>
          <p className="font-semibold">{main.humidity}%</p>
        </div>
        <div>
          <p className="text-slate-500">Wind</p>
          <p className="font-semibold">{windSpeed}</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;