import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";
import PrayerForm from "./PrayerForm";

export default async function PrayerRequest({ lang, tone }) {
  const t = translator(lang);
  const { church } = await getContent(lang);
  const points = [
    { icon: "lock", text: t("உங்கள் விண்ணப்பம் ரகசியமாக வைக்கப்படும்", "Your request is kept confidential") },
    { icon: "flame", text: t("அப்போஸ்தல ஜெப நேரத்தில் தினமும் ஜெபிக்கப்படும்", "We pray for it every day at the apostolic prayer hour") },
    { icon: "phone", text: `${t("அவசர ஜெபத்துக்கு", "For urgent prayer")}: ${church.officePhone}` },
  ];

  return (
    <Section tone={tone} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-11 xl:grid-cols-[1fr_1.1fr] xl:gap-[70px]">
      <div className="min-w-0">
        <SectionHeading
          eyebrow={t("ஜெப விண்ணப்பம் · Prayer request", "Prayer request")}
          title={t("உங்களுக்காக ஜெபிக்க நாங்கள் ஆயத்தமாக இருக்கிறோம்", "We are ready to pray for you")}
          subtitle="Our intercessors will pray for you"
        />
        <Stagger className="mt-[30px] flex flex-col gap-4">
          {points.map((point) => (
            <div key={point.icon} className="flex items-center gap-3.5 font-semibold text-navy-900">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white">
                <Icon name={point.icon} className="size-5 text-fire" />
              </span>
              {point.text}
            </div>
          ))}
        </Stagger>
      </div>
      <PrayerForm phone={church.officePhone} />
    </Section>
  );
}
