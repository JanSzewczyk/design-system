import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { useComposedRefs } from "~/hooks";
import { cn } from "~/utils";

import { COLOR_PICKER_AREA_NAME } from "./color-picker.constants";
import { useColorPickerContext } from "./color-picker.context";
import { selectors, useColorPickerStoreContext, useStore } from "./color-picker.store";
import { type HSVColorValue } from "./color-picker.types";
import { clamp, hsvToRgb } from "./color-picker.utils";

type AreaElement = HTMLDivElement;

export type ColorPickerAreaProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function ColorPickerArea({
  asChild,
  onPointerDown: onPointerDownProp,
  onPointerMove: onPointerMoveProp,
  onPointerUp: onPointerUpProp,
  className,
  ref,
  ...props
}: ColorPickerAreaProps) {
  const context = useColorPickerContext(COLOR_PICKER_AREA_NAME);
  const store = useColorPickerStoreContext(COLOR_PICKER_AREA_NAME);

  const hsv = useStore(store, selectors.hsv);

  const isDraggingRef = React.useRef(false);
  const areaRef = React.useRef<HTMLDivElement>(null);
  const composedRef = useComposedRefs(ref, areaRef);

  const updateColorFromPosition = React.useCallback(
    (clientX: number, clientY: number) => {
      if (!areaRef.current) return;

      const rect = areaRef.current.getBoundingClientRect();
      const x = clamp((clientX - rect.left) / rect.width, 0, 1);
      const y = clamp(1 - (clientY - rect.top) / rect.height, 0, 1);

      const newHsv: HSVColorValue = {
        a: hsv?.a ?? 1,
        h: hsv?.h ?? 0,
        s: Math.round(x * 100),
        v: Math.round(y * 100)
      };

      store.setColor(hsvToRgb(newHsv), newHsv);
    },
    [hsv, store]
  );

  const onPointerDown = React.useCallback(
    (event: React.PointerEvent<AreaElement>) => {
      if (context.disabled) return;
      onPointerDownProp?.(event);
      if (event.defaultPrevented) return;

      isDraggingRef.current = true;
      areaRef.current?.setPointerCapture(event.pointerId);
      updateColorFromPosition(event.clientX, event.clientY);
    },
    [context.disabled, updateColorFromPosition, onPointerDownProp]
  );

  const onPointerMove = React.useCallback(
    (event: React.PointerEvent<AreaElement>) => {
      onPointerMoveProp?.(event);
      if (event.defaultPrevented) return;

      if (isDraggingRef.current) {
        updateColorFromPosition(event.clientX, event.clientY);
      }
    },
    [updateColorFromPosition, onPointerMoveProp]
  );

  const onPointerUp = React.useCallback(
    (event: React.PointerEvent<AreaElement>) => {
      onPointerUpProp?.(event);
      if (event.defaultPrevented) return;

      isDraggingRef.current = false;
      areaRef.current?.releasePointerCapture(event.pointerId);
    },
    [onPointerUpProp]
  );

  const hue = hsv?.h ?? 0;
  const backgroundHue = hsvToRgb({ a: 1, h: hue, s: 100, v: 100 });

  const AreaPrimitive = asChild ? SlotPrimitive.Slot : "div";

  return (
    <AreaPrimitive
      data-slot="color-picker-area"
      {...props}
      className={cn(
        "relative h-40 w-full cursor-crosshair touch-none rounded border",
        context.disabled && "pointer-events-none opacity-50",
        className
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      ref={composedRef}
    >
      <div className="absolute inset-0 overflow-hidden rounded">
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: `rgb(${backgroundHue.r}, ${backgroundHue.g}, ${backgroundHue.b})`
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, #fff, transparent)"
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, transparent, #000)"
          }}
        />
      </div>
      <div
        className="absolute size-3 -translate-1/2 rounded-full border-2 border-white shadow-sm"
        style={{
          left: `${hsv?.s ?? 0}%`,
          top: `${100 - (hsv?.v ?? 0)}%`
        }}
      />
    </AreaPrimitive>
  );
}
