"use client";

import { useState } from "react";
import { useT } from "@/components/LangProvider";
import EventCard from "@/components/cards/EventCard";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Tabs from "@/components/ui/Tabs";
import { useNow } from "@/lib/hooks";
import { toChurchTime, upcomingEvents } from "@/lib/schedule";
import CardGrid from "./CardGrid";

const IMAGES = ["/images/hero.jpg", "/images/worship.jpg"];
const LIMIT = 9;

export default function EventsCalendar({ schedule }) {
  const t = useT();
  const tabs = [
    { id: "all", label: t("அனைத்தும்", "All") },
    { id: "prayer", label: t("ஜெபம்", "Prayer") },
    { id: "worship", label: t("ஆராதனை", "Worship") },
  ];
  const [filter, setFilter] = useState("all");
  const now = useNow(60_000);
  const events = now
    ? upcomingEvents(schedule, toChurchTime(now))
        .filter((e) => filter === "all" || e.tab === filter)
        .slice(0, LIMIT)
    : [];

  return (
    <Section>
      <SectionHeader
        eyebrow={t("காலண்டர் · Calendar", "Calendar")}
        title={t("அடுத்த இரண்டு மாதங்கள்", "The next two months")}
        subtitle="Dates update automatically every month"
      >
        <Reveal variant="right" className="max-w-full">
          <Tabs tabs={tabs} value={filter} onChange={setFilter} />
        </Reveal>
      </SectionHeader>
      {/* Dates are filled in by the browser; the height keeps the footer from jumping */}
      <div className={now ? undefined : "min-h-[1000px]"}>
        <CardGrid filter={filter}>
          {events.map((event, i) => (
            <EventCard key={`${event.title}-${event.date.getTime()}`} event={event} image={event.image || IMAGES[i % IMAGES.length]} />
          ))}
        </CardGrid>
      </div>
    </Section>
  );
}
