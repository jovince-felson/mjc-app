import Image from "next/image";
import { translator } from "@/lib/i18n";
import Container from "./Container";
import SmartLink from "./SmartLink";
import SplitWords from "./SplitWords";

/** Banner at the top of inner pages. `crumbs` are the labels after "Home". */
export default function PageHero({ lang, image, title, subtitle, crumbs = [title] }) {
  return (
    <section className="relative flex h-[440px] sm:h-[500px] items-end overflow-hidden text-white">
      <Image src={image} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="animate-kenburns object-cover" />
      <div className="absolute inset-0 bg-linear-to-r from-navy-900/94 to-navy-900/55" />
      <Container className="relative pb-[70px]">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap gap-2.5 text-[14px] opacity-70">
          <SmartLink href="/">{translator(lang)("முகப்பு", "Home")}</SmartLink>
          {crumbs.map((crumb) => (
            <span key={crumb} className="flex gap-2.5">
              <span aria-hidden="true">/</span>
              {crumb}
            </span>
          ))}
        </nav>
        <h1 className="text-[clamp(36px,4vw,58px)] leading-[1.3] font-bold">
          <SplitWords lines={[title]} />
        </h1>
        <p className="text-[24px] font-medium text-mint">{subtitle}</p>
      </Container>
    </section>
  );
}
