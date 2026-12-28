"use client";

import { useInView } from "@/lib/hooks";
import { cn } from "@/lib/cn";

const slide =
  "opacity-0 transition-[opacity,translate,scale] duration-900 ease-out data-in:translate-0 data-in:scale-100 data-in:opacity-100 motion-reduce:translate-0 motion-reduce:scale-100 motion-reduce:opacity-100";

const VARIANTS = {
  up: `${slide} translate-y-9`,
  left: `${slide} -translate-x-[50px]`,
  right: `${slide} translate-x-[50px]`,
  zoom: `${slide} scale-92`,
  none: "",
};

/**
 * Animates its content in on scroll. Sets `data-in` when visible, so children can
 * react with `group-data-in/reveal:*` (use variant "none" to animate only the children).
 */
export default function Reveal({ as: Tag = "div", variant = "up", delay = 0, className, children, ...props }) {
  const [ref, seen] = useInView();
  return (
    <Tag
      ref={ref}
      data-in={seen ? "" : undefined}
      className={cn("group/reveal", VARIANTS[variant], className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
