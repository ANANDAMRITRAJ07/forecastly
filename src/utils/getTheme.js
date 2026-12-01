const LIGHT = {
  text: "text-slate-900",
  muted: "text-slate-700",
  card: "bg-white/70 border-white/80",
  tile: "bg-white/60",
};

const DARK = {
  text: "text-white",
  muted: "text-slate-200",
  card: "bg-slate-900/45 border-white/20",
  tile: "bg-white/10",
};

const DEFAULT = {
  scene: "clouds-day",
  bg: "bg-linear-to-br from-sky-700 via-sky-600 to-slate-500",
  ...DARK,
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
            ...DARK,
          }
        : {
            scene: "clear-day",
            bg: "bg-linear-to-br from-sky-400 via-sky-300 to-amber-200",
            ...LIGHT,
          };

    case "Clouds":
      return isNight
        ? {
            scene: "clouds-night",
            bg: "bg-linear-to-b from-slate-900 via-slate-700 to-slate-600",
            ...DARK,
          }
        : {
            scene: "clouds-day",
            bg: "bg-linear-to-br from-sky-700 via-sky-600 to-slate-500",
            ...DARK,
          };

    case "Rain":
    case "Drizzle":
      return {
        scene: "rain",
        bg: "bg-linear-to-b from-slate-800 via-slate-600 to-blue-500",
        ...DARK,
      };

    case "Thunderstorm":
      return {
        scene: "storm",
        bg: "bg-linear-to-b from-slate-950 via-purple-950 to-slate-700",
        ...DARK,
      };

    case "Snow":
      return {
        scene: "snow",
        bg: "bg-linear-to-b from-sky-300 via-sky-200 to-white",
        ...LIGHT,
      };

    default:
      return {
        scene: "mist",
        bg: "bg-linear-to-b from-slate-400 via-slate-300 to-slate-200",
        ...LIGHT,
      };
  }
}