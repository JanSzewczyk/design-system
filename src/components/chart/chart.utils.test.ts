import { type ChartConfig } from "./chart.types";
import { getPayloadConfigFromPayload } from "./chart.utils";

const config = {
  chrome: { label: "Chrome" },
  desktop: { label: "Desktop" },
  visitors: { label: "Total visitors" }
} satisfies ChartConfig;

describe("getPayloadConfigFromPayload", () => {
  test("returns undefined for a payload that is not an object", () => {
    expect(getPayloadConfigFromPayload(config, "desktop", "desktop")).toBeUndefined();
    expect(getPayloadConfigFromPayload(config, null, "desktop")).toBeUndefined();
  });

  test("falls back to the key itself when the payload has no such property", () => {
    expect(getPayloadConfigFromPayload(config, {}, "desktop")).toBe(config.desktop);
  });

  test("uses the payload's own string value of the key as the config key", () => {
    expect(getPayloadConfigFromPayload(config, { browser: "chrome" }, "browser")).toBe(config.chrome);
  });

  test("uses the nested payload's string value of the key when the payload itself has none", () => {
    expect(getPayloadConfigFromPayload(config, { payload: { browser: "chrome" } }, "browser")).toBe(config.chrome);
  });

  test("falls back to the key when the value it points to is not in the config", () => {
    expect(getPayloadConfigFromPayload(config, { desktop: "unknown" }, "desktop")).toBe(config.desktop);
  });

  test("returns undefined when neither the value nor the key is in the config", () => {
    expect(getPayloadConfigFromPayload(config, { name: "unknown" }, "name")).toBeUndefined();
  });
});
