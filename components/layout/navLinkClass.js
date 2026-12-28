import { cn } from "@/lib/cn";

/** Desktop nav item on the light header. */
export const navLinkClass = (active) =>
  cn(
    "py-1.5 text-[13px] whitespace-nowrap transition-colors duration-250 hover:text-fire 2xl:text-[15px]",
    active ? "font-bold text-fire" : "font-medium text-navy-700",
  );
