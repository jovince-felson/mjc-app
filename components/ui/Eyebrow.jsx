import { cn } from "@/lib/cn";

export default function Eyebrow({ light = false, center = false, children }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5 text-[13px] font-bold tracking-[.16em] uppercase",
        "before:h-0.5 before:w-7 before:shrink-0 before:bg-current before:content-['']",
        light ? "text-mint" : "text-fire",
        center && "justify-center",
      )}
    >
      {children}
    </span>
  );
}
