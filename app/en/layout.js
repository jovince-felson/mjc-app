import RootLayout, { rootMetadata } from "@/components/layout/RootLayout";

export const generateMetadata = () => rootMetadata("en");

export default function Layout({ children }) {
  return <RootLayout lang="en">{children}</RootLayout>;
}
