import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Error>;

export type QuestionnaireErrorProps = Omit<PrimitiveProps, "children" | "render"> & {
  /**
   * Replaces the rendered `p`. As a function it receives `invalid`.
   */
  render?: PrimitiveProps["render"];
  /**
   * Error message. Without it a message matching the item is shown.
   */
  children?: React.ReactNode;
};

export function QuestionnaireError({ className, ...props }: QuestionnaireErrorProps) {
  return (
    <QuestionnairePrimitive.Error
      className={cn("text-error-text mt-2 text-sm", className)}
      data-slot="questionnaire-error"
      {...props}
    />
  );
}
