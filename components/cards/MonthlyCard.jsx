import { cn } from "@/lib/cn";
import Icon from "@/components/ui/Icon";

export default function MonthlyCard({ number, when, title, time, feature = false }) {
  return (
    <article
      className={cn(
        "group relative h-full overflow-hidden rounded-3xl px-7 py-[30px] transition-all duration-500 ease-out hover:-translate-y-2 hover:rotate-[-.4deg] hover:shadow-[0_28px_44px_-14px_rgba(5,47,58,.25)]",
        feature ? "bg-linear-[140deg] from-navy-950 to-fire text-white" : "border border-line bg-white",
      )}
    >
      <div className="relative z-1">
        <span
          className={cn(
            "inline-flex items-center gap-2 text-[13px] font-bold tracking-[.06em] whitespace-nowrap",
            feature ? "text-white" : "text-navy-950",
          )}
        >
          <Icon name="calendar" className="size-[15px] shrink-0" />
          {when}
        </span>
        <h4 className={cn("mt-[18px] mb-2 text-[22px] leading-[1.45] font-bold", feature ? "text-white" : "text-navy-900")}>{title}</h4>
        <div className={cn("flex items-center gap-2 font-semibold", feature ? "text-mint" : "text-navy-600")}>
          <Icon name="clock" className="size-[17px] shrink-0" />
          {time}
        </div>
      </div>
      <span
        aria-hidden="true"
        className={cn(
          "absolute -right-2.5 -bottom-[26px] text-[120px] font-semibold transition-all duration-700 ease-out group-hover:-translate-y-2.5 group-hover:scale-105",
          feature ? "text-white/10" : "text-sand group-hover:text-[#f6d3d3]",
        )}
      >
        {number}
      </span>
    </article>
  );
}
