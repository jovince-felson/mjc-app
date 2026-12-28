"use client";

import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { localHref } from "@/lib/i18n";

/** next/link for site pages, in the visitor's language; a plain anchor for external, tel:, mailto: and # links. */
export default function SmartLink({ href, ...props }) {
  const lang = useLang();
  if (href.startsWith("/")) return <Link href={localHref(href, lang)} {...props} />;
  const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={href} {...external} {...props} />;
}
