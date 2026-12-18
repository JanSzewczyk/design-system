import { Command as CommandPrimitive } from "cmdk";
import { CheckIcon } from "lucide-react";
import * as React from "react";

import { cn } from "~/utils";

type CommandItemRootProps = React.ComponentProps<typeof CommandPrimitive.Item>;

export type CommandItemProps = Omit<
  CommandItemRootProps,
  "disabled" | "forceMount" | "keywords" | "onSelect" | "value"
> & {
  /**
   * Stops the item from being highlighted or selected.
   * @default false
   */
  disabled?: CommandItemRootProps["disabled"];
  /**
   * Keeps the item rendered whatever the search text is.
   */
  forceMount?: CommandItemRootProps["forceMount"];
  /**
   * Extra words the search text is matched against, besides the value.
   */
  keywords?: CommandItemRootProps["keywords"];
  /**
   * Event handler called when the item is selected by click or Enter. Receives the item value.
   */
  onSelect?: CommandItemRootProps["onSelect"];
  /**
   * Unique value of the item. Inferred from its text when omitted; set it when the text can change.
   */
  value?: CommandItemRootProps["value"];
};

export function CommandItem({ className, children, disabled = false, ...props }: CommandItemProps) {
  return (
    <CommandPrimitive.Item
      className={cn(
        "group/command-item data-selected:bg-muted data-selected:text-foreground data-selected:*:[svg]:text-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-slot="command-item"
      disabled={disabled}
      {...props}
    >
      {children}
      <CheckIcon className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  );
}
