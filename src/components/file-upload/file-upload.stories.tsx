import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpIcon, CloudUploadIcon, ImageIcon, PaperclipIcon, UploadIcon, XIcon } from "lucide-react";
import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { expect, fn, screen, waitFor } from "storybook/test";
import * as z from "zod";

import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { Field, FieldDescription, FieldError, FieldTitle } from "~/components/field";
import { Textarea } from "~/components/textarea";
import { toast } from "~/components/toaster";

import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  type FileUploadProps,
  FileUploadTrigger,
  useFileUpload
} from "./index";

const meta = preview.meta({
  args: {
    onAccept: fn(),
    onFileAccept: fn(),
    onFileReject: fn((file: File, message: string) => {
      toast(message, {
        description: `"${file.name.length > 20 ? `${file.name.slice(0, 20)}...` : file.name}" has been rejected`
      });
    }),
    onValueChange: fn()
  },
  argTypes: {
    accept: { control: "text" },
    asChild: { control: false },
    defaultValue: { control: false },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    label: { control: "text" },
    maxFiles: { control: "number" },
    maxSize: { control: "number" },
    multiple: { control: "boolean" },
    onFileValidate: { control: false },
    onUpload: { control: false },
    required: { control: "boolean" },
    value: { control: false }
  },
  component: FileUpload,
  subcomponents: {
    FileUploadClear,
    FileUploadDropzone,
    FileUploadItem,
    FileUploadItemDelete,
    FileUploadItemMetadata,
    FileUploadItemPreview,
    FileUploadItemProgress,
    FileUploadList,
    FileUploadTrigger
  },
  title: "Components/File Upload"
});

/** Queries that skip the region and items of the toaster. */
const DROPZONE = { name: "Drop files here" };
const FILE_ITEM = { name: /\.\w+$/ };

function createFile(name: string, type: string, size = 2048) {
  return new File([new Uint8Array(size)], name, { type });
}

/** Stands in for a real upload: reports progress in ten steps, then success. */
const simulateUpload: NonNullable<FileUploadProps["onUpload"]> = async (files, { onProgress, onSuccess }) => {
  await Promise.all(
    files.map(async (file) => {
      for (let chunk = 1; chunk <= 10; chunk++) {
        await new Promise((resolve) => setTimeout(resolve, 150));
        onProgress(file, chunk * 10);
      }

      await new Promise((resolve) => setTimeout(resolve, 500));
      onSuccess(file);
    })
  );
};

/** Drops files without the filtering that a file picker applies through `accept`. */
function dropFiles(dropzone: HTMLElement, files: Array<File>) {
  const dataTransfer = new DataTransfer();
  for (const file of files) {
    dataTransfer.items.add(file);
  }
  dropzone.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer }));
}

/** Counts how often the file picker would open, without opening it. */
function spyOnPicker(input: HTMLElement) {
  const onOpen = fn();
  input.addEventListener("click", (event) => {
    event.preventDefault();
    onOpen();
  });
  return onOpen;
}

