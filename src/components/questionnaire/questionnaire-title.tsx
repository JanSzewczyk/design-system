import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Title>;

export type QuestionnaireTitleProps = Omit<PrimitiveProps, "render"> & {
  /**
   * Replaces the rendered `legend`.
   */
  render?: PrimitiveProps["render"];
};

export function QuestionnaireTitle({ className, ...props }: QuestionnaireTitleProps) {
  return (
    <QuestionnairePrimitive.Title
      className={cn(
        "text-base leading-snug font-medium text-pretty [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4",
        className
      )}
      data-slot="questionnaire-title"
      {...props}
    />
  );
}
