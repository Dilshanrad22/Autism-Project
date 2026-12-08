"use client";
import * as m from "motion/react-m";
import { useState } from "react";
import type { NumberItem } from "@/lib/content";
import type { Dict, Lang } from "@/lib/i18n";
import { useCalm } from "@/lib/store";
import { Celebration } from "./Celebration";
import { Picture } from "./Picture";

export function CountingGame({
  items,
  lang,
  t,
}: {
  items: NumberItem[];
  lang: Lang;
  t: Dict["numbers"];
}) {
  const [round, setRound] = useState(0);
  const [tapped, setTapped] = useState<number[]>([]);
  const { calm } = useCalm();
  const item = items[round];
  const count = tapped.length;
  const word = items.find((n) => n.value === count)?.[lang];

  const go = (next: number) => {
    setRound(next);
    setTapped([]);
  };

  return (
    <section className="card flex flex-col items-center gap-5 bg-numbers">
      <p className="text-center font-bold">{t.intro}</p>
      <ul key={item.id} className="stagger flex max-w-2xl flex-wrap justify-center gap-3">
        {Array.from({ length: item.value }, (_, i) => {
          const on = tapped.includes(i);
          return (
            <li key={i}>
              <m.button
                type="button"
                aria-pressed={on}
                aria-label={`${item.object[lang]} ${i + 1}`}
                onClick={() => setTapped((list) => (list.includes(i) ? list : [...list, i]))}
                animate={on && !calm ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                transition={{ duration: 0.4 }}
                className={`cursor-pointer rounded-3xl border-4 p-2 shadow-soft ${on ? "border-primary bg-accent" : "border-surface bg-surface"}`}
              >
                <Picture src={item.image} className="size-20 sm:size-24" />
              </m.button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="flex min-h-32 flex-col items-center">
        <m.span
          key={count}
          initial={calm ? false : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="text-7xl leading-tight font-extrabold"
        >
          {count}
        </m.span>
        <span className="text-2xl font-bold">{word}</span>
      </div>
      {count === item.value && (
        <>
          <Celebration message={t.done} />
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="btn bg-surface" onClick={() => go(round)}>
              {t.again}
            </button>
            <button
              type="button"
              className="btn-primary px-12 text-2xl"
              onClick={() => go((round + 1) % items.length)}
            >
              {t.next} →
            </button>
          </div>
        </>
      )}
    </section>
  );
}
