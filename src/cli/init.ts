import fs from "fs/promises";
import path from "path";

const BEGIN = "<!-- BEGIN @szum-tech/design-system -->";
const END = "<!-- END @szum-tech/design-system -->";
const MARKETPLACE = "szum-tech";
const MARKETPLACE_REPO = "JanSzewczyk/claude-plugins";
const PLUGIN = `design@${MARKETPLACE}`;

export function agentsBlock(runScript: string) {
  return [
    BEGIN,
    "## UI: @szum-tech/design-system",
    "",
    "Build all UI with `@szum-tech/design-system`.",
    "",
    `1. Before UI work, use the \`implement-design\` skill (plugin \`${PLUGIN}\`).`,
    "2. Before using a component, read `node_modules/@szum-tech/design-system/agent/index.md` and the component's file in `agent/components/`.",
    "3. Import only from `@szum-tech/design-system` and its public subpaths. Do not build your own version of a component that exists.",
    "4. Colors, typography and radius only from the tokens and utilities in `agent/foundations.md`: no hex, no Tailwind palette colors, plain `rounded`.",
    "5. There are no `Box`, `Flex`, `Stack`, `Text` or `Heading` components: lay out with Tailwind `flex` / `grid` and `gap-*`, style text with `text-heading-*` and `text-body-*`.",
    "6. A component or variant is missing: stop and describe what is missing instead of working around it.",
    "",
    `A UI task is done when \`${runScript}\` passes.`,
    END
  ].join("\n");
}

/** Inserts the block, or replaces the one between the markers, leaving the rest of the file as it is. */
export function upsertBlock(content: string, block: string) {
  const start = content.indexOf(BEGIN);
  const end = content.indexOf(END);
  if (start !== -1 && end > start) {
    return content.slice(0, start) + block + content.slice(end + END.length);
  }
  if (!content.trim()) return `${block}\n`;
  return `${content.replace(/\s*$/, "")}\n\n${block}\n`;
}

/** Makes Claude Code read AGENTS.md: CLAUDE.md must import it. */
export function ensureAgentsImport(content: string | undefined) {
  if (content === undefined) return "@AGENTS.md\n";
  if (/^@AGENTS\.md\s*$/m.test(content)) return content;
  return `@AGENTS.md\n\n${content}`;
}

type Settings = {
  extraKnownMarketplaces?: Record<string, unknown>;
  enabledPlugins?: Record<string, boolean>;
  [key: string]: unknown;
};

export function mergeSettings(settings: Settings): Settings {
  return {
    ...settings,
    enabledPlugins: { ...settings.enabledPlugins, [PLUGIN]: true },
    extraKnownMarketplaces: {
      ...settings.extraKnownMarketplaces,
      [MARKETPLACE]: settings.extraKnownMarketplaces?.[MARKETPLACE] ?? {
        source: { repo: MARKETPLACE_REPO, source: "github" }
      }
    }
  };
}

type PackageJson = { scripts?: Record<string, string>; [key: string]: unknown };

export function addCheckScript(pkg: PackageJson): PackageJson {
  if (pkg.scripts?.["ds:check"]) return pkg;
  return { ...pkg, scripts: { ...pkg.scripts, "ds:check": "szum-ds check" } };
}

async function exists(file: string) {
  return Boolean(await fs.stat(file).catch(() => undefined));
}

async function readOptional(file: string) {
  return fs.readFile(file, "utf8").catch(() => undefined);
}

async function runScriptFor(cwd: string) {
  if (await exists(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm ds:check";
  if (await exists(path.join(cwd, "yarn.lock"))) return "yarn ds:check";
  if ((await exists(path.join(cwd, "bun.lock"))) || (await exists(path.join(cwd, "bun.lockb")))) {
    return "bun run ds:check";
  }
  return "npm run ds:check";
}

async function write(file: string, next: string, previous: string | undefined, changes: string[]) {
  if (next === previous) return;
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, next, "utf8");
  changes.push(path.basename(path.dirname(file)) === ".claude" ? ".claude/settings.json" : path.basename(file));
}

export async function runInit(cwd: string, options: { claudeSettings: boolean }): Promise<number> {
  const changes: string[] = [];
  const runScript = await runScriptFor(cwd);

  const agentsFile = path.join(cwd, "AGENTS.md");
  const agents = await readOptional(agentsFile);
  await write(agentsFile, upsertBlock(agents ?? "", agentsBlock(runScript)), agents, changes);

  const claudeFile = path.join(cwd, "CLAUDE.md");
  const claude = await readOptional(claudeFile);
  await write(claudeFile, ensureAgentsImport(claude), claude, changes);

  if (options.claudeSettings) {
    const settingsFile = path.join(cwd, ".claude", "settings.json");
    const settings = await readOptional(settingsFile);
    const next = `${JSON.stringify(mergeSettings(settings ? JSON.parse(settings) : {}), null, 2)}\n`;
    await write(settingsFile, next, settings, changes);
  }

  const packageFile = path.join(cwd, "package.json");
  const pkg = await readOptional(packageFile);
  if (pkg) {
    const parsed = JSON.parse(pkg) as PackageJson;
    const next = addCheckScript(parsed);
    if (next !== parsed) await write(packageFile, `${JSON.stringify(next, null, 2)}\n`, pkg, changes);
  }

  const lines = [changes.length ? `Updated: ${changes.join(", ")}.` : "Everything is already set up."];
  if (options.claudeSettings) {
    lines.push(
      "",
      "Each person installs the Claude Code plugin once per clone:",
      `  claude plugin install ${PLUGIN} --scope project`
    );
  }
  process.stdout.write(`${lines.join("\n")}\n`);
  return 0;
}
