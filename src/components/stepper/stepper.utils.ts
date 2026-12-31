import type * as React from "react";

import { MAP_KEY_TO_FOCUS_INTENT } from "./stepper.constants";
import { type StepState } from "./stepper.store";
import { type StepperDataState, type StepperDirection, type StepperOrientation } from "./stepper.types";

type TriggerElement = HTMLButtonElement;

export function NOOP() {}

export function ownerDocument(node: Node | null | undefined) {
  return node?.ownerDocument || document;
}

export function activeElement(doc: Document) {
  let element = doc.activeElement;
  while (element?.shadowRoot?.activeElement != null) {
    element = element.shadowRoot.activeElement;
  }
  return element;
}

export function getId(id: string, variant: "trigger" | "content" | "title" | "description", value: string) {
  return `${id}-${variant}-${value}`;
}

function getDirectionAwareKey(key: string, dir?: StepperDirection) {
  if (dir !== "rtl") return key;
  return key === "ArrowLeft" ? "ArrowRight" : key === "ArrowRight" ? "ArrowLeft" : key;
}

export function getFocusIntent(
  event: React.KeyboardEvent<TriggerElement>,
  dir?: StepperDirection,
  orientation?: StepperOrientation
) {
  const key = getDirectionAwareKey(event.key, dir);
  if (orientation === "horizontal" && ["ArrowUp", "ArrowDown"].includes(key)) return undefined;
  if (orientation === "vertical" && ["ArrowLeft", "ArrowRight"].includes(key)) return undefined;
  return MAP_KEY_TO_FOCUS_INTENT[key];
}

export function focusFirst(candidates: Array<React.RefObject<TriggerElement | null>>, preventScroll = false) {
  const doc = ownerDocument(candidates[0]?.current ?? null);
  const PREVIOUSLY_FOCUSED_ELEMENT = activeElement(doc);
  for (const candidateRef of candidates) {
    const candidate = candidateRef.current;
    if (!candidate) continue;
    if (candidate === PREVIOUSLY_FOCUSED_ELEMENT) return;
    candidate.focus({ preventScroll });
    if (activeElement(doc) !== PREVIOUSLY_FOCUSED_ELEMENT) return;
  }
}

export function wrapArray<T>(array: Array<T>, startIndex: number) {
  return array.map<T>((_, index) => array[(startIndex + index) % array.length] as T);
}

export function getDataState(
  value: string | undefined,
  itemValue: string,
  stepState: StepState | undefined,
  steps: Map<string, StepState>,
  variant: "item" | "separator" = "item"
): StepperDataState {
  const stepKeys = Array.from(steps.keys());
  const currentIndex = stepKeys.indexOf(itemValue);

  if (stepState?.completed) return "completed";

  if (value === itemValue) {
    return variant === "separator" ? "inactive" : "active";
  }

  if (value) {
    const activeIndex = stepKeys.indexOf(value);

    if (activeIndex > currentIndex) return "completed";
  }

  return "inactive";
}
