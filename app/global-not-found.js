import NotFoundPage from "@/components/pages/NotFoundPage";
import { fonts } from "./fonts";
import "./globals.css";

export const metadata = { title: "404 | Fire Prayer Vision Ministries" };

/** For addresses outside every page. app/(ta)/not-found.js and app/en/not-found.js serve notFound() inside a page. */
export default function GlobalNotFound() {
  return (
    <html lang="ta" className={fonts}>
      <body className="bg-paper font-sans text-ink antialiased">
        <NotFoundPage />
      </body>
    </html>
  );
}
