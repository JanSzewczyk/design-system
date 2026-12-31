import { Direction as DirectionPrimitive, Slot as SlotPrimitive } from "radix-ui";
import * as React from "react";

import { useAsRef } from "~/hooks/use-as-ref";
import { useIsomorphicLayoutEffect } from "~/hooks/use-isomorphic-layout-effect";
import { cn } from "~/utils";

import { FileUploadContext, type FileUploadContextValue } from "./file-upload.context";
import { useAnimationFrame, useTimeout } from "./file-upload.hooks";
import { createFileUploadStore, StoreContext } from "./file-upload.store";
import { type Direction } from "./file-upload.types";
import { clamp, getFileStates, NOOP } from "./file-upload.utils";

export type FileUploadUploadOptions = {
  onProgress: (file: File, progress: number) => void;
  onSuccess: (file: File) => void;
  onError: (file: File, error: Error) => void;
};

export type FileUploadProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** Selected files, when the upload is controlled. */
  value?: Array<File>;
  /** Files selected on the first render, when the upload is uncontrolled. */
  defaultValue?: Array<File>;
  /** Called with the new list of files when files are added or removed. */
  onValueChange?: (files: Array<File>) => void;
  /** Called with the files that passed validation after the user drops or picks files. */
  onAccept?: (files: Array<File>) => void;
  /** Called for each file that passed validation. */
  onFileAccept?: (file: File) => void;
  /** Called for each rejected file, with the reason. */
  onFileReject?: (file: File, message: string) => void;
  /** Custom validation: return an error message to reject the file, or nothing to accept it. */
  onFileValidate?: (file: File) => string | null | undefined;
  /** Uploads the accepted files. Report each file's progress, success or error through `options`. */
  onUpload?: (files: Array<File>, options: FileUploadUploadOptions) => Promise<void> | void;
  /** Accepted file types, as in the `accept` attribute of a file input, such as `"image/*,.pdf"`. */
  accept?: string;
  /** Maximum number of files. Files over the limit are rejected. */
  maxFiles?: number;
  /** Maximum size of one file in bytes. Larger files are rejected. */
  maxSize?: number;
  /** Reading direction. Defaults to the direction of the nearest `Direction` provider. */
  dir?: Direction;
  /**
   * Accessible label of the hidden file input. Overridden by `aria-label`.
   * @default "File upload"
   */
  label?: string;
  /** Accessible name of the hidden file input. Takes precedence over `label`. */
  "aria-label"?: string;
  /** Name of the files when the upload is submitted in a form. */
  name?: string;
  /**
   * Renders the single child element with the root's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Disables the drop zone and the file input.
   * @default false
   */
  disabled?: boolean;
  /**
   * Marks the upload as invalid and shows the error styles on the drop zone.
   * @default false
   */
  invalid?: boolean;
  /**
   * Lets the user pick more than one file at a time.
   * @default false
   */
  multiple?: boolean;
  /**
   * Requires a file before the form can be submitted.
   * @default false
   */
  required?: boolean;
};

/**
 * A drop zone and file list for choosing, validating and uploading files.
 *
 * @summary Lets the user add files by dropping them in or browsing for them.
 */
