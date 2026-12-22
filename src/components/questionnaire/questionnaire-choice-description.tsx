import * as React from "react";
import { cn } from "~/utils";

export type QuestionnaireChoiceDescriptionProps = React.ComponentProps<"span">;

export function QuestionnaireChoiceDescription({ className, ...props }: QuestionnaireChoiceDescriptionProps) {
  return (
    <span className={cn("text-muted-foreground", className)} data-slot="questionnaire-choice-description" {...props} />
  );
}
