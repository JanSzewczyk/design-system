import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Progress>;

export type QuestionnaireProgressProps = Omit<PrimitiveProps, "render"> & {
  /**
   * Replaces the rendered `div`. As a function it receives `current`, `total`, `first` and `last`.
   */
  render?: PrimitiveProps["render"];
};

export function QuestionnaireProgress({ className, ...props }: QuestionnaireProgressProps) {
  return (
    <QuestionnairePrimitive.Progress
      className={cn("text-muted-foreground min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium tabular-nums", className)}
      data-slot="questionnaire-progress"
      {...props}
    />
  );
}
