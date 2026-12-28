import MonthlyCard from "@/components/cards/MonthlyCard";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

export default async function MonthlyMeetings({ lang }) {
  const t = translator(lang);
  const { monthly } = (await getContent(lang)).schedule;
  if (!monthly.length) return null;
  return (
    <Section>
      <SectionHeader
        eyebrow={t("மாதக் கூட்டங்கள் · Monthly", "Monthly meetings")}
        title={t("ஒவ்வொரு மாதமும் சிறப்புக் கூடுகைகள்", "Special gatherings every month")}
        subtitle={t("Special gatherings every month", "")}
      >
        <Reveal variant="right">
          <Button href="/events" variant="dark" icon="arrow">
            {t("நிகழ்வு காலண்டர்", "Event calendar")}
          </Button>
        </Reveal>
      </SectionHeader>
      <Stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {monthly.map((m, i) => (
          <MonthlyCard key={i} number={String(i + 1).padStart(2, "0")} when={m.when} title={m.title} time={m.t} feature={m.feature} />
        ))}
      </Stagger>
    </Section>
  );
}
