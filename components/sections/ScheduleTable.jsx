import Image from "next/image";
import { cn } from "@/lib/cn";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";

/**
 * Titled table of meetings. rows: [{ when, title, subtitle, time }].
 * `calendar` adds the "add to calendar" button column. `children` replaces the table when there are no rows.
 */
export default function ScheduleTable({ id, title, subtitle, image, rows, calendar = false, className, children }) {
  return (
    // The id is outside Reveal: its slide-in offset would shift the scroll target
    <div id={id} className={cn("scroll-mt-[110px]", className)}>
      <Reveal>
        <h3 className="mb-[22px] flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[24px] font-bold text-navy-900 sm:text-[30px]">
          {title} {subtitle && <em className="text-[18px] font-medium text-clay not-italic">{subtitle}</em>}
        </h3>
        {image && (
          <div className="relative mb-5 aspect-[2/1] overflow-hidden rounded-3xl">
            <Image src={image} alt="" fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover" />
          </div>
        )}
        {rows.length === 0 ? (
          children
        ) : (
          <div className="overflow-hidden rounded-3xl border border-line bg-white">
            {rows.map((row, i) => (
              <div
                key={i}
                className={cn(
                  "group grid items-center gap-1.5 border-b border-line px-7 py-[22px] transition-colors duration-300 last:border-b-0 hover:bg-paper sm:gap-5",
                  calendar
                    ? "sm:grid-cols-[130px_minmax(0,1fr)_auto_54px] lg:grid-cols-[130px_1fr_220px_54px] xl:grid-cols-[200px_1fr_260px_54px]"
                    : "sm:grid-cols-[170px_minmax(0,1fr)_220px]",
                )}
              >
                <span className="text-[14.5px] font-bold text-navy-950">{row.when}</span>
                <div>
                  <b className="text-[19px] text-navy-900">{row.title}</b>
                  {row.subtitle && <span className="block text-[13.5px] text-muted">{row.subtitle}</span>}
                </div>
                <span className="font-semibold text-navy-600">{row.time}</span>
                {calendar && (
                  // TODO: the prototype has no action for this button yet
                  <button
                    type="button"
                    aria-label="Add to calendar"
                    className="hidden size-[42px] place-items-center rounded-xl border border-line text-navy-900 transition-colors duration-300 group-hover:border-fire group-hover:bg-fire group-hover:text-white sm:grid"
                  >
                    <Icon name="calendarPlus" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </div>
  );
}
