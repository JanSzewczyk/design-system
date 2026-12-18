import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { cn } from "~/utils";

type ComboboxPositionerProps = ComboboxPrimitive.Positioner.Props;

export type ComboboxContentProps = ComboboxPrimitive.Popup.Props & {
  /**
   * Which side of the anchor the list opens on.
   * @default "bottom"
   */
  side?: ComboboxPositionerProps["side"];
  /**
   * How the list aligns to the anchor along the chosen side.
   * @default "start"
   */
  align?: ComboboxPositionerProps["align"];
  /**
   * The distance between the anchor and the list, in pixels.
   * @default 6
   */
  sideOffset?: ComboboxPositionerProps["sideOffset"];
  /**
   * Shifts the list along the alignment axis, in pixels.
   * @default 0
   */
  alignOffset?: ComboboxPositionerProps["alignOffset"];
  /**
   * The element the list positions against. By default it is the input. Pass the ref from `useComboboxAnchor` when the
   * field is `ComboboxChips`.
   */
  anchor?: ComboboxPositionerProps["anchor"];
};

export function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxContentProps) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
        side={side}
        sideOffset={sideOffset}
      >
        <ComboboxPrimitive.Popup
          className={cn(
            "group/combobox-content data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:fade-in-0 data-open:zoom-in-95 data-closed:fade-out-0 data-closed:zoom-out-95 bg-popover text-popover-foreground ring-foreground/10 data-closed:animate-out data-open:animate-in *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded shadow-md ring-1 duration-100 data-[chips=true]:min-w-(--anchor-width) *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:shadow-none",
            className
          )}
          data-chips={!!anchor}
          data-slot="combobox-content"
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}
