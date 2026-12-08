import type { Metadata } from "next";
import Link from "next/link";
import { Picture } from "@/components/Picture";
import { getPage, numbers } from "@/lib/content";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.numbers.cards };
}

export default async function Cards({ params }: Props) {
  const { lang, t } = await getPage(params);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>{t.numbers.cards}</h1>
        <Link href={`/${lang}/numbers/`} className="btn-primary">
          {t.numbers.play}
        </Link>
      </div>
      <ul className="stagger grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {numbers.map((n) => (
          <li key={n.id} className="card flex flex-col items-center gap-2 bg-numbers text-center">
            <span className="text-6xl leading-tight font-extrabold">{n.value}</span>
            <span className="text-2xl font-bold">{n[lang]}</span>
            <span aria-hidden="true" className="flex flex-wrap justify-center gap-1">
              {Array.from({ length: n.value }, (_, i) => (
                <Picture key={i} src={n.image} className="size-7" />
              ))}
            </span>
            <span className="text-base">{n.object[lang]}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
