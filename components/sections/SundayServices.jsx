import ServiceCard from "@/components/cards/ServiceCard";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { capitalize, countWord, translator } from "@/lib/i18n";

export default async function SundayServices({ lang }) {
  const t = translator(lang);
  const { sunday, sundayNotes, daily } = (await getContent(lang)).schedule;
  if (!sunday.length && !daily.length) return null;
  return (
    <Section tone="sand">
      <SectionHeader
        eyebrow={t("ஞாயிறு ஆராதனை · Sunday worship", "Sunday worship")}
        title={t("ஆராதனை நேரங்கள்", "Worship times")}
        subtitle={sunday.length > 0 && `${capitalize(countWord(sunday.length, "en"))} ${sunday.length === 1 ? "service" : "services"} every Sunday`}
      >
        {sundayNotes.length > 0 && (
          <Reveal variant="right" className="flex flex-col gap-1.5 text-[15px] font-semibold text-navy-900">
            {sundayNotes.map((note, i) => (
              <span key={i} className="flex items-center gap-2.5">
                <span className="size-2.5 shrink-0 animate-dot-pulse rounded-full bg-fire" />
                {t(`${note.title}: ${note.t} நடைபெறும்`, `${note.title}: ${note.t}`)}
              </span>
            ))}
          </Reveal>
        )}
      </SectionHeader>
      <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {sunday.map((s, i) => (
          <ServiceCard key={i} icon={s.icon} number={String(i + 1).padStart(2, "0")} eyebrow={t(s.subtitle, "Sunday")} title={s.title} note={s.t} noteIcon="clock" />
        ))}
      </Stagger>
      {daily.length > 0 && (
        <Reveal className="mt-7 flex flex-wrap items-center justify-between gap-5 rounded-[20px] bg-navy-900 p-5 text-white sm:px-8 sm:py-[22px]">
          <span className="text-[13px] font-bold tracking-[.14em] text-mint">{t("தினக் கூடுகை · DAILY", "DAILY")}</span>
          {daily.map((d, i) => (
            <div key={i} className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <b className="text-[17px]">{d.title}</b>
              <span className="text-[15px] font-semibold text-mint">{d.t}</span>
            </div>
          ))}
        </Reveal>
      )}
    </Section>
  );
}
