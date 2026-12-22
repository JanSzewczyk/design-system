import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { CLEAR_NAME } from "./file-upload.constants";
import { useFileUploadContext } from "./file-upload.context";
import { selectors, useStore, useStoreContext } from "./file-upload.store";

export type FileUploadClearProps = React.ComponentProps<"button"> & {
  /**
   * Renders the button even when there are no files.
   * @default false
   */
  forceMount?: boolean;
  /**
   * Renders the single child element with this part's props instead of a `button`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A button that removes every file. Not rendered while there are none, unless `forceMount` is set.
 */
export function FileUploadClear({
  asChild,
  forceMount,
  disabled,
  onClick: onClickProp,
  ...props
}: FileUploadClearProps) {
  const context = useFileUploadContext(CLEAR_NAME);
  const store = useStoreContext(CLEAR_NAME);
  const fileCount = useStore(store, selectors.fileCount);

  const isDisabled = disabled || context.disabled;

  const onClick = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      onClickProp?.(event);

      if (event.defaultPrevented) return;

      store.commitFiles([]);
      store.set("invalid", false);
    },
    [store, onClickProp]
  );

  const shouldRender = forceMount || fileCount > 0;

  if (!shouldRender) return null;

  const ClearPrimitive = asChild ? SlotPrimitive.Slot : "button";

  return (
    <ClearPrimitive
      aria-controls={context.listId}
      data-disabled={isDisabled ? "" : undefined}
      data-slot="file-upload-clear"
      type="button"
      {...props}
      disabled={isDisabled}
      onClick={onClick}
    />
  );
}
