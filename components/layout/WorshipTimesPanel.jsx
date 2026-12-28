"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang, usePagePath } from "@/components/LangProvider";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { useNow } from "@/lib/hooks";
import { translator } from "@/lib/i18n";
import { formatService, nextService, toChurchTime } from "@/lib/schedule";

/** Tab fixed to the right edge of every page; opens a side panel with all service times. */
export default function WorshipTimesPanel({ schedule }) {
  const path = usePagePath();
  const lang = useLang();
  const t = translator(lang);
  const heading = t("ஆராதனை நேரங்கள்", "Worship times");
  const [open, setOpen] = useState(false);
  const tabRef = useRef(null);
  const closeRef = useRef(null);
  const now = useNow(60_000);
  const next = now && nextService(schedule, toChurchTime(now));

  const close = useCallback(() => {
    setOpen(false);
    tabRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current.focus();
    const onKeyDown = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  if (path === "/worship") return null; // that page already is the full schedule

  return (
    <>
      <button
        // Physical paddings (pt/pr/pb/pl): px/py swap axes in vertical writing mode
        ref={tabRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={cn(
          "fixed top-1/2 right-0 z-70 flex -translate-y-1/2 items-center gap-2 rounded-l-[14px] bg-fire pt-3.5 pr-2 pb-3.5 pl-2 text-[12.5px] font-bold text-white shadow-[-6px_10px_24px_rgba(5,47,58,.25)] transition-all duration-300 ease-out [writing-mode:vertical-rl] hover:bg-navy-950 hover:pr-4 focus-visible:bg-navy-950 sm:gap-2.5 sm:pt-[18px] sm:pr-[11px] sm:pb-[18px] sm:pl-[11px] sm:text-[14px] sm:hover:pr-4",
          open && "pointer-events-none opacity-0",
        )}
      >
        <Icon name="clock" className="size-4 rotate-90 sm:size-[18px]" />
        {heading}
      </button>

      <div
        onClick={close}
        className={cn(
          "fixed inset-0 z-180 bg-navy-950/45 transition-all duration-350",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        inert={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-190 flex w-[min(400px,92vw)] flex-col gap-1.5 overflow-y-auto bg-white px-[26px] pt-[26px] pb-[30px] transition-transform duration-450 ease-out *:shrink-0",
          open ? "translate-x-0 shadow-[-20px_0_50px_rgba(3,31,39,.25)]" : "translate-x-full",
        )}
      >
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-[22px] font-bold text-navy-900">{heading}</h3>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            onClick={close}
            className="grid size-10 place-items-center rounded-full border border-line text-navy-900"
          >
            <Icon name="close" />
          </button>
        </div>
        {next && (
          <div className="mb-2 flex flex-col gap-1 rounded-2xl bg-navy-900 px-[18px] py-4 text-white">
            <span className="text-[11.5px] font-bold tracking-[.12em] text-mint">{t("அடுத்த ஆராதனை · NEXT", "NEXT SERVICE")}</span>
            <b className="text-[18px]">{next.name}</b>
            <span className="text-[14px] opacity-80">{formatService(next, lang)}</span>
          </div>
        )}
        {schedule.groups.map((group) => (
          <div key={group.id}>
            <h4 className="mt-3.5 mb-1 text-[15px] font-bold text-fire">{group.title}</h4>
            <ul className="overflow-hidden rounded-[14px] border border-line">
              {group.times.map((x, i) => (
                <li
                  key={i}
                  className="flex flex-col justify-between gap-0.5 border-b border-line px-3.5 py-[11px] text-[14.5px] font-semibold last:border-b-0 sm:flex-row sm:gap-3"
                >
                  <span>
                    {/* Sunday and daily times say the day in the category name already */}
                    {x.kind === "sunday" || x.kind === "daily" ? x.title : `${x.when} · ${x.title}`}
                  </span>
                  <span className="text-navy-600 sm:text-right sm:whitespace-nowrap">{x.t}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Button href="/worship" icon="arrow" className="mt-5 self-start" onClick={() => setOpen(false)}>
          {t("எல்லா நேரங்களும்", "See all times")}
        </Button>
      </aside>
    </>
  );
}
