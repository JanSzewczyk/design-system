import {
  type ComponentSource,
  findStory,
  htmlTableToMarkdown,
  importPath,
  isSelfContained,
  mdxToMarkdown,
  ownProps,
  parseColorTokens,
  parseTypographyUtilities,
  renderComponentDoc,
  renderFoundations,
  renderIndex,
  renderPropsTable,
  stripTags,
  summaryOf
} from "./build-agent-docs";

function source(overrides: Partial<ComponentSource> = {}): ComponentSource {
  return {
    dir: "button",
    docgen: {
      reactComponentMeta: {
        props: {
          children: {
            declarations: [{ fileName: "node_modules/@types/react/index.d.ts" }],
            name: "children"
          },
          variant: {
            declarations: [{ fileName: "src/components/button/button.tsx" }],
            defaultValue: { value: '"default"' },
            description: "Visual style.",
            name: "variant",
            type: { name: "enum", value: [{ value: '"default"' }, { value: '"outline"' }] }
          }
        }
      }
    },
    exports: { components: ["Button"], hooks: [] },
    id: "components-button",
    inBarrel: true,
    mdx: undefined,
    name: "Button",
    stories: [
      { id: "components-button--playground", name: "Playground", snippet: "const Playground = () => <Button />;" },
      {
        id: "components-button--with-icon",
        name: "With Icon",
        snippet: "const WithIcon = () => <Button onClick={fn()} startIcon={<PlusIcon />} />;"
      },
      { id: "components-button--local", name: "Local", snippet: "const Local = () => <LocalHelper />;" }
    ],
    ...overrides
  };
}

