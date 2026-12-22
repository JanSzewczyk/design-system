import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { ITEM_NAME } from "./file-upload.constants";
import { useFileUploadContext } from "./file-upload.context";
import { selectors, useStore, useStoreContext } from "./file-upload.store";
import { FileUploadItemContext } from "./file-upload-item.context";

export type FileUploadItemProps = React.ComponentProps<"div"> & {
  /** The file this item shows. The item is not rendered when the file is not in the upload. */
  value: File;
  /**
   * Renders the single child element with this part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * One file in the list. Announces its upload status to assistive technology.
 */
export function FileUploadItem({ value, asChild, className, ...props }: FileUploadItemProps) {
  const id = React.useId();
  const statusId = `${id}-status`;
  const nameId = `${id}-name`;
  const sizeId = `${id}-size`;
  const messageId = `${id}-message`;

  const context = useFileUploadContext(ITEM_NAME);
  const store = useStoreContext(ITEM_NAME);
  const fileState = useStore(store, selectors.fileState, value);
  const fileCount = useStore(store, selectors.fileCount);
  const fileIndex = useStore(store, selectors.fileIndex, value);

  const itemContext = React.useMemo(
    () => ({
      fileState,
      id,
      messageId,
      nameId,
      sizeId,
      statusId
    }),
    [id, fileState, statusId, nameId, sizeId, messageId]
  );

  if (!fileState) return null;

  const statusText = fileState.error
    ? `Error: ${fileState.error}`
    : fileState.status === "uploading"
      ? `Uploading: ${fileState.progress}% complete`
      : fileState.status === "success"
        ? "Upload complete"
        : "Ready to upload";

  const ItemPrimitive = asChild ? SlotPrimitive.Slot : "div";

  return (
    <FileUploadItemContext.Provider value={itemContext}>
      <ItemPrimitive
        aria-describedby={`${nameId} ${sizeId} ${statusId} ${fileState.error ? messageId : ""}`}
        aria-labelledby={nameId}
        aria-posinset={fileIndex}
        aria-setsize={fileCount}
        data-slot="file-upload-item"
        dir={context.dir}
        id={id}
        role="listitem"
        {...props}
        className={cn("relative flex items-center gap-2.5 rounded border p-2", className)}
      >
        {props.children}
        <span className="sr-only" id={statusId}>
          {statusText}
        </span>
      </ItemPrimitive>
    </FileUploadItemContext.Provider>
  );
}
