import type { Metadata } from "next";
import Link from "next/link";
import { Picture } from "@/components/Picture";
import { getPage, routines } from "@/lib/content";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.nav.routines };
}

export default async function Routines({ params }: Props) {
  const { lang, t } = await getPage(params);
  return (
    <>
      <div>
        <h1>{t.nav.routines}</h1>
        <p>{t.routines.intro}</p>
      </div>
      <ul className="stagger grid gap-4 sm:grid-cols-3">
        {routines.map((r) => (
          <li key={r.id} className="flex">
            <Link
              href={`/${lang}/routines/${r.id}/`}
              className="tile flex w-full flex-col items-center gap-3 bg-routines py-8 text-center text-2xl font-extrabold"
            >
              <Picture src={r.image} className="size-28" />
              {r.title[lang]}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
