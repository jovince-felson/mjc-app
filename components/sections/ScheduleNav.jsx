"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Side navigation that follows the schedule section in view. items: [{ id, label, count }] */
export default function ScheduleNav({ items }) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    // Active = the last section whose top has passed the upper third of the screen
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      const passed = items.filter((item) => document.getElementById(item.id).getBoundingClientRect().top <= line);
      setActive((passed.at(-1) ?? items[0]).id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <Reveal
      as="nav"
      variant="left"
      aria-label="Schedule"
      className="flex min-w-0 gap-0.5 overflow-auto rounded-[22px] border border-line bg-white p-2 sm:gap-1.5 sm:p-3.5 lg:sticky lg:top-[110px] lg:flex-col"
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={cn(
            "flex justify-between gap-2.5 rounded-[14px] px-[11px] py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-navy-900 hover:text-white sm:px-[18px] sm:py-3.5 sm:text-[16px]",
            active === item.id ? "bg-navy-900 text-white" : "text-muted",
          )}
        >
          {item.label} <small className="hidden text-mint sm:inline">{item.count}</small>
        </a>
      ))}
    </Reveal>
  );
}
