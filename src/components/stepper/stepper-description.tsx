import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "~/utils";

import { DESCRIPTION_NAME } from "./stepper.constants";
import { useStepperContext } from "./stepper.context";
import { getId } from "./stepper.utils";
import { useStepperItemContext } from "./stepper-item.context";

export type StepperDescriptionProps = React.ComponentProps<"span"> & {
  /**
   * Render the child element instead of a `span`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperDescription({ className, asChild, ref, ...props }: StepperDescriptionProps) {
  const context = useStepperContext(DESCRIPTION_NAME);
  const itemContext = useStepperItemContext(DESCRIPTION_NAME);

  const descriptionId = getId(context.rootId, "description", itemContext.value);

  const DescriptionPrimitive = asChild ? Slot.Root : "span";

  return (
    <DescriptionPrimitive
      data-slot="description"
      dir={context.dir}
      id={descriptionId}
      {...props}
      className={cn("text-muted-foreground text-xs", className)}
      ref={ref}
    />
  );
}
