import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "~/utils";

import { TITLE_NAME } from "./stepper.constants";
import { useStepperContext } from "./stepper.context";
import { getId } from "./stepper.utils";
import { useStepperItemContext } from "./stepper-item.context";

export type StepperTitleProps = React.ComponentProps<"span"> & {
  /**
   * Render the child element instead of a `span`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperTitle({ className, asChild, ref, ...props }: StepperTitleProps) {
  const context = useStepperContext(TITLE_NAME);
  const itemContext = useStepperItemContext(TITLE_NAME);

  const titleId = getId(context.rootId, "title", itemContext.value);

  const TitlePrimitive = asChild ? Slot.Root : "span";

  return (
    <TitlePrimitive
      data-slot="title"
      dir={context.dir}
      id={titleId}
      {...props}
      className={cn("text-sm font-medium", className)}
      ref={ref}
    />
  );
}
