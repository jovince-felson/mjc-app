import AboutIntro from "@/components/sections/AboutIntro";
import BranchesOverview from "@/components/sections/BranchesOverview";
import HeroSlider from "@/components/sections/HeroSlider";
import MinistryBand from "@/components/sections/MinistryBand";
import MonthlyMeetings from "@/components/sections/MonthlyMeetings";
import PrayerRequest from "@/components/sections/PrayerRequest";
import SermonsPreview from "@/components/sections/SermonsPreview";
import SundayServices from "@/components/sections/SundayServices";
import Testimonies from "@/components/sections/Testimonies";
import WeeklyMeetings from "@/components/sections/WeeklyMeetings";
import Button from "@/components/ui/Button";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

const hasWeekly = (group) => group.times.some((x) => x.kind === "weekly");

/** Categories for the tabs: weekday, daily and one-time meetings. Sunday and monthly ones have their own sections. */
const weekGroups = ({ groups }) =>
  groups
    .map((group) => ({ ...group, times: group.times.filter((x) => x.s && ["weekly", "daily", "once"].includes(x.kind)) }))
    .filter((group) => group.times.length > 0)
    .sort((a, b) => hasWeekly(b) - hasWeekly(a));

export default async function HomePage({ lang }) {
  const t = translator(lang);
  const { slides, schedule, branches } = await getContent(lang);
  return (
    <>
      {slides.length > 0 && <HeroSlider slides={slides} schedule={schedule} />}
      <AboutIntro
        image="/images/worship.jpg"
        imageAlt={t("ஆராதனை", "Worship")}
        highlight={{ title: t("7 நாட்களும்", "7 days a week"), text: t("தினமும் அதிகாலை 5.00 ஜெபம்", "Prayer every day at 5:00 AM") }}
        eyebrow={t("எங்களைப் பற்றி · About us", "About us")}
        title={t("ஜெபத்தினால் ஜெயம் பெறும் ஒரு சபைக் குடும்பம்", "A church family that finds victory through prayer")}
        subtitle={t("Prayer brings victory", "")}
        text={t(
          "புதுக்கோட்டை R.K. நகர், ஆலங்குடி ரோட்டில் அமைந்துள்ள அக்கினி ஜெப தரிசன ஊழியங்கள் (Fire Prayer Vision Ministries), ஜெபம், ஆராதனை, வேத வசனம் ஆகியவற்றில் குடும்பங்களை வளர்த்து வருகிறது. வாரம் முழுவதும் ஆராதனைகளும் ஜெபக் கூடுகைகளும் நடைபெறுகின்றன.",
          "Fire Prayer Vision Ministries, on Alangudi Road in R.K. Nagar, Pudukkottai, helps families grow in prayer, worship and the Word of God. Services and prayer meetings are held all through the week.",
        )}
        stats={[
          { value: schedule.sunday.length, label: t("ஞாயிறு ஆராதனைகள்", "Sunday services") },
          { value: schedule.weekly.length, label: t("வாரக் கூட்டங்கள்", "Weekly meetings") },
          { value: branches.length, label: t("கிளை சபைகள்", "Branch churches") },
        ]}
      >
        <Button href="/about" variant="dark" icon="arrow">
          {t("மேலும் அறிய", "Learn more")}
        </Button>
      </AboutIntro>
      <SundayServices lang={lang} />
      <WeeklyMeetings groups={weekGroups(schedule)} />
      <MonthlyMeetings lang={lang} />
      <MinistryBand lang={lang} />
      <SermonsPreview lang={lang} />
      <BranchesOverview lang={lang} />
      <Testimonies lang={lang} />
      <PrayerRequest lang={lang} tone="sand" />
    </>
  );
}
