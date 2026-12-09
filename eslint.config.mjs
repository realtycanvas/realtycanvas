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
    // Shelved implementations - not compiled, not routed.
    "archive/**",
    // Generated Prisma client.
    "app/generated/**",
    // Static assets served as-is, including a vendored copy of the Vedic City
    // Goa microsite. Its minified jQuery and Bootstrap bundles accounted for
    // 1,536 of 1,838 lint problems; third-party minified code is not ours to
    // fix and linting it hides the real findings.
    "public/**",
    "vedic-city/**",
    "**/*.min.js",
    // One-off data-import and reporting scripts, run by hand with tsx/node and
    // not part of the build. The folder is gitignored.
    "scripts/**",
  ]),
]);

export default eslintConfig;
