// Builds `agent/` — the component documentation that ships in the npm package for AI agents working in
// consumer repositories. Sources: the Storybook components manifest (props from react-component-meta,
// story snippets), the component MDX pages, the token CSS files and hand-written files in `src/agent/`.
// Run after `storybook build`: node src/scripts/build-agent-docs.ts [storybook-static] [out-dir]
import fs from "fs/promises";
import path from "path";

const PACKAGE_NAME = "@szum-tech/design-system";
const MAX_EXAMPLES = 6;

type DocgenProp = {
  name: string;
  required?: boolean;
  description?: string;
  defaultValue?: { value: string } | null;
  type?: { name: string; raw?: string; value?: Array<{ value: string }> };
  declarations?: Array<{ fileName: string }>;
};

type Docgen = {
  description?: string;
  jsDocTags?: Record<string, string | Array<string>>;
  reactComponentMeta?: { displayName?: string; description?: string; props?: Record<string, DocgenProp> };
};

type StorySnippet = { id: string; name: string; snippet?: string };

/** Decides whether a story snippet is good enough to show the agent as an example. */
type AcceptExample = (story: StorySnippet) => boolean;
const acceptAll: AcceptExample = () => true;

export type ComponentSource = {
  /** Manifest id, e.g. `components-button`. */
  id: string;
  /** Main component name, e.g. `Button`. */
  name: string;
  /** Component folder under `src/components`, e.g. `button`. */
  dir: string;
  docgen: Docgen | undefined;
  stories: Array<StorySnippet>;
  mdx: string | undefined;
  exports: { components: Array<string>; hooks: Array<string> };
  inBarrel: boolean;
};

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function importPath(source: Pick<ComponentSource, "dir" | "inBarrel">) {
  return source.inBarrel ? PACKAGE_NAME : `${PACKAGE_NAME}/components/${source.dir}`;
}

export function cleanSnippet(snippet: string) {
  return snippet.replace(/\bfn\(\)/g, "() => {}").trim();
}

/** Finds the story snippet for a story export name such as `WithIcon` (story id `...--with-icon`). */
export function findStory(stories: Array<StorySnippet>, exportName: string) {
  const wanted = normalize(exportName);
  return stories.find((story) => normalize(story.id.split("--")[1] ?? "") === wanted);
}

export function summaryOf(source: Pick<ComponentSource, "docgen" | "mdx">) {
  const subtitle = source.mdx?.match(/<Subtitle>([\s\S]*?)<\/Subtitle>/)?.[1];
  if (subtitle) return subtitle.trim();
  const tag = source.docgen?.jsDocTags?.summary;
  if (tag) return (Array.isArray(tag) ? tag.join(" ") : tag).trim();
  const description = source.docgen?.description || source.docgen?.reactComponentMeta?.description;
  return description?.split("\n")[0]?.trim() ?? "";
}

function escapeCell(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\|/g, "\\|")
    .replace(/\s*\n\s*/g, " ")
    .trim();
}

function typeOf(prop: DocgenProp) {
  const type = prop.type;
  if (!type) return "";
  if (type.name === "enum" && type.value?.length) return type.value.map((v) => v.value).join(" | ");
  return type.raw ?? type.name;
}

/** Props declared by the component or its primitive; props inherited from `@types/react` are left out. */
export function ownProps(docgen: Docgen | undefined) {
  const props = Object.values(docgen?.reactComponentMeta?.props ?? {});
  return props.filter(
    (prop) =>
      !prop.declarations?.length ||
      prop.declarations.some((declaration) => !declaration.fileName.includes("node_modules/@types/react"))
  );
}

export function renderPropsTable(name: string, docgen: Docgen | undefined) {
  const props = ownProps(docgen);
  if (!props.length) return "";
  const rows = props.map((prop) => {
    const cells = [
      `\`${prop.name}\`${prop.required ? " (required)" : ""}`,
      `\`${escapeCell(typeOf(prop))}\``,
      prop.defaultValue?.value ? `\`${escapeCell(prop.defaultValue.value)}\`` : "",
      escapeCell(prop.description ?? "")
    ];
    return `| ${cells.join(" | ")} |`;
  });
  return [
    `### ${name} props`,
    "",
    "| Prop | Type | Default | Description |",
    "| --- | --- | --- | --- |",
    ...rows
  ].join("\n");
}

