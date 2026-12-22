import * as React from "react";

import { Select, SelectContent, SelectItem } from "~/components/select";
import { cn } from "~/utils";

import { COLOR_FORMATS, COLOR_PICKER_FORMAT_SELECT_NAME } from "./color-picker.constants";
import { useColorPickerContext } from "./color-picker.context";
import { selectors, useColorPickerStoreContext, useStore } from "./color-picker.store";
import { type ColorFormat } from "./color-picker.types";

export type ColorPickerFormatSelectProps = Omit<
  React.ComponentProps<typeof Select>,
  "value" | "onValueChange" | "aria-label" | "disabled" | "size"
> & {
  /**
   * Accessible name of the select.
   * @default "Color format"
   */
  "aria-label"?: string;
  /**
   * Disables the select. A disabled `ColorPicker` disables it as well.
   * @default false
   */
  disabled?: boolean;
  /**
   * Height of the select's trigger.
   * @default "sm"
   */
  size?: React.ComponentProps<typeof Select>["size"];
};

export function ColorPickerFormatSelect({
  size,
  "aria-label": ariaLabel = "Color format",
  disabled,
  className,
  ...props
}: ColorPickerFormatSelectProps) {
  const context = useColorPickerContext(COLOR_PICKER_FORMAT_SELECT_NAME);
  const store = useColorPickerStoreContext(COLOR_PICKER_FORMAT_SELECT_NAME);
  const isDisabled = disabled || context.disabled;

  const format = useStore(store, selectors.format);

  const onFormatChange = React.useCallback(
    (value: ColorFormat) => {
      store.setFormat(value);
    },
    [store]
  );

  return (
    <Select
      data-slot="color-picker-format-select"
      {...props}
      aria-label={ariaLabel}
      className={cn(className)}
      disabled={isDisabled}
      onValueChange={onFormatChange}
      size={size ?? "sm"}
      value={format}
    >
      <SelectContent>
        {COLOR_FORMATS.map((format) => (
          <SelectItem key={format} value={format}>
            {format.toUpperCase()}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
