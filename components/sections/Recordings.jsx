"use client";

import { useState } from "react";
import { useT } from "@/components/LangProvider";
import RecordingCard from "@/components/cards/RecordingCard";
import SectionHeader from "@/components/ui/SectionHeader";
import Tabs from "@/components/ui/Tabs";
import CardGrid from "./CardGrid";

export default function Recordings({ recordings }) {
  const t = useT();
  const [filter, setFilter] = useState("all");
  const tabs = [
    { id: "all", label: t("அனைத்தும்", "All") },
    { id: "sunday", label: t("ஞாயிறு", "Sunday") },
    { id: "prayer", label: t("ஜெபக் கூடுகை", "Prayer meetings") },
    { id: "bible", label: t("வேத ஆராய்ச்சி", "Bible study") },
  ].filter((tab) => tab.id === "all" || recordings.some((r) => r.category === tab.id));
  const visible = recordings.filter((r) => filter === "all" || r.category === filter);
  return (
    <>
      <SectionHeader eyebrow={t("பதிவுகள் · Recordings", "Recordings")} title={t("சமீபத்திய செய்திகள்", "Latest sermons")} className="mt-20 mb-[30px]">
        <Tabs tabs={tabs} value={filter} onChange={setFilter} />
      </SectionHeader>
      <CardGrid filter={filter}>
        {visible.map((recording, i) => (
          // Titles repeat ("Sunday 1st Service"), and videos without a link share "#"
          <RecordingCard key={recording.href === "#" ? i : recording.href} href={recording.href} image={recording.image} title={recording.title} note={recording.note} />
        ))}
      </CardGrid>
    </>
  );
}
