import {
  clamp,
  colorToString,
  hexToRgb,
  hslToRgb,
  hsvToRgb,
  isSameColor,
  parseColorString,
  parseColorValue,
  rgbToHex,
  rgbToHsl,
  rgbToHsv
} from "./color-picker.utils";

const blue = { a: 1, b: 246, g: 130, r: 59 };

describe("hexToRgb", () => {
  test("reads six and three digits, with or without the hash", () => {
    expect(hexToRgb("#3b82f6")).toEqual(blue);
    expect(hexToRgb("3b82f6")).toEqual(blue);
    expect(hexToRgb("#f0a")).toEqual({ a: 1, b: 170, g: 0, r: 255 });
  });

  test("keeps the given alpha", () => {
    expect(hexToRgb("#3b82f6", 0.5).a).toBe(0.5);
  });

  test("falls back to black for an invalid value", () => {
    expect(hexToRgb("nope")).toEqual({ a: 1, b: 0, g: 0, r: 0 });
  });
});

describe("conversions", () => {
  test.each([
    ["#ff0000", { h: 0, s: 100, v: 100 }, { h: 0, l: 50, s: 100 }],
    ["#ffff00", { h: 60, s: 100, v: 100 }, { h: 60, l: 50, s: 100 }],
    ["#00ff00", { h: 120, s: 100, v: 100 }, { h: 120, l: 50, s: 100 }],
    ["#00ffff", { h: 180, s: 100, v: 100 }, { h: 180, l: 50, s: 100 }],
    ["#0000ff", { h: 240, s: 100, v: 100 }, { h: 240, l: 50, s: 100 }],
    ["#ff00ff", { h: 300, s: 100, v: 100 }, { h: 300, l: 50, s: 100 }],
    ["#ffffff", { h: 0, s: 0, v: 100 }, { h: 0, l: 100, s: 0 }]
  ])("%s converts to HSV and HSL and back", (hex, hsv, hsl) => {
    const color = hexToRgb(hex);
    expect(rgbToHsv(color)).toEqual({ ...hsv, a: 1 });
    expect(rgbToHsl(color)).toEqual(hsl);
    expect(rgbToHex(hsvToRgb({ ...hsv, a: 1 }))).toBe(hex);
    expect(rgbToHex(hslToRgb(hsl))).toBe(hex);
  });
});

describe("colorToString", () => {
  test("writes an opaque colour in each format", () => {
    expect(colorToString(blue)).toBe("#3b82f6");
    expect(colorToString(blue, "rgb")).toBe("rgb(59, 130, 246)");
    expect(colorToString(blue, "hsl")).toBe("hsl(217, 91%, 60%)");
    expect(colorToString(blue, "hsb")).toBe("hsb(217, 76%, 96%)");
  });

  test("adds alpha to every format except HEX", () => {
    const transparent = { ...blue, a: 0.5 };
    expect(colorToString(transparent, "hex")).toBe("#3b82f6");
    expect(colorToString(transparent, "rgb")).toBe("rgba(59, 130, 246, 0.5)");
    expect(colorToString(transparent, "hsl")).toBe("hsla(217, 91%, 60%, 0.5)");
    expect(colorToString(transparent, "hsb")).toBe("hsba(217, 76%, 96%, 0.5)");
  });
});

describe("parseColorString", () => {
  test("reads every format", () => {
    expect(parseColorString(" #3b82f6 ")).toEqual(blue);
    expect(parseColorString("rgba(59, 130, 246, 0.5)")).toEqual({ ...blue, a: 0.5 });
    expect(parseColorString("hsl(120, 100%, 50%)")).toEqual({ a: 1, b: 0, g: 255, r: 0 });
    expect(parseColorString("hsba(240, 100%, 100%, 0.25)")).toEqual({ a: 0.25, b: 255, g: 0, r: 0 });
  });

  test("clamps channels and alpha that are out of range", () => {
    expect(parseColorString("rgba(256, 0, 999, 2)")).toEqual({ a: 1, b: 255, g: 0, r: 255 });
    expect(parseColorString("hsl(120, 200%, 50%)")).toEqual({ a: 1, b: 0, g: 255, r: 0 });
    expect(parseColorString("hsl(0, 0%, 300%)")).toEqual({ a: 1, b: 255, g: 255, r: 255 });
    expect(parseColorString("hsb(240, 200%, 150%)")).toEqual({ a: 1, b: 255, g: 0, r: 0 });
  });

  test("returns null for a partial or unknown value", () => {
    expect(parseColorString("#3b82")).toBeNull();
    expect(parseColorString("tomato")).toBeNull();
  });

  test.each([
    ["rgb", "255", "0", "0"],
    ["hsl", "0", "100%", "50%"],
    ["hsb", "0", "100%", "100%"]
  ])("%s accepts the same spacing and alpha variants", (format, first, second, third) => {
    const red = { a: 1, b: 0, g: 0, r: 255 };
    const channels = `${first},${second},${third}`;
    const spaced = `  ${first}  ,  ${second}  ,\t${third}  `;

    expect(parseColorString(`${format}(${channels})`)).toEqual(red);
    expect(parseColorString(`${format}a(${channels})`)).toEqual(red);
    expect(parseColorString(`${format}(${spaced})`)).toEqual(red);
    expect(parseColorString(`${format}(${channels},0.5)`)).toEqual({ ...red, a: 0.5 });
    expect(parseColorString(`${format}a(${spaced},  .5  )`)).toEqual({ ...red, a: 0.5 });

    expect(parseColorString(`${format}(${first},${second})`)).toBeNull();
    expect(parseColorString(`${format}(${channels},)`)).toBeNull();
    expect(parseColorString(`${format}(${channels} 0.5)`)).toBeNull();
    expect(parseColorString(`${format}(${channels},0.5,1)`)).toBeNull();
    expect(parseColorString(`${format}(${channels}`)).toBeNull();
    expect(parseColorString(`${format} (${channels})`)).toBeNull();
  });

  test.each(["rgb(9,9,9", "hsl(9,9%,9%", "hsb(9,9%,9%"])("rejects %s with a long run of spaces quickly", (start) => {
    const spaces = " ".repeat(100_000);
    const startedAt = performance.now();

    expect(parseColorString(`${start}${spaces}x`)).toBeNull();
    expect(parseColorString(`${start}${spaces})`)).not.toBeNull();
    expect(performance.now() - startedAt).toBeLessThan(500);
  });
});

describe("parseColorValue", () => {
  test("gives a HEX value the current alpha", () => {
    expect(parseColorValue("#3b82f6", 0.5)).toEqual({ ...blue, a: 0.5 });
  });

  test("keeps the alpha written in the value for the other formats", () => {
    expect(parseColorValue("rgb(59, 130, 246)", 0.5)).toEqual(blue);
    expect(parseColorValue("rgba(59, 130, 246, 0.2)", 0.5)).toEqual({ ...blue, a: 0.2 });
  });
});

test("isSameColor compares every channel", () => {
  expect(isSameColor(blue, { ...blue })).toBe(true);
  expect(isSameColor(blue, { ...blue, a: 0.5 })).toBe(false);
});

test("clamp keeps a value inside the range", () => {
  expect([clamp(-1, 0, 1), clamp(0.5, 0, 1), clamp(2, 0, 1)]).toEqual([0, 0.5, 1]);
});
