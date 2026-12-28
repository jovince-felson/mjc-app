import BranchList from "@/components/sections/BranchList";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import { translator } from "@/lib/i18n";

export default function BranchesPage({ lang }) {
  const t = translator(lang);
  return (
    <>
      <PageHero lang={lang} image="/images/hero.jpg" title={t("கிளை சபைகள்", "Branch churches")} subtitle={t("Branch churches", "Find a church near you")} crumbs={[t("சபைகள்", "Churches")]} />
      <Section>
        <BranchList lang={lang} />
      </Section>
    </>
  );
}
