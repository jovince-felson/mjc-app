import TestimonyCard from "@/components/cards/TestimonyCard";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

export default async function Testimonies({ lang }) {
  const t = translator(lang);
  const { testimonies } = await getContent(lang);
  if (testimonies.length === 0) return null;
  // Repeat short lists so one half of the track is always wider than the screen
  const cards = Array.from({ length: Math.max(8, testimonies.length) }, (_, i) => testimonies[i % testimonies.length]);

  return (
    <Section tone="navy" bleed>
      <Container>
        <SectionHeading
          light
          center
          eyebrow={t("சாட்சிகள் · Testimonies", "Testimonies")}
          title={t("தேவன் இன்றும் அற்புதம் செய்கிறார்", "God still does miracles today")}
          subtitle="Stories shared by our church family"
          className="mb-[50px]"
        />
      </Container>
      <div className="group overflow-hidden mask-[linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {/* Two identical halves; the track moves by one half and loops without a jump */}
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[false, true].map((copy) => (
            <div key={String(copy)} aria-hidden={copy} className="flex gap-6 pr-6">
              {cards.map((t, i) => (
                <TestimonyCard key={i} {...t} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
