import { Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

import { LIST_NAME } from "./file-upload.constants";
import { useFileUploadContext } from "./file-upload.context";
import { selectors, useStore, useStoreContext } from "./file-upload.store";
import { fileUploadListVariants } from "./file-upload.styles";
import { type FileUploadListOrientationType } from "./file-upload.types";

export type FileUploadListProps = React.ComponentProps<"div"> & {
  /**
   * Layout of the items. A horizontal list scrolls sideways.
   * @default "vertical"
   */
  orientation?: FileUploadListOrientationType;
  /**
   * Renders the list even when there are no files.
   * @default false
   */
  forceMount?: boolean;
  /**
   * Renders the single child element with this part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * Holds the selected files. Not rendered while there are none, unless `forceMount` is set.
 */
export function FileUploadList({
  className,
  orientation = "vertical",
  asChild,
  forceMount,
  ...props
}: FileUploadListProps) {
  const context = useFileUploadContext(LIST_NAME);
  const store = useStoreContext(LIST_NAME);
  const fileCount = useStore(store, selectors.fileCount);
  const shouldRender = forceMount || fileCount > 0;

  if (!shouldRender) return null;

  const ListPrimitive = asChild ? SlotPrimitive.Slot : "div";

  return (
    <ListPrimitive
      aria-orientation={orientation}
      data-orientation={orientation}
      data-slot="file-upload-list"
      data-state={shouldRender ? "active" : "inactive"}
      dir={context.dir}
      id={context.listId}
      role="list"
      {...props}
      className={cn(fileUploadListVariants({ orientation }), className)}
    />
  );
}