export function FileUpload({
  value,
  defaultValue,
  onValueChange,
  onAccept,
  onFileAccept,
  onFileReject,
  onFileValidate,
  onUpload,
  accept,
  maxFiles,
  maxSize,
  dir: dirProp,
  label,
  name,
  asChild,
  disabled = false,
  invalid = false,
  multiple = false,
  required = false,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}: FileUploadProps) {
  const inputId = React.useId();
  const dropzoneId = React.useId();
  const listId = React.useId();
  const labelId = React.useId();

  const dir = DirectionPrimitive.useDirection(dirProp);
  const [urlCache] = React.useState(() => new WeakMap<File, string>());
  const inputRef = React.useRef<HTMLInputElement>(null);

  const [store] = React.useState(() =>
    createFileUploadStore(
      {
        dragOver: false,
        files: getFileStates(value ?? defaultValue ?? [], new Map(), urlCache),
        invalid
      },
      urlCache
    )
  );

  const isValueControlled = value !== undefined;

  useIsomorphicLayoutEffect(() => {
    store.setContext({
      isValueControlled,
      onValueChange: onValueChange ?? NOOP
    });
  });

  useIsomorphicLayoutEffect(() => {
    if (value === undefined) return;
    store.setFiles(value);
  }, [store, value]);

  useIsomorphicLayoutEffect(() => {
    store.set("invalid", invalid);
  }, [store, invalid]);

  const propsRef = useAsRef({
    onAccept,
    onFileAccept,
    onFileReject,
    onFileValidate,
    onUpload
  });

  const acceptTypes = React.useMemo(() => accept?.split(",").map((t) => t.trim()) ?? null, [accept]);

  const progressFrame = useAnimationFrame();
  const invalidTimeout = useTimeout();

  const [onProgress] = React.useState(() => (file: File, progress: number) => {
    if (progressFrame.currentId !== null) return;
    progressFrame.request(() => {
      store.updateFileState(file, {
        progress: clamp(progress, 0, 100),
        status: "uploading"
      });
    });
  });

  React.useEffect(() => {
    return () => {
      for (const file of store.state.files.keys()) {
        const cachedUrl = urlCache.get(file);
        if (cachedUrl) {
          URL.revokeObjectURL(cachedUrl);
        }
      }
    };
  }, [store, urlCache]);

  const onFilesUpload = React.useCallback(
    async (files: Array<File>) => {
      try {
        for (const file of files) {
          store.updateFileState(file, { progress: 0, status: "uploading" });
        }

        if (propsRef.current.onUpload) {
          await propsRef.current.onUpload(files, {
            onError: (file, error) => {
              store.updateFileState(file, {
                error: error.message ?? "Upload failed",
                status: "error"
              });
            },
            onProgress,
            onSuccess: (file) => {
              store.updateFileState(file, {
                progress: 100,
                status: "success"
              });
            }
          });
        } else {
          for (const file of files) {
            store.updateFileState(file, { progress: 100, status: "success" });
          }
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Upload failed";
        for (const file of files) {
          store.updateFileState(file, {
            error: errorMessage,
            status: "error"
          });
        }
      }
    },
    [store, propsRef, onProgress]
  );

  const onFilesChange = React.useCallback(
    (originalFiles: Array<File>) => {
      if (disabled) return;

      let filesToProcess = [...originalFiles];
      let invalid = false;

      if (maxFiles) {
        const currentCount = store.state.files.size;
        const remainingSlotCount = Math.max(0, maxFiles - currentCount);

        if (remainingSlotCount < filesToProcess.length) {
          const rejectedFiles = filesToProcess.slice(remainingSlotCount);
          invalid = true;

          filesToProcess = filesToProcess.slice(0, remainingSlotCount);

          for (const file of rejectedFiles) {
            let rejectionMessage = `Maximum ${maxFiles} files allowed`;

            if (propsRef.current.onFileValidate) {
              const validationMessage = propsRef.current.onFileValidate(file);
              if (validationMessage) {
                rejectionMessage = validationMessage;
              }
            }

            propsRef.current.onFileReject?.(file, rejectionMessage);
          }
        }
      }

      const acceptedFiles: Array<File> = [];
      const rejectedFiles: Array<{ file: File; message: string }> = [];

      for (const file of filesToProcess) {
        let rejected = false;
        let rejectionMessage = "";

        if (propsRef.current.onFileValidate) {
          const validationMessage = propsRef.current.onFileValidate(file);
          if (validationMessage) {
            rejectionMessage = validationMessage;
            propsRef.current.onFileReject?.(file, rejectionMessage);
            rejected = true;
            invalid = true;
            continue;
          }
        }

        if (acceptTypes) {
          const fileType = file.type;
          const fileExtension = `.${file.name.split(".").pop()}`;

          if (
            !acceptTypes.some(
              (type) =>
                type === fileType ||
                type === fileExtension ||
                (type.includes("/*") && fileType.startsWith(type.replace("/*", "/")))
            )
          ) {
            rejectionMessage = "File type not accepted";
            propsRef.current.onFileReject?.(file, rejectionMessage);
            rejected = true;
            invalid = true;
          }
        }

        if (maxSize && file.size > maxSize) {
          rejectionMessage = "File too large";
          propsRef.current.onFileReject?.(file, rejectionMessage);
          rejected = true;
          invalid = true;
        }

        if (!rejected) {
          acceptedFiles.push(file);
        } else {
          rejectedFiles.push({ file, message: rejectionMessage });
        }
      }

      if (invalid) {
        store.set("invalid", invalid);
        invalidTimeout.start(2000, () => {
          store.set("invalid", false);
        });
      }

      if (acceptedFiles.length > 0) {
        store.commitFiles([...store.state.files.keys(), ...acceptedFiles]);

        if (propsRef.current.onAccept) {
          propsRef.current.onAccept(acceptedFiles);
        }

        for (const file of acceptedFiles) {
          propsRef.current.onFileAccept?.(file);
        }

        if (propsRef.current.onUpload) {
          requestAnimationFrame(() => {
            void onFilesUpload(acceptedFiles);
          });
        }
      }
    },
    [store, propsRef, invalidTimeout, onFilesUpload, maxFiles, acceptTypes, maxSize, disabled]
  );

  const onInputChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files ?? []);
      onFilesChange(files);
      event.target.value = "";
    },
    [onFilesChange]
  );

  const contextValue = React.useMemo<FileUploadContextValue>(
    () => ({
      dir,
      disabled,
      dropzoneId,
      inputId,
      inputRef,
      labelId,
      listId,
      urlCache
    }),
    [dropzoneId, inputId, listId, labelId, dir, disabled, urlCache]
  );

  const hasAriaLabel = Boolean(ariaLabel?.trim());
  const RootPrimitive = asChild ? SlotPrimitive.Slot : "div";

  return (
    <StoreContext.Provider value={store}>
      <FileUploadContext.Provider value={contextValue}>
        <RootPrimitive
          data-disabled={disabled ? "" : undefined}
          data-slot="file-upload"
          dir={dir}
          {...props}
          className={cn("relative flex flex-col gap-1.5", className)}
        >
          {children}
          <input
            accept={accept}
            aria-describedby={dropzoneId}
            aria-label={hasAriaLabel ? ariaLabel : undefined}
            aria-labelledby={hasAriaLabel ? undefined : labelId}
            className="sr-only"
            disabled={disabled}
            id={inputId}
            multiple={multiple}
            name={name}
            onChange={onInputChange}
            ref={inputRef}
            required={required}
            tabIndex={-1}
            type="file"
          />
          {!hasAriaLabel && (
            <div className="sr-only" id={labelId}>
              {label ?? "File upload"}
            </div>
          )}
        </RootPrimitive>
      </FileUploadContext.Provider>
    </StoreContext.Provider>
  );
}
