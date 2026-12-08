"use client";
import * as m from "motion/react-m";
import { useCalm } from "@/lib/store";
import { Ali } from "./Ali";
import { Picture } from "./Picture";

/** One small, slow celebration. Runs once and finishes within 2 seconds. */
export function Celebration({ message }: { message: string }) {
  const { calm } = useCalm();
  return (
    <div role="status" className="flex flex-col items-center gap-2 text-center">
      <div className="relative">
        {!calm &&
          [-90, 0, 90].map((x, i) => (
            <m.span
              key={x}
              className="absolute top-6 left-1/2 -ml-4"
              initial={{ opacity: 0, x, y: 30 }}
              animate={{ opacity: [0, 1, 0], y: -30 }}
              transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
            >
              <Picture src="/images/icons/star.svg" className="size-8" />
            </m.span>
          ))}
        <m.div
          animate={calm ? undefined : { rotate: [0, 6, 0, 4, 0] }}
          transition={{ duration: 1.6 }}
        >
          <Ali className="size-28" />
        </m.div>
      </div>
      <p className="text-2xl font-extrabold">{message}</p>
    </div>
  );
}
