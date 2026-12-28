import { cn } from "@/lib/cn";
import Container from "./Container";

const TONES = {
  plain: "",
  sand: "bg-sand",
  navy: "bg-navy-900 text-white",
};

/** Page section with standard spacing. `bleed` skips the container for full-width content. */
export default function Section({ tone = "plain", bleed = false, className, children }) {
  return (
    <section className={cn("relative py-18 sm:py-[110px]", TONES[tone])}>
      {bleed ? children : <Container className={className}>{children}</Container>}
    </section>
  );
}
