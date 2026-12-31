import {
  type QuestionnaireItemDefinition,
  Questionnaire as QuestionnairePrimitive,
  type QuestionnaireShortcutMode
} from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Root>;

export type QuestionnaireProps = Omit<
  PrimitiveProps,
  "items" | "item" | "defaultItem" | "onItemChange" | "shortcuts" | "onSubmit"
> & {
  /**
   * Item names and choices known up front, used for server rendering and item order.
   */
  items?: ReadonlyArray<QuestionnaireItemDefinition>;
  /**
   * Name of the active item. Use with `onItemChange` to control navigation.
   */
  item?: string;
  /**
   * Name of the item shown first. Without it the first enabled item is shown.
   */
  defaultItem?: string;
  /**
   * Called when navigation asks for another item.
   */
  onItemChange?: (item: string) => void;
  /**
   * Assigns a letter or number key to each choice.
   */
  shortcuts?: QuestionnaireShortcutMode;
  /**
   * Called when the form is submitted and every item is valid. Read the answers with `FormData`.
   */
  onSubmit?: PrimitiveProps["onSubmit"];
};

/**
 * A multi-step form with single-choice, multiple-choice, freeform and skippable questions.
 *
 * @summary Collects answers to a sequence of questions, one question at a time.
 */
export function Questionnaire({ className, ...props }: QuestionnaireProps) {
  return (
    <QuestionnairePrimitive.Root
      className={cn("flex w-full min-w-0 flex-col gap-4", className)}
      data-slot="questionnaire"
      {...props}
    />
  );
}
