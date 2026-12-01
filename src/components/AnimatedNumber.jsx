import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    const controls = animate(from.current, value, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (v) => {
        from.current = v;
        setDisplay(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [value]);

  return <>{display}</>;
}

export default AnimatedNumber;