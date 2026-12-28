import { cn } from "@/lib/cn";

/** Day tile + meeting name + time, for navy backgrounds. */
export default function MeetingRow({ day, dayNote, title, subtitle, time, muted = false }) {
  return (
    <div className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-x-3.5 gap-y-3 rounded-[20px] border border-white/8 bg-white/5 p-4 transition-all duration-400 ease-out hover:translate-x-2.5 hover:border-mint/40 hover:bg-white/10 sm:grid-cols-[76px_minmax(0,1fr)_auto] sm:gap-[22px] sm:px-[26px] sm:py-[22px]">
      <div className={cn("flex h-18 flex-col items-center justify-center rounded-2xl font-bold", muted ? "bg-navy-600" : "bg-fire")}>
        <small className="text-[11px] tracking-[.12em] uppercase opacity-85">{dayNote}</small>
        <b className="text-[12px] sm:text-[13.5px]">{day}</b>
      </div>
      <div>
        <h4 className="text-[19px] leading-[1.45] font-bold">{title}</h4>
        {subtitle && <p className="mt-0.5 text-[14.5px] text-white/65">{subtitle}</p>}
      </div>
      <div className="col-start-2 text-[15px] font-semibold text-mint sm:col-start-3 sm:text-right sm:whitespace-nowrap">{time}</div>
    </div>
  );
}
