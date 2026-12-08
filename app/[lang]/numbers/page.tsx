import type { Metadata } from "next";
import Link from "next/link";
import { CountingGame } from "@/components/CountingGame";
import { getPage, numbers } from "@/lib/content";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.nav.numbers };
}

export default async function Numbers({ params }: Props) {
  const { lang, t } = await getPage(params);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>{t.numbers.play}</h1>
        <Link href={`/${lang}/numbers/cards/`} className="btn-soft">
          {t.numbers.cards}
        </Link>
      </div>
      <CountingGame items={numbers} lang={lang} t={t.numbers} />
    </>
  );
}
