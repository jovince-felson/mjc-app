import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import SmartLink from "@/components/ui/SmartLink";
import { getContent } from "@/lib/api";
import { translator } from "@/lib/i18n";
import { branchHref, buildNav } from "@/lib/site";

function FooterHeading({ children }) {
  return <h6 className="mb-[18px] text-[17px] font-bold text-white">{children}</h6>;
}

function FooterLinks({ title, links }) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>
      {links.map((link) => (
        <SmartLink
          key={link.href}
          href={link.href}
          className="mb-2.5 block transition-[color,translate] duration-250 hover:translate-x-1 hover:text-mint"
        >
          {link.label}
        </SmartLink>
      ))}
    </div>
  );
}

function FooterContact({ icon, children }) {
  return (
    <div className="mb-3.5 flex gap-2.5 text-[15px] leading-[1.55]">
      <Icon name={icon} className="mt-[3px] size-[18px] shrink-0 text-mint" />
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </div>
  );
}

export default async function SiteFooter({ lang }) {
  const t = translator(lang);
  const { church, branches } = await getContent(lang);
  const socials = [
    { name: "YouTube", icon: "youtube", href: church.social.youtube },
    { name: "Facebook", icon: "facebook", href: church.social.facebook },
    { name: "WhatsApp", icon: "whatsapp", href: church.social.whatsapp },
  ];
  return (
    <footer className="bg-navy-950 pt-[170px] text-white/72">
      <Container>
        <div className="grid gap-[50px] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo alt={`${church.en} logo`} className="size-[62px] p-2" />
            <p className="mt-[18px] text-[15px] leading-[1.7]">
              {church.name}
              <br />
              {t(`${church.en}, Pudukkottai`, "Pudukkottai")}
            </p>
            <div className="mt-[22px] flex gap-2.5">
              {socials.map((social) => (
                <SmartLink
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="grid size-[42px] place-items-center rounded-full border border-white/20 text-white transition-all duration-300 hover:-translate-y-[3px] hover:border-fire hover:bg-fire"
                >
                  <Icon name={social.icon} />
                </SmartLink>
              ))}
            </div>
          </div>
          <FooterLinks title={t("பக்கங்கள்", "Pages")} links={buildNav(branches, lang).map((item) => ({ href: item.href, label: item.footerLabel ?? item.label }))} />
          <FooterLinks title={t("கிளை சபைகள்", "Branch churches")} links={branches.map((b) => ({ href: branchHref(b), label: b.name }))} />
          <div>
            <FooterHeading>{t("தொடர்புக்கு", "Contact")}</FooterHeading>
            <FooterContact icon="pin">{church.address}</FooterContact>
            <FooterContact icon="phone">
              {church.phone} ({t("சபை", "church")})
              <br />
              {church.officePhone} ({t("அலுவலகம்", "office")})
            </FooterContact>
            <FooterContact icon="mail">{church.email}</FooterContact>
          </div>
        </div>
        <div className="mt-15 flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-[14px]">
          <span>
            © 2026 {church.en}, Pudukkottai.
          </span>
          <span>{t("“ஜெபமே ஜெயம்” · Prayer Brings Victory", "Prayer Brings Victory")}</span>
        </div>
      </Container>
    </footer>
  );
}
