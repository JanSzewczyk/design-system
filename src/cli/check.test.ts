import { checkClassToken, checkSource, formatText, utilityOf } from "./check";

function check(code: string, file = "screen.tsx") {
  return checkSource(file, code);
}
function rules(code: string) {
  return check(code).map((violation) => `${violation.rule}:${violation.severity}`);
}

describe("szum-ds check", () => {
  describe("utilityOf", () => {
    test("strips variants, arbitrary variants, important and negative", () => {
      expect(utilityOf("md:hover:bg-gray-100")).toBe("bg-gray-100");
      expect(utilityOf("[&>svg]:text-white")).toBe("text-white");
      expect(utilityOf("!rounded-lg")).toBe("rounded-lg");
      expect(utilityOf("-mx-4")).toBe("mx-4");
      expect(utilityOf("bg-[color:var(--x)]")).toBe("bg-[color:var(--x)]");
    });
  });

  describe("checkClassToken", () => {
    test.each([
      ["bg-gray-100", "no-palette-color"],
      ["dark:text-slate-400/80", "no-palette-color"],
      ["bg-white", "no-palette-color"],
      ["border-t-zinc-200", "no-palette-color"],
      ["bg-[#ff0000]", "no-raw-color"],
      ["text-[rgb(0,0,0)]", "no-raw-color"],
      ["rounded-lg", "no-radius-size"],
      ["md:rounded-t-xl", "no-radius-size"],
      ["text-3xl", "no-raw-font-size"],
      ["sm:text-sm/6", "no-raw-font-size"]
    ])("flags %s", (token, rule) => {
      expect(checkClassToken(token)?.rule).toBe(rule);
    });

    test.each([
      "bg-primary",
      "text-muted-foreground",
      "bg-error/10",
      "rounded",
      "rounded-full",
      "rounded-none",
      "text-heading-h1",
      "bg-[var(--chart-1)]",
      "grid-cols-2"
    ])("accepts %s", (token) => {
      expect(checkClassToken(token)).toBeUndefined();
    });
  });

  test("flags native controls with the component to use", () => {
    const [violation] = check('export const A = () => <button type="button">Save</button>;');
    expect(violation).toMatchObject({ column: 24, line: 1, rule: "no-native-element", severity: "error" });
    expect(violation.message).toContain("`Button`");
  });

  test("allows hidden inputs and reports a native table as a warning", () => {
    expect(rules('const A = () => <input name="id" type="hidden" />;')).toEqual([]);
    expect(rules("const A = () => <table />;")).toEqual(["no-native-element:warning"]);
  });

  test("reports inline styles as warnings", () => {
    expect(rules("const A = () => <div style={{ width: 10 }} />;")).toEqual(["no-inline-style:warning"]);
  });

  test("checks classes in className, cn() calls and template literals", () => {
    const code = [
      'const a = <div className="flex bg-gray-50 p-4" />;',
      'const b = cn("rounded-xl", active && "text-white");',
      "const c = `gap-2 ${x} border-red-500`;"
    ].join("\n");
    expect(check(code).map((violation) => [violation.line, violation.rule])).toEqual([
      [1, "no-palette-color"],
      [2, "no-radius-size"],
      [2, "no-palette-color"],
      [3, "no-palette-color"]
    ]);
  });

  test("points at the offending class token", () => {
    const [violation] = check('const a = <div className="flex bg-gray-50" />;');
    expect(violation.column).toBe('const a = <div className="flex '.length + 1);
  });

  test("flags raw color values but not links", () => {
    expect(rules('const config = { color: "#3b82f6" };')).toEqual(["no-raw-color:error"]);
    expect(rules('const a = <a href="#add">Add</a>;')).toEqual([]);
  });

  test("allows a raw color as the value a ColorSwatch shows, not in its other props", () => {
    expect(rules('const a = <ColorSwatch color="#3b82f6" />;')).toEqual([]);
    expect(rules('const a = <ColorSwatch color={"rgba(59, 130, 246, 0.5)"} />;')).toEqual([]);
    expect(rules('const a = <ColorSwatch className="bg-[#fff]" color="#3b82f6" />;')).toEqual(["no-raw-color:error"]);
    expect(rules('const a = <Icon color="#3b82f6" />;')).toEqual(["no-raw-color:error"]);
  });

  test("allows every value the ColorSwatch color expression can give, not other colors in it", () => {
    expect(rules('const a = <ColorSwatch color={on ? "#fff" : "#000"} />;')).toEqual([]);
    expect(rules('const a = <ColorSwatch color={saved ?? "#fff"} />;')).toEqual([]);
    expect(rules("const a = <ColorSwatch color={`#fff`} />;")).toEqual([]);
    expect(rules('const a = <ColorSwatch color={value === "#fff" ? value : other} />;')).toEqual([
      "no-raw-color:error"
    ]);
    expect(rules('const a = <ColorSwatch color={pick(["#fff"])} />;')).toEqual(["no-raw-color:error"]);
  });

  test("checks a ColorSwatch declared in the file like any other component", () => {
    for (const declaration of [
      "function ColorSwatch() {}",
      "export function ColorSwatch() {}",
      "export default function ColorSwatch() {}",
      "const ColorSwatch = () => null;",
      "export const ColorSwatch = () => null;",
      "class ColorSwatch {}"
    ]) {
      expect(rules(`${declaration}\nconst a = <ColorSwatch color="#fff" />;`)).toEqual(["no-raw-color:error"]);
    }
  });

  test("resolves ColorSwatch in the scope that uses it", () => {
    const swatch = '<ColorSwatch color="#fff" />';
    const flagged = ["no-raw-color:error"];
    expect(rules(`function A() { const ColorSwatch = Other; return ${swatch}; }`)).toEqual(flagged);
    expect(rules(`function A({ ColorSwatch }) { return ${swatch}; }`)).toEqual(flagged);
    expect(rules(`const A = ({ as: ColorSwatch = Other }) => ${swatch};`)).toEqual(flagged);

    const imported = 'import { ColorSwatch } from "@szum-tech/design-system";';
    expect(rules(`${imported} function A() { const ColorSwatch = Other; return ${swatch}; }`)).toEqual(flagged);
    expect(rules(`${imported} function A() { const ColorSwatch = Other; } const b = ${swatch};`)).toEqual([]);
  });

  test.each([
    ["for...of", "for (const ColorSwatch of all) { use(SWATCH); }"],
    ["for...in", "for (const ColorSwatch in all) use(SWATCH);"],
    ["for", "for (let ColorSwatch = first; ; ) { use(SWATCH); }"],
    ["switch", "switch (kind) { case 1: const ColorSwatch = Other; use(SWATCH); }"],
    ["catch", "try { run(); } catch (ColorSwatch) { use(SWATCH); }"],
    ["named function expression", "const a = function ColorSwatch() { return SWATCH; };"],
    ["named class expression", "const a = class ColorSwatch { render() { return SWATCH; } };"]
  ])("checks a ColorSwatch bound by a %s", (_name, code) => {
    expect(rules(code.replace("SWATCH", '<ColorSwatch color="#fff" />'))).toEqual(["no-raw-color:error"]);
  });

  test("keeps the exemption after the scope of another ColorSwatch ends", () => {
    expect(rules('for (const ColorSwatch of all) {} const a = <ColorSwatch color="#fff" />;')).toEqual([]);
  });

  test("recognises ColorSwatch by its import", () => {
    function withImport(statement: string, tag: string) {
      return rules(`${statement}\nconst a = <${tag} color="#fff" />;`);
    }
    expect(withImport('import { ColorSwatch as Swatch } from "@szum-tech/design-system";', "Swatch")).toEqual([]);
    expect(withImport('import * as DS from "@szum-tech/design-system";', "DS.ColorSwatch")).toEqual([]);
    expect(
      withImport('import { ColorSwatch } from "@szum-tech/design-system/components/color-swatch";', "ColorSwatch")
    ).toEqual([]);
    expect(withImport('import { ColorSwatch } from "other-library";', "ColorSwatch")).toEqual(["no-raw-color:error"]);
    expect(withImport('import * as Other from "other-library";', "Other.ColorSwatch")).toEqual(["no-raw-color:error"]);
  });

  test("allows literal colors for the browser theme color", () => {
    const code = [
      'export const viewport = { themeColor: [{ color: "#ffffff", media: "(prefers-color-scheme: light)" }] };',
      'export const manifest = { theme_color: "#111111", background_color: "#000" };'
    ].join("\n");
    expect(rules(code)).toEqual([]);
  });

  test("flags imports of primitives and internal paths", () => {
    const code = [
      'import { Dialog } from "radix-ui";',
      'import * as Popover from "@radix-ui/react-popover";',
      'import { Button } from "@szum-tech/design-system/dist/components/button";',
      'import { Card } from "@szum-tech/design-system";',
      'import { cn } from "@szum-tech/design-system/utils";'
    ].join("\n");
    expect(check(code).map((violation) => [violation.line, violation.rule])).toEqual([
      [1, "no-restricted-import"],
      [2, "no-restricted-import"],
      [3, "no-restricted-import"]
    ]);
  });

  test("an ignore comment silences the next line, for all or for the named rules", () => {
    const code = [
      "// szum-ds-ignore",
      'const a = <div className="bg-white" />;',
      "// szum-ds-ignore no-radius-size",
      'const b = <div className="bg-white rounded-lg" />;'
    ].join("\n");
    expect(check(code).map((violation) => [violation.line, violation.rule])).toEqual([[4, "no-palette-color"]]);
  });

  test("a file that cannot be parsed gives a warning, not a crash", () => {
    expect(rules('const a = <div className="x"')).toEqual(["parse-error:warning"]);
  });

  test("reports a class token on the right line inside a multi-line template", () => {
    const [violation] = check("const a = `flex\n  bg-gray-50`;");
    expect(violation).toMatchObject({ column: 3, line: 2, rule: "no-palette-color" });
  });

  test("formatText summarises errors and warnings", () => {
    const text = formatText(check('const a = <div className="bg-white" style={{}} />;'));
    expect(text).toContain("screen.tsx:1:");
    expect(text).toContain("1 error(s), 1 warning(s)");
    expect(formatText([])).toBe("szum-ds check: no problems found.");
  });
});