describe("build-agent-docs", () => {
  test("importPath uses the barrel or the component subpath", () => {
    expect(importPath({ dir: "button", inBarrel: true })).toBe("@szum-tech/design-system");
    expect(importPath({ dir: "carousel", inBarrel: false })).toBe("@szum-tech/design-system/components/carousel");
  });

  test("findStory matches a story export name to its id", () => {
    expect(findStory(source().stories, "WithIcon")?.name).toBe("With Icon");
    expect(findStory(source().stories, "Missing")).toBeUndefined();
  });

  test("summaryOf prefers the MDX subtitle, then the JSDoc summary", () => {
    expect(summaryOf({ docgen: undefined, mdx: "<Subtitle>From MDX.</Subtitle>" })).toBe("From MDX.");
    expect(summaryOf({ docgen: { jsDocTags: { summary: "From JSDoc." } }, mdx: undefined })).toBe("From JSDoc.");
    expect(summaryOf({ docgen: { description: "From the JSDoc body.\nMore." }, mdx: undefined })).toBe(
      "From the JSDoc body."
    );
    expect(summaryOf({ docgen: undefined, mdx: undefined })).toBe("");
  });

  test("ownProps leaves out props inherited from @types/react", () => {
    expect(ownProps(source().docgen).map((prop) => prop.name)).toEqual(["variant"]);
  });

  test("renderPropsTable lists enum values, defaults and descriptions", () => {
    const table = renderPropsTable("Button", source().docgen);
    expect(table).toContain("### Button props");
    expect(table).toContain('| `variant` | `"default" \\| "outline"` | `"default"` | Visual style. |');
  });

  test("htmlTableToMarkdown converts header, cells and code", () => {
    const html = `<table>
      <thead><tr><th>Attribute</th><th>Values</th></tr></thead>
      <tbody><tr><td><code>data-slot</code></td><td><code>"card"</code>,{" "}<code>"card-title"</code></td></tr></tbody>
    </table>`;
    expect(htmlTableToMarkdown(html)).toBe(
      ["| Attribute | Values |", "| --- | --- |", '| `data-slot` | `"card"`, `"card-title"` |'].join("\n")
    );
  });

  test("stripTags leaves no tag behind, also from nested input", () => {
    expect(stripTags("<b>bold</b> text")).toBe("bold text");
    expect(stripTags("<<b>script>alert(1)<</b>/script>")).toBe("scriptalert(1)/script");
  });

  test("table cells escape backslashes and pipes", () => {
    const html = "<table><tr><th>A</th></tr><tr><td><code>a\\|b</code></td></tr></table>";
    expect(htmlTableToMarkdown(html)).toContain("| `a\\\\\\|b` |");
  });

  test("mdxToMarkdown drops Storybook blocks and inlines story code", () => {
    const mdx = [
      'import { Meta } from "@storybook/addon-docs/blocks";',
      "<Meta of={ButtonStories} />",
      "<Title>Button</Title>",
      "<Subtitle>A button.</Subtitle>",
      "<Canvas of={ButtonStories.Playground} />",
      "<Controls of={ButtonStories.Playground} />",
      "## Examples",
      "<Canvas of={ButtonStories.WithIcon} />",
      "```tsx",
      'import { Button } from "@szum-tech/design-system";',
      "```",
      "<ArgTypes of={ButtonStories} />"
    ].join("\n");
    const markdown = mdxToMarkdown(mdx, source());

    expect(markdown).not.toMatch(/<Meta|<Controls|<Canvas|<ArgTypes|addon-docs/);
    expect(markdown).toContain("# Button\n\nA button.");
    expect(markdown).toContain("onClick={() => {}}");
    expect(markdown).not.toContain("const Playground");
    expect(markdown).toContain('import { Button } from "@szum-tech/design-system";');
    expect(markdown).toContain("### Button props");
  });

  test("isSelfContained accepts design-system parts and icons only", () => {
    const known = new Set(["Button"]);
    expect(isSelfContained("<Button startIcon={<PlusIcon />} />", known)).toBe(true);
    expect(isSelfContained("<LocalHelper />", known)).toBe(false);
  });

  test("renderComponentDoc without MDX lists imports, props and runnable examples", () => {
    const doc = renderComponentDoc(source(), { knownNames: new Set(["Button"]) });
    expect(doc).toContain('import { Button } from "@szum-tech/design-system";');
    expect(doc).toContain("### With Icon");
    expect(doc).not.toContain("### Playground");
    expect(doc).not.toContain("LocalHelper");
    expect(doc).toContain("node_modules/@szum-tech/design-system/dist/components/button/index.d.ts");
  });

  test("renderComponentDoc leaves out examples the filter rejects, also on MDX pages", () => {
    function acceptExample(story: { id: string }) {
      return !story.id.endsWith("with-icon");
    }
    const generated = renderComponentDoc(source(), { acceptExample, knownNames: new Set(["Button"]) });
    expect(generated).not.toContain("### With Icon");
    const mdx = renderComponentDoc(source({ mdx: "<Canvas of={ButtonStories.WithIcon} />" }), { acceptExample });
    expect(mdx).not.toContain("startIcon");
  });

  test("renderIndex links each component file", () => {
    const index = renderIndex([source({ mdx: "<Subtitle>A button.</Subtitle>" })]);
    expect(index).toContain("# @szum-tech/design-system — component index");
    expect(index).toContain("| [Button](components/button.md) | A button. | `@szum-tech/design-system` |");
  });

  test("parses color tokens and typography utilities", () => {
    const palette =
      ":root { --primary: red; }\n@theme inline {\n  --color-primary: var(--primary);\n  --color-muted-foreground: var(--x);\n}";
    const typography = "@utility text-heading-h1 {\n}\n.text-heading-h3 {\n}\n@utility text-mute {\n}";
    expect(parseColorTokens(palette)).toEqual(["primary", "muted-foreground"]);
    expect(parseTypographyUtilities(typography)).toEqual(["text-heading-h1", "text-heading-h3", "text-mute"]);
  });

  test("renderFoundations fills the generated lists", () => {
    const result = renderFoundations(
      "Tokens: <!-- generated:color-tokens -->\nUtilities: <!-- generated:typography -->",
      ["primary"],
      ["text-mute"]
    );
    expect(result).toBe("Tokens: `primary`\nUtilities: `text-mute`");
  });
});
