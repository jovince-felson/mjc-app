"use client";

import { Fragment } from "react";
import { useLang, usePagePath } from "@/components/LangProvider";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { LANGS, localHref } from "@/lib/i18n";

/** தமிழ் | English: opens the same page in the other language. */
export default function LangSwitch({ className }) {
  const lang = useLang();
  const path = usePagePath();
  return (
    <nav aria-label="Language" className={cn("flex items-center gap-2 font-bold whitespace-nowrap", className)}>
      <Icon name="globe" className="size-[15px] shrink-0 text-mint" />
      {LANGS.map(({ id, label }, i) => (
        <Fragment key={id}>
          {i > 0 && (
            <span aria-hidden="true" className="opacity-40">
              |
            </span>
          )}
          {/* A plain link: each language has its own <html>, so the browser loads the page anew */}
          <a
            href={localHref(path, id)}
            hrefLang={id}
            lang={id}
            aria-current={id === lang ? "true" : undefined}
            className={cn("py-1.5 transition-colors", id === lang ? "text-mint" : "font-medium text-white/80 hover:text-white")}
          >
            {label}
          </a>
        </Fragment>
      ))}
    </nav>
  );
}
