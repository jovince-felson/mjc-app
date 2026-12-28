import Image from "next/image";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";
import InfoLine from "@/components/ui/InfoLine";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { translator } from "@/lib/i18n";
import { telHref } from "@/lib/site";
import BranchList from "./BranchList";
import ScheduleTable from "./ScheduleTable";

function Soon({ children }) {
  return <span className="text-muted italic">{children}</span>;
}

/** Photo, or a dashed placeholder until one is added. */
function Photo({ src, alt, sizes, iconClassName, placeholder }) {
  if (src) return <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />;
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3 rounded-[inherit] border-2 border-dashed border-line font-semibold text-muted">
      <Icon name="users" className={`text-clay ${iconClassName}`} />
      {placeholder}
    </div>
  );
}

function ServicesSoon({ phone, t }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl border border-dashed border-line bg-white p-5 sm:items-center sm:p-7">
      <Icon name="clock" className="size-8 shrink-0 text-fire" />
      <div>
        <b className="block text-[17px] text-navy-900">{t("ஆராதனை நேரங்கள் விரைவில் சேர்க்கப்படும்", "Worship times will be added soon")}</b>
        <span className="text-[15px] text-muted">
          {t("நேரங்களுக்கு தொடர்பு கொள்ளுங்கள்:", "Call us for the times:")}{" "}
          <a href={telHref(phone)} className="font-semibold text-fire">
            {phone}
          </a>
        </span>
      </div>
    </div>
  );
}

export default function BranchDetails({ lang, branch, church }) {
  const t = translator(lang);
  const { pastor } = branch;
  return (
    <Section>
      <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal variant="left" className="relative aspect-4/3 overflow-hidden rounded-3xl bg-sand">
          <Photo
            src={branch.photo}
            alt={t(`${branch.name} சபை`, `${branch.name} church`)}
            sizes="(max-width: 1100px) 100vw, 680px"
            iconClassName="size-11"
            placeholder={t("சபை புகைப்படம் விரைவில்", "Church photo coming soon")}
          />
        </Reveal>
        <Reveal variant="right" className="flex flex-col gap-[18px]">
          <Eyebrow>{t("கிளை சபை · Branch", "Branch church")}</Eyebrow>
          <h2 className="text-[clamp(30px,3vw,42px)] leading-[1.38] font-bold text-navy-900">{branch.name}</h2>
          <p className="mt-1.5 text-[20px] font-medium text-clay">
            {t(`${church.name} · ${branch.nameEn}`, church.name)}
          </p>
          <InfoLine icon="pin">{branch.address || <Soon>{t("முகவரி விரைவில்", "Address coming soon")}</Soon>}</InfoLine>
          <InfoLine icon="phone">
            {branch.phone ? (
              <a href={telHref(branch.phone)} className="font-semibold text-fire">
                {branch.phone}
              </a>
            ) : (
              <Soon>{t("தொலைபேசி விரைவில்", "Phone number coming soon")}</Soon>
            )}
          </InfoLine>
          {branch.map && (
            <Button href={branch.map} variant="dark" icon="arrow" className="self-start">
              {t("Google Maps-ல் வழி", "Open in Google Maps")}
            </Button>
          )}
        </Reveal>
      </div>

      <div className="mt-14 grid items-start gap-9 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
        <ScheduleTable
          title={t("ஆராதனை நேரங்கள்", "Worship times")}
          subtitle={t("Worship times", "")}
          rows={branch.services}
        >
          <ServicesSoon phone={church.phone} t={t} />
        </ScheduleTable>
        <Reveal
          as="aside"
          className="flex flex-col items-center gap-5 rounded-3xl border border-line bg-white px-6 py-[30px] text-center sm:flex-row sm:text-left lg:sticky lg:top-[110px] lg:flex-col lg:gap-2 lg:text-center"
        >
          <div className="relative size-[110px] shrink-0 overflow-hidden rounded-full bg-sand lg:mb-2.5 lg:size-40">
            <Photo src={pastor.photo} alt={pastor.name} sizes="160px" iconClassName="size-[52px]" />
          </div>
          <span className="text-[12px] font-bold tracking-[.12em] text-fire">{t("சபை போதகர் · Pastor", "PASTOR")}</span>
          <b className="text-[20px] text-navy-900">{pastor.name || <Soon>{t("போதகர் பெயர் விரைவில்", "Pastor's name coming soon")}</Soon>}</b>
        </Reveal>
      </div>

      <div className="mt-20">
        <h3 className="text-[24px] font-bold text-navy-900">{t("மற்ற கிளை சபைகள்", "Other branch churches")}</h3>
        <BranchList lang={lang} columns={3} exclude={branch.slug} className="mt-5" />
      </div>
    </Section>
  );
}
