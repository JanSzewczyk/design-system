import * as React from "react";

import { useIsomorphicLayoutEffect } from "~/hooks";

const visuallyHiddenInput: React.CSSProperties = {
  border: 0,
  clipPath: "inset(50%)",
  height: 1,
  margin: -1,
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: 1
};

type InputValue = Array<string> | string;

export interface VisuallyHiddenInputProps<T = InputValue>
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "checked" | "onReset"> {
  value?: T;
  checked?: boolean;
  control: HTMLElement | null;
  bubbles?: boolean;
}

export function VisuallyHiddenInput<T = InputValue>({
  control,
  value,
  checked,
  bubbles = true,
  type = "hidden",
  style,
  ...props
}: VisuallyHiddenInputProps<T>) {
  const isCheckInput = React.useMemo(() => type === "checkbox" || type === "radio" || type === "switch", [type]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const prevValueRef = React.useRef<T | boolean | undefined>(isCheckInput ? checked : value);

  const [measuredSize, setMeasuredSize] = React.useState<{
    control: HTMLElement;
    width: number;
    height: number;
  } | null>(null);

  const controlSize = React.useMemo<{
    width?: number;
    height?: number;
  }>(
    () =>
      control && measuredSize?.control === control ? { height: measuredSize.height, width: measuredSize.width } : {},
    [control, measuredSize]
  );

  useIsomorphicLayoutEffect(() => {
    if (!control) return;

    if (typeof window === "undefined") return;

    const resizeObserver = new ResizeObserver((entries) => {
      if (!Array.isArray(entries) || !entries.length) return;

      const entry = entries[0];
      if (!entry) return;

      let width: number;
      let height: number;

      if ("borderBoxSize" in entry) {
        const borderSizeEntry = entry.borderBoxSize;
        const borderSize = Array.isArray(borderSizeEntry) ? borderSizeEntry[0] : borderSizeEntry;
        width = borderSize.inlineSize;
        height = borderSize.blockSize;
      } else {
        width = control.offsetWidth;
        height = control.offsetHeight;
      }

      setMeasuredSize({ control, height, width });
    });

    resizeObserver.observe(control, { box: "border-box" });
    return () => {
      resizeObserver.disconnect();
    };
  }, [control]);

  React.useEffect(() => {
    const currentValue = isCheckInput ? checked : value;
    const prevValue = prevValueRef.current;
    prevValueRef.current = currentValue;

    const input = inputRef.current;
    if (!input) return;

    const inputProto = window.HTMLInputElement.prototype;
    const propertyKey = isCheckInput ? "checked" : "value";
    const eventType = isCheckInput ? "click" : "input";

    const serializedCurrentValue = isCheckInput
      ? checked
      : typeof value === "object" && value !== null
        ? JSON.stringify(value)
        : value;

    const descriptor = Object.getOwnPropertyDescriptor(inputProto, propertyKey);

    const setter = descriptor?.set;

    if (prevValue !== currentValue && setter) {
      const event = new Event(eventType, { bubbles });
      setter.call(input, serializedCurrentValue);
      input.dispatchEvent(event);
    }
  }, [value, checked, bubbles, isCheckInput]);

  const composedStyle = React.useMemo<React.CSSProperties>(() => {
    return {
      ...style,
      ...(controlSize.width !== undefined && controlSize.height !== undefined ? controlSize : {}),
      ...visuallyHiddenInput
    };
  }, [style, controlSize]);

  return (
    <input
      type={type}
      {...props}
      aria-hidden={isCheckInput}
      defaultChecked={isCheckInput ? checked : undefined}
      ref={inputRef}
      style={composedStyle}
      tabIndex={-1}
    />
  );
}
