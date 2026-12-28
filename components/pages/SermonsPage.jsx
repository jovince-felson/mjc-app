import FeaturedVideo from "@/components/cards/FeaturedVideo";
import VideoRow from "@/components/cards/VideoRow";
import Recordings from "@/components/sections/Recordings";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

export default async function SermonsPage({ lang }) {
  const t = translator(lang);
  const { church, live, streams, recordings } = await getContent(lang);
  return (
    <>
      <PageHero
        lang={lang}
        image="/images/worship.jpg"
        title={t("செய்திகள் & நேரலை", "Sermons & live stream")}
        subtitle={t(`Sermons and live stream · ${church.en}`, church.name)}
        crumbs={[t("செய்திகள்", "Sermons")]}
      />
      <Section>
        <div className="grid gap-7 lg:grid-cols-[1.5fr_1fr]">
          <Reveal variant="zoom" className="min-w-0">
            <FeaturedVideo
              key={live.videoId}
              href={live.href}
              videoId={live.videoId}
              image={live.image}
              tag={live.now && "LIVE NOW"}
              title={live.title}
              text={live.text}
            />
          </Reveal>
          <Stagger className="flex min-w-0 flex-col gap-4">
            {streams.map((stream) => (
              <VideoRow key={stream.title} {...stream} />
            ))}
            <Button href={church.social.youtube} icon="arrow" className="w-full justify-center">
              {t("YouTube-ல் Subscribe செய்யுங்கள்", "Subscribe on YouTube")}
            </Button>
          </Stagger>
        </div>
        <Recordings recordings={recordings} />
      </Section>
    </>
  );
}
