"use client";
import * as m from "motion/react-m";
import type { Routine } from "@/lib/content";
import type { Dict, Lang } from "@/lib/i18n";
import { useCalm, useStored, write } from "@/lib/store";
import { Celebration } from "./Celebration";
import { Picture } from "./Picture";

const today = () => new Date().toLocaleDateString("en-CA");

/** Ticks are kept on this device and start fresh each day. */
export function RoutineSteps({
  routine,
  lang,
  t,
}: {
  routine: Routine;
  lang: Lang;
  t: Dict["routines"];
}) {
  const key = `routine:${routine.id}`;
  const stored = useStored(key);
  const { calm } = useCalm();

  let done: string[] = [];
  try {
    const saved = JSON.parse(stored ?? "null");
    if (saved?.date === today()) {
      done = saved.done.filter((id: string) => routine.steps.some((s) => s.id === id));
    }
  } catch {}

  const save = (ids: string[]) => write(key, JSON.stringify({ date: today(), done: ids }));
  const ratio = done.length / routine.steps.length;

  return (
    <>
      <div className="no-print flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={t.progress}
          aria-valuemin={0}
          aria-valuemax={routine.steps.length}
          aria-valuenow={done.length}
          className="h-5 flex-1 overflow-hidden rounded-full bg-surface shadow-soft"
        >
          <m.div
            className="h-full origin-left rounded-full bg-success-strong"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: ratio }}
            transition={{ duration: calm ? 0 : 0.5, ease: "easeOut" }}
          />
        </div>
        <span className="font-bold">
          {done.length}/{routine.steps.length}
        </span>
      </div>
      <ol className="print-steps stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {routine.steps.map((step, i) => {
          const on = done.includes(step.id);
          return (
            <li
              key={step.id}
              className={`card flex flex-col items-center gap-3 border-4 text-center ${on ? "border-success-strong" : "border-surface"}`}
            >
              <span className="self-start rounded-full bg-routines px-4 font-extrabold">
                {i + 1}
              </span>
              <Picture src={step.image} className="size-28" />
              <p className="text-xl font-bold">{step[lang]}</p>
              <span aria-hidden="true" className="hidden size-10 rounded-lg border-2 print:block" />
              <button
                type="button"
                aria-pressed={on}
                aria-label={`${t.done}: ${step[lang]}`}
                onClick={() => save(on ? done.filter((id) => id !== step.id) : [...done, step.id])}
                className={`no-print btn w-full ${on ? "bg-success-strong text-surface" : "bg-routines"}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-7 fill-none stroke-current"
                  strokeWidth="3"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {on ? (
                    <m.path
                      d="M5 13l5 5L19 7"
                      initial={calm ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  ) : (
                    <rect x="2" y="2" width="20" height="20" rx="6" />
                  )}
                </svg>
                {t.done}
              </button>
            </li>
          );
        })}
      </ol>
      {ratio === 1 && (
        <div className="no-print">
          <Celebration message={t.complete} />
        </div>
      )}
      <div className="no-print flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-soft" onClick={() => save([])}>
          {t.reset}
        </button>
        <button type="button" className="btn-primary" onClick={() => window.print()}>
          {t.print}
        </button>
      </div>
    </>
  );
}
