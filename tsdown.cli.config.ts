import { defineConfig } from "tsdown";

// The `szum-ds` CLI (bin). Built separately from the library so the library build's `clean` cannot remove it.
export default defineConfig({
  banner: { js: "#!/usr/bin/env node" },
  clean: false,
  dts: false,
  // @babel/parser is bundled, so the CLI runs whatever TypeScript version the consumer has.
  entry: { "cli/index": "src/cli/index.ts" },
  fixedExtension: false,
  format: ["esm"],
  outDir: "dist",
  platform: "node",
  target: "node22"
});
