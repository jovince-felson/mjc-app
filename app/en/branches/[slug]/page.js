import BranchPage, { branchMetadata, branchParams } from "@/components/pages/BranchPage";

/* Branches can be added in the admin panel at any time, so an address may be unknown until it is
   opened. Its first visitor waits for the finished page, so a wrong address gets a real 404. */
export const ensureStatic = "navigation";

export const generateStaticParams = () => branchParams("en");

export const generateMetadata = ({ params }) => branchMetadata(params, "en");

export default function Page({ params }) {
  return <BranchPage lang="en" params={params} />;
}
