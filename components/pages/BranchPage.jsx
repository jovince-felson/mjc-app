import { notFound } from "next/navigation";
import BranchDetails from "@/components/sections/BranchDetails";
import PageHero from "@/components/ui/PageHero";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";

const findBranch = async (params, lang) => {
  const { slug } = await params;
  const { branches } = await getContent(lang);
  return branches.find((b) => b.slug === slug) ?? notFound();
};

const heading = (branch, lang) => translator(lang)(`${branch.name} கிளை சபை`, `${branch.name} branch church`);

export async function branchParams(lang) {
  const { branches } = await getContent(lang);
  // Next.js needs at least one entry; "none" simply ends in the 404 page
  return branches.length ? branches.map(({ slug }) => ({ slug })) : [{ slug: "none" }];
}

export const branchMetadata = async (params, lang) => ({ title: heading(await findBranch(params, lang), lang) });

export default async function BranchPage({ params, lang }) {
  const [branch, { church }] = await Promise.all([findBranch(params, lang), getContent(lang)]);
  const t = translator(lang);
  return (
    <>
      <PageHero
        lang={lang}
        image="/images/hero.jpg"
        title={heading(branch, lang)}
        subtitle={t(`${branch.nameEn} branch church`, church.name)}
        crumbs={[t("சபைகள்", "Churches"), branch.name]}
      />
      <BranchDetails lang={lang} branch={branch} church={church} />
    </>
  );
}
