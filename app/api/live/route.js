import { connection } from "next/server";
import { callApi, liveKey } from "@/lib/api";

/**
 * What is live now. Visitors' browsers ask for it, and that is also what makes the backend look at YouTube.
 * Vercel keeps the answer for a minute, so many visitors cause one check.
 */
export async function GET() {
  await connection();
  try {
    const response = await callApi("/api/live-check", { method: "POST" });
    if (!response.ok) throw new Error(`The backend answered ${response.status} for /api/live-check.`);
    return Response.json({ key: liveKey(await response.json()) }, { headers: { "Cache-Control": "public, max-age=0, s-maxage=60" } });
  } catch (error) {
    console.error("Live check:", error);
    return Response.json({ key: null }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
