import { getHasAlpha, getIsCssColor } from "./color-swatch.utils";

describe("getIsCssColor", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("asks the browser whether the value is a color", () => {
    const supports = vi.fn((_property: string, value: string) => value === "red");
    vi.stubGlobal("CSS", { supports });

    expect(getIsCssColor("red")).toBe(true);
    expect(getIsCssColor("not-a-color")).toBe(false);
    expect(supports).toHaveBeenCalledWith("color", "red");
  });

  test("accepts every value where CSS.supports is missing, such as on the server", () => {
    vi.stubGlobal("CSS", undefined);
    expect(getIsCssColor("not-a-color")).toBe(true);
  });

  test("rejects the value when CSS.supports throws", () => {
    vi.stubGlobal("CSS", {
      supports: () => {
        throw new Error("unsupported");
      }
    });
    expect(getIsCssColor("red")).toBe(false);
  });
});

describe("getHasAlpha", () => {
  test.each([
    "transparent",
    " TRANSPARENT ",
    "#3b8c",
    "#3b82f680",
    "rgba(59, 130, 246, 0.5)",
    "hsla(220, 90%, 56%, 0.3)",
    "rgb(59 130 246 / 50%)",
    "oklch(0.637 0.237 250 / 0.5)"
  ])("finds alpha in %s", (color) => {
    expect(getHasAlpha(color)).toBe(true);
  });

  test.each(["#3b8", "#3b82f6", "rgb(59, 130, 246)", "oklch(0.637 0.237 250)", "rebeccapurple"])(
    "finds no alpha in %s",
    (color) => {
      expect(getHasAlpha(color)).toBe(false);
    }
  );
});
