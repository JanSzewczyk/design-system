import { Direction as DirectionPrimitive, Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { Popover } from "~/components/popover";
import { VisuallyHiddenInput } from "~/components/visually-hidden-input/visually-hidden-input";
import { useComposedRefs, useIsomorphicLayoutEffect } from "~/hooks";

import { COLOR_PICKER_IMPL_NAME } from "./color-picker.constants";
import { ColorPickerContext } from "./color-picker.context";
import {
  ColorPickerStoreContext,
  createColorPickerStore,
  selectors,
  useColorPickerStoreContext,
  useStore
} from "./color-picker.store";
import { type ColorFormat, type ColorPickerContextValue, type Direction } from "./color-picker.types";
import { NOOP, parseColorValue, rgbToHsv } from "./color-picker.utils";

type RootElement = HTMLDivElement;

export type ColorPickerProps = Omit<React.ComponentProps<"div">, "onValueChange"> &
  Pick<React.ComponentProps<typeof Popover>, "defaultOpen" | "open" | "onOpenChange" | "modal"> & {
    /**
     * Selected colour, when the picker is controlled: `#rrggbb`, `#rgb`, `rgb()`, `hsl()` or `hsb()`. Use it with
     * `onValueChange`.
     */
    value?: string;
    /**
     * Colour selected on the first render, when the picker is uncontrolled. Takes the same formats as `value`.
     * @default "#000000"
     */
    defaultValue?: string;
    /** Called with the new colour, written in the current format, when the user changes it. HEX leaves out alpha. */
    onValueChange?(value: string): void;
    /** Reading direction. The parts do not use it: they follow the nearest Radix `Direction` provider. */
    dir?: Direction;
    /** Format the inputs show, when the format is controlled: `hex`, `rgb`, `hsl` or `hsb`. Use it with `onFormatChange`. */
    format?: ColorFormat;
    /**
     * Format the inputs show on the first render, when the format is uncontrolled.
     * @default "hex"
     */
    defaultFormat?: ColorFormat;
    /** Called with the new format when the user changes it. */
    onFormatChange?(format: ColorFormat): void;
    /**
     * Name of the hidden input rendered inside a form. The input holds the colour as HEX once it has changed; until then
     * it is empty.
     */
    name?: string;
    /**
     * Renders the single child element with the root's props instead of a `div`.
     * @default false
     */
    asChild?: boolean;
    /**
     * Disables every part of the picker.
     * @default false
     */
    disabled?: boolean;
    /**
     * Renders the picker's content in place instead of in a popover.
     * @default false
     */
    inline?: boolean;
    /**
     * Sets `readonly` on the hidden form input. The picker's controls can still change the colour.
     * @default false
     */
    readOnly?: boolean;
    /**
     * Sets `required` on the hidden form input. Browsers do not validate hidden inputs, so check the value yourself.
     * @default false
     */
    required?: boolean;
  };

/**
 * A colour picker with a colour area, hue and alpha sliders, a format select and inputs, shown in a popover or inline.
 *
 * @summary Lets the user choose a colour.
 */
export function ColorPicker({
  value: valueProp,
  defaultValue = "#000000",
  onValueChange,
  format: formatProp,
  defaultFormat = "hex",
  onFormatChange,
  defaultOpen,
  open: openProp,
  onOpenChange,
  name,
  disabled,
  inline,
  readOnly,
  required,
  ...props
}: ColorPickerProps) {
  const [store] = React.useState(() => {
    const color = parseColorValue(valueProp ?? defaultValue, 1);

    return createColorPickerStore({
      color,
      format: formatProp ?? defaultFormat,
      hsv: rgbToHsv(color),
      open: openProp ?? defaultOpen ?? false
    });
  });

  const isValueControlled = valueProp !== undefined;
  const isOpenControlled = openProp !== undefined;
  const isFormatControlled = formatProp !== undefined;

  useIsomorphicLayoutEffect(() => {
    store.setContext({
      isFormatControlled,
      isOpenControlled,
      isValueControlled,
      onFormatChange: onFormatChange ?? NOOP,
      onOpenChange: onOpenChange ?? NOOP,
      onValueChange: onValueChange ?? NOOP
    });
  });

  useIsomorphicLayoutEffect(() => {
    if (valueProp === undefined) return;
    store.syncValue(valueProp);
  }, [store, valueProp]);

  useIsomorphicLayoutEffect(() => {
    if (openProp === undefined) return;
    store.set("open", openProp);
  }, [store, openProp]);

  useIsomorphicLayoutEffect(() => {
    if (formatProp === undefined) return;
    store.set("format", formatProp);
  }, [store, formatProp]);

  return (
    <ColorPickerStoreContext.Provider value={store}>
      <ColorPickerImpl
        {...props}
        defaultOpen={defaultOpen}
        disabled={disabled}
        inline={inline}
        name={name}
        readOnly={readOnly}
        required={required}
      />
    </ColorPickerStoreContext.Provider>
  );
}

type ColorPickerImplProps = Omit<
  ColorPickerProps,
  "value" | "defaultValue" | "onValueChange" | "open" | "onOpenChange" | "format" | "defaultFormat" | "onFormatChange"
>;

function ColorPickerImpl({
  dir: dirProp,
  defaultOpen,
  name,
  ref,
  asChild,
  disabled,
  inline,
  modal,
  readOnly,
  required,
  ...props
}: ColorPickerImplProps) {
  const store = useColorPickerStoreContext(COLOR_PICKER_IMPL_NAME);

  const dir = DirectionPrimitive.useDirection(dirProp);

  const [formTrigger, setFormTrigger] = React.useState<RootElement | null>(null);
  const composedRef = useComposedRefs(ref, (node) => setFormTrigger(node));
  const isFormControl = formTrigger ? !!formTrigger.closest("form") : true;

  const contextValue = React.useMemo<ColorPickerContextValue>(
    () => ({
      dir,
      disabled,
      inline,
      readOnly,
      required
    }),
    [dir, disabled, inline, readOnly, required]
  );

  const value = useStore(store, selectors.hex);
  const open = useStore(store, selectors.open);

  const RootPrimitive = asChild ? SlotPrimitive.Slot : "div";

  if (inline) {
    return (
      <ColorPickerContext.Provider value={contextValue}>
        <RootPrimitive data-slot="color-picker" {...props} ref={composedRef} />
        {isFormControl ? (
          <VisuallyHiddenInput
            control={formTrigger}
            disabled={disabled}
            name={name}
            readOnly={readOnly}
            required={required}
            type="hidden"
            value={value}
          />
        ) : null}
      </ColorPickerContext.Provider>
    );
  }

  return (
    <ColorPickerContext.Provider value={contextValue}>
      <Popover defaultOpen={defaultOpen} modal={modal} onOpenChange={(open) => store.setOpen(open)} open={open}>
        <RootPrimitive data-slot="color-picker" {...props} ref={composedRef} />
        {isFormControl ? (
          <VisuallyHiddenInput
            control={formTrigger}
            disabled={disabled}
            name={name}
            readOnly={readOnly}
            required={required}
            type="hidden"
            value={value}
          />
        ) : null}
      </Popover>
    </ColorPickerContext.Provider>
  );
}
