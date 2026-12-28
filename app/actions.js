"use server";

import { headers } from "next/headers";
import { callApi } from "@/lib/api";

/** Sends a prayer request to the backend. Returns "ok", "limited" or "failed". */
export async function submitPrayer(formData) {
  // Hidden field: people leave it empty, spam bots fill it in
  if (formData.get("website")) return "ok";

  // The last address is the one our own proxy added; earlier ones can be made up by the visitor
  const ip = (await headers()).get("x-forwarded-for")?.split(",").at(-1).trim() ?? "";
  const text = (name) => String(formData.get(name) ?? "");
  try {
    const response = await callApi("/api/prayers", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-client-ip": ip },
      body: JSON.stringify({
        name: text("name"),
        phone: text("phone"),
        need: text("need"),
        request: text("request"),
        private: formData.get("private") === "on",
      }),
    });
    if (response.ok) return "ok";
    return response.status === 429 ? "limited" : "failed";
  } catch (error) {
    console.error("Prayer request could not be sent:", error);
    return "failed";
  }
}
