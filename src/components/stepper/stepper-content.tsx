import { Slot } from "radix-ui";
import type * as React from "react";
import { cn } from "~/utils";

import { CONTENT_NAME } from "./stepper.constants";
import { useStepperContext } from "./stepper.context";
import { selectors, useStore, useStoreContext } from "./stepper.store";
import { getId } from "./stepper.utils";

export type StepperContentProps = React.ComponentProps<"div"> & {
  /**
   * Value of the step this content belongs to.
   */
  value: string;
  /**
   * Keep the content rendered when its step is not active.
   * @default false
   */
  forceMount?: boolean;
  /**
   * Render the child element instead of a `div`, merging props onto it.
   * @default false
   */
  asChild?: boolean;
};

export function StepperContent({
  value: valueProp,
  asChild,
  forceMount = false,
  ref,
  className,
  ...props
}: StepperContentProps) {
  const context = useStepperContext(CONTENT_NAME);
  const store = useStoreContext(CONTENT_NAME);
  const value = useStore(store, selectors.value);

  const contentId = getId(context.rootId, "content", valueProp);
  const triggerId = getId(context.rootId, "trigger", valueProp);

  if (valueProp !== value && !forceMount) return null;

  const ContentPrimitive = asChild ? Slot.Root : "div";

  return (
    <ContentPrimitive
      aria-labelledby={triggerId}
      data-slot="stepper-content"
      dir={context.dir}
      id={contentId}
      role="tabpanel"
      {...props}
      className={cn("flex-1 outline-none", className)}
      ref={ref}
    />
  );
}
