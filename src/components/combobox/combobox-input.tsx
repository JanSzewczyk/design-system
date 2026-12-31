import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "~/components/input-group";
import { cn } from "~/utils";

import { ComboboxClear } from "./combobox-clear";
import { ComboboxTrigger } from "./combobox-trigger";

export type ComboboxInputProps = ComboboxPrimitive.Input.Props & {
  /** Shows the chevron button that opens the list. @default true */
  showTrigger?: boolean;
  /** Shows a button that clears the value. @default false */
  showClear?: boolean;
};

/**
 * The input of a combobox: filters a list of suggestions as the user types and selects one or more of them.
 *
 * @summary Lets the user pick one or more values from a long list by typing to filter it.
 */
export function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...props
}: ComboboxInputProps) {
  return (
    <InputGroup className={cn("w-auto", className)}>
      <ComboboxPrimitive.Input render={<InputGroupInput disabled={disabled} />} {...props} />
      <InputGroupAddon align="inline-end">
        {showTrigger ? (
          <InputGroupButton
            asChild
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            data-slot="input-group-button"
            disabled={disabled}
            size="icon-xs"
            variant="ghost"
          >
            <ComboboxTrigger disabled={disabled} />
          </InputGroupButton>
        ) : null}
        {showClear ? <ComboboxClear disabled={disabled} /> : null}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
}
