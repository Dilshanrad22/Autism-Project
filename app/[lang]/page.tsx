import Link from "next/link";
import { Ali } from "@/components/Ali";
import { Picture } from "@/components/Picture";
import { getPage } from "@/lib/content";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, t } = await getPage(params);
  const tiles = [
    { href: "numbers", label: t.nav.numbers, icon: "numbers", color: "bg-numbers" },
    { href: "routines", label: t.nav.routines, icon: "calendar", color: "bg-routines" },
    { href: "parents", label: t.nav.parents, icon: "heart", color: "bg-parents" },
    { href: "about", label: t.nav.about, icon: "info", color: "bg-about" },
  ];
  const steps = [
    { label: t.home.step1, icon: "picture" },
    { label: t.home.step2, icon: "star" },
    { label: t.home.step3, icon: "clock" },
  ];
  const soon = [
    { label: t.home.words, icon: "language" },
    { label: t.home.games, icon: "games" },
    { label: t.home.feelings, icon: "feelings" },
  ];
  return (
    <>
      <section className="card flex flex-col items-center gap-4 bg-primary-soft text-center md:flex-row md:px-12 md:text-left">
        <Ali breathing className="size-44 shrink-0 md:size-60" />
        <div>
          <p className="font-bold">{t.site.tagline}</p>
          <h1>{t.site.name}</h1>
          <p className="mt-3 text-2xl">{t.home.welcome}</p>
        </div>
      </section>
      <ul className="stagger grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((tile) => (
          <li key={tile.href} className="flex">
            <Link
              href={`/${lang}/${tile.href}/`}
              className={`tile flex w-full flex-col items-center gap-3 py-8 text-center text-xl font-extrabold wrap-anywhere sm:text-2xl ${tile.color}`}
            >
              <Picture src={`/images/icons/${tile.icon}.svg`} className="size-24" />
              {tile.label}
            </Link>
          </li>
        ))}
      </ul>
      <section className="card">
        <h2 className="mb-4 text-center">{t.home.how}</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.icon} className="flex items-center gap-3 sm:flex-col sm:text-center">
              <Picture src={`/images/icons/${s.icon}.svg`} className="size-16" />
              <span className="font-bold">{s.label}</span>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2 className="mb-4 text-center">{t.home.soon}</h2>
        <ul className="grid grid-cols-3 gap-3">
          {soon.map((s) => (
            <li
              key={s.icon}
              className="flex flex-col items-center gap-2 rounded-3xl border-4 border-dashed border-primary-soft p-3 text-center text-base wrap-anywhere"
            >
              <Picture src={`/images/icons/${s.icon}.svg`} className="size-14" />
              <span className="font-bold">{s.label}</span>
              <span className="text-muted">{t.home.soon}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
