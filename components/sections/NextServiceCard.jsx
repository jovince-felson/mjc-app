"use client";

import { useLang } from "@/components/LangProvider";
import { useNow } from "@/lib/hooks";
import { translator } from "@/lib/i18n";
import { formatService, nextService, toChurchTime } from "@/lib/schedule";

/** Glass card with a live countdown to the next service. */
export default function NextServiceCard({ schedule }) {
  const lang = useLang();
  const t = translator(lang);
  const ms = useNow();
  const now = ms && toChurchTime(ms);
  const next = now && nextService(schedule, now);
  const seconds = next ? Math.max(0, Math.floor((next.date - now) / 1000)) : 0;

  const cells = [
    [t("நாள்", "days"), Math.floor(seconds / 86400)],
    [t("மணி", "hrs"), Math.floor((seconds % 86400) / 3600)],
    [t("நிமி", "min"), Math.floor((seconds % 3600) / 60)],
    [t("வினா", "sec"), seconds % 60],
  ];

  return (
    <aside className="absolute inset-x-pad bottom-[70px] z-3 flex animate-fade-up flex-col gap-3 rounded-[22px] border border-white/22 bg-white/10 px-[18px] py-4 backdrop-blur-[18px] [animation-delay:1.3s] sm:bottom-[120px] sm:left-auto sm:px-[26px] sm:pt-[22px] sm:pb-6">
      <span className="text-[12px] font-bold tracking-[.12em] text-mint">{t("அடுத்த ஆராதனை · NEXT SERVICE", "NEXT SERVICE")}</span>
      <span className="text-[20px] font-bold">{next ? next.name : t("ஞாயிறு முதல் ஆராதனை", "Sunday first service")}</span>
      <span className="-mt-1.5 min-h-[1.3em] text-[14px] opacity-75">{next && formatService(next, lang)}</span>
      <div className="flex gap-2.5">
        {cells.map(([label, value]) => (
          <div key={label} className="flex-1 rounded-xl bg-navy-900/55 px-3 pt-2 pb-1.5 text-center sm:min-w-[60px] sm:flex-none">
            <b className="block text-[26px] font-semibold tabular-nums">{String(value).padStart(2, "0")}</b>
            <small className="text-[11.5px] opacity-70">{label}</small>
          </div>
        ))}
      </div>
    </aside>
  );
}
