"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/** Current time in ms, rounded down to `step`. null on the server, so prerendered HTML has no stale time. */
export function useNow(step = 1000) {
  const subscribe = useCallback(
    (notify) => {
      const id = setInterval(notify, step);
      return () => clearInterval(id);
    },
    [step],
  );
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / step) * step,
    () => null,
  );
}

const subscribeScroll = (notify) => {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
};

/** True once the page is scrolled past `offset` px. */
export function useScrolledPast(offset) {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > offset,
    () => false,
  );
}

/** [ref, seen]: `seen` turns true the first time the element enters the viewport, and stays true. */
export function useInView({ threshold = 0.15, rootMargin = "0px 0px -60px 0px" } = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold, rootMargin },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);
  return [ref, seen];
}
