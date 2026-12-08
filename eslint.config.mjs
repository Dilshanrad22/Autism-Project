import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const config = [...next, ...ts, prettier, { ignores: [".next/**", "out/**", "next-env.d.ts"] }];
export default config;
