import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { ITEM_DELETE_NAME } from "./file-upload.constants";
import { useStoreContext } from "./file-upload.store";
import { useFileUploadItemContext } from "./file-upload-item.context";

export type FileUploadItemDeleteProps = React.ComponentProps<"button"> & {
  /**
   * Renders the single child element with this part's props instead of a `button`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A button that removes its file from the upload.
 */
export function FileUploadItemDelete({ asChild, onClick: onClickProp, ...props }: FileUploadItemDeleteProps) {
  const store = useStoreContext(ITEM_DELETE_NAME);
  const itemContext = useFileUploadItemContext(ITEM_DELETE_NAME);

  const onClick = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      onClickProp?.(event);

      if (!itemContext.fileState || event.defaultPrevented) return;

      const removedFile = itemContext.fileState.file;
      store.commitFiles([...store.state.files.keys()].filter((file) => file !== removedFile));
    },
    [store, itemContext.fileState, onClickProp]
  );

  if (!itemContext.fileState) return null;

  const ItemDeletePrimitive = asChild ? SlotPrimitive.Slot : "button";

  return (
    <ItemDeletePrimitive
      aria-controls={itemContext.id}
      aria-describedby={itemContext.nameId}
      data-slot="file-upload-item-delete"
      type="button"
      {...props}
      onClick={onClick}
    />
  );
}
