import { addCheckScript, agentsBlock, ensureAgentsImport, mergeSettings, upsertBlock } from "./init";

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

  test("mergeSettings enables the plugin and keeps existing settings", () => {
    const merged = mergeSettings({
      enabledPlugins: { "other@x": true },
      extraKnownMarketplaces: { x: { source: { repo: "a/b", source: "github" } } },
      permissions: { allow: ["Bash(ls)"] }
    });
    expect(merged).toEqual({
      enabledPlugins: { "design@szum-tech": true, "other@x": true },
      extraKnownMarketplaces: {
        "szum-tech": { source: { repo: "JanSzewczyk/claude-plugins", source: "github" } },
        x: { source: { repo: "a/b", source: "github" } }
      },
      permissions: { allow: ["Bash(ls)"] }
    });
    expect(mergeSettings(merged)).toEqual(merged);
  });

  test("addCheckScript adds ds:check once and keeps a custom one", () => {
    expect(addCheckScript({ scripts: { dev: "next dev" } }).scripts).toEqual({
      dev: "next dev",
      "ds:check": "szum-ds check"
    });
    const custom = { scripts: { "ds:check": "szum-ds check app" } };
    expect(addCheckScript(custom)).toBe(custom);
  });
});
