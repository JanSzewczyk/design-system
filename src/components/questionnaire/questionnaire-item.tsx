import { type QuestionnaireItemStatus, Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Item>;

export type QuestionnaireItemProps = Omit<
  PrimitiveProps,
  "name" | "required" | "multiple" | "disabled" | "invalid" | "onStatusChange"
> & {
  /**
   * Unique item name, also the form field name of its answers.
   */
  name: string;
  /**
   * Requires an answer and hides Skip.
   * @default false
   */
  required?: boolean;
  /**
   * Renders the choices as checkboxes.
   * @default false
   */
  multiple?: boolean;
  /**
   * Leaves the item out of progress and navigation.
   * @default false
   */
  disabled?: boolean;
  /**
   * Marks the item invalid from an external validator.
   * @default false
   */
  invalid?: boolean;
  /**
   * Called when the item becomes `"unanswered"`, `"answered"` or `"skipped"`.
   */
  onStatusChange?: (status: QuestionnaireItemStatus) => void;
};

export function QuestionnaireItem({ className, ...props }: QuestionnaireItemProps) {
  return (
    <QuestionnairePrimitive.Item
      className={cn("flex min-w-0 flex-col gap-4 border-0 p-0 outline-none", className)}
      data-slot="questionnaire-item"
      {...props}
    />
  );
}