/** Removes HTML tags, repeating until none is left so a nested `<<b>script>` cannot leave a tag behind. */
export function stripTags(html: string) {
  let text = html;
  let previous: string;
  do {
    previous = text;
    text = text.replace(/<[^>]*>/g, "");
  } while (text !== previous);
  return text.replace(/[<>]/g, "");
}

/** Converts an HTML `<table>` from an MDX page to a Markdown table. */
export function htmlTableToMarkdown(html: string) {
  const rows = [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((row) =>
    [...row[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((cell) =>
      escapeCell(
        stripTags(cell[1].replace(/\{"\s*"\}/g, " ").replace(/<code>([\s\S]*?)<\/code>/g, "`$1`")).replace(/\s+/g, " ")
      )
    )
  );
  if (!rows.length) return "";
  const [header, ...body] = rows;
  return [
    `| ${header.join(" | ")} |`,
    `| ${header.map(() => "---").join(" | ")} |`,
    ...body.map((row) => `| ${row.join(" | ")} |`)
  ].join("\n");
}

function codeBlock(code: string, language = "tsx") {
  return `\`\`\`${language}\n${code}\n\`\`\``;
}

/** Turns a component MDX page into plain Markdown: story canvases become their code, ArgTypes the props table. */
export function mdxToMarkdown(mdx: string, source: ComponentSource, acceptExample: AcceptExample = acceptAll) {
  const output: Array<string> = [];
  const lines = mdx.split("\n");
  let inFence = false;
  let table: Array<string> | null = null;

  for (const line of lines) {
    if (line.trimStart().startsWith("```")) inFence = !inFence;
    if (inFence || line.trimStart().startsWith("```")) {
      output.push(line);
      continue;
    }
    if (table) {
      table.push(line);
      if (line.includes("</table>")) {
        output.push(htmlTableToMarkdown(table.join("\n")));
        table = null;
      }
      continue;
    }
    const trimmed = line.trim();
    if (trimmed.startsWith("<table")) {
      table = [line];
      continue;
    }
    if (/^import\s/.test(trimmed) || /^<(Meta|Controls)\b/.test(trimmed)) continue;

    const title = trimmed.match(/^<Title>(.*)<\/Title>$/);
    if (title) {
      output.push(`# ${title[1]}`, "");
      continue;
    }
    const subtitle = trimmed.match(/^<Subtitle>(.*)<\/Subtitle>$/);
    if (subtitle) {
      output.push(subtitle[1], "", `Import from \`${importPath(source)}\`.`);
      continue;
    }
    const canvas = trimmed.match(/^<Canvas\s+of=\{\w+\.(\w+)\}\s*\/>$/);
    if (canvas) {
      const story = canvas[1] === "Playground" ? undefined : findStory(source.stories, canvas[1]);
      if (story?.snippet && acceptExample(story)) output.push(codeBlock(cleanSnippet(story.snippet)));
      continue;
    }
    if (/^<ArgTypes\b/.test(trimmed)) {
      output.push(renderPropsTable(source.name, source.docgen));
      continue;
    }
    output.push(line);
  }

  return output.join("\n");
}

function renderExports(source: ComponentSource) {
  const { components, hooks } = source.exports;
  const names = [...components, ...hooks];
  if (!names.length) return "";
  return [
    "## Import",
    "",
    codeBlock(`import { ${names.join(", ")} } from "${importPath(source)}";`),
    "",
    components.length > 1 ? `Parts: ${components.map((name) => `\`${name}\``).join(", ")}.` : ""
  ]
    .join("\n")
    .trim();
}

/** True when every JSX component in the snippet is a design-system export or an icon, so the example runs as is. */
export function isSelfContained(snippet: string, knownNames: Set<string>) {
  const tags = [...snippet.matchAll(/<([A-Z]\w*)/g)].map((match) => match[1]);
  return tags.every((tag) => knownNames.has(tag) || tag.endsWith("Icon"));
}

function renderGenerated(source: ComponentSource, knownNames: Set<string>, acceptExample: AcceptExample) {
  const examples = source.stories
    .filter((story) => story.snippet && !/playground|interaction ?test/i.test(story.name))
    .filter((story) => isSelfContained(story.snippet ?? "", knownNames))
    .filter(acceptExample)
    .slice(0, MAX_EXAMPLES)
    .map((story) => `### ${story.name}\n\n${codeBlock(cleanSnippet(story.snippet ?? ""))}`);
  const summary = summaryOf(source);
  return [
    `# ${source.name}`,
    summary,
    renderExports(source),
    ownProps(source.docgen).length ? `## API Reference\n\n${renderPropsTable(source.name, source.docgen)}` : "",
    examples.length ? `## Examples\n\n${examples.join("\n\n")}` : ""
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function renderComponentDoc(
  source: ComponentSource,
  {
    acceptExample = acceptAll,
    knownNames = new Set<string>()
  }: { acceptExample?: AcceptExample; knownNames?: Set<string> } = {}
) {
  const body = source.mdx
    ? mdxToMarkdown(source.mdx, source, acceptExample)
    : renderGenerated(source, knownNames, acceptExample);
  const footer = [
    "## Types",
    "",
    `Full prop types of every part: \`node_modules/${PACKAGE_NAME}/dist/components/${source.dir}/index.d.ts\`.`
  ].join("\n");
  return `${`${body.trim()}\n\n${footer}`.replace(/\n{3,}/g, "\n\n")}\n`;
}

export function renderIndex(sources: Array<ComponentSource>) {
  const rows = sources.map(
    (source) =>
      `| [${source.name}](components/${source.dir}.md) | ${escapeCell(summaryOf(source)) || "—"} | \`${importPath(source)}\` |`
  );
  return [
    `# ${PACKAGE_NAME} — component index`,
    "",
    "Build every screen from these components. Before you use one, read its file in `components/`.",
    "Colors, typography, radius and spacing rules: [foundations.md](foundations.md). Screen recipes: `patterns/`.",
    "No component fits? Stop and describe what is missing instead of writing your own.",
    "",
    "| Component | Use it for | Import from |",
    "| --- | --- | --- |",
    ...rows,
    ""
  ].join("\n");
}

/** Semantic color names registered in `@theme inline`, e.g. `primary-foreground`. */
export function parseColorTokens(css: string) {
  const theme = css.match(/@theme inline\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
  return [...theme.matchAll(/--color-([\w-]+):/g)].map((match) => match[1]);
}

/** Typography utilities defined with `@utility text-*` or as a top-level `.text-*` class. */
export function parseTypographyUtilities(css: string) {
  const names = [...css.matchAll(/^(?:@utility\s+|\.)(text-[\w-]+)\s*\{/gm)].map((match) => match[1]);
  return [...new Set(names)];
}

export function renderFoundations(template: string, colors: Array<string>, typography: Array<string>) {
  const colorList = colors.map((token) => `\`${token}\``).join(", ");
  const typographyList = typography.map((utility) => `\`${utility}\``).join(", ");
  return template
    .replace("<!-- generated:color-tokens -->", colorList)
    .replace("<!-- generated:typography -->", typographyList);
}

/** Component and hook names a component folder exports through its `index.tsx`. */
export async function collectExports(componentDir: string) {
  const index = await fs.readFile(path.join(componentDir, "index.tsx"), "utf8");
  const components = new Set<string>();
  const hooks = new Set<string>();
  function add(name: string) {
    if (/^use[A-Z]/.test(name)) hooks.add(name);
    else if (/^[A-Z]/.test(name)) components.add(name);
  }

  for (const match of index.matchAll(/export\s*\{([^}]+)\}\s*from/g)) {
    for (const part of match[1].split(",")) {
      const name = part
        .trim()
        .split(/\s+as\s+/)
        .pop()
        ?.trim();
      if (name && !part.trim().startsWith("type ")) add(name);
    }
  }
  for (const match of index.matchAll(/export\s*\*\s*from\s*"\.\/([\w.-]+)"/g)) {
    const base = path.join(componentDir, match[1]);
    const file = await readFirst([`${base}.tsx`, `${base}.ts`]);
    if (!file) continue;
    for (const declaration of file.matchAll(/export\s+(?:function|const)\s+(\w+)/g)) add(declaration[1]);
  }
  return { components: [...components], hooks: [...hooks] };
}

async function readFirst(paths: Array<string>) {
  for (const filePath of paths) {
    try {
      return await fs.readFile(filePath, "utf8");
    } catch {
      // try the next candidate
    }
  }
  return undefined;
}

async function readJson<T>(filePath: string): Promise<T> {
  return JSON.parse(await fs.readFile(filePath, "utf8")) as T;
}

async function loadSources(storybookDir: string): Promise<Array<ComponentSource>> {
  const manifest = await readJson<{ components: Record<string, { id: string; name: string }> }>(
    path.join(storybookDir, "manifests/components.json")
  );
  const barrel = await fs.readFile("src/components/index.tsx", "utf8");
  const sources: Array<ComponentSource> = [];

  for (const entry of Object.values(manifest.components)) {
    if (!entry.id.startsWith("components-")) continue;
    const docgenFile = await readJson<{ components: Record<string, Docgen & { path?: string }> }>(
      path.join(storybookDir, "services/core/docgen", `${entry.id}.json`)
    );
    const docgen = docgenFile.components[entry.id];
    const storyFile = await readJson<{
      components: Record<string, { path: string; stories: Record<string, StorySnippet> }>;
    }>(path.join(storybookDir, "services/core/story-docs", `${entry.id}.json`));
    const storyDocs = storyFile.components[entry.id];
    const dir = path.basename(path.dirname(storyDocs.path));
    const componentDir = path.join("src/components", dir);
    const mdxName = (await fs.readdir(componentDir)).find((file) => file.endsWith(".mdx"));

    sources.push({
      dir,
      docgen,
      exports: await collectExports(componentDir),
      id: entry.id,
      inBarrel: barrel.includes(`"./${dir}"`),
      mdx: mdxName ? await fs.readFile(path.join(componentDir, mdxName), "utf8") : undefined,
      name: entry.name,
      stories: Object.values(storyDocs.stories)
    });
  }
  return sources.sort((a, b) => a.name.localeCompare(b.name));
}

async function copyDir(from: string, to: string) {
  await fs.mkdir(to, { recursive: true });
  for (const entry of await fs.readdir(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) await copyDir(source, target);
    else if (entry.name !== "foundations.md") await fs.copyFile(source, target);
  }
}

async function main() {
  const storybookDir = process.argv[2] ?? "storybook-static";
  const outDir = process.argv[3] ?? "agent";
  try {
    await fs.access(path.join(storybookDir, "manifests/components.json"));
  } catch {
    throw new Error(`No Storybook manifest in ${storybookDir}. Run "npm run storybook:build" first.`);
  }

  const sources = await loadSources(storybookDir);

  await fs.rm(outDir, { force: true, recursive: true });
  await fs.mkdir(path.join(outDir, "components"), { recursive: true });
  await copyDir("src/agent", outDir);

  // Examples must pass the same check the docs tell agents to pass; the rest are left out and listed.
  const { checkSource } = (await import(
    new URL("../cli/check.ts", import.meta.url).href
  )) as typeof import("../cli/check");
  const leftOut: Array<string> = [];
  const acceptExample: AcceptExample = (story) => {
    const violations = checkSource(`${story.id}.tsx`, cleanSnippet(story.snippet ?? ""));
    const passes = !violations.some((violation) => violation.severity === "error");
    if (!passes) leftOut.push(story.id);
    return passes;
  };

  const knownNames = new Set(sources.flatMap((source) => source.exports.components));
  for (const source of sources) {
    const doc = renderComponentDoc(source, { acceptExample, knownNames });
    await fs.writeFile(path.join(outDir, "components", `${source.dir}.md`), doc, "utf8");
  }
  await fs.writeFile(path.join(outDir, "index.md"), renderIndex(sources), "utf8");

  const foundations = renderFoundations(
    await fs.readFile("src/agent/foundations.md", "utf8"),
    parseColorTokens(await fs.readFile("src/tailwind/palette.css", "utf8")),
    parseTypographyUtilities(await fs.readFile("src/tailwind/typography.css", "utf8"))
  );
  await fs.writeFile(path.join(outDir, "foundations.md"), foundations, "utf8");

  const missing = sources.filter((source) => !summaryOf(source)).map((source) => source.name);
  console.log(`Agent docs: ${sources.length} components written to ${outDir}/`);
  if (missing.length) console.log(`No summary (add a JSDoc @summary or an MDX <Subtitle>): ${missing.join(", ")}`);
  if (leftOut.length) {
    console.log(`Examples left out because they break "szum-ds check" (fix the story): ${leftOut.join(", ")}`);
  }
}

if (import.meta.main) await main();