export const Playground = meta.story({
  args: {
    disabled: false,
    invalid: false,
    maxFiles: 2,
    maxSize: 5 * 1024 * 1024,
    multiple: true
  },
  render({ onValueChange, ...args }) {
    const [files, setFiles] = React.useState<Array<File>>([]);

    return (
      <FileUpload
        {...args}
        className="w-full max-w-md"
        onValueChange={(files) => {
          setFiles(files);
          onValueChange?.(files);
        }}
        value={files}
      >
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse (max 2 files, up to 5MB each)</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadList>
          {files.map((file) => (
            <FileUploadItem key={`${file.name}-${file.lastModified}`} value={file}>
              <FileUploadItemPreview />
              <FileUploadItemMetadata />
              <FileUploadItemDelete asChild>
                <Button aria-label={`Remove ${file.name}`} size="icon-sm" variant="ghost">
                  <XIcon />
                </Button>
              </FileUploadItemDelete>
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
    );
  }
});

Playground.test("Adding files lists them and reports each change once", async ({ args, canvas, userEvent }) => {
  const files = [createFile("report.pdf", "application/pdf"), createFile("notes.txt", "text/plain")];
  await userEvent.upload(canvas.getByLabelText("File upload"), files);

  await expect(canvas.getAllByRole("listitem", FILE_ITEM)).toHaveLength(files.length);
  await expect(canvas.getByText("report.pdf")).toBeInTheDocument();
  await expect(canvas.getAllByText("2.0 KB")).toHaveLength(files.length);
  await expect(args.onValueChange).toHaveBeenCalledTimes(1);
  await expect(args.onValueChange).toHaveBeenCalledWith(files);
  await expect(args.onAccept).toHaveBeenCalledWith(files);
  await expect(args.onFileAccept).toHaveBeenCalledTimes(files.length);
});

Playground.test("Removing a file takes only that file off the list", async ({ args, canvas, userEvent }) => {
  const kept = createFile("notes.txt", "text/plain");
  await userEvent.upload(canvas.getByLabelText("File upload"), [createFile("report.pdf", "application/pdf"), kept]);
  await userEvent.click(canvas.getByRole("button", { name: "Remove report.pdf" }));

  await expect(canvas.getAllByRole("listitem", FILE_ITEM)).toHaveLength(1);
  await expect(canvas.getByRole("listitem", { name: "notes.txt" })).toBeInTheDocument();
  await expect(args.onValueChange).toHaveBeenLastCalledWith([kept]);
});

Playground.test(
  "Files over maxFiles are rejected and mark the drop zone invalid",
  async ({ args, canvas, userEvent }) => {
    const extra = createFile("c.txt", "text/plain");
    await userEvent.upload(canvas.getByLabelText("File upload"), [
      createFile("a.txt", "text/plain"),
      createFile("b.txt", "text/plain"),
      extra
    ]);

    await expect(canvas.getAllByRole("listitem", FILE_ITEM)).toHaveLength(2);
    await expect(args.onFileReject).toHaveBeenCalledWith(extra, "Maximum 2 files allowed");
    await expect(canvas.getByRole("region", DROPZONE)).toHaveAttribute("aria-invalid", "true");
  }
);

Playground.test("A file over maxSize is rejected", async ({ args, canvas, userEvent }) => {
  const file = createFile("video.mp4", "video/mp4", 5 * 1024 * 1024 + 1);
  await userEvent.upload(canvas.getByLabelText("File upload"), file);

  await expect(args.onFileReject).toHaveBeenCalledWith(file, "File too large");
  await expect(canvas.queryByRole("listitem", FILE_ITEM)).not.toBeInTheDocument();
});

Playground.test("Enter and Space on the drop zone open the file picker", async ({ canvas, userEvent }) => {
  const onOpen = spyOnPicker(canvas.getByLabelText("File upload"));

  await userEvent.tab();
  await expect(canvas.getByRole("region", DROPZONE)).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(onOpen).toHaveBeenCalledTimes(1);
  await userEvent.keyboard(" ");
  await expect(onOpen).toHaveBeenCalledTimes(2);
});

Playground.test("Tab moves from the drop zone to the trigger", async ({ canvas, userEvent }) => {
  await userEvent.tab();
  await userEvent.tab();
  await expect(canvas.getByRole("button", { name: "Browse files" })).toHaveFocus();
});

Playground.test("Clicking the trigger inside the drop zone opens the picker once", async ({ canvas, userEvent }) => {
  const onOpen = spyOnPicker(canvas.getByLabelText("File upload"));
  await userEvent.click(canvas.getByRole("button", { name: "Browse files" }));
  await expect(onOpen).toHaveBeenCalledTimes(1);
});

Playground.test("Clicking an icon inside the trigger opens the picker once", async ({ canvas }) => {
  const onOpen = spyOnPicker(canvas.getByLabelText("File upload"));
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  canvas.getByRole("button", { name: "Browse files" }).append(icon);
  // Dispatched directly, because Button turns off pointer events on its icons.
  icon.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  await expect(onOpen).toHaveBeenCalledTimes(1);
});

Playground.test("Dragging over the drop zone highlights it until the pointer leaves", async ({ canvas }) => {
  const dropzone = canvas.getByRole("region", DROPZONE);
  dropzone.dispatchEvent(new DragEvent("dragover", { bubbles: true, cancelable: true }));
  await waitFor(() => expect(dropzone).toHaveAttribute("data-dragging"));
  dropzone.dispatchEvent(new DragEvent("dragleave", { bubbles: true, cancelable: true }));
  await waitFor(() => expect(dropzone).not.toHaveAttribute("data-dragging"));
});

export const WithValidation = meta.story({
  args: { accept: "image/*", maxFiles: 2, multiple: true },
  render({ onValueChange, ...args }) {
    const [files, setFiles] = React.useState<Array<File>>([]);

    const onFileValidate = React.useCallback(
      (file: File): string | null => {
        if (files.length >= 2) {
          return "You can only upload up to 2 files";
        }

        if (!file.type.startsWith("image/")) {
          return "Only image files are allowed";
        }

        const MAX_SIZE = 2 * 1024 * 1024;
        if (file.size > MAX_SIZE) {
          return `File size must be less than ${MAX_SIZE / (1024 * 1024)}MB`;
        }

        return null;
      },
      [files]
    );

    return (
      <FileUpload
        {...args}
        className="w-full max-w-md"
        onFileValidate={onFileValidate}
        onValueChange={(files) => {
          setFiles(files);
          onValueChange?.(files);
        }}
        value={files}
      >
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse (max 2 files)</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadList>
          {files.map((file) => (
            <FileUploadItem key={`${file.name}-${file.lastModified}`} value={file}>
              <FileUploadItemPreview />
              <FileUploadItemMetadata />
              <FileUploadItemDelete asChild>
                <Button aria-label={`Remove ${file.name}`} size="icon-sm" variant="ghost">
                  <XIcon />
                </Button>
              </FileUploadItemDelete>
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
    );
  }
});

WithValidation.test("The message from onFileValidate replaces the default one", async ({ args, canvas }) => {
  const file = createFile("report.pdf", "application/pdf");
  dropFiles(canvas.getByRole("region", DROPZONE), [file]);

  await waitFor(() => expect(args.onFileReject).toHaveBeenCalledWith(file, "Only image files are allowed"));
  await expect(canvas.queryByRole("listitem", FILE_ITEM)).not.toBeInTheDocument();
});

export const DirectUpload = meta.story({
  args: { maxFiles: 2, multiple: true },
  render({ onValueChange, ...args }) {
    const [files, setFiles] = React.useState<Array<File>>([]);

    return (
      <FileUpload
        {...args}
        className="w-full max-w-md"
        onUpload={simulateUpload}
        onValueChange={(files) => {
          setFiles(files);
          onValueChange?.(files);
        }}
        value={files}
      >
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse (max 2 files)</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadList>
          {files.map((file) => (
            <FileUploadItem className="flex-col" key={`${file.name}-${file.lastModified}`} value={file}>
              <div className="flex w-full items-center gap-2">
                <FileUploadItemPreview />
                <FileUploadItemMetadata />
                <FileUploadItemDelete asChild>
                  <Button aria-label={`Remove ${file.name}`} size="icon-sm" variant="ghost">
                    <XIcon />
                  </Button>
                </FileUploadItemDelete>
              </div>
              <FileUploadItemProgress />
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
    );
  }
});

DirectUpload.test("Progress is announced and disappears once the upload succeeds", async ({ canvas, userEvent }) => {
  await userEvent.upload(canvas.getByLabelText("File upload"), createFile("report.pdf", "application/pdf"));

  const progress = await canvas.findByRole("progressbar", { name: "report.pdf" });
  await waitFor(() => expect(Number(progress.getAttribute("aria-valuenow"))).toBeGreaterThan(0));
  await expect(await canvas.findByText("Upload complete", undefined, { timeout: 5000 })).toBeInTheDocument();
  await expect(canvas.queryByRole("progressbar")).not.toBeInTheDocument();
});

export const CircularProgress = meta.story({
  args: { maxFiles: 10, maxSize: 5 * 1024 * 1024, multiple: true },
  render({ onValueChange, ...args }) {
    const [files, setFiles] = React.useState<Array<File>>([]);

    return (
      <FileUpload
        {...args}
        className="w-full max-w-md"
        onUpload={simulateUpload}
        onValueChange={(files) => {
          setFiles(files);
          onValueChange?.(files);
        }}
        value={files}
      >
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse (max 10 files, up to 5MB each)</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadList orientation="horizontal">
          {files.map((file) => (
            <FileUploadItem className="p-0" key={`${file.name}-${file.lastModified}`} value={file}>
              <FileUploadItemPreview className="size-20 [&>svg]:size-12">
                <FileUploadItemProgress size={40} variant="circular" />
              </FileUploadItemPreview>
              <FileUploadItemMetadata className="sr-only" />
              <FileUploadItemDelete asChild>
                <Button
                  aria-label={`Remove ${file.name}`}
                  className="absolute -top-1 -right-1 size-5 rounded-full"
                  size="icon"
                  variant="secondary"
                >
                  <XIcon className="size-3" />
                </Button>
              </FileUploadItemDelete>
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
    );
  }
});

export const FillProgress = meta.story({
  args: { maxFiles: 10, maxSize: 5 * 1024 * 1024, multiple: true },
  render({ onValueChange, ...args }) {
    const [files, setFiles] = React.useState<Array<File>>([]);

    return (
      <FileUpload
        {...args}
        className="w-full max-w-md"
        onUpload={simulateUpload}
        onValueChange={(files) => {
          setFiles(files);
          onValueChange?.(files);
        }}
        value={files}
      >
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse (max 10 files, up to 5MB each)</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <FileUploadList orientation="horizontal">
          {files.map((file) => (
            <FileUploadItem className="p-0" key={`${file.name}-${file.lastModified}`} value={file}>
              <FileUploadItemPreview className="size-20">
                <FileUploadItemProgress variant="fill" />
              </FileUploadItemPreview>
              <FileUploadItemMetadata className="sr-only" />
              <FileUploadItemDelete asChild>
                <Button
                  aria-label={`Remove ${file.name}`}
                  className="absolute -top-1 -right-1 size-5 rounded-full"
                  size="icon"
                  variant="secondary"
                >
                  <XIcon className="size-3" />
                </Button>
              </FileUploadItemDelete>
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
    );
  }
});

FillProgress.test("The indicator is a named progressbar over the preview", async ({ canvas, userEvent }) => {
  await userEvent.upload(canvas.getByLabelText("File upload"), createFile("photo.png", "image/png"));
  await expect(await canvas.findByRole("progressbar", { name: "photo.png" })).toBeInTheDocument();
});

export const WithChatInput = meta.story({
  args: { maxFiles: 10, maxSize: 5 * 1024 * 1024, multiple: true },
  render({ onValueChange, ...args }) {
    const [input, setInput] = React.useState("");
    const [files, setFiles] = React.useState<Array<File>>([]);
    const [isUploading, setIsUploading] = React.useState(false);

    const onUpload: NonNullable<FileUploadProps["onUpload"]> = React.useCallback(async (files, options) => {
      setIsUploading(true);
      try {
        await simulateUpload(files, options);
      } finally {
        setIsUploading(false);
      }
    }, []);

    const onSubmit = React.useCallback((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setInput("");
      setFiles([]);
    }, []);

    return (
      <FileUpload
        {...args}
        className="relative h-100 w-full items-center p-8"
        disabled={isUploading}
        onUpload={onUpload}
        onValueChange={(files) => {
          setFiles(files);
          onValueChange?.(files);
        }}
        value={files}
      >
        <FileUploadDropzone
          aria-label="Drop files here"
          className="bg-background/50 absolute top-0 left-0 z-0 flex size-full items-center justify-center rounded-none border-none p-0 opacity-0 backdrop-blur transition-opacity duration-200 ease-out data-dragging:z-10 data-dragging:opacity-100"
          // Prevents the dropzone from triggering on click.
          onClick={(event) => event.preventDefault()}
          tabIndex={-1}
        >
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Upload max 10 files each up to 5MB</p>
          </div>
        </FileUploadDropzone>
        <form
          className="border-input focus-within:ring-ring/50 relative flex w-full max-w-md flex-col gap-2.5 rounded border px-3 py-2 outline-none focus-within:ring-1"
          onSubmit={onSubmit}
        >
          <FileUploadList className="overflow-x-auto px-0 py-1" orientation="horizontal">
            {files.map((file) => (
              <FileUploadItem className="max-w-52 p-1.5" key={`${file.name}-${file.lastModified}`} value={file}>
                <FileUploadItemPreview className="size-8 [&>svg]:size-5">
                  <FileUploadItemProgress variant="fill" />
                </FileUploadItemPreview>
                <FileUploadItemMetadata size="sm" />
                <FileUploadItemDelete asChild>
                  <Button
                    aria-label={`Remove ${file.name}`}
                    className="absolute -top-1 -right-1 size-4 shrink-0 rounded-full"
                    size="icon"
                    variant="secondary"
                  >
                    <XIcon className="size-2.5" />
                  </Button>
                </FileUploadItemDelete>
              </FileUploadItem>
            ))}
          </FileUploadList>
          <Textarea
            aria-label="Message"
            className="min-h-10 resize-none border-0 bg-transparent p-0 focus-visible:ring-0 dark:bg-transparent"
            disabled={isUploading}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type your message here..."
            value={input}
          />
          <div className="flex items-center justify-end gap-1.5">
            <FileUploadTrigger asChild>
              <Button aria-label="Attach file" size="icon-sm" variant="ghost">
                <PaperclipIcon className="size-3.5" />
              </Button>
            </FileUploadTrigger>
            <Button aria-label="Send message" disabled={!input.trim() || isUploading} size="icon-sm" type="submit">
              <ArrowUpIcon className="size-3.5" />
            </Button>
          </div>
        </form>
      </FileUpload>
    );
  }
});

WithChatInput.test("Clicking the drop area does not open the file picker", async ({ canvas, userEvent }) => {
  const onOpen = spyOnPicker(canvas.getByLabelText("File upload"));
  await userEvent.click(canvas.getByRole("region", DROPZONE));
  await expect(onOpen).not.toHaveBeenCalled();
});

WithChatInput.test("Sending the message clears the text and the files", async ({ canvas, userEvent }) => {
  await userEvent.upload(canvas.getByLabelText("File upload"), createFile("report.pdf", "application/pdf"));
  await expect(await canvas.findByText("Upload complete", undefined, { timeout: 5000 })).toBeInTheDocument();
  const message = canvas.getByRole("textbox", { name: "Message" });
  await waitFor(() => expect(message).toBeEnabled());
  await userEvent.type(message, "Here is the report");
  await userEvent.click(canvas.getByRole("button", { name: "Send message" }));

  await expect(message).toHaveValue("");
  await waitFor(() => expect(canvas.queryByRole("listitem", FILE_ITEM)).not.toBeInTheDocument());
});

const formSchema = z.object({
  files: z
    .array(z.custom<File>())
    .min(1, "Please select at least one file")
    .max(2, "Please select up to 2 files")
    .refine((files) => files.every((file) => file.size <= 5 * 1024 * 1024), {
      message: "File size must be less than 5MB",
      path: ["files"]
    })
});

type FormValues = z.infer<typeof formSchema>;

export const WithForm = meta.story({
  render() {
    const form = useForm<FormValues>({
      defaultValues: { files: [] },
      resolver: zodResolver(formSchema)
    });

    const onSubmit = React.useCallback((data: FormValues) => {
      toast("Submitted values:", { description: data.files.map((file) => file.name).join(", ") });
    }, []);

    return (
      <form className="w-full max-w-md" onSubmit={form.handleSubmit(onSubmit)}>
        <Controller
          control={form.control}
          name="files"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldTitle id="attachments-title">Attachments</FieldTitle>
              <FileUpload
                accept="image/*"
                invalid={fieldState.invalid}
                label="Attachments"
                maxFiles={2}
                maxSize={5 * 1024 * 1024}
                multiple
                onFileReject={(_, message) => {
                  form.setError("files", { message });
                }}
                onValueChange={field.onChange}
                value={field.value}
              >
                <FileUploadDropzone
                  aria-labelledby="attachments-title"
                  className="flex-row flex-wrap border-dotted text-center"
                >
                  <CloudUploadIcon className="size-4" />
                  Drag and drop or
                  <FileUploadTrigger asChild>
                    <Button className="p-0" size="sm" variant="link">
                      choose files
                    </Button>
                  </FileUploadTrigger>
                  to upload
                </FileUploadDropzone>
                <FileUploadList>
                  {field.value.map((file) => (
                    <FileUploadItem key={`${file.name}-${file.lastModified}`} value={file}>
                      <FileUploadItemPreview />
                      <FileUploadItemMetadata />
                      <FileUploadItemDelete asChild>
                        <Button aria-label={`Remove ${file.name}`} size="icon-sm" variant="ghost">
                          <XIcon />
                        </Button>
                      </FileUploadItemDelete>
                    </FileUploadItem>
                  ))}
                </FileUploadList>
              </FileUpload>
              <FieldDescription>Upload up to 2 images up to 5MB each.</FieldDescription>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button className="mt-4" type="submit">
          Submit
        </Button>
      </form>
    );
  }
});

WithForm.test("Submitting without files shows the validation error", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
  await expect(await canvas.findByText("Please select at least one file")).toBeVisible();
  await expect(canvas.getByRole("region", { name: "Attachments" })).toHaveAttribute("aria-invalid", "true");
});

WithForm.test("A file of the wrong type shows the rejection reason in the form", async ({ canvas }) => {
  dropFiles(canvas.getByRole("region", { name: "Attachments" }), [createFile("report.pdf", "application/pdf")]);
  await expect(await canvas.findByText("File type not accepted")).toBeVisible();
});

WithForm.test("Submitting an image passes the files to the form", async ({ canvas, userEvent }) => {
  await userEvent.upload(
    canvas.getByLabelText("Attachments", { selector: "input" }),
    createFile("photo.png", "image/png")
  );
  await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
  await expect(await screen.findByText("Submitted values:")).toBeInTheDocument();
});

const contractFiles = [
  createFile("contract.pdf", "application/pdf", 482_000),
  createFile("appendix.zip", "application/zip", 1_250_000)
];

/** Lists the files kept by an uncontrolled `FileUpload`. */
function StoredFileList({ disabled, size }: { disabled?: boolean; size?: "default" | "sm" }) {
  const files = useFileUpload((state) => Array.from(state.files.values(), ({ file }) => file));

  return (
    <FileUploadList>
      {files.map((file) => (
        <FileUploadItem key={`${file.name}-${file.lastModified}`} value={file}>
          <FileUploadItemPreview />
          <FileUploadItemMetadata size={size} />
          <FileUploadItemDelete asChild>
            <Button aria-label={`Remove ${file.name}`} disabled={disabled} size="icon-sm" variant="ghost">
              <XIcon />
            </Button>
          </FileUploadItemDelete>
        </FileUploadItem>
      ))}
    </FileUploadList>
  );
}

export const Uncontrolled = meta.story({
  args: { defaultValue: contractFiles, multiple: true },
  render(args) {
    return (
      <FileUpload {...args} className="w-full max-w-md">
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <StoredFileList />
        <FileUploadClear asChild>
          <Button className="w-fit" size="sm" variant="outline">
            Remove all
          </Button>
        </FileUploadClear>
      </FileUpload>
    );
  }
});

Uncontrolled.test("Starts with the files from defaultValue", async ({ args, canvas }) => {
  await expect(canvas.getAllByRole("listitem", FILE_ITEM)).toHaveLength(contractFiles.length);
  await expect(args.onValueChange).not.toHaveBeenCalled();
});

Uncontrolled.test("Adding a file keeps the earlier ones", async ({ args, canvas, userEvent }) => {
  const file = createFile("notes.txt", "text/plain");
  await userEvent.upload(canvas.getByLabelText("File upload"), file);
  await expect(canvas.getAllByRole("listitem", FILE_ITEM)).toHaveLength(contractFiles.length + 1);
  await expect(args.onValueChange).toHaveBeenLastCalledWith([...contractFiles, file]);
});

Uncontrolled.test("Clear removes every file and then hides itself", async ({ args, canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Remove all" }));
  await expect(canvas.queryByRole("listitem", FILE_ITEM)).not.toBeInTheDocument();
  await expect(canvas.queryByRole("button", { name: "Remove all" })).not.toBeInTheDocument();
  await expect(args.onValueChange).toHaveBeenLastCalledWith([]);
});

export const UploadError = meta.story({
  args: { multiple: true },
  render(args) {
    const onUpload: NonNullable<FileUploadProps["onUpload"]> = React.useCallback((files, { onError }) => {
      for (const file of files) {
        onError(file, new Error("Connection lost. Remove the file and try again."));
      }
    }, []);

    return (
      <FileUpload {...args} className="w-full max-w-md" onUpload={onUpload}>
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Uploading fails in this example</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <StoredFileList />
      </FileUpload>
    );
  }
});

UploadError.test("A failed upload shows its message in the file's item", async ({ canvas, userEvent }) => {
  await userEvent.upload(canvas.getByLabelText("File upload"), createFile("report.pdf", "application/pdf"));
  await expect(await canvas.findByText("Connection lost. Remove the file and try again.")).toBeInTheDocument();
  await expect(canvas.getByRole("listitem", FILE_ITEM)).toHaveAccessibleDescription(/Error: Connection lost/);
});

export const Disabled = meta.story({
  args: { defaultValue: contractFiles, disabled: true, multiple: true },
  render(args) {
    return (
      <FileUpload {...args} className="w-full max-w-md">
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <StoredFileList disabled={args.disabled} />
      </FileUpload>
    );
  }
});

Disabled.test("The input, trigger and drop zone are disabled", async ({ canvas }) => {
  await expect(canvas.getByLabelText("File upload")).toBeDisabled();
  await expect(canvas.getByRole("button", { name: "Browse files" })).toBeDisabled();
  await expect(canvas.getByRole("region", DROPZONE)).toHaveAttribute("aria-disabled", "true");
  await expect(canvas.getByRole("region", DROPZONE)).not.toHaveAttribute("tabindex");
});

export const Invalid = meta.story({
  args: { invalid: true, multiple: true },
  render(args) {
    return (
      <FileUpload {...args} className="w-full max-w-md">
        <FileUploadDropzone aria-label="Drop files here">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center justify-center rounded-full border p-2.5">
              <UploadIcon className="text-muted-foreground size-6" />
            </div>
            <p className="text-sm font-medium">Drag & drop files here</p>
            <p className="text-muted-foreground text-xs">Or click to browse</p>
          </div>
          <FileUploadTrigger asChild>
            <Button className="mt-2 w-fit" size="sm" variant="outline">
              Browse files
            </Button>
          </FileUploadTrigger>
        </FileUploadDropzone>
        <StoredFileList />
      </FileUpload>
    );
  }
});

Invalid.test("The drop zone is exposed as invalid", async ({ canvas }) => {
  await expect(canvas.getByRole("region", DROPZONE)).toHaveAttribute("aria-invalid", "true");
});

export const LogoUpload = meta.story({
  args: { accept: "image/*", "aria-label": "Company logo" },
  render({ onValueChange, ...args }) {
    const [files, setFiles] = React.useState<Array<File>>([]);
    const [logo] = files;

    return (
      <FileUpload
        {...args}
        className="w-fit items-center"
        // Keeps only the newest file, so a new logo replaces the old one.
        onValueChange={(files) => {
          setFiles(files.slice(-1));
          onValueChange?.(files);
        }}
        value={files}
      >
        {logo ? (
          <FileUploadList>
            <FileUploadItem className="border-0 p-0" value={logo}>
              <FileUploadItemPreview className="size-24" />
              <FileUploadItemMetadata className="sr-only" />
            </FileUploadItem>
          </FileUploadList>
        ) : (
          <FileUploadDropzone aria-label="Drop a logo here" className="size-24 p-0">
            <ImageIcon className="text-muted-foreground size-6" />
          </FileUploadDropzone>
        )}
        <FileUploadTrigger asChild>
          <Button size="sm" variant="outline">
            {logo ? "Replace logo" : "Upload logo"}
          </Button>
        </FileUploadTrigger>
      </FileUpload>
    );
  }
});

LogoUpload.test("The parent decides which files stay", async ({ canvas, userEvent }) => {
  const input = canvas.getByLabelText("Company logo");
  await userEvent.upload(input, createFile("old-logo.png", "image/png"));
  await userEvent.upload(input, createFile("new-logo.png", "image/png"));
  await expect(canvas.getAllByRole("listitem", FILE_ITEM)).toHaveLength(1);
  await expect(canvas.getByRole("img", { name: "new-logo.png" })).toBeInTheDocument();
});

LogoUpload.test("aria-label names the file input, not the root", async ({ canvas, canvasElement }) => {
  await expect(canvas.getByLabelText("Company logo")).toHaveAttribute("type", "file");
  await expect(canvasElement.querySelector('[data-slot="file-upload"]')).not.toHaveAttribute("aria-label");
});

export const CompactMetadata = meta.story({
  args: { defaultValue: contractFiles, multiple: true },
  render(args) {
    return (
      <FileUpload {...args} className="w-full max-w-md">
        <StoredFileList size="sm" />
      </FileUpload>
    );
  }
});

export const CustomPreview = meta.story({
  args: { defaultValue: contractFiles, multiple: true },
  render(args) {
    return (
      <FileUpload {...args} className="w-full max-w-md">
        <FileUploadList>
          {args.defaultValue?.map((file) => (
            <FileUploadItem key={`${file.name}-${file.lastModified}`} value={file}>
              <FileUploadItemPreview
                render={(file, fallback) =>
                  file.type === "application/pdf" ? <span className="text-xs font-medium">PDF</span> : fallback()
                }
              />
              <FileUploadItemMetadata />
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
    );
  }
});

CustomPreview.test("Files without a custom preview fall back to the icon", async ({ canvas }) => {
  const [pdf, zip] = canvas.getAllByRole("listitem", FILE_ITEM);
  await expect(pdf).toHaveTextContent("PDF");
  await expect(pdf?.querySelector("svg")).toBeNull();
  await expect(zip?.querySelector("svg")).toBeInTheDocument();
});
