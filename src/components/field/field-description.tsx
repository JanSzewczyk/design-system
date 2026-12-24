import * as React from "react";

import { cn } from "~/utils";

export type FieldDescriptionProps = React.ComponentProps<"p">;

/** Helper text for a field or a fieldset. */
export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  return (
    <p
      className={cn(
        "text-muted-foreground text-start text-sm leading-normal font-normal group-has-data-[orientation=horizontal]/field:text-balance [[data-variant=legend]+&]:-mt-1.5",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      data-slot="field-description"
      {...props}
    />
  );
}
