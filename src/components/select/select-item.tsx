import { CheckIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type SelectItemRootProps = React.ComponentProps<typeof SelectPrimitive.Item>;

export type SelectItemProps = Omit<SelectItemRootProps, "value" | "disabled" | "textValue"> & {
  /** Value the select takes when this item is selected. Must be unique and not an empty string. */
  value: SelectItemRootProps["value"];
  /**
   * Stops the user from selecting this item and dims it.
   * @default false
   */
  disabled?: SelectItemRootProps["disabled"];
  /** Text used to find the item by typing. Set it when the item's own text is not what the user would type. */
  textValue?: SelectItemRootProps["textValue"];
};

/** A single option. The trigger shows its content when it is selected. */
export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded py-1 ps-1.5 pe-8 text-sm outline-hidden select-none",
        "focus:bg-accent focus:text-accent-foreground not-data-[variant=error]:focus:**:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "*:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      data-slot="select-item"
      {...props}
    >
      <span className="pointer-events-none absolute end-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="pointer-events-none" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}
