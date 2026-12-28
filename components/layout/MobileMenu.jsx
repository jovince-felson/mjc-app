"use client";

import { useEffect } from "react";
import { useT } from "@/components/LangProvider";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SmartLink from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import { isNavActive } from "@/lib/site";
import LangSwitch from "./LangSwitch";

const label = "flex items-baseline gap-4 text-[22px] font-bold sm:text-[28px]";

/** Full-screen menu that opens as a circle from the menu button. */
export default function MobileMenu({ nav, open, onClose, path }) {
  const t = useT();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <div
      inert={!open}
      className={cn(
        "fixed inset-0 z-200 bg-navy-900 text-white transition-[clip-path] duration-800 ease-in-out",
        open ? "[clip-path:circle(150%_at_calc(100%-44px)_56px)]" : "[clip-path:circle(0_at_calc(100%-44px)_56px)]",
      )}
    >
      <div className="flex h-full flex-col gap-1.5 overflow-y-auto px-6 pt-21 pb-8 sm:px-8 sm:py-10">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-6 right-6 grid size-12 place-items-center rounded-full border border-white/30"
        >
          <Icon name="close" className="size-[22px]" />
        </button>
        <nav aria-label="Mobile" className="flex flex-col gap-1.5 sm:my-auto">
          {nav.map((item, i) => {
            const active = isNavActive(item, path);
            const number = <small className="text-[14px] text-mint">0{i + 1}</small>;
            return (
              <div
                key={item.href}
                className={cn(
                  "border-b border-white/8 py-2.5 transition-[opacity,translate] duration-600 ease-out",
                  open ? "translate-y-0 opacity-100" : "translate-y-[30px] opacity-0",
                )}
                style={{ transitionDelay: open ? `${0.25 + i * 0.06}s` : "0s" }}
              >
                {item.children ? (
                  <>
                    <span className={cn(label, active && "text-mint")}>
                      {number}
                      {item.label}
                    </span>
                    <div className="flex flex-wrap gap-x-[18px] gap-y-1.5 pt-2 pb-1 sm:pl-9">
                      {item.children.map((link) => (
                        <SmartLink
                          key={link.href}
                          href={link.href}
                          onClick={onClose}
                          className="py-1 text-[16px] font-medium opacity-85 hover:text-mint hover:opacity-100"
                        >
                          {link.label}
                        </SmartLink>
                      ))}
                    </div>
                  </>
                ) : (
                  <SmartLink href={item.href} onClick={onClose} className={cn(label, active && "text-mint")}>
                    {number}
                    {item.label}
                  </SmartLink>
                )}
              </div>
            );
          })}
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-5">
            <Button href="/prayer" icon="arrow" onClick={onClose}>
              {t("ஜெப விண்ணப்பம்", "Prayer request")}
            </Button>
            <LangSwitch className="text-[17px]" />
          </div>
        </nav>
      </div>
    </div>
  );
}
