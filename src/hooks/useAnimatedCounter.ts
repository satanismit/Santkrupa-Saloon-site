import { useEffect, useState } from 'react';

export function useAnimatedCounter(target: number, durationMs = 700): number {
  const [display, setDisplay] = useState<number>(target);

  useEffect(() => {
    let rafId = 0;
    const startValue = display;
    const delta = target - startValue;
    if (delta === 0) return;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startValue + delta * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, durationMs]);

  return display;
}
