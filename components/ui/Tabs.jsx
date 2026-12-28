"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/** Pill tabs with a sliding indicator. `tabs` is [{ id, label }]. */
export default function Tabs({ tabs, value, onChange, light = false, className }) {
  const listRef = useRef(null);
  const indicatorRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    const place = () => {
      const current = list.querySelector('[aria-pressed="true"]');
      indicator.style.width = `${current.offsetWidth}px`;
      indicator.style.translate = `${current.offsetLeft}px 0`;
    };
    place();
    // Labels change width when the Tamil font loads or the breakpoint changes
    const observer = new ResizeObserver(place);
    for (const button of list.querySelectorAll("button")) observer.observe(button);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={listRef}
      className={cn(
        "relative flex w-full max-w-full gap-0.5 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none] sm:w-max sm:gap-1.5",
        light ? "bg-white/7" : "bg-sand",
        className,
      )}
    >
      <span
        ref={indicatorRef}
        className="absolute inset-y-1.5 left-0 rounded-full bg-mint transition-[translate,width] duration-450 ease-out"
      />
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={tab.id === value}
          onClick={() => onChange(tab.id)}
          className={cn(
            "relative z-1 shrink-0 rounded-full p-2.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 sm:px-5 sm:text-[15px]",
            light && tab.id !== value ? "text-white/75" : "text-navy-900",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
