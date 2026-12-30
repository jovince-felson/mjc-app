"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/** Asks once per visit what is live, and reloads the content when this page (`shown`) is out of date. */
export default function LiveCheck({ shown }) {
  const router = useRouter();
  const asked = useRef(false);
  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    fetch("/api/live")
      .then((response) => (response.ok ? response.json() : null))
      .then((live) => {
        if (live && live.key !== shown) router.refresh();
      })
      .catch(() => {}); // the page simply stays as it is
  }, [router, shown]);
  return null;
}
