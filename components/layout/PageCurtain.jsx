"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

const LEAVE_MS = 650;

/**
 * Page transition. A click on a link to another page raises the curtain first and
 * navigates after it; the new page then starts with the curtain opening. The language links (hreflang)
 * are left to the browser: they load the page anew.
 */
export default function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const [leavingFrom, setLeavingFrom] = useState(null);

  // The new page has rendered: switch back to the opening animation
  if (leavingFrom !== null && leavingFrom !== pathname) setLeavingFrom(null);
  const leaving = leavingFrom === pathname;

  useEffect(() => {
    let timer;
    const onClick = (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.target === "_blank" || link.hreflang || link.origin !== location.origin || link.pathname === location.pathname) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault(); // next/link skips its own navigation when the click is already handled
      setLeavingFrom(pathname);
      clearTimeout(timer);
      timer = setTimeout(() => router.push(link.pathname + link.search + link.hash), LEAVE_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname, router]);

  return (
    <div
      key={`${pathname}:${leaving}`}
      aria-hidden="true"
      className={cn("fixed inset-0 z-999 grid place-items-center", !leaving && "pointer-events-none")}
    >
      <div
        className={cn(
          "absolute inset-0 scale-y-0 bg-navy-900",
          leaving ? "origin-bottom animate-curtain-in" : "origin-top animate-curtain-out",
        )}
      />
      <Logo loading="eager" className={cn("relative size-[92px] p-2.5 opacity-0", leaving ? "animate-logo-in" : "animate-logo-out")} />
    </div>
  );
}
