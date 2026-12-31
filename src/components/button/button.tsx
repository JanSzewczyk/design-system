import { Slot } from "radix-ui";
import * as React from "react";
import { Spinner } from "~/components/spinner";
import { cn } from "~/utils";

import { buttonVariants } from "./button.styles";
import { type ButtonSizeType, type ButtonVariantType } from "./button.types";

export type ButtonProps = Omit<React.ComponentProps<"button">, "disabled" | "type"> & {
  /**
   * Stretches the button to the width of its container.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Visual style of the button.
   * @default "default"
   */
  variant?: ButtonVariantType;
  /**
   * Height and padding of the button. The `icon` sizes make a square button for a single icon.
   * @default "default"
   */
  size?: ButtonSizeType;
  /**
   * Label and icons of the button. With `asChild`, the single element to render.
   */
  children?: React.ReactNode;
  /**
   * Icon shown before the label.
   */
  startIcon?: React.ReactElement;
  /**
   * Icon shown after the label.
   */
  endIcon?: React.ReactElement;
  /**
   * Shows a spinner and disables the button.
   * @default false
   */
  loading?: boolean;
  /**
   * Where the spinner goes: before the label, after it, or in its place. Icon sizes always use `center`.
   * @default "start"
   */
  loadingPosition?: "start" | "end" | "center";
  /**
   * Disables the button and dims it. An `asChild` element gets `aria-disabled` and leaves the tab order.
   * @default false
   */
  disabled?: React.ComponentProps<"button">["disabled"];
  /**
   * Native button type. Not set on an `asChild` element.
   * @default "button"
   */
  type?: React.ComponentProps<"button">["type"];
  /**
   * Renders the single child element with the button's styles and props instead of a `button`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A button, or an element that looks like a button.
 *
 * @summary Starts an action, such as submitting a form, opening a dialog or deleting an item.
 */
export function Button({
  asChild = false,
  variant = "default",
  disabled = false,
  fullWidth = false,
  loadingPosition: loadingPositionProp = "start",
  children,
  type = "button",
  loading = false,
  size = "default",
  endIcon,
  startIcon,
  className,
  tabIndex,
  "aria-disabled": ariaDisabled,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  const isDisabled = disabled || loading;
  const loadingPosition = size?.startsWith("icon") ? "center" : loadingPositionProp;

  const startSlot =
    loading && loadingPosition === "start" ? <Spinner aria-label="Loading" data-icon="inline-start" /> : startIcon;
  const endSlot =
    loading && loadingPosition === "end" ? <Spinner aria-label="Loading" data-icon="inline-end" /> : endIcon;

  let content = children;
  if (loading && loadingPosition === "center") {
    const spinner = <Spinner aria-label="Loading" />;
    // With `asChild` the spinner replaces the child's content, not the child itself.
    content = asChild && React.isValidElement(children) ? React.cloneElement(children, undefined, spinner) : spinner;
  }

  return (
    <Comp
      aria-disabled={ariaDisabled ?? (isDisabled || undefined)}
      className={cn(buttonVariants({ fullWidth, size, variant }), className)}
      data-size={size}
      data-slot="button"
      data-state={loading ? "loading" : undefined}
      data-variant={variant}
      disabled={!asChild ? isDisabled : undefined}
      tabIndex={tabIndex ?? (isDisabled && asChild ? -1 : undefined)}
      type={Comp === "button" ? type : undefined}
      {...props}
    >
      {startSlot}
      <Slot.Slottable>{content}</Slot.Slottable>
      {endSlot}
    </Comp>
  );
}
