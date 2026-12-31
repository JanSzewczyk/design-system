import * as React from "react";

export interface ItemData {
  id: string;
  ref: React.RefObject<HTMLButtonElement | null>;
  value: string;
  active: boolean;
  disabled: boolean;
}

export interface FocusContextValue {
  tabStopId: string | null;
  onItemFocus: (tabStopId: string) => void;
  onItemShiftTab: () => void;
  onFocusableItemAdd: () => void;
  onFocusableItemRemove: () => void;
  onItemRegister: (item: ItemData) => void;
  onItemUnregister: (id: string) => void;
  getItems: () => Array<ItemData>;
}

export const FocusContext = React.createContext<FocusContextValue | null>(null);

export function useStepperFocusContext(consumerName: string) {
  const context = React.useContext(FocusContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`FocusProvider\``);
  }
  return context;
}
