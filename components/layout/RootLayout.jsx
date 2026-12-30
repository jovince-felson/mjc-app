import "@/app/globals.css";
import { fonts } from "@/app/fonts";
import LangProvider from "@/components/LangProvider";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";
import { buildNav } from "@/lib/site";
import BackToTop from "./BackToTop";
import CtaBand from "./CtaBand";
import LiveCheck from "./LiveCheck";
import PageCurtain from "./PageCurtain";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import UtilityBar from "./UtilityBar";
import WorshipTimesPanel from "./WorshipTimesPanel";

export async function rootMetadata(lang) {
  const { church } = await getContent(lang);
  const t = translator(lang);
  return {
    title: { default: t(`${church.name} | ${church.en}, Pudukkottai`, `${church.name}, Pudukkottai`), template: `%s | ${church.name}` },
    description: t(
      `${church.name}, புதுக்கோட்டை. ${church.en}: worship times, events, sermons and prayer requests.`,
      `${church.name}, Pudukkottai: worship times, events, sermons and prayer requests.`,
    ),
  };
}

/** The frame around every page. app/(ta)/layout.js and app/en/layout.js use it, each with its language. */
export default async function RootLayout({ lang, children }) {
  const { church, branches, schedule, liveKey } = await getContent(lang);
  // overflow-x-clip on both html and body: only then does body clip the sideways reveal animations itself
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${fonts} overflow-x-clip`}>
      <body className="overflow-x-clip bg-paper font-sans text-ink antialiased">
        <LangProvider lang={lang}>
          <UtilityBar lang={lang} />
          <SiteHeader church={{ name: church.name, tagline: church.tagline, en: church.en }} nav={buildNav(branches, lang)} />
          <main>{children}</main>
          <CtaBand lang={lang} />
          <SiteFooter lang={lang} />
          <BackToTop />
          <WorshipTimesPanel schedule={schedule} />
          <PageCurtain />
          <LiveCheck shown={liveKey} />
        </LangProvider>
      </body>
    </html>
  );
}
