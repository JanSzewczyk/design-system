import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Choices>;

export type QuestionnaireChoicesProps = Omit<PrimitiveProps, "render"> & {
  /**
   * Replaces the rendered `div`.
   */
  render?: PrimitiveProps["render"];
};

export function QuestionnaireChoices({ className, ...props }: QuestionnaireChoicesProps) {
  return (
    <QuestionnairePrimitive.Choices
      className={cn("group/questionnaire-choices grid min-w-0 gap-2", className)}
      data-slot="questionnaire-choices"
      {...props}
    />
  );
}
