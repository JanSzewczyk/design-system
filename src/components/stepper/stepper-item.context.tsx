import * as React from "react";

import { ITEM_NAME } from "./stepper.constants";
import { type StepState } from "./stepper.store";

export interface StepperItemContextValue {
  value: string;
  stepState: StepState | undefined;
}

export const StepperItemContext = React.createContext<StepperItemContextValue | null>(null);

export function useStepperItemContext(consumerName: string) {
  const context = React.useContext(StepperItemContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ITEM_NAME}\``);
  }
  return context;
}
