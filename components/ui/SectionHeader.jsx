import { cn } from "@/lib/cn";
import SectionHeading from "./SectionHeading";

/** Section heading on the left, with an action (button, tabs, note) on the right. */
export default function SectionHeader({ children, className = "mb-14", ...heading }) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <SectionHeading {...heading} className="max-w-[780px]" />
      {children}
    </div>
  );
}
