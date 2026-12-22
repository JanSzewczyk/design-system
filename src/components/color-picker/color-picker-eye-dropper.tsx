import { PipetteIcon } from "lucide-react";
import * as React from "react";

import { Button } from "~/components/button";

import { COLOR_PICKER_EYE_DROPPER_NAME } from "./color-picker.constants";
import { useColorPickerContext } from "./color-picker.context";
import { selectors, useColorPickerStoreContext, useStore } from "./color-picker.store";
import { hexToRgb, rgbToHsv } from "./color-picker.utils";

export type ColorPickerEyeDropperProps = Omit<React.ComponentProps<typeof Button>, "children" | "size"> & {
  /** Label of the button. Without it the button shows a pipette icon and is named "Pick a color from the screen". */
  children?: React.ReactNode;
  /** Size of the button. Defaults to `icon` without `children` and `default` with them. */
  size?: React.ComponentProps<typeof Button>["size"];
};

function subscribeToEyeDropper() {
  return () => {};
}

function getEyeDropperSnapshot() {
  return !!window.EyeDropper;
}

function getEyeDropperServerSnapshot() {
  return false;
}

export function ColorPickerEyeDropper({
  size: sizeProp,
  children,
  disabled,
  onClick: onClickProp,
  ...props
}: ColorPickerEyeDropperProps) {
  const context = useColorPickerContext(COLOR_PICKER_EYE_DROPPER_NAME);
  const store = useColorPickerStoreContext(COLOR_PICKER_EYE_DROPPER_NAME);

  const color = useStore(store, selectors.color);

  const isDisabled = disabled || context.disabled;

  const onEyeDropper = React.useCallback(
    async (event: React.MouseEvent<HTMLButtonElement>) => {
      onClickProp?.(event);
      if (event.defaultPrevented || !window.EyeDropper) return;

      try {
        const eyeDropper = new window.EyeDropper();
        const result = await eyeDropper.open();

        if (result.sRGBHex) {
          const currentAlpha = color?.a ?? 1;
          const newColor = hexToRgb(result.sRGBHex, currentAlpha);
          const newHsv = rgbToHsv(newColor);
          store.setColor(newColor, newHsv);
        }
      } catch (error) {
        // biome-ignore lint/suspicious/noConsole: surfaces EyeDropper failures to the developer
        console.warn("EyeDropper error:", error);
      }
    },
    [color, store, onClickProp]
  );

  const hasEyeDropper = React.useSyncExternalStore(
    subscribeToEyeDropper,
    getEyeDropperSnapshot,
    getEyeDropperServerSnapshot
  );

  if (!hasEyeDropper) return null;

  const size = sizeProp ?? (children ? "default" : "icon");

  return (
    <Button
      aria-label={children ? undefined : "Pick a color from the screen"}
      data-slot="color-picker-eye-dropper"
      {...props}
      disabled={isDisabled}
      onClick={onEyeDropper}
      size={size}
      variant="outline"
    >
      {children ?? <PipetteIcon />}
    </Button>
  );
}
