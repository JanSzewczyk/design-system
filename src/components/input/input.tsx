import * as React from "react";

import { cn } from "~/utils";

export type InputProps = React.ComponentProps<"input"> & {
  /**
   * Marks the input as invalid: sets `aria-invalid` and shows the error styles. An `aria-invalid` you set wins over it.
   * @default false
   */
  invalid?: boolean;
};

/**
 * A styled native text input.
 *
 * @summary Lets the user enter a single line of text, such as a name, a number, an email address or a password.
 */
export function Input({ className, type, invalid = false, "aria-invalid": ariaInvalid, ...props }: InputProps) {
  return (
    <input
      aria-invalid={ariaInvalid ?? invalid}
      className={cn(
        "border-input file:text-foreground placeholder:text-muted-foreground dark:bg-input/30 h-8 w-full min-w-0 rounded border bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm",
        "aria-invalid:border-error aria-invalid:ring-error/20 dark:aria-invalid:border-error/50 dark:aria-invalid:ring-error/40",
        "focus-visible:border-ring focus-visible:ring-ring/50",
        "disabled:bg-input/50 dark:disabled:bg-input/80",
        className
      )}
      data-slot="input"
      type={type}
      {...props}
    />
  );
}
