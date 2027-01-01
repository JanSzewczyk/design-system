import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { ITEM_METADATA_NAME } from "./file-upload.constants";
import { useFileUploadContext } from "./file-upload.context";
import { formatBytes } from "./file-upload.utils";
import { useFileUploadItemContext } from "./file-upload-item.context";

export type FileUploadItemMetadataProps = React.ComponentProps<"div"> & {
  /**
   * Text size of the name and file size; use `sm` in compact lists.
   * @default "default"
   */
  size?: "default" | "sm";
  /**
   * Renders the single child element with this part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * Shows the file's name, size and upload error.
 */
export function FileUploadItemMetadata({
  asChild,
  size = "default",
  children,
  className,
  ...props
}: FileUploadItemMetadataProps) {
  const context = useFileUploadContext(ITEM_METADATA_NAME);
  const itemContext = useFileUploadItemContext(ITEM_METADATA_NAME);

  if (!itemContext.fileState) return null;

  const ItemMetadataPrimitive = asChild ? SlotPrimitive.Slot : "div";

  return (
    <ItemMetadataPrimitive
      data-slot="file-upload-metadata"
      dir={context.dir}
      {...props}
      className={cn("flex min-w-0 flex-1 flex-col", className)}
    >
      {children ?? (
        <>
          <span
            className={cn("truncate text-sm font-medium", size === "sm" && "text-[13px] leading-snug font-normal")}
            id={itemContext.nameId}
          >
            {itemContext.fileState.file.name}
          </span>
          <span
            className={cn("text-muted-foreground truncate text-xs", size === "sm" && "text-[11px] leading-snug")}
            id={itemContext.sizeId}
          >
            {formatBytes(itemContext.fileState.file.size)}
          </span>
          {itemContext.fileState.error ? (
            <span className="text-error-text text-xs" id={itemContext.messageId}>
              {itemContext.fileState.error}
            </span>
          ) : null}
        </>
      )}
    </ItemMetadataPrimitive>
  );
}
