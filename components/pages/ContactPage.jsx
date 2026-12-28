import ContactCard from "@/components/cards/ContactCard";
import BranchList from "@/components/sections/BranchList";
import LocationMap from "@/components/sections/LocationMap";
import Button from "@/components/ui/Button";
import InfoLine from "@/components/ui/InfoLine";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Stagger from "@/components/ui/Stagger";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";
import { telHref } from "@/lib/site";

export default async function ContactPage({ lang }) {
  const t = translator(lang);
  const { church } = await getContent(lang);
  return (
    <>
      <PageHero lang={lang} image="/images/hero.jpg" title={t("எங்களைத் தொடர்பு கொள்ள", "Contact us")} subtitle="Visit, call or write to us" crumbs={[t("தொடர்பு", "Contact")]} />
      <Section>
        <Stagger className="grid gap-7 lg:grid-cols-2">
          <ContactCard eyebrow={t("சபை · Church", "Church")} title={t("தலைமை சபை · புதுக்கோட்டை", "Main church · Pudukkottai")}>
            <InfoLine icon="pin">{church.address}</InfoLine>
            <InfoLine icon="phone">
              <a href={telHref(church.phone)}>{church.phone}</a>
            </InfoLine>
            <Button href={church.mapUrl} variant="dark" icon="arrow">
              {t("Google Maps-ல் வழி", "Open in Google Maps")}
            </Button>
          </ContactCard>
          <ContactCard eyebrow={t("அலுவலகம் · Office", "Office")} title={church.name}>
            <InfoLine icon="pin">{church.office}</InfoLine>
            <InfoLine icon="phone">
              <a href={telHref(church.officePhone)}>{church.officePhone}</a>
            </InfoLine>
            <InfoLine icon="mail">
              <a href={`mailto:${church.email}`}>{church.email}</a>
            </InfoLine>
          </ContactCard>
        </Stagger>
        <LocationMap lang={lang} />
      </Section>
      <Section tone="sand">
        <SectionHeading eyebrow={t("கிளை சபைகள் · Branches", "Branch churches")} title={t("அருகிலுள்ள கிளை சபை", "Find a branch near you")} className="mb-[34px]" />
        <BranchList lang={lang} columns={3} />
      </Section>
    </>
  );
}
