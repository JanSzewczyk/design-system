import * as React from "react";

import { cn } from "~/utils";

import { Label } from "../label";

export type FieldLabelProps = React.ComponentProps<typeof Label> & {
  /** The `id` of the control this label names. Leave it out when the control is nested inside the label. */
  htmlFor?: string;
  /**
   * Renders the single child element with the label's props and styles instead of a `label`.
   * @default false
   */
  asChild?: boolean;
};

/** The label of a control. Wrapped around a `Field`, it becomes a card that selects the control. */
export function FieldLabel({ className, ...props }: FieldLabelProps) {
  return (
    <Label
      className={cn(
        "group/field-label peer/field-label has-data-[state=checked]:border-primary/30 has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:border-primary/20 dark:has-data-[state=checked]:bg-primary/10 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring dark:has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-[>[data-slot=field]]:rounded has-[>[data-slot=field]]:border has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 *:data-[slot=field]:p-2.5",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
        className
      )}
      data-slot="field-label"
      {...props}
    />
  );
}
