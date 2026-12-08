import { Noto_Sans_Sinhala, Noto_Sans_Tamil, Nunito } from "next/font/google";

const latin = Nunito({ subsets: ["latin"], variable: "--font-latin" });
const sinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  variable: "--font-sinhala",
  preload: false,
});
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-tamil", preload: false });

export const fontClasses = `${latin.variable} ${sinhala.variable} ${tamil.variable}`;
