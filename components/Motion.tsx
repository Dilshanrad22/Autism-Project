"use client";
import { LazyMotion, domAnimation } from "motion/react";

export function Motion({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
