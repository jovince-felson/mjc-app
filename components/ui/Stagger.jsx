import { Children } from "react";
import Reveal from "./Reveal";

/** Reveals each child one after another. className is the grid / flex layout. */
export default function Stagger({ className, children }) {
  return (
    <div className={className}>
      {Children.map(children, (child, i) => (
        <Reveal delay={i * 0.09} className="min-w-0">
          {child}
        </Reveal>
      ))}
    </div>
  );
}
