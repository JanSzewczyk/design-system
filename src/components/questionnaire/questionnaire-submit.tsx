import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";
import { type ButtonProps } from "../button/button";
import { buttonVariants } from "../button/button.styles";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Submit>;

export type QuestionnaireSubmitProps = Omit<PrimitiveProps, "render"> & {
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

export function QuestionnaireSubmit({
  children,
  className,
  size = "default",
  variant = "default",
  ...props
}: QuestionnaireSubmitProps) {
  return (
    <QuestionnairePrimitive.Submit
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      data-size={size}
      data-slot="questionnaire-submit"
      data-variant={variant}
      {...props}
    >
      {children ?? "Submit"}
    </QuestionnairePrimitive.Submit>
  );
}
