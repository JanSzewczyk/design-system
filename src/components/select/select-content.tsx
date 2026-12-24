import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type SelectContentRootProps = React.ComponentProps<typeof SelectPrimitive.Content>;

export type SelectContentProps = Omit<
  SelectContentRootProps,
  "position" | "align" | "side" | "sideOffset" | "alignOffset" | "avoidCollisions" | "collisionPadding"
> & {
  /**
   * Where the list opens: `popper` puts it next to the trigger, `item-aligned` puts the selected item over the
   * trigger. The placement props below work only with `popper`.
   * @default "popper"
   */
  position?: SelectContentRootProps["position"];
  /**
   * Alignment of the list with the trigger.
   * @default "center"
   */
  align?: SelectContentRootProps["align"];
  /**
   * Preferred side of the trigger. The list flips when it does not fit there.
   * @default "bottom"
   */
  side?: SelectContentRootProps["side"];
  /**
   * Distance from the trigger in pixels, added to the built-in 4px gap.
   * @default 0
   */
  sideOffset?: SelectContentRootProps["sideOffset"];
  /**
   * Offset in pixels from the `start` or `end` alignment.
   * @default 0
   */
  alignOffset?: SelectContentRootProps["alignOffset"];
  /**
   * Moves the list to keep it inside the viewport.
   * @default true
   */
  avoidCollisions?: SelectContentRootProps["avoidCollisions"];
  /**
   * Distance in pixels to keep from the edges of the viewport.
   * @default 10
   */
  collisionPadding?: SelectContentRootProps["collisionPadding"];
};

/** The list of options. Rendered in a portal. */
export function SelectContent({
  className,
  children,
  position = "popper",
  align = "center",
  ...props
}: SelectContentProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        align={align}
        className={cn(
          "bg-popover text-popover-foreground ring-foreground/10 relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded shadow-md ring-1 duration-100",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[align-trigger=true]:animate-none!",
          "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className
        )}
        data-align-trigger={position === "item-aligned"}
        data-slot="select-content"
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className="p-1 data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)"
          data-position={position}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      className={cn(
        "bg-popover z-10 flex cursor-default items-center justify-center py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-slot="select-scroll-up-button"
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      className={cn(
        "bg-popover z-10 flex cursor-default items-center justify-center py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-slot="select-scroll-down-button"
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownButton>
  );
}
