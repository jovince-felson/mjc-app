import Reveal from "@/components/ui/Reveal";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

const WIDTH = 600;
const HEIGHT = 440;
const HQ = [300, 220];

function MapNode({ position: [x, y], main = false, children }) {
  return (
    <div
      className="absolute flex -translate-1/2 flex-col items-center gap-2 text-white"
      style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
    >
      <span
        className={
          main
            ? "size-[22px] animate-node-pulse rounded-full bg-fire shadow-[0_0_0_10px_rgba(184,35,43,.2)]"
            : "size-3.5 rounded-full bg-mint shadow-[0_0_0_6px_rgba(169,212,208,.18)]"
        }
      />
      <span className="text-[11px] font-semibold [text-shadow:0_1px_6px_rgba(5,47,58,.9)] sm:text-[13px]">{children}</span>
    </div>
  );
}

/** Illustrated map: lines draw from the main church to each branch. */
export default async function BranchMap({ lang }) {
  const { branches } = await getContent(lang);
  return (
    <Reveal
      variant="left"
      className="relative h-[340px] min-w-0 overflow-hidden rounded-[28px] bg-linear-[160deg] from-navy-800 to-navy-900 sm:h-[440px]"
    >
      <svg className="absolute inset-0 size-full" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
        {branches.map((b) => (
          <path
            key={b.slug}
            d={`M${HQ.join(" ")} L${b.node.join(" ")}`}
            className="fill-none stroke-mint stroke-[1.6] opacity-55 transition-[stroke-dashoffset] duration-2200 ease-in-out [stroke-dasharray:6_7] [stroke-dashoffset:300] group-data-in/reveal:[stroke-dashoffset:0]"
          />
        ))}
      </svg>
      <MapNode main position={HQ}>
        {translator(lang)("புதுக்கோட்டை", "Pudukkottai")}
      </MapNode>
      {branches.map((b) => (
        <MapNode key={b.slug} position={b.node}>
          {b.name}
        </MapNode>
      ))}
    </Reveal>
  );
}
