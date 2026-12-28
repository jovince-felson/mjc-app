import { cn } from "@/lib/cn";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

/** Eyebrow, title and optional subtitle. Use `light` on navy backgrounds. */
export default function SectionHeading({ eyebrow, title, subtitle, light = false, center = false, className }) {
  return (
    <Reveal className={cn(center && "text-center", className)}>
      <Eyebrow light={light} center={center}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={cn(
          "mt-3.5 text-[clamp(30px,3vw,42px)] leading-[1.38] font-bold",
          light ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-1.5 text-[20px] font-medium", light ? "text-mint" : "text-clay")}>{subtitle}</p>
      )}
    </Reveal>
  );
}
