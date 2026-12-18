import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import * as React from "react";

export type ComboboxProps = React.ComponentProps<typeof ComboboxPrimitive.Root>;

/**
 * The combobox root. Holds the items, the selected value and the open state, and renders no element of its own.
 * Pass `items` to filter a list as the user types, and `multiple` to select more than one item.
 */
export const Combobox = ComboboxPrimitive.Root;

/**
 * Returns a ref for the element the popup should align to. Attach it to `ComboboxChips` and pass the same ref to the
 * `anchor` prop of `ComboboxContent`, so the list opens under the whole chips field instead of the inner input.
 */
export function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}
