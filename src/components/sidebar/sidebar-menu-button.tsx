import { Slot } from "radix-ui";
import * as React from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/tooltip";
import { cn } from "~/utils";
import { useSidebarContext } from "./sidebar.context";
import { sidebarMenuButtonVariants } from "./sidebar-menu-button.styles";
import { type SidebarMenuButtonSizeType, type SidebarMenuButtonVariantType } from "./sidebar-menu-button.types";

export type SidebarMenuButtonProps = React.ComponentProps<"button"> & {
  /**
   * Renders the child element instead of the default one, merging props into it.
   * @default false
   */
  asChild?: boolean;
  /**
   * Highlights the button as the current item.
   * @default false
   */
  isActive?: boolean;
  /**
   * Visual style.
   * @default "default"
   */
  variant?: SidebarMenuButtonVariantType;
  /**
   * Height and text size.
   * @default "default"
   */
  size?: SidebarMenuButtonSizeType;
  /** Tooltip, shown by default only while the desktop sidebar is collapsed (override with `hidden`). A string or `TooltipContent` props. */
  tooltip?: string | React.ComponentProps<typeof TooltipContent>;
};

/** The clickable element of a menu item. */
export function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: SidebarMenuButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  const { isMobile, state } = useSidebarContext("SidebarMenuButton");
  const [tooltipOpen, setTooltipOpen] = React.useState(false);

  const button = (
    <Comp
      className={cn(sidebarMenuButtonVariants({ size, variant }), className)}
      data-active={isActive}
      data-sidebar="menu-button"
      data-size={size}
      data-slot="sidebar-menu-button"
      data-variant={variant}
      {...props}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = { children: tooltip };
  }

  // Kept closed rather than hidden: an open hidden tooltip takes the Escape key from the layer below, e.g. the mobile sheet.
  const { hidden = state !== "collapsed" || isMobile, ...contentProps } = tooltip;

  return (
    <Tooltip onOpenChange={setTooltipOpen} open={!hidden && tooltipOpen}>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent align="center" side="right" {...contentProps} />
    </Tooltip>
  );
}
