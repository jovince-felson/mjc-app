import { Fragment } from "react";
import { cn } from "@/lib/cn";

/** Heading text whose words rise in one by one. `lines` is an array of strings. */
export default function SplitWords({ lines, active = true }) {
  return lines.map((line, l) => (
    <Fragment key={l}>
      {l > 0 && <br />}
      {line.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="-mb-[.2em] inline-block overflow-hidden pb-[.2em] align-top">
            <span
              className={cn("inline-block", active ? "animate-rise" : "translate-y-[130%]")}
              style={{ animationDelay: `${(0.25 + i * 0.09).toFixed(2)}s` }}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </Fragment>
  ));
}
