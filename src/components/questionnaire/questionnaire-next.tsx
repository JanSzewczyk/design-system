import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";
import { type ButtonProps } from "../button/button";
import { buttonVariants } from "../button/button.styles";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Next>;

export type QuestionnaireNextProps = Omit<PrimitiveProps, "render"> & {
  /**
   * Replaces the rendered `button`. As a function it receives the navigation state.
   */
  render?: PrimitiveProps["render"];
  /**
   * Height and padding of the button.
   * @default "default"
   */
  size?: ButtonProps["size"];
  /**
   * Visual style of the button.
   * @default "default"
   */
  variant?: ButtonProps["variant"];
};

export function QuestionnaireNext({
  children,
  className,
  size = "default",
  variant = "default",
  ...props
}: QuestionnaireNextProps) {
  return (
    <QuestionnairePrimitive.Next
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      data-size={size}
      data-slot="questionnaire-next"
      data-variant={variant}
      {...props}
    >
      {children ?? "Next"}
    </QuestionnairePrimitive.Next>
  );
}
