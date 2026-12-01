import { AnimatePresence, motion } from "framer-motion";

// Deterministic "random" so the layout stays stable between renders
const rand = (i, seed) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function Sun() {
  const rays =
    "repeating-conic-gradient(rgba(255,255,255,0.25) 0deg 8deg, transparent 8deg 24deg)";
  const fade = "radial-gradient(circle, black 15%, transparent 70%)";

  return (
    <div className="absolute right-8 top-8 flex h-32 w-32 items-center justify-center">
      <motion.div
        className="absolute h-[700px] w-[700px] rounded-full"
        style={{ background: rays, maskImage: fade, WebkitMaskImage: fade }}
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute h-56 w-56 rounded-full bg-yellow-300/60 blur-2xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="h-28 w-28 rounded-full bg-yellow-200"
        style={{ boxShadow: "0 0 50px 15px rgba(253,224,71,0.6)" }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Moon() {
  return (
    <motion.div
      className="absolute right-10 top-12 h-24 w-24 rounded-full bg-slate-100"
      style={{ boxShadow: "0 0 60px 20px rgba(226,232,240,0.35)" }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function Stars({ count = 50 }) {
  return Array.from({ length: count }, (_, i) => (
    <motion.span
      key={i}
      className="absolute rounded-full bg-white"
      style={{
        left: `${rand(i, 1) * 100}%`,
        top: `${rand(i, 2) * 70}%`,
        width: 1 + rand(i, 3) * 2.5,
        height: 1 + rand(i, 3) * 2.5,
      }}
      animate={{ opacity: [0.15, 1, 0.15] }}
      transition={{
        duration: 2 + rand(i, 4) * 3,
        repeat: Infinity,
        delay: rand(i, 5) * 3,
      }}
    />
  ));
}

function Clouds({ count = 3, dark = false }) {
  return Array.from({ length: count }, (_, i) => (
    <motion.div
      key={i}
      className={`absolute rounded-full blur-2xl ${
        dark ? "bg-slate-300/25" : "bg-white/50"
      }`}
      style={{
        top: `${6 + i * 17}%`,
        width: 240 + i * 70,
        height: 70 + i * 18,
      }}
      initial={{ x: "-40vw" }}
      animate={{ x: "110vw" }}
      transition={{
        duration: 45 + i * 15,
        repeat: Infinity,
        ease: "linear",
        delay: -i * 14,
      }}
    />
  ));
}

function Rain({ count = 60 }) {
  return Array.from({ length: count }, (_, i) => (
    <motion.span
      key={i}
      className="absolute top-0 h-12 w-0.5 rounded-full bg-white/50"
      style={{ left: `${rand(i, 1) * 100}%` }}
      initial={{ y: "-10vh", opacity: 0 }}
      animate={{ y: "110vh", opacity: [0, 1, 1, 0] }}
      transition={{
        duration: 0.7 + rand(i, 2) * 0.6,
        repeat: Infinity,
        ease: "linear",
        delay: rand(i, 3) * 2,
      }}
    />
  ));
}

function Snow({ count = 50 }) {
  return Array.from({ length: count }, (_, i) => {
    const size = 4 + rand(i, 2) * 7;
    return (
      <motion.span
        key={i}
        className="absolute top-0 rounded-full bg-white"
        style={{ left: `${rand(i, 1) * 100}%`, width: size, height: size }}
        initial={{ y: "-5vh" }}
        animate={{ y: "105vh", x: [0, 25, -25, 0] }}
        transition={{
          duration: 7 + rand(i, 3) * 7,
          repeat: Infinity,
          ease: "linear",
          delay: rand(i, 4) * 7,
        }}
      />
    );
  });
}

function Lightning() {
  return (
    <motion.div
      className="absolute inset-0 bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0, 0.8, 0, 0.5, 0, 0] }}
      transition={{
        duration: 7,
        repeat: Infinity,
        times: [0, 0.6, 0.62, 0.65, 0.67, 0.7, 1],
      }}
    />
  );
}

function Mist() {
  return [0, 1, 2].map((i) => (
    <motion.div
      key={i}
      className="absolute left-0 h-28 w-[200%] rounded-full bg-white/40 blur-3xl"
      style={{ top: `${15 + i * 28}%` }}
      animate={{ x: i % 2 ? ["-25%", "0%"] : ["0%", "-25%"] }}
      transition={{
        duration: 18 + i * 6,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    />
  ));
}

function Scene({ scene }) {
  switch (scene) {
    case "clear-day":
      return (
        <>
          <Sun />
          <Clouds count={2} />
        </>
      );
    case "clear-night":
      return (
        <>
          <Stars />
          <Moon />
        </>
      );
    case "clouds-night":
      return (
        <>
          <Stars count={25} />
          <Clouds count={3} dark />
        </>
      );
    case "rain":
      return (
        <>
          <Clouds count={3} dark />
          <Rain />
        </>
      );
    case "storm":
      return (
        <>
          <Clouds count={3} dark />
          <Rain count={90} />
          <Lightning />
        </>
      );
    case "snow":
      return (
        <>
          <Clouds count={2} />
          <Snow />
        </>
      );
    case "mist":
      return <Mist />;
    default:
      return <Clouds count={4} />;
  }
}

function WeatherBackground({ theme }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-800">
      <AnimatePresence>
        <motion.div
          key={theme.scene}
          className={`absolute inset-0 ${theme.bg}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          // Hold the old scene while the new one fades in on top
          exit={{ opacity: 1, transition: { duration: 1 } }}
          transition={{ duration: 1 }}
        >
          <Scene scene={theme.scene} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default WeatherBackground;