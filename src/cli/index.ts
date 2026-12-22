import { parseArgs } from "util";

import { runCheck } from "./check";
import { runInit } from "./init";

const HELP = `Usage: szum-ds <command> [options]

Commands:
  check [paths...]   Check UI code against the design-system rules (default paths: src, app, components, pages)
      --format <text|json>
  init               Add the design-system block to AGENTS.md, import it in CLAUDE.md, enable the Claude Code
                     plugin in .claude/settings.json and add the "ds:check" script
      --skip-claude-settings
`;

async function main(argv: string[]) {
  const [command, ...rest] = argv;
  if (command === "check") {
    const { values, positionals } = parseArgs({
      allowPositionals: true,
      args: rest,
      options: { format: { default: "text", type: "string" } }
    });
    const format = values.format === "json" ? "json" : "text";
    return runCheck(positionals, format);
  }
  if (command === "init") {
    const { values } = parseArgs({ args: rest, options: { "skip-claude-settings": { type: "boolean" } } });
    return runInit(process.cwd(), { claudeSettings: !values["skip-claude-settings"] });
  }
  process.stdout.write(HELP);
  return command && command !== "--help" && command !== "-h" ? 1 : 0;
}

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code;
  },
  (error: unknown) => {
    process.stderr.write(`szum-ds: ${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 2;
  }
);
