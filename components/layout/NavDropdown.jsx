"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import SmartLink from "@/components/ui/SmartLink";
import { cn } from "@/lib/cn";
import { navLinkClass } from "./navLinkClass";

/** Opens on hover, keyboard focus or click. */
export default function NavDropdown({ item, active, path }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  const onKeyDown = (e) => {
    if (e.key !== "Escape") return;
    setOpen(false);
    buttonRef.current.focus();
  };

  // Client navigation keeps focus on the link, which would hold the menu open
  const onNavigate = (e) => {
    setOpen(false);
    e.currentTarget.blur();
  };

  return (
    <div ref={ref} className="group/dd relative" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn(navLinkClass(active), "flex items-center gap-1")}
      >
        {item.label}
        <Icon
          name="chevronDown"
          className={cn("size-[15px] transition-transform duration-300 group-hover/dd:rotate-180", open && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "absolute top-full left-1/2 z-60 mt-8 flex min-w-[250px] -translate-x-1/2 flex-col rounded-2xl bg-white p-2 shadow-[0_24px_50px_-12px_rgba(5,47,58,.35)] transition-all duration-300 ease-out",
          "before:absolute before:inset-x-0 before:-top-8 before:h-8 before:content-['']",
          "group-focus-within/dd:visible group-focus-within/dd:translate-y-0 group-focus-within/dd:opacity-100 group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
        )}
      >
        {item.children.map((link) => (
          <SmartLink
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "rounded-[10px] px-3.5 py-2.5 text-[14.5px] font-medium whitespace-nowrap transition-colors first:mb-1 first:rounded-b-none first:border-b first:border-line first:font-bold hover:bg-sand hover:text-fire",
              link.href === path ? "bg-sand text-fire" : "text-ink",
            )}
          >
            {link.label}
          </SmartLink>
        ))}
      </div>
    </div>
  );
}
