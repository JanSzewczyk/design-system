import * as React from "react";

import { cn } from "~/utils";

import { Separator } from "../separator";

export type FieldSeparatorProps = React.ComponentProps<"div"> & {
  /** Text shown in the middle of the line, such as "Or continue with". */
  children?: React.ReactNode;
};

/** A line between the fields of a `FieldGroup`. */
export function FieldSeparator({ children, className, ...props }: FieldSeparatorProps) {
  return (
    <div
      className={cn("relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2", className)}
      data-content={!!children}
      data-slot="field-separator"
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children ? (
        <span
          className="bg-background text-muted-foreground relative mx-auto block w-fit px-2"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      ) : null}
    </div>
  );
}
