import { Direction as DirectionPrimitive, Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { Popover } from "~/components/popover";
import { VisuallyHiddenInput } from "~/components/visually-hidden-input/visually-hidden-input";
import { useComposedRefs, useIsomorphicLayoutEffect, useLazyRef } from "~/hooks";
import { useAsRef } from "~/hooks/use-as-ref";

import { COLOR_PICKER_IMPL_NAME } from "./color-picker.constants";
import { ColorPickerContext } from "./color-picker.context";
import {
  ColorPickerStoreContext,
  createColorPickerStore,
  useColorPickerStore,
  useColorPickerStoreContext
} from "./color-picker.store";
import { type ColorFormat, type ColorPickerContextValue, type Direction } from "./color-picker.types";
import { hexToRgb, rgbToHex, rgbToHsv } from "./color-picker.utils";

type RootElement = React.ComponentRef<typeof ColorPicker>;

export type ColorPickerProps = Omit<React.ComponentProps<"div">, "onValueChange"> &
  Pick<React.ComponentProps<typeof Popover>, "defaultOpen" | "open" | "onOpenChange" | "modal"> & {
    /** Selected colour, when the picker is controlled. */
    value?: string;
    /**
     * Colour selected on the first render, when the picker is uncontrolled.
     * @default "#000000"
     */
    defaultValue?: string;
    /** Called with the new colour when the user changes it. */
    onValueChange?: (value: string) => void;
    /** Reading direction. Defaults to the direction of the nearest `Direction` provider. */
    dir?: Direction;
    /** Format the inputs show, when the format is controlled: `hex`, `rgb`, `hsl` or `hsb`. */
    format?: ColorFormat;
    /**
     * Format the inputs show on the first render, when the format is uncontrolled.
     * @default "hex"
     */
    defaultFormat?: ColorFormat;
    /** Called with the new format when the user changes it. */
    onFormatChange?: (format: ColorFormat) => void;
    /** Name of the value when the picker is submitted in a form. */
    name?: string;
    /**
     * Renders the single child element with the root's props instead of a `div`.
     * @default false
     */
    asChild?: boolean;
    /** Disables the picker. */
    disabled?: boolean;
    /** Renders the picker's content in place instead of in a popover. */
    inline?: boolean;
    /** Shows the colour but stops the user from changing it. */
    readOnly?: boolean;
    /** Requires a colour before the form can be submitted. */
    required?: boolean;
  };

/**
 * A colour picker with a colour area, hue and alpha sliders, a format select and inputs, shown in a popover or inline.
 *
 * @summary Lets the user choose a colour.
 */
export function ColorPicker(props: ColorPickerProps) {
  const {
    value: valueProp,
    defaultValue = "#000000",
    onValueChange,
    format: formatProp,
    defaultFormat = "hex",
    onFormatChange,
    defaultOpen,
    open: openProp,
    onOpenChange,
    modal,
    name,
    disabled,
    inline,
    readOnly,
    required,
    ...rootProps
  } = props;

  const listenersRef = useLazyRef(() => new Set<() => void>());
  const stateRef = useLazyRef(() => {
    const colorString = valueProp ?? defaultValue;
    const color = hexToRgb(colorString);
    return {
      color,
      format: formatProp ?? defaultFormat,
      hsv: rgbToHsv(color),
      open: openProp ?? defaultOpen ?? false
    };
  });

  const propsRef = useAsRef({ onFormatChange, onOpenChange, onValueChange });
  const store = React.useMemo(
    () => createColorPickerStore(listenersRef, stateRef, propsRef),
    [listenersRef, stateRef, propsRef]
  );

  return (
    <ColorPickerStoreContext.Provider value={store}>
      <ColorPickerImpl
        {...rootProps}
        defaultOpen={defaultOpen}
        disabled={disabled}
        inline={inline}
        modal={modal}
        name={name}
        open={openProp}
        readOnly={readOnly}
        required={required}
        value={valueProp}
      />
    </ColorPickerStoreContext.Provider>
  );
}

type ColorPickerImplProps = Omit<
  ColorPickerProps,
  "defaultValue" | "onValueChange" | "onOpenChange" | "format" | "defaultFormat" | "onFormatChange"
>;

function ColorPickerImpl(props: ColorPickerImplProps) {
  const {
    value: valueProp,
    dir: dirProp,
    defaultOpen,
    open: openProp,
    modal,
    name,
    ref,
    asChild,
    disabled,
    inline,
    readOnly,
    required,
    ...rootProps
  } = props;

  const store = useColorPickerStoreContext(COLOR_PICKER_IMPL_NAME);
  const dir = DirectionPrimitive.useDirection(dirProp);

  const [formTrigger, setFormTrigger] = React.useState<RootElement | null>(null);
  const composedRef = useComposedRefs(ref, (node) => setFormTrigger(node));
  const isFormControl = formTrigger ? !!formTrigger.closest("form") : true;

  useIsomorphicLayoutEffect(() => {
    if (valueProp !== undefined) {
      const currentState = store.getState();
      const color = hexToRgb(valueProp, currentState.color.a);
      store.setColor(color);
      store.setHsv(rgbToHsv(color));
    }
  }, [valueProp]);

  useIsomorphicLayoutEffect(() => {
    if (openProp !== undefined) {
      store.setOpen(openProp);
    }
  }, [openProp]);

  const contextValue = React.useMemo<ColorPickerContextValue>(
    () => ({ dir, disabled, inline, readOnly, required }),
    [dir, disabled, inline, readOnly, required]
  );

  const value = useColorPickerStore((state) => rgbToHex(state.color));
  const open = useColorPickerStore((state) => state.open);

  const RootPrimitive = asChild ? SlotPrimitive.Slot : "div";

  if (inline) {
    return (
      <ColorPickerContext.Provider value={contextValue}>
        <RootPrimitive data-slot="color-picker" {...rootProps} ref={composedRef} />
        {isFormControl && (
          <VisuallyHiddenInput
            control={formTrigger}
            disabled={disabled}
            name={name}
            readOnly={readOnly}
            required={required}
            type="hidden"
            value={value}
          />
        )}
      </ColorPickerContext.Provider>
    );
  }

  return (
    <ColorPickerContext.Provider value={contextValue}>
      <Popover defaultOpen={defaultOpen} modal={modal} onOpenChange={store.setOpen} open={open}>
        <RootPrimitive data-slot="color-picker" {...rootProps} ref={composedRef} />
        {isFormControl && (
          <VisuallyHiddenInput
            control={formTrigger}
            disabled={disabled}
            name={name}
            readOnly={readOnly}
            required={required}
            type="hidden"
            value={value}
          />
        )}
      </Popover>
    </ColorPickerContext.Provider>
  );
}
