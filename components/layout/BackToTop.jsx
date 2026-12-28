"use client";

import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { useScrolledPast } from "@/lib/hooks";

export default function BackToTop() {
  const show = useScrolledPast(700);
  return (
    <button
      type="button"
      aria-label="Back to top"
      inert={!show}
      onClick={() => window.scrollTo({ top: 0 })}
      className={cn(
        "fixed right-7 bottom-7 z-60 grid size-[52px] place-items-center rounded-full bg-fire text-white shadow-[0_12px_24px_rgba(184,35,43,.4)] transition-transform duration-400 ease-out",
        show ? "scale-100" : "scale-0",
      )}
    >
      <Icon name="up" className="size-[22px]" />
    </button>
  );
}
