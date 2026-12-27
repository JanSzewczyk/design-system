import fs from "fs/promises";

import { parseTypographyUtilities } from "~/scripts/build-agent-docs";
import { cn } from "~/utils/index";

const headings = [
  "text-display-xl",
  "text-display-lg",
  "text-display-md",
  "text-display-sm",
  "text-heading-h1",
  "text-heading-h2",
  "text-heading-h3",
  "text-heading-h4"
];
const bodies = ["text-body-xl", "text-body-lg", "text-body-default", "text-body-sm", "text-body-xs"];
const coloured = ["text-lead", "text-mute", "text-small", "text-code"];
const all = [...headings, ...bodies, ...coloured, "text-blockquote"];

describe("cn function", () => {
  test("returns classes correctly", () => {
    expect(cn("")).toEqual("");
    expect(cn("class1 class2", "class3 class4")).toEqual("class1 class2 class3 class4");
  });

  test("override classes correctly", () => {
    expect(cn("m-4 h-23 pr-3", "m-3")).toEqual("h-23 pr-3 m-3");
  });
});

describe("cn with typography utilities", () => {
  test("covers every utility of typography.css", async () => {
    const css = await fs.readFile("src/tailwind/typography.css", "utf8");

    expect(parseTypographyUtilities(css).sort()).toEqual([...all].sort());
  });

  test.each(all)("keeps %s before a text color", (utility) => {
    expect(cn(utility, "text-primary")).toBe(`${utility} text-primary`);
  });

  test.each([...headings, ...bodies])("keeps a text color before %s", (utility) => {
    expect(cn("text-primary", utility)).toBe(`text-primary ${utility}`);
  });

  test.each([...coloured, "text-blockquote"])("%s replaces an earlier text color", (utility) => {
    expect(cn("text-primary", utility)).toBe(utility);
  });

  test.each(all)("%s replaces an earlier font size and line height", (utility) => {
    expect(cn("text-base leading-snug", utility)).toBe(utility);
    expect(cn("text-sm/6", utility)).toBe(utility);
  });

  test.each(all)("keeps %s before a font size", (utility) => {
    expect(cn(utility, "text-sm")).toBe(`${utility} text-sm`);
  });

  test.each(headings)("%s replaces an earlier font weight and tracking", (utility) => {
    expect(cn("font-medium tracking-wide", utility)).toBe(utility);
  });

  test.each([...bodies, ...coloured])("%s replaces an earlier font weight but not tracking", (utility) => {
    expect(cn("font-medium tracking-wide", utility)).toBe(`tracking-wide ${utility}`);
  });

  test("text-blockquote keeps an earlier font weight and tracking", () => {
    expect(cn("font-medium tracking-wide", "text-blockquote")).toBe("font-medium tracking-wide text-blockquote");
  });

  test.each(all)("keeps later refinements of %s", (utility) => {
    expect(cn(utility, "leading-none font-normal tracking-wide")).toBe(
      `${utility} leading-none font-normal tracking-wide`
    );
  });

  test.each(all)("lets the last typography utility win over %s", (utility) => {
    const next = utility === "text-body-sm" ? "text-heading-h2" : "text-body-sm";

    expect(cn(utility, next)).toBe(next);
    expect(cn(next, utility)).toBe(utility);
  });

  test("merges within the same variant only", () => {
    expect(cn("md:text-sm", "md:text-heading-h2")).toBe("md:text-heading-h2");
    expect(cn("md:text-sm", "text-heading-h2")).toBe("md:text-sm text-heading-h2");
  });
});
