import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { useAsRef } from "~/hooks/use-as-ref";

import { TRIGGER_NAME } from "./file-upload.constants";
import { useFileUploadContext } from "./file-upload.context";

export type FileUploadTriggerProps = React.ComponentProps<"button"> & {
  /**
   * Renders the single child element with this part's props instead of a `button`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A button that opens the file picker.
 */
export function FileUploadTrigger({ asChild, onClick: onClickProp, ...props }: FileUploadTriggerProps) {
  const context = useFileUploadContext(TRIGGER_NAME);

  const propsRef = useAsRef({
    onClick: onClickProp
  });

  const onClick = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      propsRef.current.onClick?.(event);

      if (event.defaultPrevented) return;

      context.inputRef.current?.click();
    },
    [context.inputRef, propsRef]
  );

  const TriggerPrimitive = asChild ? SlotPrimitive.Slot : "button";

  return (
    <TriggerPrimitive
      aria-controls={context.inputId}
      data-disabled={context.disabled ? "" : undefined}
      data-slot="file-upload-trigger"
      type="button"
      {...props}
      disabled={context.disabled}
      onClick={onClick}
    />
  );
}
