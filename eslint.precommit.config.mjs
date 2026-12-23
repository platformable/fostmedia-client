// Used only by the pre-commit hook (lint-staged): blocks stray console calls
// without failing commits on unrelated pre-existing lint errors.
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import nextPlugin from "@next/eslint-plugin-next";

export default [
  {
    files: ["**/*.{js,jsx,ts,tsx,mjs}"],
    // Registered (not enabled) so `eslint-disable` comments naming their
    // rules resolve instead of failing with "Definition for rule not found".
    plugins: { "@typescript-eslint": tsPlugin, "@next/next": nextPlugin },
    languageOptions: {
      parser: tsParser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    linterOptions: { reportUnusedDisableDirectives: "off" },
    rules: {
      "no-console": ["error", { allow: ["warn", "error"] }],
    },
  },
];
