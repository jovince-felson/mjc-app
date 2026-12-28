/* Site structure and link helpers. The content itself comes from the API, see lib/api.js. */
import { translator } from "./i18n";

export const LOGO = "/images/fpvm-logo.png";

export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const branchHref = (branch) => `/branches/${branch.slug}`;

export const buildNav = (branches, lang) => {
  const t = translator(lang);
  return [
    { href: "/", label: t("முகப்பு", "Home") },
    { href: "/about", label: t("எங்களைப் பற்றி", "About us") },
    {
      href: "/worship",
      label: t("சபைகள்", "Churches"),
      footerLabel: t("ஆராதனை நேரங்கள்", "Worship times"),
      children: [
        { href: "/worship", label: t("தலைமை சபை · புதுக்கோட்டை", "Main church · Pudukkottai") },
        ...branches.map((b) => ({ href: branchHref(b), label: b.name })),
      ],
    },
    { href: "/sermons", label: t("செய்திகள்", "Sermons") },
    { href: "/events", label: t("நிகழ்வுகள்", "Events") },
    { href: "/prayer", label: t("ஜெப விண்ணப்பம்", "Prayer request"), cta: true },
    { href: "/contact", label: t("தொடர்பு", "Contact") },
  ];
};

/** `path` is the address without the language, see usePagePath(). */
export const isNavActive = (item, path) => item.href === path || Boolean(item.children && path.startsWith("/branches"));
