import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";
import { LOGO } from "@/lib/site";

/* Scattered but fixed values, so server and browser render the same embers */
const EMBERS = Array.from({ length: 22 }, (_, k) => ({
  left: `${40 + ((k * 37) % 58)}%`,
  width: `${3 + ((k * 7) % 5)}px`,
  animationDuration: `${4 + ((k * 13) % 50) / 10}s`,
  animationDelay: `-${((k * 29) % 80) / 10}s`,
  "--drift": `${((k * 53) % 120) - 60}px`,
}));

export default async function MinistryBand({ lang }) {
  const t = translator(lang);
  const pillars = [
    { title: t("ஜெபம்", "Prayer"), text: t("தினமும் அதிகாலை முதல் சங்கிலித் தொடர் ஜெபம் வரை", "From early morning every day to round-the-clock chain prayer") },
    { title: t("உபவாசம்", "Fasting"), text: t("மூன்றாம் சனிக்கிழமை திறப்பின் வாசல் உபவாச ஜெபம்", "Fasting prayer on the third Saturday") },
    { title: t("சுகமளித்தல்", "Healing"), text: t("நான்காம் வெள்ளி அற்புத சுகமளிக்கும் கூட்டம்", "Miracle healing meeting on the fourth Friday") },
  ];
  const { church } = await getContent(lang);
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_80%_110%,var(--color-navy-700)_0%,var(--color-navy-900)_55%)] py-18 text-white sm:py-[120px]">
      <span className="absolute right-[8%] -bottom-40 size-[620px] animate-breathe rounded-full bg-[radial-gradient(circle,rgba(184,35,43,.55),rgba(184,35,43,0)_65%)] blur-[10px]" />
      {EMBERS.map((style, k) => (
        <span
          key={k}
          style={style}
          className="absolute -bottom-5 aspect-square animate-ember rounded-full bg-mint opacity-0 shadow-[0_0_12px_3px_rgba(169,212,208,.8)]"
        />
      ))}
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-[70px]">
        <div className="min-w-0">
          <SectionHeading light eyebrow={t("எங்கள் ஊழியம் · Our ministry", "Our ministry")} title={church.name} subtitle={t(church.en, "")} />
          <Reveal as="p" className="mt-[22px] max-w-[620px] text-[17.5px] leading-[1.78] text-white/75">
            {t(
              "எங்கள் ஜெப ஊழியம். முழு இரவு ஜெபம், உபவாச ஜெபம், சங்கிலித் தொடர் ஜெபம், அற்புத சுகமளிக்கும் கூட்டங்கள் இதன் மூலம் நடைபெறுகின்றன. ஆராதனைகள் YouTube-ல் நேரலையாக ஒளிபரப்பாகின்றன.",
              "This is our prayer ministry. It holds all-night prayer, fasting prayer, chain prayer and miracle healing meetings. Our services are streamed live on YouTube.",
            )}
          </Reveal>
          <Stagger className="mt-9 grid gap-[18px] sm:grid-cols-3">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.title}
                className="h-full rounded-[18px] border border-white/10 bg-white/6 p-[22px] transition-all duration-400 ease-out hover:-translate-y-1.5 hover:bg-fire/18"
              >
                <b className="text-[30px] font-semibold text-mint">0{i + 1}</b>
                <h5 className="mt-1.5 mb-1 text-[17px] font-bold">{pillar.title}</h5>
                <p className="text-[14px] leading-[1.55] opacity-70">{pillar.text}</p>
              </div>
            ))}
          </Stagger>
        </div>
        <Reveal variant="zoom">
          <div className="mx-auto grid size-[220px] animate-halo place-items-center rounded-full bg-[radial-gradient(circle,#fff_0_58%,rgba(255,255,255,.1)_59%)] shadow-[0_0_0_18px_rgba(255,255,255,.05),0_0_0_40px_rgba(255,255,255,.03)] sm:size-[300px]">
            <Image src={LOGO} alt={`${church.en} logo`} width={386} height={392} sizes="190px" className="w-[140px] sm:w-[190px]" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
