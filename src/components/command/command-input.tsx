import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "lucide-react";
import * as React from "react";

import { InputGroup, InputGroupAddon } from "~/components/input-group";
import { cn } from "~/utils";

type CommandInputRootProps = React.ComponentProps<typeof CommandPrimitive.Input>;

export type CommandInputProps = Omit<CommandInputRootProps, "onValueChange" | "value"> & {
  /**
   * Event handler called when the search text changes.
   */
  onValueChange?: CommandInputRootProps["onValueChange"];
  /**
   * The controlled search text. Must be used with `onValueChange`.
   */
  value?: CommandInputRootProps["value"];
};

export function CommandInput({ className, ...props }: CommandInputProps) {
  return (
    <div className="p-1 pb-0" data-slot="command-input-wrapper">
      <InputGroup className="border-input/30 bg-input/30 h-8! rounded-lg! shadow-none! *:data-[slot=input-group-addon]:pl-2!">
        <CommandPrimitive.Input
          className={cn("w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50", className)}
          data-slot="command-input"
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
