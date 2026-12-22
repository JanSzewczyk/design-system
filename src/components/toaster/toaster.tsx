import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon } from "lucide-react";
import type * as React from "react";
import { Toaster as Sonner, type ToasterProps as SonnerProps, toast } from "sonner";

import { Spinner } from "~/components/spinner";

export interface ToasterProps extends SonnerProps {
  /**
   * Class names for the list of toasts. Replaces the ones the component sets.
   */
  className?: SonnerProps["className"];
  /**
   * Shows a close button on every toast.
   * @default false
   */
  closeButton?: SonnerProps["closeButton"];
  /**
   * The name of the toast region for screen readers. The hotkey is added to it.
   * @default "Notifications"
   */
  containerAriaLabel?: SonnerProps["containerAriaLabel"];
  /**
   * The whole name of the toast region for screen readers. Replaces `containerAriaLabel` and the hotkey.
   */
  customAriaLabel?: SonnerProps["customAriaLabel"];
  /**
   * The text direction. Read from the document when not set.
   */
  dir?: SonnerProps["dir"];
  /**
   * How long a toast stays on the screen, in milliseconds. `duration` in a `toast()` call overrides it.
   * @default 4000
   */
  duration?: SonnerProps["duration"];
  /**
   * Shows the toasts as a list instead of a stack that opens on hover.
   * @default false
   */
  expand?: SonnerProps["expand"];
  /**
   * The space between toasts in the open list, in pixels.
   * @default 14
   */
  gap?: SonnerProps["gap"];
  /**
   * The keys that open the list and move focus to it, as `KeyboardEvent` modifier names and codes.
   * @default ["altKey", "KeyT"]
   */
  hotkey?: SonnerProps["hotkey"];
  /**
   * Replaces the icons of the toast types and of the close button. Pass every icon you need: the set replaces the
   * default one.
   */
  icons?: SonnerProps["icons"];
  /**
   * Shows only the toasts sent with the same `toasterId`. Needed when the page has more than one `Toaster`.
   */
  id?: SonnerProps["id"];
  /**
   * Shows dark toasts in the light theme and light toasts in the dark theme.
   * @default false
   */
  invert?: SonnerProps["invert"];
  /**
   * The distance from the edges of the screen when it is at most 600px wide.
   * @default "16px"
   */
  mobileOffset?: SonnerProps["mobileOffset"];
  /**
   * The distance from the edges of the screen.
   * @default "24px"
   */
  offset?: SonnerProps["offset"];
  /**
   * Where the toasts appear on the screen. `position` in a `toast()` call overrides it.
   * @default "bottom-right"
   */
  position?: SonnerProps["position"];
  /**
   * Colours the success, info, warning and error toasts.
   * @default false
   */
  richColors?: SonnerProps["richColors"];
  /**
   * Styles for the list of toasts, added to the colour variables the component sets.
   */
  style?: SonnerProps["style"];
  /**
   * The directions in which the user can swipe a toast away. Follows `position` when not set.
   */
  swipeDirections?: SonnerProps["swipeDirections"];
  /**
   * The theme of the colours that do not come from the design system, such as those of `richColors`. `system` follows
   * the operating system.
   * @default "system"
   */
  theme?: SonnerProps["theme"];
  /**
   * Default options for every toast, such as class names and styles. Replaces the options the component sets.
   */
  toastOptions?: SonnerProps["toastOptions"];
  /**
   * How many toasts are visible at once. The others wait behind them.
   * @default 3
   */
  visibleToasts?: SonnerProps["visibleToasts"];
}

/**
 * The container for toast notifications. Render it once and call `toast()` to show a toast.
 *
 * @summary Shows brief, non-blocking notifications about the result of an action.
 */
export const Toaster = ({ theme = "system", style, ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      icons={{
        error: <OctagonXIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        loading: <Spinner />,
        success: <CircleCheckIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />
      }}
      style={
        {
          "--border-radius": "var(--radius)",
          "--normal-bg": "var(--popover)",
          "--normal-border": "var(--border)",
          "--normal-text": "var(--popover-foreground)",
          ...style
        } as React.CSSProperties
      }
      theme={theme}
      toastOptions={{
        classNames: {
          description: "text-muted-foreground! in-data-[rich-colors=true]:text-inherit!",
          toast: "rounded"
        }
      }}
      {...props}
    />
  );
};

export { toast };
