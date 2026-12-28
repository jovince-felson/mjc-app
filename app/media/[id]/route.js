import { callApi } from "@/lib/api";

/** Serves images uploaded in the admin panel, so next/image can treat them as local files. */
export async function GET(_request, { params }) {
  const { id } = await params;
  if (!/^[a-f0-9]{24}$/.test(id)) return new Response("Not found", { status: 404 });
  const image = await callApi(`/media/${id}`).catch(() => null);
  if (!image) return new Response("Image server unavailable", { status: 502 });
  if (!image.ok) return new Response("Not found", { status: 404 });
  return new Response(image.body, {
    headers: {
      "Content-Type": image.headers.get("content-type"),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
