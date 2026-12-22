import { CheckIcon } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type CheckboxRootProps = React.ComponentProps<typeof CheckboxPrimitive.Root>;

type DocumentedRootProps =
  "checked" | "defaultChecked" | "onCheckedChange" | "disabled" | "required" | "name" | "value" | "form" | "asChild";

export type CheckboxProps = Omit<CheckboxRootProps, DocumentedRootProps> & {
  /**
   * Controlled state: `true`, `false` or `"indeterminate"`. Use with `onCheckedChange`.
   */
  checked?: CheckboxRootProps["checked"];
  /**
   * State when the checkbox is first rendered. Use it when you do not need to control the state.
   */
  defaultChecked?: CheckboxRootProps["defaultChecked"];
  /**
   * Called with the new state when the user toggles the checkbox.
   */
  onCheckedChange?: CheckboxRootProps["onCheckedChange"];
  /**
   * Stops all interaction and dims the checkbox.
   */
  disabled?: CheckboxRootProps["disabled"];
  /**
   * The checkbox must be checked before its form can be submitted.
   */
  required?: CheckboxRootProps["required"];
  /**
   * Name submitted with the form.
   */
  name?: CheckboxRootProps["name"];
  /**
   * Value submitted with the form when the checkbox is checked.
   * @default "on"
   */
  value?: CheckboxRootProps["value"];
  /**
   * `id` of the form the checkbox belongs to, when it is rendered outside that form.
   */
  form?: CheckboxRootProps["form"];
  /**
   * Renders the child element instead of a `button` and passes the props to it.
   * @default false
   */
  asChild?: CheckboxRootProps["asChild"];
};

/**
 * A control that toggles between checked and unchecked.
 *
 * @summary Lets the user select any number of independent options, or accept a single statement, in a form.
 */
export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        "peer border-input dark:bg-input/30 relative inline-flex size-4 shrink-0 items-center justify-center rounded border transition-colors outline-none",
        "after:absolute after:-inset-x-3 after:-inset-y-2",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3",
        "group-has-disabled/field:opacity-50 disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-error aria-invalid:ring-error/20 aria-invalid:aria-checked:border-primary dark:aria-invalid:border-error/50 dark:aria-invalid:ring-error/40 aria-invalid:ring-3",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary",
        className
      )}
      data-slot="checkbox"
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
        data-slot="checkbox-indicator"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
