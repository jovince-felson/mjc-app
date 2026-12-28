import FeaturedVideo from "@/components/cards/FeaturedVideo";
import VideoRow from "@/components/cards/VideoRow";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

export default async function SermonsPreview({ lang }) {
  const t = translator(lang);
  const { live, homeSermons } = await getContent(lang);
  return (
    <Section tone="sand">
      <SectionHeader
        eyebrow={t("செய்திகள் · Sermons & live", "Sermons & live")}
        title={t("ஆராதனைகளை நேரலையில் காணுங்கள்", "Watch our services live")}
        subtitle="From our YouTube channel"
      >
        <Reveal variant="right">
          <Button href="/sermons" variant="dark" icon="arrow">
            {t("எல்லா செய்திகளும்", "All sermons")}
          </Button>
        </Reveal>
      </SectionHeader>
      <div className="grid gap-7 lg:grid-cols-[1.5fr_1fr]">
        <Reveal variant="zoom" className="min-w-0">
          <FeaturedVideo
            key={live.videoId}
            href="/sermons"
            videoId={live.videoId}
            image={live.image}
            tag={live.now && "LIVE"}
            title={live.title}
            text={live.text}
          />
        </Reveal>
        <Stagger className="flex min-w-0 flex-col gap-4">
          {homeSermons.map((sermon, i) => (
            <VideoRow key={i} href={sermon.href === "#" ? "/sermons" : sermon.href} image={sermon.image} label={sermon.label} title={sermon.title} text={sermon.note} />
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
