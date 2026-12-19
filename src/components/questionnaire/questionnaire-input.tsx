import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Input>;

export type QuestionnaireInputProps = Omit<
  PrimitiveProps,
  "value" | "defaultValue" | "disabled" | "onChange" | "type" | "render"
> & {
  /**
   * Replaces the rendered `input`. As a function it receives the input state.
   */
  render?: PrimitiveProps["render"];
  /**
   * Controlled value.
   */
  value?: PrimitiveProps["value"];
  /**
   * Initial value.
   */
  defaultValue?: PrimitiveProps["defaultValue"];
  /**
   * Disables the input.
   * @default false
   */
  disabled?: boolean;
  /**
   * Change handler of the input.
   */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /**
   * Text entry type, such as `email`, `number` or `date`.
   * @default "text"
   */
  type?: PrimitiveProps["type"];
};

export function QuestionnaireInput({ className, ...props }: QuestionnaireInputProps) {
  return (
    <div className="group/questionnaire-input relative w-full min-w-0" data-slot="questionnaire-input-wrapper">
      <QuestionnairePrimitive.Input
        className={cn(
          "border-input focus-visible:border-ring focus-visible:ring-ring/50 disabled:bg-input/50 aria-invalid:border-error aria-invalid:ring-error/20 dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-error/50 dark:aria-invalid:ring-error/40 h-8 min-h-11 w-full min-w-0 rounded border bg-transparent px-2.5 py-1 text-base transition-[color,box-shadow,background-color] outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 sm:min-h-0 md:text-sm",
          "selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground",
          className
        )}
        data-slot="questionnaire-input"
        {...props}
      />
    </div>
  );
}
