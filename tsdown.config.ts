import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  // `tsconfig.json` enables `declarationMap`, and no source maps are published.
  dts: { sourcemap: false },
  entry: [
    // Barrel entry — keeps `import { X } from "@szum-tech/design-system"` working.
    "src/components/index.tsx",
    // One entry per component — enables per-component tree-shaking and subpath imports
    // (`@szum-tech/design-system/components/button`). Shared code lands in split chunks.
    "src/components/*/index.tsx",
    "src/utils/index.ts",
    "src/hooks/index.tsx",
    "src/icons/index.tsx"
  ],
  // Keep `.js`/`.cjs` and `.d.ts`/`.d.cts`, which the `exports` map in package.json points at.
  fixedExtension: false,
  format: ["esm", "cjs"],
  minify: true,
  outDir: "dist",
  platform: "neutral",
  sourcemap: false,
  // Without it the target comes from `engines.node`, which describes this repository, not the consumers.
  target: "es2020"
});
