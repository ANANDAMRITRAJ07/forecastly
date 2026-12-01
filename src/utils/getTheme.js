const DEFAULT = {
  scene: "clouds-day",
  bg: "bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600",
  text: "text-white",
};

export function getTheme(weather) {
  if (!weather) return DEFAULT;

  const { main, icon } = weather.weather[0];
  const isNight = icon.endsWith("n");

  switch (main) {
    case "Clear":
      return isNight
        ? {
            scene: "clear-night",
            bg: "bg-linear-to-b from-slate-950 via-indigo-950 to-purple-900",
            text: "text-white",
          }
        : {
            scene: "clear-day",
            bg: "bg-linear-to-br from-sky-400 via-sky-300 to-amber-200",
            text: "text-slate-900",
          };

    case "Clouds":
      return isNight
        ? {
            scene: "clouds-night",
            bg: "bg-linear-to-b from-slate-900 via-slate-700 to-slate-600",
            text: "text-white",
          }
        : {
            scene: "clouds-day",
            bg: "bg-linear-to-br from-sky-500 via-slate-400 to-slate-300",
            text: "text-white",
          };

    case "Rain":
    case "Drizzle":
      return {
        scene: "rain",
        bg: "bg-linear-to-b from-slate-800 via-slate-600 to-blue-400",
        text: "text-white",
      };

    case "Thunderstorm":
      return {
        scene: "storm",
        bg: "bg-linear-to-b from-slate-950 via-purple-950 to-slate-700",
        text: "text-white",
      };

    case "Snow":
      return {
        scene: "snow",
        bg: "bg-linear-to-b from-sky-300 via-sky-200 to-white",
        text: "text-slate-900",
      };

    default:
      return {
        scene: "mist",
        bg: "bg-linear-to-b from-slate-400 via-slate-300 to-slate-200",
        text: "text-slate-900",
      };
  }
}