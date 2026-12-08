"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { LANGS, LANG_NAMES, type Dict, type Lang } from "@/lib/i18n";
import { useCalm, write } from "@/lib/store";
import { Ali } from "./Ali";
import { Picture } from "./Picture";

const SECTIONS = [
  { key: "home", path: "", icon: "quiet" },
  { key: "numbers", path: "numbers/", icon: "numbers" },
  { key: "routines", path: "routines/", icon: "calendar" },
  { key: "parents", path: "parents/", icon: "heart" },
  { key: "about", path: "about/", icon: "info" },
] as const;

export function Header({ lang, t }: { lang: Lang; t: Dict }) {
  const pathname = usePathname();
  const { calm, locked } = useCalm();
  const rest = pathname.split("/").slice(2).join("/");

  useEffect(() => {
    document.documentElement.dataset.calm = String(calm);
  }, [calm]);

  const nav = (className: string) => (
    <nav aria-label={t.nav.label} className={className}>
      <ul className="flex justify-around gap-1">
        {SECTIONS.map((s) => {
          const active = s.path ? rest.startsWith(s.path) : rest === "";
          return (
            <li key={s.key} className="min-w-0 flex-1">
              <Link
                href={`/${lang}/${s.path}`}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center rounded-2xl sm:px-1 text-center text-[0.6875rem] leading-tight font-bold wrap-anywhere sm:text-sm lg:px-3 ${active ? "bg-primary-soft" : "hover:bg-primary-soft"}`}
              >
                <Picture src={`/images/icons/${s.icon}.svg`} className="size-7" />
                {t.nav[s.key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <>
      <header className="bg-surface shadow-soft">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-2">
          {/* Replace <Ali> with the club logo when it is ready. */}
          <Link
            href={`/${lang}/`}
            className="flex min-h-16 min-w-0 flex-1 items-center gap-2 leading-tight font-extrabold"
          >
            <Ali className="size-12 shrink-0" />
            <span className="max-w-44">{t.site.name}</span>
          </Link>
          {nav("order-last hidden w-full md:block")}
          <button
            type="button"
            aria-pressed={calm}
            disabled={locked}
            onClick={() => write("calm", String(!calm))}
            className={`btn flex-col gap-0 px-3 text-xs leading-tight ${calm ? "bg-primary text-surface" : "bg-primary-soft"}`}
          >
            <span>{t.calm.label}</span>
            <span>{calm ? t.calm.on : t.calm.off}</span>
          </button>
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex w-full gap-1 rounded-full bg-background p-1 sm:w-auto"
          >
            {LANGS.map((l) => (
              <Link
                key={l}
                href={`/${l}/${rest}`}
                lang={l}
                hrefLang={l}
                aria-current={l === lang ? "true" : undefined}
                className={`flex min-h-16 flex-1 items-center justify-center rounded-full px-4 font-bold sm:flex-none ${l === lang ? "bg-primary text-surface" : "hover:bg-primary-soft"}`}
              >
                {LANG_NAMES[l]}
              </Link>
            ))}
          </div>
        </div>
      </header>
      {nav("fixed inset-x-0 bottom-0 z-10 bg-surface p-1 shadow-lift md:hidden")}
    </>
  );
}
