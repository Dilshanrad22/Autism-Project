import type { Metadata } from "next";
import { Picture } from "@/components/Picture";
import { getPage, support, tips } from "@/lib/content";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.nav.parents };
}

export default async function Parents({ params }: Props) {
  const { lang, t } = await getPage(params);
  const use = [t.parents.use1, t.parents.use2, t.parents.use3, t.parents.use4];
  return (
    <>
      <h1>{t.parents.tips}</h1>
      <ul className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tips.map((tip) => (
          <li key={tip.id} className="card flex flex-col items-center gap-2 bg-parents text-center">
            <Picture src={tip.image} />
            <h2 className="text-xl">{tip.title[lang]}</h2>
            <p>{tip.body[lang]}</p>
          </li>
        ))}
      </ul>
      <section className="card">
        <h2 className="mb-4">{t.parents.use}</h2>
        <ol className="flex flex-col gap-3">
          {use.map((line, i) => (
            <li key={line} className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-parents font-extrabold">
                {i + 1}
              </span>
              {line}
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2>{t.parents.support}</h2>
        <p className="mb-4 text-muted">{t.parents.sample}</p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {support.map((s) => (
            <li key={s.id} className="card flex items-start gap-4">
              <Picture src={s.image} className="size-14 shrink-0" />
              <div>
                <h3 className="font-extrabold">{s.name[lang]}</h3>
                <p>{s.description[lang]}</p>
                <p className="font-bold">{s.contact}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
