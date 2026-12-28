import { cn } from "@/lib/cn";
import Reveal from "./Reveal";

/**
 * Wipes its content in from the top. The clip sits on an inner layer because browsers
 * report a fully clipped element as "not visible", so it would never be revealed.
 * className sets position and size, e.g. "relative h-[340px]".
 */
export default function MaskReveal({ className, children }) {
  return (
    <Reveal variant="none" className={cn("min-w-0", className)}>
      <div className="absolute inset-0 overflow-hidden transition-[clip-path] duration-1300 ease-in-out [clip-path:inset(0_0_100%_0_round_28px)] group-data-in/reveal:[clip-path:inset(0_0_0_0_round_28px)] motion-reduce:[clip-path:inset(0_0_0_0_round_28px)]">
        {children}
      </div>
    </Reveal>
  );
}
