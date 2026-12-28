import localFont from "next/font/local";

/* Inter covers Latin, Noto Sans Tamil covers Tamil. Both SIL Open Font License 1.1 */
const inter = localFont({
  src: "./inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  adjustFontFallback: false,
});

const tamil = localFont({
  src: "./noto-sans-tamil-tamil-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-tamil",
  adjustFontFallback: false,
});

/** Class names for <html>. */
export const fonts = `${inter.variable} ${tamil.variable}`;
