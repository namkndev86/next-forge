/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: ["./base.js"],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    sourceType: "module",
    ecmaVersion: "latest",
  },
  plugins: ["boundaries", "import", "@next/next"],
  settings: {
    "import/resolver": {
      typescript: {
        alwaysTryTypes: true,
      },
    },
    "boundaries/include": ["src/**/*"],
    "boundaries/elements": [
      {
        type: "app",
        pattern: "src/app/**/*",
        mode: "full",
      },
      {
        type: "modules",
        pattern: "src/modules/*/**/*",
        capture: ["moduleName"],
        mode: "full",
      },
      {
        type: "shared",
        pattern: "src/shared/**/*",
        mode: "full",
      },
      {
        type: "core",
        pattern: "src/core/**/*",
        mode: "full",
      },
    ],
  },
  rules: {
    // Next.js recommended rules
    "@next/next/no-html-link-for-pages": "error",
    "@next/next/no-img-element": "warn",

    // Circular dependency detection
    "import/no-cycle": ["error", { maxDepth: 10 }],

    // Strict boundary enforcement between layers
    "boundaries/element-types": [
      "error",
      {
        default: "disallow",
        rules: [
          // Routing app layer can import internal app files, modules, shared, and core
          {
            from: ["app"],
            allow: ["app", "modules", "shared", "core"],
          },
          // Modules can import shared, core, and internal module files
          {
            from: ["modules"],
            allow: [
              "shared",
              "core",
              ["modules", { moduleName: "${from.moduleName}" }],
            ],
          },
          // Shared can only import internal shared components
          {
            from: ["shared"],
            allow: ["shared"],
          },
          // Core can only import internal core infrastructure
          {
            from: ["core"],
            allow: ["core"],
          },
        ],
      },
    ],
  },
};
