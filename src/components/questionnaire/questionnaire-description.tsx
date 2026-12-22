import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Description>;

export type QuestionnaireDescriptionProps = Omit<PrimitiveProps, "render"> & {
  /**
   * Replaces the rendered `p`.
   */
  render?: PrimitiveProps["render"];
};

export function QuestionnaireDescription({ className, ...props }: QuestionnaireDescriptionProps) {
  return (
    <QuestionnairePrimitive.Description
      className={cn("text-muted-foreground text-sm text-pretty", className)}
      data-slot="questionnaire-description"
      {...props}
    />
  );
}
