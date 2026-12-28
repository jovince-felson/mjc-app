import RootLayout, { rootMetadata } from "@/components/layout/RootLayout";

export const generateMetadata = () => rootMetadata("ta");

export default function Layout({ children }) {
  return <RootLayout lang="ta">{children}</RootLayout>;
}
