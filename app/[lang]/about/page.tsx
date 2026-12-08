import type { Metadata } from "next";
import { Picture } from "@/components/Picture";
import { about, getPage } from "@/lib/content";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.nav.about };
}

export default async function About({ params }: Props) {
  const { lang, t } = await getPage(params);
  return (
    <>
      <h1>{t.about.project}</h1>
      <blockquote className="card bg-about text-center text-2xl font-bold">
        “{about.quote[lang]}”
      </blockquote>
      <section className="card flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Picture src="/images/icons/people.svg" className="size-14" />
          <h2>{t.site.club}</h2>
        </div>
        {about.paragraphs.map((p) => (
          <p key={p.en} className="max-w-prose">
            {p[lang]}
          </p>
        ))}
      </section>
      <section className="card bg-about">
        <h2>{t.about.involved}</h2>
        <p className="mb-2 font-bold">{t.about.contact}</p>
        <p>
          {t.about.email}: {about.contact.email}
        </p>
        <p>
          {t.about.phone}: {about.contact.phone}
        </p>
      </section>
    </>
  );
}
