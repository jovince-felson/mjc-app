"use client";

import Image from "next/image";
import { useState } from "react";
import { useT } from "@/components/LangProvider";
import MeetingRow from "@/components/cards/MeetingRow";
import MaskReveal from "@/components/ui/MaskReveal";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Stagger from "@/components/ui/Stagger";
import Tabs from "@/components/ui/Tabs";

/** Tabs with the admin's categories. groups: [{ id, title, photo, times }] */
export default function WeeklyMeetings({ groups }) {
  const t = useT();
  const [tab, setTab] = useState(groups[0]?.id);
  const group = groups.find((g) => g.id === tab) ?? groups[0];
  if (!group) return null;
  const onPhoto = group.times.find((x) => x.feature) ?? group.times[0];
  return (
    <Section tone="navy" className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div className="min-w-0">
        <SectionHeading
          light
          eyebrow={t("வாரக் கூட்டங்கள் · Weekly", "Weekly meetings")}
          title={t("வாரம் முழுவதும் ஜெபமும் வசனமும்", "Prayer and the Word all week long")}
          subtitle="Gather with us through the week"
        />
        <Reveal className="mt-[34px] mb-7">
          <Tabs light tabs={groups.map((g) => ({ id: g.id, label: g.title }))} value={group.id} onChange={setTab} />
        </Reveal>
        <Stagger key={group.id} className="flex flex-col gap-3.5">
          {group.times.map((x, i) => (
            <MeetingRow key={i} day={x.day} dayNote={x.dayNote} title={x.title} subtitle={x.subtitle} time={x.t} muted={x.kind === "daily"} />
          ))}
        </Stagger>
      </div>
      <MaskReveal className="relative h-[340px] sm:h-[420px] lg:h-full lg:min-h-[560px]">
        <Image src={group.photo || "/images/worship.jpg"} alt="" fill sizes="(max-width: 1100px) 100vw, 900px" className="object-cover" />
        <div className="absolute inset-x-3.5 bottom-3.5 rounded-[20px] bg-navy-900/72 px-[18px] py-4 backdrop-blur-[10px] sm:inset-x-6 sm:bottom-6 sm:px-6 sm:py-[22px]">
          <b className="block text-[20px]">{onPhoto.title}</b>
          <span className="text-[15px] opacity-75">{onPhoto.when} · {onPhoto.t}</span>
        </div>
      </MaskReveal>
    </Section>
  );
}
