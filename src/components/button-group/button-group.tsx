import * as React from "react";

import { cn } from "~/utils";

import { buttonGroupVariants } from "./button-group.styles";
import { type ButtonGroupOrientationType } from "./button-group.types";

export type ButtonGroupProps = React.ComponentProps<"div"> & {
  /**
   * Direction the items are joined in.
   * @default "horizontal"
   */
  orientation?: ButtonGroupOrientationType;
};

/**
 * A container that joins related buttons, inputs and selects into one visual group.
 *
 * @summary Groups related actions, such as a split button or a toolbar segment.
 */
export function ButtonGroup({ className, orientation, ...props }: ButtonGroupProps) {
  return (
    <div
      className={cn(buttonGroupVariants({ orientation }), className)}
      data-orientation={orientation}
      data-slot="button-group"
      role="group"
      {...props}
    />
  );
}
