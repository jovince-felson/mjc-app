"use client";

import { useState } from "react";
import { usePagePath, useT } from "@/components/LangProvider";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import SmartLink from "@/components/ui/SmartLink";
import { isNavActive } from "@/lib/site";
import MobileMenu from "./MobileMenu";
import NavDropdown from "./NavDropdown";
import { navLinkClass } from "./navLinkClass";

export default function SiteHeader({ church, nav }) {
  const path = usePagePath();
  const t = useT();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Floats over the page: the negative margin gives its space back, so the banner starts behind it */}
      <header className="pointer-events-none sticky top-3 z-50 mt-3 -mb-[76px] px-3 sm:-mb-[92px] sm:px-[clamp(20px,3.5vw,60px)]">
        <div className="pointer-events-auto mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 rounded-full border border-white/80 bg-linear-to-r from-[#dff1ef]/92 to-white/92 pr-5 pl-2.5 shadow-[0_14px_36px_-10px_rgba(3,31,39,.35)] backdrop-blur-[16px] sm:h-20 sm:gap-7 sm:pr-4 sm:pl-4 nav:gap-4 2xl:gap-7">
          <SmartLink href="/" className="flex min-w-0 flex-1 items-center gap-2.5 text-navy-900 sm:flex-none sm:gap-3.5">
            <Logo alt={`${church.en} logo`} loading="eager" className="size-11 shrink-0 p-1 sm:size-14 nav:size-12 2xl:size-14" />
            <span>
              <span className="block text-[14px] leading-[1.35] font-bold sm:text-[17px] sm:leading-[1.3] sm:whitespace-nowrap lg:text-[15px] nav:text-[13.5px] 2xl:text-[16px]">
                {church.name}
              </span>
              <span className="block text-[9.5px] font-semibold tracking-[.12em] text-navy-600 uppercase sm:text-[11px] sm:tracking-[.16em] nav:text-[10px] 2xl:text-[11px]">
                {church.tagline}
              </span>
            </span>
          </SmartLink>

          <nav aria-label="Main" className="hidden items-center gap-3 nav:flex 2xl:gap-5">
            {nav.filter((item) => !item.cta).map((item) => {
              const active = isNavActive(item, path);
              return item.children ? (
                <NavDropdown key={item.href} item={item} active={active} path={path} />
              ) : (
                <SmartLink key={item.href} href={item.href} className={navLinkClass(active)} aria-current={active ? "page" : undefined}>
                  {item.label}
                </SmartLink>
              );
            })}
          </nav>

          <span className="hidden lg:block">
            <Button href="/prayer" size="nav" variant="dark">
              {t("ஜெப விண்ணப்பம்", "Prayer request")}
            </Button>
          </span>
          <button
            type="button"
            className="shrink-0 text-navy-900 sm:mr-2 nav:hidden"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" className="size-7" />
          </button>
        </div>
      </header>
      <MobileMenu nav={nav} open={menuOpen} onClose={() => setMenuOpen(false)} path={path} />
    </>
  );
}
