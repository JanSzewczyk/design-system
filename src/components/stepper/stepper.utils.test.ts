import type * as React from "react";
import { type StepState } from "./stepper.store";
import { activeElement, getDataState, getFocusIntent, getId, ownerDocument, wrapArray } from "./stepper.utils";
import { StepperList, StepperNav } from "./stepper-list";
import { StepperNext, StepperNextTrigger } from "./stepper-next";
import { StepperPrev, StepperPrevTrigger } from "./stepper-prev";

function createSteps(...values: Array<string>) {
  return new Map<string, StepState>(values.map((value) => [value, { completed: false, disabled: false, value }]));
}

function keyEvent(key: string) {
  return { key } as React.KeyboardEvent<HTMLButtonElement>;
}

describe("getDataState", () => {
  const steps = createSteps("a", "b", "c");

  test("marks the active step active and earlier steps completed", () => {
    expect(getDataState("b", "b", steps.get("b"), steps)).toBe("active");
    expect(getDataState("b", "a", steps.get("a"), steps)).toBe("completed");
    expect(getDataState("b", "c", steps.get("c"), steps)).toBe("inactive");
  });

  test("returns inactive for the active step's separator", () => {
    expect(getDataState("b", "b", steps.get("b"), steps, "separator")).toBe("inactive");
  });

  test("returns completed for a step marked completed, wherever the value is", () => {
    expect(getDataState("a", "c", { completed: true, disabled: false, value: "c" }, steps)).toBe("completed");
  });

  test("returns inactive without a value", () => {
    expect(getDataState("", "a", steps.get("a"), steps)).toBe("inactive");
  });
});

describe("getFocusIntent", () => {
  test("maps keys to focus intents", () => {
    expect(getFocusIntent(keyEvent("ArrowRight"), "ltr", "horizontal")).toBe("next");
    expect(getFocusIntent(keyEvent("ArrowLeft"), "ltr", "horizontal")).toBe("prev");
    expect(getFocusIntent(keyEvent("Home"), "ltr", "horizontal")).toBe("first");
    expect(getFocusIntent(keyEvent("PageDown"), "ltr", "horizontal")).toBe("last");
  });

  test("ignores arrows across the orientation", () => {
    expect(getFocusIntent(keyEvent("ArrowDown"), "ltr", "horizontal")).toBeUndefined();
    expect(getFocusIntent(keyEvent("ArrowRight"), "ltr", "vertical")).toBeUndefined();
    expect(getFocusIntent(keyEvent("ArrowDown"), "ltr", "vertical")).toBe("next");
  });

  test("flips horizontal arrows in rtl", () => {
    expect(getFocusIntent(keyEvent("ArrowLeft"), "rtl", "horizontal")).toBe("next");
    expect(getFocusIntent(keyEvent("ArrowRight"), "rtl", "horizontal")).toBe("prev");
  });
});

describe("wrapArray", () => {
  test("starts at the given index and wraps", () => {
    expect(wrapArray([1, 2, 3, 4], 2)).toEqual([3, 4, 1, 2]);
  });
});

describe("getId", () => {
  test("joins root id, part and value", () => {
    expect(getId("root", "trigger", "a")).toBe("root-trigger-a");
  });
});

describe("ownerDocument and activeElement", () => {
  test("fall back to document and return the focused element", () => {
    const button = document.createElement("button");
    document.body.append(button);
    button.focus();
    expect(ownerDocument(null)).toBe(document);
    expect(activeElement(ownerDocument(button))).toBe(button);
    button.remove();
  });
});

describe("deprecated aliases", () => {
  test("point at the Dice UI parts", () => {
    expect(StepperNav).toBe(StepperList);
    expect(StepperNextTrigger).toBe(StepperNext);
    expect(StepperPrevTrigger).toBe(StepperPrev);
  });
});
