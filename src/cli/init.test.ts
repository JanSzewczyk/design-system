import fs from "fs/promises";
import os from "os";
import path from "path";

import { addCheckScript, agentsBlock, ensureAgentsImport, runInit, upsertBlock } from "./init";

describe("szum-ds init", () => {
  const block = agentsBlock("npm run ds:check");

  test("the block is wrapped in markers and names the check script", () => {
    expect(block.startsWith("<!-- BEGIN @szum-tech/design-system -->")).toBe(true);
    expect(block.endsWith("<!-- END @szum-tech/design-system -->")).toBe(true);
    expect(block).toContain("`npm run ds:check` passes");
  });

  test("upsertBlock appends to an existing AGENTS.md and replaces only its own block", () => {
    const first = upsertBlock("# Project\n\nRules.\n", block);
    expect(first).toBe(`# Project\n\nRules.\n\n${block}\n`);
    expect(upsertBlock(first, block)).toBe(first);

    const updated = upsertBlock(`${first}\n## After\n`, agentsBlock("pnpm ds:check"));
    expect(updated).toContain("`pnpm ds:check` passes");
    expect(updated).not.toContain("`npm run ds:check` passes");
    expect(updated.startsWith("# Project")).toBe(true);
    expect(updated).toContain("## After");
  });

  test("upsertBlock creates the file content when it is empty", () => {
    expect(upsertBlock("", block)).toBe(`${block}\n`);
  });

  test("ensureAgentsImport adds @AGENTS.md once", () => {
    expect(ensureAgentsImport(undefined)).toBe("@AGENTS.md\n");
    expect(ensureAgentsImport("# Rules\n")).toBe("@AGENTS.md\n\n# Rules\n");
    expect(ensureAgentsImport("@AGENTS.md\n\n# Rules\n")).toBe("@AGENTS.md\n\n# Rules\n");
  });

  test("addCheckScript adds ds:check once and keeps a custom one", () => {
    expect(addCheckScript({ scripts: { dev: "next dev" } }).scripts).toEqual({
      dev: "next dev",
      "ds:check": "szum-ds check"
    });
    const custom = { scripts: { "ds:check": "szum-ds check app" } };
    expect(addCheckScript(custom)).toBe(custom);
  });

  describe("runInit", () => {
    let cwd: string;
    function read(file: string) {
      return fs.readFile(path.join(cwd, file), "utf8");
    }

    beforeEach(async () => {
      cwd = await fs.mkdtemp(path.join(os.tmpdir(), "szum-ds-init-"));
      await fs.writeFile(path.join(cwd, "package.json"), "{}");
      vi.spyOn(process.stdout, "write").mockReturnValue(true);
    });

    afterEach(async () => {
      vi.restoreAllMocks();
      await fs.rm(cwd, { force: true, recursive: true });
    });

    test("writes the project files and creates no .claude directory", async () => {
      await runInit(cwd);

      expect((await fs.readdir(cwd)).sort()).toEqual(["AGENTS.md", "CLAUDE.md", "package.json"]);
      expect(await read("package.json")).toContain('"ds:check": "szum-ds check"');
    });

    test("leaves an existing .claude/settings.json untouched", async () => {
      const settings = '{"permissions":{"allow":["Bash(ls)"]}}';
      await fs.mkdir(path.join(cwd, ".claude"));
      await fs.writeFile(path.join(cwd, ".claude", "settings.json"), settings);

      await runInit(cwd);

      expect(await read(".claude/settings.json")).toBe(settings);
    });
  });
});
