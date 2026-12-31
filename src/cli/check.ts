import { parse } from "@babel/parser";
import fs from "fs/promises";
import path from "path";

type Severity = "error" | "warning";

export type Violation = {
  file: string;
  line: number;
  column: number;
  rule: string;
  severity: Severity;
  message: string;
};

const DOCS = "node_modules/@szum-tech/design-system/agent";
const IGNORE_COMMENT = "szum-ds-ignore";

const NATIVE_ELEMENTS: Record<string, { severity: Severity; use: string }> = {
  button: { severity: "error", use: "`Button`" },
  dialog: { severity: "error", use: "`Dialog`, `AlertDialog` or `Sheet`" },
  hr: { severity: "warning", use: "`Separator`" },
  input: { severity: "error", use: "`Input`, `Checkbox`, `RadioGroup`, `Switch` or `Slider`" },
  progress: { severity: "warning", use: "`Progress`" },
  select: { severity: "error", use: "`Select` or `Combobox`" },
  table: { severity: "warning", use: "the `Table` parts" },
  textarea: { severity: "error", use: "`Textarea`" }
};

const RESTRICTED_IMPORTS: Array<{ pattern: RegExp; message: string }> = [
  {
    message:
      "Import the design-system component instead of the primitive. No component fits? Describe what is missing.",
    pattern: /^(radix-ui|@radix-ui\/|@base-ui\/)/
  },
  {
    message:
      "Import only from the public entry points: `@szum-tech/design-system`, `/components/<name>`, `/icons`, `/utils`, `/hooks`.",
    pattern: /^@szum-tech\/design-system\/(dist|src)(\/|$)/
  }
];

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const COLOR_UTILITY =
  "bg|text|border(?:-[trblxyse])?|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|divide|placeholder|caret|accent|shadow|inset-shadow|drop-shadow";
