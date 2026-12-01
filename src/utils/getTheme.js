const DEFAULT = {
  bg: "bg-linear-to-b from-sky-200 to-sky-100",
  text: "text-slate-900",
};

export function getTheme(weather) {
  if (!weather) return DEFAULT;

  const { main, icon } = weather.weather[0];
  const isNight = icon.endsWith("n");

  switch (main) {
    case "Clear":
      return isNight
        ? { bg: "bg-linear-to-b from-slate-900 to-indigo-900", text: "text-white" }
        : { bg: "bg-linear-to-b from-sky-400 to-amber-100", text: "text-slate-900" };

    case "Clouds":
      return isNight
        ? { bg: "bg-linear-to-b from-slate-700 to-slate-500", text: "text-white" }
        : { bg: "bg-linear-to-b from-slate-400 to-slate-200", text: "text-slate-900" };

    case "Rain":
    case "Drizzle":
      return { bg: "bg-linear-to-b from-slate-600 to-blue-300", text: "text-white" };

    case "Thunderstorm":
      return { bg: "bg-linear-to-b from-slate-900 to-purple-800", text: "text-white" };

    case "Snow":
      return { bg: "bg-linear-to-b from-sky-200 to-white", text: "text-slate-900" };

    default:
      // Mist, Fog, Haze, Smoke, Dust, etc.
      return { bg: "bg-linear-to-b from-slate-300 to-slate-100", text: "text-slate-900" };
  }
}