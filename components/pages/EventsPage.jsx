import EventsCalendar from "@/components/sections/EventsCalendar";
import PageHero from "@/components/ui/PageHero";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

export default async function EventsPage({ lang }) {
  const t = translator(lang);
  const { schedule } = await getContent(lang);
  return (
    <>
      <PageHero
        lang={lang}
        image="/images/hero.jpg"
        title={t("வரவிருக்கும் நிகழ்வுகள்", "Upcoming events")}
        subtitle={t("Upcoming gatherings, calculated from the monthly schedule", "Special gatherings in the coming weeks")}
        crumbs={[t("நிகழ்வுகள்", "Events")]}
      />
      <EventsCalendar schedule={schedule} />
    </>
  );
}
