import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

const HOME = [
  { lang: "ta", href: "/", label: "முகப்புக்கு செல்ல" },
  { lang: "en", href: "/en", label: "Go to the home page" },
];

const link = "rounded-full bg-fire px-7 py-[15px] font-semibold text-white transition-colors hover:bg-navy-950";

/** Shown for an unknown address, in both languages: the address may not say which one the visitor reads. */
export default function NotFoundPage() {
  return (
    <section className="flex min-h-[80vh] items-center bg-paper pt-[120px] pb-20">
      <Container className="flex flex-col items-center gap-5 text-center">
        <Logo className="size-[110px] p-3" />
        <h1 className="text-[clamp(28px,4vw,42px)] leading-[1.4] font-bold text-navy-900">
          <span lang="ta">இந்தப் பக்கம் இல்லை</span>
          <br />
          <span lang="en">This page does not exist</span>
        </h1>
        <div className="mt-3 flex flex-wrap justify-center gap-4">
          {/* Plain links: the languages do not share a root layout */}
          {HOME.map(({ lang, href, label }) => (
            <a key={lang} href={href} hrefLang={lang} lang={lang} className={link}>
              {label}
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
