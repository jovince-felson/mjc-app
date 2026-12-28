import SmartLink from "@/components/ui/SmartLink";
import Stagger from "@/components/ui/Stagger";
import { cn } from "@/lib/cn";
import { getContent } from "@/lib/api";
import { branchHref } from "@/lib/site";

const COLUMNS = { 2: "", 3: "lg:grid-cols-3" };

/** Links to the branch churches. `exclude` hides one, for "other branches" on a branch page. */
export default async function BranchList({ lang, columns = 2, exclude, className }) {
  const { branches } = await getContent(lang);
  return (
    <Stagger className={cn("grid gap-3.5 sm:grid-cols-2", COLUMNS[columns], className)}>
      {branches.map((branch, i) => ({ branch, number: i + 1 }))
        .filter(({ branch }) => branch.slug !== exclude)
        .map(({ branch, number }) => (
          <SmartLink
            key={branch.slug}
            href={branchHref(branch)}
            className="flex h-full items-center gap-3.5 rounded-[18px] border border-line bg-white px-5 py-[18px] transition-all duration-400 ease-out hover:-translate-y-1 hover:border-fire"
          >
            <span className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-sand font-semibold text-fire">{number}</span>
            <b className="min-w-0 text-[17px] wrap-anywhere text-navy-900">{branch.name}</b>
          </SmartLink>
        ))}
    </Stagger>
  );
}
