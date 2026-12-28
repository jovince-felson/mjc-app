import PrayerRequest from "@/components/sections/PrayerRequest";
import PageHero from "@/components/ui/PageHero";
import { translator } from "@/lib/i18n";

export default function PrayerPage({ lang }) {
  const t = translator(lang);
  return (
    <>
      <PageHero lang={lang} image="/images/hero.jpg" title={t("ஜெப விண்ணப்பம்", "Prayer request")} subtitle={t("Send us your prayer request", "Tell us what we can pray for")} />
      <PrayerRequest lang={lang} />
    </>
  );
}