const PALETTE_CLASS = new RegExp(
  `^(?:${COLOR_UTILITY})-(?:(?:${PALETTE})-(?:50|[1-9]00|950)|white|black)(?:/[\\w.]+)?$`
);
const RAW_COLOR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/;
const RAW_COLOR_VALUE = /^(?:#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|oklch|oklab|lab|lch)\(.*\))$/;
const RADIUS_CLASS = /^rounded(?:-(?:[trblse]|[trbl][lr]|s[se]|e[se]))?-(?:xs|sm|md|lg|xl|[2-4]xl)$/;
const FONT_SIZE_CLASS = /^text-(?:xs|sm|base|lg|xl|[2-9]xl)(?:\/[\w.-]+)?$/;
// Browser theme colors in Next.js `viewport` / web manifest must be literal colors.
const LITERAL_COLOR_KEYS = new Set(["themeColor", "theme_color", "background_color"]);
// Props whose value is a color to show, not a styling choice.
const COLOR_DATA_PROPS: Record<string, string> = { ColorSwatch: "color" };
const DESIGN_SYSTEM_IMPORT = /^@szum-tech\/design-system(?:\/|$)/;
const NON_CLASS_ATTRIBUTES = new Set(["href", "to", "id", "src", "alt", "title", "placeholder", "aria-label"]);

/** The utility part of a class token: variants (`md:`, `[&>svg]:`), `!` and a leading `-` removed. */
export function utilityOf(token: string) {
  let depth = 0;
  let lastColon = -1;
  for (let index = 0; index < token.length; index++) {
    const char = token[index];
    if (char === "[" || char === "(") depth++;
    else if (char === "]" || char === ")") depth--;
    else if (char === ":" && depth === 0) lastColon = index;
  }
  return token
    .slice(lastColon + 1)
    .replace(/^!|!$/g, "")
    .replace(/^-/, "");
}

/** Checks one class token. Returns the rule it breaks, if any. */
export function checkClassToken(token: string): Omit<Violation, "file" | "line" | "column"> | undefined {
  const utility = utilityOf(token);
  if (PALETTE_CLASS.test(utility)) {
    return {
      message: `\`${token}\` is a Tailwind palette color. Use a semantic token such as \`bg-card\`, \`text-muted-foreground\` or \`bg-primary\` (${DOCS}/foundations.md#color).`,
      rule: "no-palette-color",
      severity: "error"
    };
  }
  const arbitrary = utility.match(/\[(.*)\]/)?.[1];
  if (arbitrary && RAW_COLOR.test(arbitrary)) {
    return {
      message: `\`${token}\` uses a raw color value. Use a semantic token (${DOCS}/foundations.md#color).`,
      rule: "no-raw-color",
      severity: "error"
    };
  }
  if (RADIUS_CLASS.test(utility)) {
    return {
      message: `\`${token}\`: the design system uses plain \`rounded\` (or \`rounded-full\`, \`rounded-none\`) (${DOCS}/foundations.md#radius).`,
      rule: "no-radius-size",
      severity: "error"
    };
  }
  if (FONT_SIZE_CLASS.test(utility)) {
    return {
      message: `\`${token}\`: use a typography utility such as \`text-heading-h2\`, \`text-body-sm\` or \`text-mute\` (${DOCS}/foundations.md#typography).`,
      rule: "no-raw-font-size",
      severity: "warning"
    };
  }
  return undefined;
}

function isIgnored(lines: Array<string>, line: number, rule: string) {
  for (const text of [lines[line - 1], lines[line - 2]]) {
    const index = text?.indexOf(IGNORE_COMMENT) ?? -1;
    if (index === -1) continue;
    const rules = text
      .slice(index + IGNORE_COMMENT.length)
      .match(/[a-z]+(?:-[a-z]+)+/g)
      ?.filter((name) => name.startsWith("no-"));
    if (!rules?.length || rules.includes(rule)) return true;
  }
  return false;
}

type Node = {
  type: string;
  start?: number | null;
  [key: string]: unknown;
};

const SKIPPED_KEYS = new Set([
  "loc",
  "start",
  "end",
  "range",
  "extra",
  "leadingComments",
  "trailingComments",
  "innerComments"
]);

const isNode = (value: unknown): value is Node =>
  typeof value === "object" && value !== null && typeof (value as Node).type === "string";

function nameOf(node: unknown): string | undefined {
  if (!isNode(node)) return undefined;
  if (node.type === "JSXIdentifier" || node.type === "Identifier") return node.name as string;
  if (node.type === "StringLiteral") return node.value as string;
  if (node.type === "JSXMemberExpression") return `${nameOf(node.object)}.${nameOf(node.property)}`;
  if (node.type === "JSXNamespacedName") return `${nameOf(node.namespace)}:${nameOf(node.name)}`;
  return undefined;
}

function stringValue(node: unknown): string | undefined {
  if (!isNode(node)) return undefined;
  if (node.type === "StringLiteral") return node.value as string;
  if (node.type === "JSXExpressionContainer") return stringValue(node.expression);
  return undefined;
}

/** The JSX attribute whose value the node is, directly or as a branch of a conditional, `??`/`||`/`&&` or template. */
function attributeOfValue(node: Node, ancestors: Array<Node>): { attribute: Node; element: Node } | undefined {
  let child = node;
  for (let index = ancestors.length - 1; index > 0; index--) {
    const ancestor = ancestors[index];
    if (ancestor.type === "JSXAttribute") return { attribute: ancestor, element: ancestors[index - 1] };
    const passesValue =
      ancestor.type === "JSXExpressionContainer" ||
      ancestor.type === "LogicalExpression" ||
      ancestor.type === "TemplateLiteral" ||
      (ancestor.type === "ConditionalExpression" && ancestor.test !== child);
    if (!passesValue) return undefined;
    child = ancestor;
  }
  return undefined;
}

/** The names a declaration or parameter introduces, also through destructuring. */
function declaredNames(pattern: unknown): Array<string> {
  if (!isNode(pattern)) return [];
  if (pattern.type === "Identifier") return [pattern.name as string];
  if (pattern.type === "AssignmentPattern") return declaredNames(pattern.left);
  if (pattern.type === "RestElement") return declaredNames(pattern.argument);
  if (pattern.type === "ObjectProperty") return declaredNames(pattern.value);
  if (pattern.type === "ObjectPattern") return (pattern.properties as Array<Node>).flatMap(declaredNames);
  if (pattern.type === "ArrayPattern") return (pattern.elements as Array<unknown>).flatMap(declaredNames);
  return [];
}

/** The statements that declare names directly in a scope: a file, a block, a `switch` or the head of a `for` loop. */
function statementsOf(scope: Node): Array<Node> {
  if (scope.type === "Program" || scope.type === "BlockStatement") return scope.body as Array<Node>;
  if (scope.type === "SwitchStatement")
    return (scope.cases as Array<Node>).flatMap((branch) => branch.consequent as Array<Node>);
  if (scope.type === "ForStatement") return [scope.init].filter(isNode);
  if (scope.type === "ForOfStatement" || scope.type === "ForInStatement") return [scope.left].filter(isNode);
  return [];
}

/**
 * Maps each name bound directly in a scope to the design-system export it stands for: `*` for a
 * namespace import, `undefined` for any other binding: a declaration, a parameter or an import from another package.
 */
function scopeBindings(scope: Node): Map<string, string | undefined> {
  const names = new Map<string, string | undefined>();
  const ownName = scope.type === "FunctionExpression" || scope.type === "ClassExpression" ? scope.id : undefined;
  const catchParameter = scope.type === "CatchClause" ? scope.param : undefined;
  const parameters = [ownName, catchParameter, ...((scope.params as Array<Node> | undefined) ?? [])];
  for (const name of parameters.flatMap(declaredNames)) names.set(name, undefined);
  for (const statement of statementsOf(scope)) {
    if (statement.type === "ImportDeclaration") {
      const fromDesignSystem = DESIGN_SYSTEM_IMPORT.test(stringValue(statement.source) ?? "");
      for (const specifier of statement.specifiers as Array<Node>) {
        const exported = specifier.type === "ImportNamespaceSpecifier" ? "*" : nameOf(specifier.imported);
        names.set(nameOf(specifier.local) ?? "", fromDesignSystem ? exported : undefined);
      }
      continue;
    }
    const declaration = isNode(statement.declaration) ? statement.declaration : statement;
    const declared = (declaration.declarations as Array<Node> | undefined) ?? [declaration];
    for (const name of declared.flatMap(({ id }) => declaredNames(id))) names.set(name, undefined);
  }
  return names;
}

/**
 * The design-system component a JSX tag stands for, resolved from the innermost scope outwards. A name that is not
 * bound in the file counts as the design-system component, so documentation snippets work.
 */
function componentOf(tag: string, ancestors: Array<Node>): string | undefined {
  const [local, member] = tag.split(".");
  for (const scope of [...ancestors].reverse()) {
    const bindings = scopeBindings(scope);
    if (!bindings.has(local)) continue;
    const bound = bindings.get(local);
    if (member) return bound === "*" ? member : undefined;
    return bound;
  }
  return member ? undefined : local;
}

/** Checks the source text of one file. */
export function checkSource(file: string, text: string): Array<Violation> {
  const lines = text.split("\n");
  const lineStarts = [0];
  for (let index = 0; index < text.length; index++) if (text[index] === "\n") lineStarts.push(index + 1);
  const positionOf = (index: number) => {
    let line = lineStarts.length - 1;
    while (lineStarts[line] > index) line--;
    return { column: index - lineStarts[line] + 1, line: line + 1 };
  };

  let ast: Node;
  try {
    ast = parse(text, { errorRecovery: true, plugins: ["jsx", "typescript"], sourceType: "module" }) as unknown as Node;
  } catch (error) {
    const loc = (error as { loc?: { line: number; column: number } }).loc;
    return [
      {
        column: (loc?.column ?? 0) + 1,
        file,
        line: loc?.line ?? 1,
        message: `Could not parse the file, so it was not checked: ${(error as Error).message}`,
        rule: "parse-error",
        severity: "warning"
      }
    ];
  }

  const violations: Array<Violation> = [];
  const report = (node: Node, found: Omit<Violation, "file" | "line" | "column">, offset = 0) => {
    const position = positionOf((node.start ?? 0) + offset);
    if (isIgnored(lines, position.line, found.rule)) return;
    violations.push({ ...position, file, ...found });
  };

  const checkString = (node: Node, value: string, ancestors: Array<Node>, offset: number) => {
    const parent = ancestors[ancestors.length - 1];
    const attribute = parent?.type === "JSXExpressionContainer" ? ancestors[ancestors.length - 2] : parent;
    if (attribute?.type === "JSXAttribute" && NON_CLASS_ATTRIBUTES.has(nameOf(attribute.name) ?? "")) return;
    const owner = attributeOfValue(node, ancestors);
    const component = owner && componentOf(nameOf(owner.element.name) ?? "", ancestors);
    if (owner && component && COLOR_DATA_PROPS[component] === nameOf(owner.attribute.name)) return;
    if (RAW_COLOR_VALUE.test(value.trim())) {
      const themeColor = ancestors.some(
        (ancestor) => ancestor.type === "ObjectProperty" && LITERAL_COLOR_KEYS.has(nameOf(ancestor.key) ?? "")
      );
      if (themeColor) return;
      report(node, {
        message: `\`${value.trim()}\` is a raw color. Use a token: a utility class or \`var(--primary)\`, \`var(--chart-1)\` (${DOCS}/foundations.md#color).`,
        rule: "no-raw-color",
        severity: "error"
      });
      return;
    }
    let position = offset;
    for (const token of value.split(/(\s+)/)) {
      const found = token.trim() ? checkClassToken(token) : undefined;
      if (found) report(node, found, position);
      position += token.length;
    }
  };

  const visit = (node: Node, ancestors: Array<Node>) => {
    const source = node.source;
    if (
      (node.type === "ImportDeclaration" ||
        node.type === "ExportNamedDeclaration" ||
        node.type === "ExportAllDeclaration") &&
      isNode(source)
    ) {
      const specifier = source.value as string;
      const restricted = RESTRICTED_IMPORTS.find(({ pattern }) => pattern.test(specifier));
      if (restricted) {
        report(source, {
          message: `\`${specifier}\`: ${restricted.message}`,
          rule: "no-restricted-import",
          severity: "error"
        });
      }
      return;
    }

    if (node.type === "JSXOpeningElement") {
      const tag = nameOf(node.name) ?? "";
      const native = NATIVE_ELEMENTS[tag];
      const attributes = (node.attributes as Array<Node>) ?? [];
      const isHiddenInput =
        tag === "input" &&
        attributes.some(
          (attribute) =>
            attribute.type === "JSXAttribute" &&
            nameOf(attribute.name) === "type" &&
            stringValue(attribute.value) === "hidden"
        );
      if (native && !isHiddenInput) {
        report(node, {
          message: `Native \`<${tag}>\`: use ${native.use} from @szum-tech/design-system (${DOCS}/index.md).`,
          rule: "no-native-element",
          severity: native.severity
        });
      }
    }

    if (node.type === "JSXAttribute" && nameOf(node.name) === "style") {
      report(node, {
        message: `Inline \`style\`: use component props, tokens and utility classes (${DOCS}/foundations.md).`,
        rule: "no-inline-style",
        severity: "warning"
      });
    }

    if (node.type === "StringLiteral") {
      checkString(node, node.value as string, ancestors, 1);
    } else if (node.type === "TemplateElement") {
      const value = node.value as { cooked?: string | null; raw: string };
      checkString(node, value.cooked ?? value.raw, ancestors, 0);
    }

    const nextAncestors = [...ancestors, node];
    for (const [key, value] of Object.entries(node)) {
      if (SKIPPED_KEYS.has(key)) continue;
      if (Array.isArray(value)) {
        for (const child of value) if (isNode(child)) visit(child, nextAncestors);
      } else if (isNode(value)) {
        visit(value, nextAncestors);
      }
    }
  };

  visit(ast, []);
  return violations;
}

const SOURCE_FILE = /\.[jt]sx$/;
const SKIPPED_FILE = /\.(?:test|spec|stories)\.[jt]sx$/;
// Next.js metadata images render with `ImageResponse`, which needs inline styles and literal colors.
const METADATA_IMAGE = /(?:^|[\\/])(?:icon|apple-icon|opengraph-image|twitter-image)\d*\.[jt]sx$/;
const SKIPPED_DIRS = new Set([
  "node_modules",
  "dist",
  "build",
  "out",
  ".next",
  ".turbo",
  "coverage",
  "storybook-static",
  ".git"
]);
const DEFAULT_PATHS = ["src", "app", "components", "pages"];

/** Expands files and folders into the source files to check. */
async function collectFiles(paths: Array<string>): Promise<Array<string>> {
  const files: Array<string> = [];
  const walk = async (target: string) => {
    const stat = await fs.stat(target).catch(() => undefined);
    if (!stat) return;
    if (stat.isFile()) {
      if (SOURCE_FILE.test(target) && !SKIPPED_FILE.test(target) && !METADATA_IMAGE.test(target)) files.push(target);
      return;
    }
    for (const entry of await fs.readdir(target, { withFileTypes: true })) {
      if (entry.isDirectory() && SKIPPED_DIRS.has(entry.name)) continue;
      await walk(path.join(target, entry.name));
    }
  };
  for (const target of paths) await walk(target);
  return files.sort();
}

async function defaultPaths() {
  const existing = [];
  for (const candidate of DEFAULT_PATHS) {
    if (await fs.stat(candidate).catch(() => undefined)) existing.push(candidate);
  }
  return existing.length ? existing : ["."];
}

export function formatText(violations: Array<Violation>) {
  const errors = violations.filter((violation) => violation.severity === "error").length;
  const warnings = violations.length - errors;
  const lines = violations.map(
    (violation) =>
      `${violation.file}:${violation.line}:${violation.column}  ${violation.severity}  ${violation.rule}  ${violation.message}`
  );
  lines.push(
    violations.length
      ? `\n${errors} error(s), ${warnings} warning(s). Silence a deliberate exception with a \`${IGNORE_COMMENT} <rule>\` comment on the line or the line above.`
      : "szum-ds check: no problems found."
  );
  return lines.join("\n");
}

export async function runCheck(paths: Array<string>, format: "text" | "json"): Promise<number> {
  const files = await collectFiles(paths.length ? paths : await defaultPaths());
  const violations: Array<Violation> = [];
  for (const file of files) {
    violations.push(...checkSource(file, await fs.readFile(file, "utf8")));
  }
  const errors = violations.filter((violation) => violation.severity === "error").length;
  const output =
    format === "json"
      ? JSON.stringify({ errorCount: errors, violations, warningCount: violations.length - errors }, null, 2)
      : formatText(violations);
  process.stdout.write(`${output}\n`);
  return errors ? 1 : 0;
}
