import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import * as React from "react";
import { cn } from "~/utils";
import { type ButtonProps } from "../button/button";
import { buttonVariants } from "../button/button.styles";

type PrimitiveProps = React.ComponentProps<typeof QuestionnairePrimitive.Previous>;

export type QuestionnairePreviousProps = Omit<PrimitiveProps, "render"> & {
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
   * @default "outline"
   */
  variant?: ButtonProps["variant"];
};

export function QuestionnairePrevious({
  children,
  className,
  size = "default",
  variant = "outline",
  ...props
}: QuestionnairePreviousProps) {
  return (
    <QuestionnairePrimitive.Previous
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0",
        className
      )}
      data-size={size}
      data-slot="questionnaire-previous"
      data-variant={variant}
      {...props}
    >
      {children ?? "Previous"}
    </QuestionnairePrimitive.Previous>
  );
}
