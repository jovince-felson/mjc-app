"use client";

import Stagger from "@/components/ui/Stagger";

/** Three-column card grid. Changing `filter` replays the reveal animation. */
export default function CardGrid({ filter, children }) {
  return (
    <Stagger key={filter} className="grid gap-[26px] sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </Stagger>
  );
}
