import ScheduleNav from "@/components/sections/ScheduleNav";
import ScheduleTable from "@/components/sections/ScheduleTable";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

export default async function WorshipPage({ lang }) {
  const t = translator(lang);
  const { groups } = (await getContent(lang)).schedule;
  const navItems = groups.map(({ id, short, times }) => ({ id, label: short, count: String(times.filter((x) => x.s).length).padStart(2, "0") }));
  return (
    <>
      <PageHero
        lang={lang}
        image="/images/worship.jpg"
        title={t("ஆராதனை & கூடுகை நேரங்கள்", "Worship & meeting times")}
        subtitle={t("Worship & meeting schedule", "You are welcome at every service")}
        crumbs={[t("ஆராதனைகள்", "Worship")]}
      />
      <Section className="grid items-start gap-8 sm:gap-[50px] lg:grid-cols-[260px_minmax(0,1fr)]">
        {navItems.length > 0 && <ScheduleNav items={navItems} />}
        <div className="min-w-0">
          {groups.map((group) => (
            <ScheduleTable
              key={group.id}
              id={group.id}
              title={group.title}
              subtitle={group.subtitle}
              image={group.photo}
              rows={group.times.map((x) => ({ when: x.when, title: x.title, subtitle: x.subtitle, time: x.t }))}
              calendar
              className="mb-15"
            />
          ))}
        </div>
      </Section>
    </>
  );
}
