import { type StepperFocusIntent } from "./stepper.types";

export const ROOT_NAME = "Stepper";
export const LIST_NAME = "StepperList";
export const ITEM_NAME = "StepperItem";
export const TRIGGER_NAME = "StepperTrigger";
export const INDICATOR_NAME = "StepperIndicator";
export const SEPARATOR_NAME = "StepperSeparator";
export const TITLE_NAME = "StepperTitle";
export const DESCRIPTION_NAME = "StepperDescription";
export const CONTENT_NAME = "StepperContent";
export const PREV_NAME = "StepperPrev";
export const NEXT_NAME = "StepperNext";

export const ENTRY_FOCUS = "stepperFocusGroup.onEntryFocus";
export const EVENT_OPTIONS = { bubbles: false, cancelable: true };
export const ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

export const MAP_KEY_TO_FOCUS_INTENT: Record<string, StepperFocusIntent> = {
  ArrowDown: "next",
  ArrowLeft: "prev",
  ArrowRight: "next",
  ArrowUp: "prev",
  End: "last",
  Home: "first",
  PageDown: "last",
  PageUp: "first"
};
