import Image from "next/image";
import StatCard from "@/components/cards/StatCard";
import Logo from "@/components/ui/Logo";
import MaskReveal from "@/components/ui/MaskReveal";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Stagger from "@/components/ui/Stagger";

const frameSize = "h-[360px] w-[calc(100%-40px)] sm:h-[520px] sm:w-[500px] lg:w-[calc(100%-60px)] xl:w-[500px]";

/** Framed photo with logo badge on the left; heading, text and stats on the right. */
export default function AboutIntro({ image, imageAlt = "", highlight, eyebrow, title, subtitle, text, stats, children }) {
  return (
    <Section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[50px] xl:grid-cols-[580px_minmax(0,1fr)] xl:gap-20">
      <Reveal variant="left" className="relative h-[400px] min-w-0 sm:h-[560px]">
        <div className={`absolute top-[30px] left-[30px] rounded-[28px] border-2 border-mint sm:top-10 sm:left-15 lg:left-10 xl:left-15 ${frameSize}`} />
        <MaskReveal className={`absolute top-0 left-0 ${frameSize}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, 800px"
            className="scale-115 object-cover transition-transform duration-1600 ease-out group-data-in/reveal:scale-100"
          />
        </MaskReveal>
        <Logo className="absolute -top-5 right-0 size-[100px] border-8 border-paper p-[18px] shadow-[0_16px_30px_rgba(5,47,58,.25)] sm:right-auto sm:left-[410px] sm:size-[150px] lg:right-0 lg:left-auto xl:right-auto xl:left-[410px]" />
        <div className="absolute top-[300px] left-0 animate-bob rounded-[20px] bg-navy-900 px-6 py-[18px] text-white shadow-[0_18px_36px_rgba(5,47,58,.3)] sm:top-[420px] sm:-left-6 lg:left-0 xl:-left-6">
          <b className="block text-[22px] text-mint">{highlight.title}</b>
          <span className="text-[14.5px]">{highlight.text}</span>
        </div>
      </Reveal>
      <div className="flex min-w-0 flex-col gap-7">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <Reveal as="p" delay={0.1} className="text-[17.5px] leading-[1.78] text-muted">
          {text}
        </Reveal>
        <Stagger className="grid gap-2.5 sm:grid-cols-3 sm:gap-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </Stagger>
        {children && <Reveal delay={0.2}>{children}</Reveal>}
      </div>
    </Section>
  );
}
