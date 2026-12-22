import * as React from "react";

/**
 * Minimal ports of `useAnimationFrame` and `useTimeout` from `@base-ui/utils`: one pending call at a
 * time, cancelled on unmount.
 */
class AnimationFrame {
  currentId: number | null = null;

  request(fn: () => void) {
    this.cancel();
    this.currentId = requestAnimationFrame(() => {
      this.currentId = null;
      fn();
    });
  }

  cancel = () => {
    if (this.currentId !== null) {
      cancelAnimationFrame(this.currentId);
      this.currentId = null;
    }
  };
}

class Timeout {
  private currentId: ReturnType<typeof setTimeout> | null = null;

  start(delay: number, fn: () => void) {
    this.clear();
    this.currentId = setTimeout(() => {
      this.currentId = null;
      fn();
    }, delay);
  }

  clear = () => {
    if (this.currentId !== null) {
      clearTimeout(this.currentId);
      this.currentId = null;
    }
  };
}

export function useAnimationFrame() {
  const [frame] = React.useState(() => new AnimationFrame());
  React.useEffect(() => frame.cancel, [frame]);
  return frame;
}

export function useTimeout() {
  const [timeout] = React.useState(() => new Timeout());
  React.useEffect(() => timeout.clear, [timeout]);
  return timeout;
}
