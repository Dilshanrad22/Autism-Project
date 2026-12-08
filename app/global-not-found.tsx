import Link from "next/link";
import { Ali } from "@/components/Ali";
import { getDict } from "@/lib/content";
import { LANGS } from "@/lib/i18n";
import { fontClasses } from "./fonts";
import "./globals.css";

export const metadata = { title: "We All Belong Together" };

export default function NotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
          <Ali className="size-40" />
          {LANGS.map((lang) => (
            <Link key={lang} href={`/${lang}/`} lang={lang} className="btn-soft">
              {getDict(lang).notFound.title}
            </Link>
          ))}
        </main>
      </body>
    </html>
  );
}
