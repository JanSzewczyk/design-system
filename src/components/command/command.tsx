import { Command as CommandPrimitive } from "cmdk";
import * as React from "react";

import { cn } from "~/utils";

type CommandRootProps = React.ComponentProps<typeof CommandPrimitive>;

export type CommandProps = Omit<
  CommandRootProps,
  | "defaultValue"
  | "disablePointerSelection"
  | "filter"
  | "label"
  | "loop"
  | "onValueChange"
  | "shouldFilter"
  | "value"
  | "vimBindings"
> & {
  /**
   * The value of the item highlighted when the menu first renders. Use when not controlling state.
   */
  defaultValue?: CommandRootProps["defaultValue"];
  /**
   * Stops highlighting an item when the pointer moves over it. Keyboard navigation still works.
   * @default false
   */
  disablePointerSelection?: CommandRootProps["disablePointerSelection"];
  /**
   * Custom scoring function. Returns a number from 0 (hidden) to 1 (best match); items are sorted by score.
   */
  filter?: CommandRootProps["filter"];
  /**
   * Accessible name of the menu, rendered in a visually hidden label.
   */
  label?: CommandRootProps["label"];
  /**
   * Wraps arrow-key navigation from the last item to the first and back.
   * @default false
   */
  loop?: CommandRootProps["loop"];
  /**
   * Event handler called when the highlighted item changes.
   */
  onValueChange?: CommandRootProps["onValueChange"];
  /**
   * Filters and sorts items by the search text. Set to `false` to filter on your own, for example from a server.
   * @default true
   */
  shouldFilter?: CommandRootProps["shouldFilter"];
  /**
   * The controlled value of the highlighted item. Must be used with `onValueChange`.
   */
  value?: CommandRootProps["value"];
  /**
   * Enables `Ctrl+N` / `Ctrl+J` (next) and `Ctrl+P` / `Ctrl+K` (previous) item navigation.
   * @default true
   */
  vimBindings?: CommandRootProps["vimBindings"];
};

/**
 * A menu with a search field that filters a list of actions as the user types and runs the one they pick.
 *
 * @summary Lets the user find and run an action by name, such as in a command palette.
 */
export function Command({
  className,
  disablePointerSelection = false,
  loop = false,
  shouldFilter = true,
  vimBindings = true,
  ...props
}: CommandProps) {
  return (
    <CommandPrimitive
      className={cn(
        "bg-popover text-popover-foreground flex size-full flex-col overflow-hidden rounded p-1",
        className
      )}
      data-slot="command"
      disablePointerSelection={disablePointerSelection}
      loop={loop}
      shouldFilter={shouldFilter}
      vimBindings={vimBindings}
      {...props}
    />
  );
}
