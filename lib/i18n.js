/* Two languages: Tamil at "/...", English at "/en/...". Texts are written side by side: t("தமிழ்", "English"). */

export const LANGS = [
  { id: "ta", label: "தமிழ்" },
  { id: "en", label: "English" },
];

/** Gives t(tamil, english), which returns the text for `lang`. In client components use useT(). */
export const translator = (lang) => (ta, en) => (lang === "en" ? en : ta);

/** The address of a site page in `lang`. Other links stay as they are. */
export function localHref(href, lang) {
  if (lang !== "en" || !href.startsWith("/") || /^\/(en|media|images)(\/|$)/.test(href)) return href;
  return href === "/" ? "/en" : `/en${href}`;
}

/**
 * "/en/about" and "/about" are both the page "/about".
 * When Vercel renders the home page again, Next.js calls it "/index" instead of "/".
 */
export const pagePath = (pathname) => pathname.replace(/^\/en(?=\/|$)/, "").replace(/^\/index$/, "") || "/";

const COUNT_TA = ["", "ஒரு", "இரண்டு", "மூன்று", "நான்கு", "ஐந்து", "ஆறு", "ஏழு", "எட்டு", "ஒன்பது"];
const COUNT_EN = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

/** A small number as a word, or the digits. */
export const countWord = (n, lang) => (lang === "en" ? COUNT_EN : COUNT_TA)[n] || String(n);

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
