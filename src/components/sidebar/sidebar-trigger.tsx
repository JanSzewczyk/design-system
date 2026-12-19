import { PanelLeftIcon } from "lucide-react";
import * as React from "react";

import { Button } from "~/components/button";
import { cn } from "~/utils";

import { useSidebarContext } from "./sidebar.context";

export type SidebarTriggerProps = Omit<React.ComponentProps<typeof Button>, "variant" | "size"> & {
  /**
   * Button style.
   * @default "ghost"
   */
  variant?: React.ComponentProps<typeof Button>["variant"];
  /**
   * Button size.
   * @default "icon-sm"
   */
  size?: React.ComponentProps<typeof Button>["size"];
};

/** Button that toggles the sidebar. */
export function SidebarTrigger({
  className,
  onClick,
  variant = "ghost",
  size = "icon-sm",
  ...props
}: SidebarTriggerProps) {
  const { toggleSidebar } = useSidebarContext("SidebarTrigger");

  return (
    <Button
      className={cn(className)}
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      size={size}
      variant={variant}
      {...props}
    >
      <PanelLeftIcon className="cn-rtl-flip rtl:rotate-180" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}
