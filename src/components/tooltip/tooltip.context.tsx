import * as React from "react";

export const TooltipProviderContext = React.createContext(false);

/** Whether a design-system `TooltipProvider` is above the component. */
export function useHasTooltipProvider() {
  return React.useContext(TooltipProviderContext);
}
