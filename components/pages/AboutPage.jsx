import Image from "next/image";
import ServiceCard from "@/components/cards/ServiceCard";
import AboutIntro from "@/components/sections/AboutIntro";
import Logo from "@/components/ui/Logo";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

export default async function AboutPage({ lang }) {
  const t = translator(lang);
  const { church, schedule, branches, pastor } = await getContent(lang);
  const values = [
    { icon: "flame", eyebrow: t("Prayer", ""), title: t("ஜெபம்", "Prayer"), note: t("தினமும் அதிகாலை முதல்", "Every day from early morning") },
    { icon: "sun", eyebrow: t("Worship", ""), title: t("ஆராதனை", "Worship"), note: t("ஞாயிறு நான்கு ஆராதனைகள்", "Four services every Sunday") },
    { icon: "book", eyebrow: t("The Word", ""), title: t("வேத வசனம்", "The Word"), note: t("வியாழன் வேத ஆராய்ச்சி", "Bible study on Thursdays") },
    { icon: "users", eyebrow: t("Family", ""), title: t("குடும்பம்", "Family"), note: t("புதன் குடும்ப ஆசீர்வாத கூடுகை", "Family blessing meeting on Wednesdays") },
  ];
  return (
    <>
      <PageHero lang={lang} image="/images/worship.jpg" title={t("எங்களைப் பற்றி", "About us")} subtitle={t(`About ${church.en}`, church.name)} />
      <AboutIntro
        image="/images/hero.jpg"
        highlight={{ title: t("ஜெபமே ஜெயம்", "Prayer"), text: t("Prayer Brings Victory", "brings victory") }}
        eyebrow={t("எங்கள் கதை · Our story", "Our story")}
        title={t("ஜெபவீடாக ஒரு சபை", "A church that is a house of prayer")}
        subtitle="“My house shall be called a house of prayer” · Isaiah 56:7"
        text={t(
          "அக்கினி ஜெப தரிசன ஊழியங்கள் புதுக்கோட்டை R.K. நகர், ஆலங்குடி ரோட்டில் அமைந்துள்ளது. ஏசாயா 56:7-ன் வாக்குத்தத்தத்தின்படி, சபையை எல்லா ஜனங்களுக்குமான ஜெபவீடாகக் கட்டுவதே எங்கள் தரிசனம். இதன் மூலம் தினக் கூடுகைகள், வாரக் கூட்டங்கள், மாதாந்திர சிறப்புக் கூடுகைகள் நடைபெறுகின்றன.",
          "Fire Prayer Vision Ministries is on Alangudi Road in R.K. Nagar, Pudukkottai. Following the promise of Isaiah 56:7, our vision is to build the church as a house of prayer for all people. We hold daily gatherings, weekly meetings and special meetings every month.",
        )}
        stats={[
          { value: schedule.sunday.length, label: t("ஞாயிறு ஆராதனைகள்", "Sunday services") },
          { value: schedule.monthly.length, label: t("மாதக் கூட்டங்கள்", "Monthly meetings") },
          { value: branches.length, label: t("கிளை சபைகள்", "Branch churches") },
        ]}
      />
      <Section tone="sand">
        <SectionHeading
          center
          eyebrow={t("எங்கள் தரிசனம் · Vision & values", "Vision & values")}
          title={t("நாங்கள் நம்புவதும் செய்வதும்", "What we believe and do")}
          className="mb-[50px]"
        />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <ServiceCard key={value.icon} number={`0${i + 1}`} {...value} />
          ))}
        </Stagger>
      </Section>
      <Section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-11 xl:grid-cols-[1fr_1.3fr] xl:gap-[70px]">
        <div className="min-w-0">
          <SectionHeading
            eyebrow={t("தலைமை · Leadership", "Leadership")}
            title={pastor.name || t("சபை போதகர்", "Senior Pastor")}
            subtitle={(pastor.name || lang === "ta") && "Senior Pastor"}
          />
          <Reveal as="p" className="mt-[22px] text-[17.5px] leading-[1.78] whitespace-pre-line text-muted">
            {pastor.bio}
          </Reveal>
        </div>
        <Reveal
          variant="right"
          className="relative grid h-[340px] min-w-0 place-items-center overflow-hidden rounded-[28px] bg-linear-[160deg] from-navy-800 to-navy-900 sm:h-[440px]"
        >
          {pastor.photo ? (
            <Image src={pastor.photo} alt={pastor.name} fill sizes="(max-width: 1100px) 100vw, 700px" className="object-cover object-top" />
          ) : (
            <Logo className="w-[220px] p-[30px]" />
          )}
        </Reveal>
      </Section>
    </>
  );
}
