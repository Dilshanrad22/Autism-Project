import Link from "next/link";
import { Ali } from "@/components/Ali";
import { getDict } from "@/lib/content";
import { LANGS, LANG_NAMES } from "@/lib/i18n";

export default function ChooseLanguage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-6 p-6 text-center">
      <Ali className="size-48" />
      <h1>{getDict("en").site.name}</h1>
      <ul className="flex w-full flex-col gap-4">
        {LANGS.map((lang) => (
          <li key={lang}>
            <Link
              href={`/${lang}/`}
              lang={lang}
              hrefLang={lang}
              className="btn-primary w-full py-3 text-2xl"
            >
              {LANG_NAMES[lang]}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
