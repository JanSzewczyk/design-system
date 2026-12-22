import * as React from "react";

import { Button } from "~/components/button";
import { cn } from "~/utils";
import { type InputGroupButtonSizeType } from "./input-group.types";
import { inputGroupButtonVariants } from "./input-group-button.styles";

export type InputGroupButtonProps = Omit<React.ComponentProps<typeof Button>, "size" | "type" | "variant"> & {
  /**
   * Height and padding of the button. The `icon` sizes make a square button for a single icon.
   * @default "xs"
   */
  size?: InputGroupButtonSizeType;
  /**
   * Native button type.
   * @default "button"
   */
  type?: React.ComponentProps<typeof Button>["type"];
  /**
   * Visual style of the button.
   * @default "ghost"
   */
  variant?: React.ComponentProps<typeof Button>["variant"];
};

export function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      className={cn(inputGroupButtonVariants({ size }), className)}
      data-size={size}
      type={type}
      variant={variant}
      {...props}
    />
  );
}
