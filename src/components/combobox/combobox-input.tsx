import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "~/components/input-group";
import { cn } from "~/utils";

import { ComboboxClear } from "./combobox-clear";
import { ComboboxTrigger } from "./combobox-trigger";

export type ComboboxInputProps = ComboboxPrimitive.Input.Props & {
  /**
   * Shows the chevron button that opens and closes the list.
   * @default true
   */
  showTrigger?: boolean;
  /**
   * Shows a button that clears the selected value. It replaces the chevron button while a value is selected.
   * @default false
   */
  showClear?: boolean;
  /**
   * Stops all interaction with the input and its buttons, and dims them.
   * @default false
   */
  disabled?: boolean;
};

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
        {showTrigger && (
          <InputGroupButton
            asChild
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            data-slot="input-group-button"
            disabled={disabled}
            size="icon-xs"
            variant="ghost"
          >
            <ComboboxTrigger />
          </InputGroupButton>
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
}
