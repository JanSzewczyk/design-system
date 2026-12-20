import { defineConfig } from "tsup";

// The `szum-ds` CLI (bin). Built separately from the library so the library build's `clean` cannot remove it.
export default defineConfig({
  banner: { js: "#!/usr/bin/env node" },
  bundle: true,
  clean: false,
  dts: false,
  entry: { "cli/index": "src/cli/index.ts" },
  // @babel/parser is bundled, so the CLI runs whatever TypeScript version the consumer has.
  format: ["esm"],
  outDir: "dist",
  platform: "node",
  target: "node22"
});
