import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  FileCodeIcon,
  FileSearchIcon,
  FileTextIcon,
  FileWarningIcon,
  RefreshCwIcon,
  XIcon
} from "lucide-react";

import { expect, screen, waitFor } from "storybook/test";

import preview from "~/.storybook/preview";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Spinner
} from "~/components";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger
} from ".";

function placeholderImage(label: string, hue: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="240" height="240" fill="hsl(${hue} 45% 55%)"/><circle cx="170" cy="70" r="26" fill="hsl(${hue} 60% 85%)"/><path d="M0 240V170l70-60 60 50 40-30 70 60v50z" fill="hsl(${hue} 40% 35%)"/><title>${label}</title></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const images = [
  { alt: "Workspace", meta: "PNG · 820 KB", name: "workspace.png", src: placeholderImage("Workspace", 210) },
  { alt: "Desk", meta: "JPG · 1.1 MB", name: "desk-reference.jpg", src: placeholderImage("Desk", 30) },
  { alt: "Office", meta: "JPG · 940 KB", name: "office-reference.jpg", src: placeholderImage("Office", 150) }
];

const meta = preview.meta({
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    size: { control: "inline-radio", options: ["default", "sm", "xs"] },
    state: { control: "select", options: ["idle", "uploading", "processing", "error", "done"] }
  },
  component: Attachment,
  decorators: [(Story) => <div className="mx-auto w-full max-w-sm py-6">{Story()}</div>],
  subcomponents: {
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentGroup,
    AttachmentMedia,
    AttachmentTitle,
    AttachmentTrigger
  },
  tags: ["new", "!autodocs"],
  title: "Components/Attachment"
});

export const Playground = meta.story({
  args: { orientation: "horizontal", size: "default", state: "done" },
  render(args) {
    return (
      <Attachment {...args}>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>sales-dashboard.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove sales-dashboard.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    );
  }
});

export const ImagePreviews = meta.story({
  render: () => (
    <AttachmentGroup>
      {images.map((image) => (
        <Attachment key={image.name} orientation="vertical">
          <AttachmentMedia variant="image">
            <img alt={image.alt} src={image.src} />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{image.name}</AttachmentTitle>
            <AttachmentDescription>{image.meta}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${image.name}`} size="icon-xs" variant="secondary">
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </AttachmentGroup>
  )
});

export const UploadStates = meta.story({
  render: () => (
    <div className="flex flex-col gap-2">
      <Attachment className="w-full" state="idle">
        <AttachmentMedia>
          <ClockIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>selected-file.pdf</AttachmentTitle>
          <AttachmentDescription>Ready to upload</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove selected-file.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment className="w-full" state="uploading">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>design-system.zip</AttachmentTitle>
          <AttachmentDescription>Uploading · 64%</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Cancel upload of design-system.zip">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment className="w-full" state="processing">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>market-research.pdf</AttachmentTitle>
          <AttachmentDescription>Processing document</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove market-research.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment className="w-full" state="error">
        <AttachmentMedia>
          <FileWarningIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>financial-model.xlsx</AttachmentTitle>
          <AttachmentDescription>Upload failed. Try again.</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Retry upload of financial-model.xlsx">
            <RefreshCwIcon />
          </AttachmentAction>
          <AttachmentAction aria-label="Remove financial-model.xlsx">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment className="w-full" state="done">
        <AttachmentMedia>
          <CheckIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>uploaded-report.pdf</AttachmentTitle>
          <AttachmentDescription>Uploaded · 1.8 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove uploaded-report.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </div>
  )
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col gap-3">
      <Attachment size="default">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Default attachment</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="sm">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Small attachment</AttachmentTitle>
          <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="xs">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Extra small attachment</AttachmentTitle>
        </AttachmentContent>
      </Attachment>
    </div>
  )
});

export const ScrollableGroup = meta.story({
  render: () => (
    <AttachmentGroup>
      <Attachment>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>briefing-notes.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 1.4 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove briefing-notes.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment>
        <AttachmentMedia variant="image">
          <img alt="Workspace" src={images[0].src} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>workspace.png</AttachmentTitle>
          <AttachmentDescription>PNG · 820 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove workspace.png">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>customers.csv</AttachmentTitle>
          <AttachmentDescription>CSV · 18 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove customers.csv">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment>
        <AttachmentMedia>
          <FileCodeIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>renderer.tsx</AttachmentTitle>
          <AttachmentDescription>TSX · 12 KB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove renderer.tsx">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </AttachmentGroup>
  )
});

export const DialogTriggerCard = meta.story({
  render: () => (
    <Dialog>
      <Attachment>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>research-summary.pdf</AttachmentTitle>
          <AttachmentDescription>Open preview dialog</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Copy link to research-summary.pdf">
            <CopyIcon />
          </AttachmentAction>
          <AttachmentAction aria-label="Remove research-summary.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
        <DialogTrigger asChild>
          <AttachmentTrigger aria-label="Preview research-summary.pdf" />
        </DialogTrigger>
      </Attachment>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>research-summary.pdf</DialogTitle>
          <DialogDescription>Preview of the attached document.</DialogDescription>
        </DialogHeader>
        <div className="text-muted-foreground flex items-center gap-2 text-sm">
          <FileSearchIcon className="size-4" />
          Revenue grew 12% quarter over quarter.
        </div>
      </DialogContent>
    </Dialog>
  )
});

Playground.test("Exposes state, size and orientation as data attributes", async ({ canvas }) => {
  const attachment = canvas.getByText("sales-dashboard.pdf").closest("[data-slot=attachment]");
  await expect(attachment).toHaveAttribute("data-state", "done");
  await expect(attachment).toHaveAttribute("data-size", "default");
  await expect(attachment).toHaveAttribute("data-orientation", "horizontal");
});

UploadStates.test("Each attachment reflects its upload state", async ({ canvas }) => {
  const stateOf = (name: string) => canvas.getByText(name).closest("[data-slot=attachment]");
  await expect(stateOf("selected-file.pdf")).toHaveAttribute("data-state", "idle");
  await expect(stateOf("design-system.zip")).toHaveAttribute("data-state", "uploading");
  await expect(stateOf("market-research.pdf")).toHaveAttribute("data-state", "processing");
  await expect(stateOf("financial-model.xlsx")).toHaveAttribute("data-state", "error");
  await expect(stateOf("uploaded-report.pdf")).toHaveAttribute("data-state", "done");
});

UploadStates.test("The error state keeps the failure reason as text", async ({ canvas }) => {
  await expect(canvas.getByText("Upload failed. Try again.")).toBeVisible();
});

ImagePreviews.test("Image attachments are vertical and the media is an image variant", async ({ canvas }) => {
  const attachment = canvas.getByText("workspace.png").closest("[data-slot=attachment]");
  await expect(attachment).toHaveAttribute("data-orientation", "vertical");
  await expect(attachment?.querySelector("[data-slot=attachment-media]")).toHaveAttribute("data-variant", "image");
  await expect(canvas.getByRole("img", { name: "Workspace" })).toBeVisible();
});

DialogTriggerCard.test("Clicking the card opens the dialog", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Preview research-summary.pdf" }));
  await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
  await waitFor(() => expect(screen.getByRole("heading", { name: "research-summary.pdf" })).toBeVisible());
});

DialogTriggerCard.test(
  "An action stays clickable on top of the trigger and does not open the dialog",
  async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy link to research-summary.pdf" }));
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  }
);

DialogTriggerCard.test(
  "The trigger is a button that can be focused with the keyboard",
  async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Preview research-summary.pdf" });
    await expect(trigger).toHaveAttribute("type", "button");
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
  }
);
