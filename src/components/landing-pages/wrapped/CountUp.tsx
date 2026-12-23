import { useEffect, useRef, type FC } from "react";
import { animate, useReducedMotion } from "motion/react";

/** Counts up to a figure such as "9,000+", keeping its suffix. */
export const CountUp: FC<{ value: string; delay?: number }> = ({ value, delay = 0 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion) return;
    const target = Number(value.replace(/\D/g, ""));
    const suffix = value.replace(/[\d,]/g, "");
    const controls = animate(0, target, {
      duration: 1.2,
      delay,
      ease: "easeOut",
      onUpdate: (n) => {
        node.textContent = `${Math.round(n).toLocaleString("en")}${suffix}`;
      },
    });
    return () => {
      controls.stop();
      node.textContent = value;
    };
  }, [value, delay, reduceMotion]);

  return <span ref={ref}>{value}</span>;
};
