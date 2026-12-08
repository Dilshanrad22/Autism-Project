import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { getPage } from "@/lib/content";
import { LANGS } from "@/lib/i18n";
import { fontClasses } from "../fonts";
import "../globals.css";

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await getPage(params);
  return {
    title: { default: t.site.name, template: `%s · ${t.site.name}` },
    description: t.site.description,
  };
}

// Applies the saved Calm mode before the first paint.
const calmScript = `try{if(localStorage.getItem("calm")==="true"||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.calm="true"}catch(e){}`;

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang, t } = await getPage(params);
  return (
    <html lang={lang} className={fontClasses} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: calmScript }} />
      </head>
      <body className="flex min-h-screen flex-col pb-24 md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-4 focus:font-bold">
          {t.nav.skip}
        </a>
        <Motion>
          <Header lang={lang} t={t} />
          <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
            {children}
          </main>
        </Motion>
        <footer className="px-4 py-6 text-center text-base text-muted">
          <p>© {t.site.club}</p>
          <p>{t.footer.credit}</p>
        </footer>
      </body>
    </html>
  );
}
