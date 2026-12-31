import * as React from "react";

import { COLOR_PICKER_ROOT_NAME } from "./color-picker.constants";
import { type ColorFormat, type ColorValue, type HSVColorValue } from "./color-picker.types";
import { colorToString, hsvToRgb, isSameColor, NOOP, parseColorValue, rgbToHex, rgbToHsv } from "./color-picker.utils";

/**
 * Minimal port of `ReactStore` / `useStore` from `@base-ui/utils/store`: immutable state, a mutable
 * `context` for callbacks, and selector subscriptions through `useSyncExternalStore`.
 */
class ReactStore<State extends object, Context extends object> {
  state: State;
  context: Context;
  private listeners = new Set<() => void>();
  private updateTick = 0;

  constructor(state: State, context: Context) {
    this.state = state;
    this.context = context;
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };

  getSnapshot = () => this.state;

  setState(newState: State) {
    if (this.state === newState) return;
    this.state = newState;
    this.updateTick += 1;
    const currentTick = this.updateTick;
    for (const listener of this.listeners) {
      // A recursive `setState()` call has already notified every listener.
      if (currentTick !== this.updateTick) return;
      listener();
    }
  }

  update(changes: Partial<State>) {
    for (const key in changes) {
      if (!Object.is(this.state[key], changes[key])) {
        this.setState({ ...this.state, ...changes });
        return;
      }
    }
  }

  set<K extends keyof State>(key: K, value: State[K]) {
    if (!Object.is(this.state[key], value)) {
      this.setState({ ...this.state, [key]: value });
    }
  }
}

export function useStore<State extends object, Value>(
  store: ReactStore<State, object>,
  selector: (state: State) => Value
): Value {
  function getSnapshot() {
    return selector(store.getSnapshot());
  }
  return React.useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}

interface ColorPickerState {
  color: ColorValue;
  hsv: HSVColorValue;
  open: boolean;
  format: ColorFormat;
}

interface ColorPickerStoreCallbacks {
  isValueControlled: boolean;
  isOpenControlled: boolean;
  isFormatControlled: boolean;
  onValueChange(value: string): void;
  onOpenChange(open: boolean): void;
  onFormatChange(format: ColorFormat): void;
}

export const selectors = {
  color: (state: ColorPickerState) => state.color,
  format: (state: ColorPickerState) => state.format,
  hex: (state: ColorPickerState) => rgbToHex(state.color),
  hsv: (state: ColorPickerState) => state.hsv,
  open: (state: ColorPickerState) => state.open
};

type ColorPickerStore = ReturnType<typeof createColorPickerStore>;

export function createColorPickerStore(state: ColorPickerState) {
  const store = new ReactStore<ColorPickerState, ColorPickerStoreCallbacks>(state, {
    isFormatControlled: false,
    isOpenControlled: false,
    isValueControlled: false,
    onFormatChange: NOOP,
    onOpenChange: NOOP,
    onValueChange: NOOP
  });

  let controlledValue: string | undefined;
  let pending: { color: ColorValue; hsv: HSVColorValue } | null = null;

  function setContext(context: Partial<ColorPickerStoreCallbacks>) {
    Object.assign(store.context, context);
  }

  function syncValue(value: string) {
    controlledValue = value;
    const edit = pending;
    pending = null;
    // HEX carries no alpha, so an accepted edit is recognised with its own alpha.
    if (edit && isSameColor(parseColorValue(value, edit.color.a), edit.color)) {
      store.update(edit);
      return;
    }
    const color = parseColorValue(value, store.state.color.a);
    if (isSameColor(color, store.state.color)) return;
    const hsv = edit && isSameColor(hsvToRgb(edit.hsv), color) ? edit.hsv : rgbToHsv(color);
    store.update({ color, hsv });
  }

  function setColor(color: ColorValue, hsv: HSVColorValue) {
    const { state, context } = store;
    if (!isSameColor(state.color, color)) {
      context.onValueChange(colorToString(color, state.format));
    }
    // Changes a controlled value can't express, like hex alpha, stay local.
    if (
      context.isValueControlled &&
      controlledValue !== undefined &&
      !isSameColor(parseColorValue(controlledValue, color.a), color)
    ) {
      pending = { color, hsv };
      return;
    }
    pending = null;
    store.update({ color, hsv });
  }

  function setOpen(open: boolean) {
    if (store.state.open === open) return;
    store.context.onOpenChange(open);
    if (!store.context.isOpenControlled) store.set("open", open);
  }

  function setFormat(format: ColorFormat) {
    if (store.state.format === format) return;
    store.context.onFormatChange(format);
    if (!store.context.isFormatControlled) store.set("format", format);
  }

  return Object.assign(store, {
    setColor,
    setContext,
    setFormat,
    setOpen,
    syncValue
  });
}

export const ColorPickerStoreContext = React.createContext<ColorPickerStore | null>(null);

export function useColorPickerStoreContext(consumerName: string) {
  const context = React.useContext(ColorPickerStoreContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${COLOR_PICKER_ROOT_NAME}\``);
  }
  return context;
}

/**
 * Subscribes to the state (`color`, `hsv`, `format` and `open`) of the closest `ColorPicker`.
 */
export function useColorPicker<U>(selector: (state: ColorPickerState) => U): U {
  const store = useColorPickerStoreContext("useColorPicker");
  return useStore(store, selector);
}

/**
 * @deprecated Use `useColorPicker`.
 */
export function useColorPickerStore<U>(selector: (state: ColorPickerState) => U): U {
  return useColorPicker(selector);
}
