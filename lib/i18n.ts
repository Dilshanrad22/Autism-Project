import en from "@/content/i18n/en.json";

export const LANGS = ["si", "ta", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Dict = typeof en;
export type Text = Record<Lang, string>;
/** Each language written in its own script, for the switcher. */
export const LANG_NAMES: Text = { si: "සිංහල", ta: "தமிழ்", en: "English" };
