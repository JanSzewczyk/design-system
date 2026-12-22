import { Switch as SwitchPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { switchThumbVariants, switchVariants } from "./switch.styles";
import { type SwitchSizeType } from "./switch.types";

type SwitchRootProps = React.ComponentProps<typeof SwitchPrimitive.Root>;

type DocumentedRootProps =
  "checked" | "defaultChecked" | "onCheckedChange" | "disabled" | "required" | "name" | "value" | "form" | "asChild";

export type SwitchProps = Omit<SwitchRootProps, DocumentedRootProps> & {
  /**
   * Size of the track and thumb.
   * @default "default"
   */
  size?: SwitchSizeType;
  /**
   * Whether the switch is on. Update it in `onCheckedChange`.
   */
  checked?: SwitchRootProps["checked"];
  /**
   * Whether the switch is on at the start, when you do not control `checked` yourself.
   * @default false
   */
  defaultChecked?: SwitchRootProps["defaultChecked"];
  /**
   * Called with the new state when the user turns the switch on or off.
   */
  onCheckedChange?: SwitchRootProps["onCheckedChange"];
  /**
   * Stops all interaction and dims the switch.
   * @default false
   */
  disabled?: SwitchRootProps["disabled"];
  /**
   * The switch must be on before its form can be submitted.
   * @default false
   */
  required?: SwitchRootProps["required"];
  /**
   * Name submitted with the form.
   */
  name?: SwitchRootProps["name"];
  /**
   * Value submitted with the form when the switch is on.
   * @default "on"
   */
  value?: SwitchRootProps["value"];
  /**
   * `id` of the form the switch belongs to, when it is rendered outside that form.
   */
  form?: SwitchRootProps["form"];
  /**
   * Not supported here: the switch renders its own thumb, so setting it merges the track into the thumb and renders no
   * button.
   * @default false
   */
  asChild?: SwitchRootProps["asChild"];
};

/**
 * A control that turns a setting on or off.
 *
 * @summary Toggles a setting that takes effect immediately.
 */
export function Switch({ className, size = "default", ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      className={cn(switchVariants({ size }), className)}
      data-size={size}
      data-slot="switch"
      {...props}
    >
      <SwitchPrimitive.Thumb className={switchThumbVariants({ size })} data-slot="switch-thumb" />
    </SwitchPrimitive.Root>
  );
}
