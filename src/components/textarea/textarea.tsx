import * as React from "react";

import { cn } from "~/utils";

export type TextareaProps = React.ComponentProps<"textarea"> & {
  /**
   * Marks the field as invalid: sets `aria-invalid` and shows the error styles. An `aria-invalid` you set wins over it.
   * @default false
   */
  invalid?: boolean;
};

/**
 * A styled native multi-line text input.
 *
 * @summary Lets the user enter a longer text, such as a comment or a description.
 */
export function Textarea({ className, invalid = false, "aria-invalid": ariaInvalid, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={ariaInvalid ?? invalid}
      className={cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 disabled:bg-input/50 aria-invalid:border-error aria-invalid:ring-error/20 dark:bg-input/30 dark:aria-invalid:border-error/50 dark:aria-invalid:ring-error/40 dark:disabled:bg-input/80 flex field-sizing-content min-h-16 w-full rounded border bg-transparent px-2.5 py-2 text-base transition-colors outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm",
        className
      )}
      data-slot="textarea"
      {...props}
    />
  );
}
