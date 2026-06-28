/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: ["eslint:recommended"],
  env: {
    browser: true,
    node: true,
    es2022: true,
  },
  globals: {
    React: "readonly",
    JSX: "readonly",
  },
  rules: {
    "no-console": ["warn", { allow: ["warn", "error"] }],
  },
  ignorePatterns: ["node_modules/", "dist/", ".next/"],
};
