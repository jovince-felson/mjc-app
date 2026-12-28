import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/api";

const digest = (text) => createHash("sha256").update(text).digest();

/** Called by the backend after a change in the admin panel. */
export async function POST(request) {
  const secret = process.env.SITE_SECRET;
  if (!secret || !timingSafeEqual(digest(request.headers.get("x-site-secret") ?? ""), digest(secret))) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
