import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getContent } from "@/lib/api";
import { capitalize, countWord, translator } from "@/lib/i18n";
import BranchList from "./BranchList";
import BranchMap from "./BranchMap";

export default async function BranchesOverview({ lang }) {
  const t = translator(lang);
  const count = (await getContent(lang)).branches.length;
  const word = countWord(count, lang);
  return (
    <Section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-11 xl:grid-cols-[1fr_1.3fr] xl:gap-[70px]">
      <BranchMap lang={lang} />
      <div className="min-w-0">
        <SectionHeading
          eyebrow={t("கிளை சபைகள் · Branch churches", "Branch churches")}
          title={t(`${word} கிளை ${count === 1 ? "சபை" : "சபைகள்"}`, `${capitalize(word)} branch ${count === 1 ? "church" : "churches"}`)}
          subtitle={`One church, ${countWord(count, "en")} ${count === 1 ? "branch" : "branches"} across Pudukkottai district`}
        />
        <BranchList lang={lang} className="mt-[34px]" />
      </div>
    </Section>
  );
}
