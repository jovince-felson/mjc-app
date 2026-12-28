"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/lib/hooks";

const DURATION = 1400;

export default function CountUp({ to }) {
  const [ref, seen] = useInView({ threshold: 0.6, rootMargin: "0px" });
  const frame = useRef(0);

  useEffect(() => {
    if (!seen) return;
    const el = ref.current;
    let start;
    const step = (time) => {
      start ??= time;
      const progress = Math.min((time - start) / DURATION, 1);
      el.textContent = Math.round(to * (1 - (1 - progress) ** 3));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [seen, to, ref]);

  return <span ref={ref}>0</span>;
}
