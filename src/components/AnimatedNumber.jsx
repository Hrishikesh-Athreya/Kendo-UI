import { useState, useEffect, useRef } from "react";

// Smoothly animates between number values
export default function AnimatedNumber({ value, duration = 400, className, style }) {
  const [display, setDisplay] = useState(value);
  const animRef = useRef(null);
  const prevValue = useRef(value);

  useEffect(() => {
    const from = prevValue.current;
    const to = typeof value === "number" ? value : parseFloat(value);
    prevValue.current = to;

    if (isNaN(from) || isNaN(to) || from === to) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    const diff = to - from;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + diff * eased));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(tick);
      }
    };

    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [value, duration]);

  return <span className={className} style={style}>{display}</span>;
}
