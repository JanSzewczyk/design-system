import * as React from "react";

import { cn } from "~/utils";

export type AlertActionProps = React.ComponentProps<"div">;

export function AlertAction({ className, ...props }: AlertActionProps) {
  return <div className={cn("absolute end-2 top-2", className)} data-slot="alert-action" {...props} />;
}
