import { useState, useEffect } from "react";

export function useCountUp(enabled: boolean, duration = 500) {
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!enabled || reduceMotion) return;
    const start = performance.now();
    let frame = requestAnimationFrame(step);
    function step(time: number) {
      const fraction = Math.min(1, Math.max(0, (time - start) / duration));
      setProgress(1 - (1 - fraction) ** 3);
      if (fraction < 1) frame = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(frame);
  }, [duration, enabled, reduceMotion]);
  return reduceMotion ? 1 : progress;
}
