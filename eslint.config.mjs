import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Gerados dentro das cópias de release guardadas como evidência.
    "output/**/.next/**",
    "output/**/next-env.d.ts",
    // Saídas automáticas de testes; não excluir a árvore output inteira.
    "coverage/**",
    ".playwright-cli/**",
  ]),
]);

export default eslintConfig;
