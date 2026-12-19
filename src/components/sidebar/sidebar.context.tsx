import * as React from "react";

import { SIDEBAR_ROOT_NAME } from "./sidebar.constants";

export type SidebarContextValue = {
  /** State of the desktop sidebar. */
  state: "expanded" | "collapsed";
  /** Whether the desktop sidebar is expanded. */
  open: boolean;
  /** Expands or collapses the desktop sidebar. */
  setOpen: (open: boolean | ((value: boolean) => boolean)) => void;
  /** Whether the mobile sheet is open. */
  openMobile: boolean;
  /** Opens or closes the mobile sheet. */
  setOpenMobile: React.Dispatch<React.SetStateAction<boolean>>;
  /** Whether the viewport is narrower than 768px. */
  isMobile: boolean;
  /** Toggles the mobile sheet on small screens, the desktop sidebar otherwise. */
  toggleSidebar: () => void;
};

export const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebarContext(consumerName: string): SidebarContextValue {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${SIDEBAR_ROOT_NAME}\``);
  }
  return context;
}

export function useSidebar(): SidebarContextValue {
  return useSidebarContext("useSidebar");
}
