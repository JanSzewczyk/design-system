import * as React from "react";
import { cn } from "~/utils";

export type QuestionnaireActionsProps = React.ComponentProps<"div">;

export function QuestionnaireActions({ className, ...props }: QuestionnaireActionsProps) {
  return (
    <div
      className={cn(
        "grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:min-h-8",
        className
      )}
      data-slot="questionnaire-actions"
      {...props}
    />
  );
}
