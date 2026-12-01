function WeatherCard({ data }) {
  const { name, sys, main, weather, wind } = data;
  const icon = weather[0].icon;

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

      <p className="text-5xl font-bold">{Math.round(main.temp)}°C</p>
      <p className="mt-1 capitalize text-slate-500">{weather[0].description}</p>

      <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-slate-500">Feels like</p>
          <p className="font-semibold">{Math.round(main.feels_like)}°C</p>
        </div>
        <div>
          <p className="text-slate-500">Humidity</p>
          <p className="font-semibold">{main.humidity}%</p>
        </div>
        <div>
          <p className="text-slate-500">Wind</p>
          <p className="font-semibold">{wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;