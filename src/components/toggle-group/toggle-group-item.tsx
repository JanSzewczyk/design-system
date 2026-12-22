import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import * as React from "react";

import { toggleVariants } from "~/components/toggle/toggle.styles";
import { type ToggleSize, type ToggleVariant } from "~/components/toggle/toggle.types";
import { cn } from "~/utils";

import { ToggleGroupContext } from "./toggle-group.context";

type ToggleGroupItemRootProps = React.ComponentProps<typeof ToggleGroupPrimitive.Item>;

export type ToggleGroupItemProps = Omit<ToggleGroupItemRootProps, "value" | "disabled" | "asChild"> & {
  /** Identifies the item in the group's `value`. Must be unique within the group. */
  value: ToggleGroupItemRootProps["value"];
  /**
   * Disables this item only. The arrow keys skip it.
   * @default false
   */
  disabled?: ToggleGroupItemRootProps["disabled"];
  /**
   * Renders the single child element with the item's props instead of a `button`.
   * @default false
   */
  asChild?: ToggleGroupItemRootProps["asChild"];
  /**
   * Visual style of the item. The `variant` of the `ToggleGroup` takes precedence, so set it there.
   * @default "default"
   */
  variant?: ToggleVariant;
  /**
   * Height and padding of the item. The `size` of the `ToggleGroup` takes precedence, so set it there.
   * @default "default"
   */
  size?: ToggleSize;
};

/** One button of a `ToggleGroup`. */
export function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: ToggleGroupItemProps) {
  const context = React.useContext(ToggleGroupContext);

  return (
    <ToggleGroupPrimitive.Item
      className={cn(
        "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pe-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:ps-1.5 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:first:rounded-s group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:first:rounded-t group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:last:rounded-e group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:last:rounded-b group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-s-0 group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-s group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
        toggleVariants({
          size: context.size || size,
          variant: context.variant || variant
        }),
        className
      )}
      data-size={context.size || size}
      data-slot="toggle-group-item"
      data-spacing={context.spacing}
      data-variant={context.variant || variant}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}
