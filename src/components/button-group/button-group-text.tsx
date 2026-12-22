import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type ButtonGroupTextProps = React.ComponentProps<"div"> & {
  /**
   * Renders the child element instead of a `div` and gives it the same styles, such as a `Label`.
   * @default false
   */
  asChild?: boolean;
};

export function ButtonGroupText({ className, asChild = false, ...props }: ButtonGroupTextProps) {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      className={cn(
        "bg-muted flex items-center gap-2 rounded border px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-slot="button-group-text"
      {...props}
    />
  );
}
