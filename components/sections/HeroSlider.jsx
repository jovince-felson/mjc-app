"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SplitWords from "@/components/ui/SplitWords";
import { cn } from "@/lib/cn";
import NextServiceCard from "./NextServiceCard";

const SLIDE_MS = 6000;

function Slide({ slide, active, first }) {
  const fade = active ? "animate-fade-up" : "opacity-0";
  return (
    <div inert={!active} className={cn("absolute inset-0 transition-opacity duration-1100 ease-[ease]", active ? "opacity-100" : "opacity-0")}>
      <Image
        src={slide.image}
        alt=""
        fill
        sizes="100vw"
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
        className={cn("object-cover", active ? "animate-kenburns [animation-duration:7s]" : "scale-112", slide.imageClassName)}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,47,58,.95)_0%,rgba(5,47,58,.6)_50%,rgba(5,47,58,.08)_100%),linear-gradient(0deg,rgba(5,47,58,.85)_0%,rgba(5,47,58,0)_35%)]" />
      <Container className="relative flex h-full flex-col gap-[18px] pt-[120px] pb-10 sm:gap-6 sm:pt-[125px] sm:pb-0 lg:justify-center lg:pt-20">
        <span
          className={cn("inline-flex items-center gap-2.5 self-start text-[13px] font-semibold tracking-[.06em] text-mint", fade)}
          style={{ animationDelay: ".1s" }}
        >
          <Icon name={slide.icon} className="size-[15px] shrink-0" />
          {slide.eyebrow}
        </span>
        <h1 className="max-w-[860px] text-[clamp(40px,5vw,70px)] leading-[1.28] font-bold">
          <SplitWords lines={slide.title} active={active} />
        </h1>
        {slide.subtitle && (
          <p className={cn("text-[20px] font-medium text-mint sm:text-[26px]", fade)} style={{ animationDelay: ".7s" }}>
            {slide.subtitle}
          </p>
        )}
        <p
          className={cn(
            "flex max-w-[860px] lg:max-w-[calc(100%-400px)] 2xl:max-w-[min(860px,calc(100%-400px))] gap-4 text-[16px] leading-[1.55] text-white/88 before:w-[3px] before:shrink-0 before:rounded-xs before:bg-fire before:content-[''] sm:text-[18px]",
            fade,
          )}
          style={{ animationDelay: ".85s" }}
        >
          {slide.text}
        </p>
        <div className={cn("flex flex-wrap gap-4", fade)} style={{ animationDelay: "1s" }}>
          {slide.actions.map((action, i) => (
            <Button key={action.href} href={action.href} icon="arrow" variant={i === 0 ? "primary" : "ghost"}>
              {action.label}
            </Button>
          ))}
        </div>
      </Container>
    </div>
  );
}

function ArrowButton({ icon, label, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full border border-white/40 transition-colors duration-300 hover:border-fire hover:bg-fire"
    >
      <Icon name={icon} className="size-5" />
    </button>
  );
}

export default function HeroSlider({ slides, schedule }) {
  const [index, setIndex] = useState(0);
  const go = (n) => setIndex((n + slides.length) % slides.length);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, slides.length]);

  return (
    <section className="relative h-[980px] overflow-hidden bg-navy-900 text-white sm:h-[min(860px,100vh)] sm:min-h-[700px]">
      {slides.map((slide, i) => (
        <Slide key={i} slide={slide} active={i === index} first={i === 0} />
      ))}
      <NextServiceCard schedule={schedule} />
      <div className="pointer-events-none absolute inset-x-0 bottom-[30px] z-3 sm:bottom-11">
        <Container className="flex items-center justify-between *:pointer-events-auto">
          <div className="flex gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className="relative h-1.5 w-11 overflow-hidden rounded-[3px] bg-white/30"
              >
                {i === index && <span className="absolute inset-0 origin-left animate-progress bg-mint" />}
              </button>
            ))}
          </div>
          <div className="hidden gap-2.5 sm:flex">
            <ArrowButton icon="chevronLeft" label="Previous" onClick={() => go(index - 1)} />
            <ArrowButton icon="chevronRight" label="Next" onClick={() => go(index + 1)} />
          </div>
        </Container>
      </div>
      <span className="absolute bottom-[30px] left-1/2 z-3 hidden h-[42px] w-[26px] -translate-x-1/2 rounded-[14px] border-[1.5px] border-white/50 after:absolute after:top-2 after:left-1/2 after:-ml-0.5 after:h-2 after:w-1 after:animate-cue after:rounded-xs after:bg-mint after:content-[''] sm:block" />
    </section>
  );
}
