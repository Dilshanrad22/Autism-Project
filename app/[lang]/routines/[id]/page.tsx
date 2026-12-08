import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RoutineSteps } from "@/components/RoutineSteps";
import { getPage, routines } from "@/lib/content";

type Props = { params: Promise<{ lang: string; id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => routines.map((r) => ({ id: r.id }));

async function load(params: Props["params"]) {
  const { id } = await params;
  const routine = routines.find((r) => r.id === id) ?? notFound();
  return { routine, ...(await getPage(params)) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { routine, lang } = await load(params);
  return { title: routine.title[lang] };
}

export default async function RoutinePage({ params }: Props) {
  const { routine, lang, t } = await load(params);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>{routine.title[lang]}</h1>
        <Link href={`/${lang}/routines/`} className="no-print btn-soft">
          ← {t.routines.back}
        </Link>
      </div>
      <RoutineSteps routine={routine} lang={lang} t={t.routines} />
    </>
  );
}
