import type { Metadata } from "next";
import { fontClasses } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "We All Belong Together · Virtual Library",
  description:
    "A free, calm learning site for children with autism and their parents in Sri Lanka.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
