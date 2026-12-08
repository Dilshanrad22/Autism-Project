// Server only. Every file is checked while building, so a typo stops the build.
import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { z } from "zod";
import aboutJson from "@/content/about.json";
import en from "@/content/i18n/en.json";
import si from "@/content/i18n/si.json";
import ta from "@/content/i18n/ta.json";
import numbersJson from "@/content/numbers.json";
import tipsJson from "@/content/parent-tips.json";
import routinesJson from "@/content/routines.json";
import supportJson from "@/content/support.json";
import { LANGS, type Dict, type Lang } from "./i18n";

const str = z.string().trim().min(1);
const langs = { si: str, ta: str, en: str };
const text = z.strictObject(langs);
const image = str.refine((p) => existsSync(path.join(process.cwd(), "public", p)), {
  error: (issue) => `image file not found: public${issue.input}`,
});
const sample = z.boolean().optional();

function check<T>(file: string, schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  throw new Error(`\n\nProblem in content/${file}:\n${z.prettifyError(result.error)}\n`);
}

export const numbers = check(
  "numbers.json",
  z
    .array(
      z.strictObject({
        id: str,
        value: z.int().min(1).max(10),
        ...langs,
        object: text,
        image,
        sample,
      }),
    )
    .min(1),
  numbersJson,
);

export const routines = check(
  "routines.json",
  z
    .array(
      z.strictObject({
        id: z.string().regex(/^[a-z0-9-]+$/, "use only a-z, 0-9 and -"),
        title: text,
        image,
        sample,
        steps: z.array(z.strictObject({ id: str, ...langs, image })).min(1),
      }),
    )
    .min(1),
  routinesJson,
);
export type NumberItem = (typeof numbers)[number];
export type Routine = (typeof routines)[number];

export const tips = check(
  "parent-tips.json",
  z.array(z.strictObject({ id: str, image, title: text, body: text, sample })),
  tipsJson,
);

export const support = check(
  "support.json",
  z.array(z.strictObject({ id: str, image, name: text, description: text, contact: str, sample })),
  supportJson,
);

export const about = check(
  "about.json",
  z.strictObject({
    sample,
    quote: text,
    paragraphs: z.array(text),
    contact: z.strictObject({ email: z.email(), phone: str }),
  }),
  aboutJson,
);

// All three dictionaries must have exactly the same keys as en.json.
const dictSchema = z.strictObject(
  Object.fromEntries(
    Object.entries(en).map(([group, values]) => [
      group,
      z.strictObject(Object.fromEntries(Object.keys(values).map((key) => [key, str]))),
    ]),
  ),
);
const dicts = Object.fromEntries(
  Object.entries({ en, si, ta }).map(([l, d]) => [l, check(`i18n/${l}.json`, dictSchema, d)]),
) as unknown as Record<Lang, Dict>;

export const getDict = (lang: Lang) => dicts[lang];

export async function getPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!(LANGS as readonly string[]).includes(lang)) notFound();
  return { lang: lang as Lang, t: dicts[lang as Lang] };
}
