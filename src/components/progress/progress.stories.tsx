import { FileIcon } from "lucide-react";
import * as React from "react";
import { expect, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Field,
  FieldLabel,
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  Slider
} from "~/components";

import { Progress } from "./index";

const meta = preview.meta({
  argTypes: {
    asChild: { control: false },
    getValueLabel: { control: false },
    max: { control: "number" },
    value: { control: { max: 100, min: 0, type: "range" } }
  },
  component: Progress,
  tags: ["new", "!autodocs"],
  title: "Components/Progress"
});

export const Playground = meta.story({
  args: {
    "aria-label": "Loading project",
    className: "w-[60%]",
    value: 66
  },
  render: function Render({ value, ...args }) {
    const [progress, setProgress] = React.useState<typeof value>(13);

    React.useEffect(() => {
      const timer = setTimeout(() => setProgress(value), 500);
      return () => clearTimeout(timer);
    }, [value]);

    return <Progress {...args} value={progress} />;
  }
});

Playground.test("Announces the new value when it changes", async ({ args, canvas }) => {
  const progress = canvas.getByRole("progressbar", { name: "Loading project" });
  await waitFor(() => expect(progress).toHaveAttribute("aria-valuenow", String(args.value)));
  await expect(progress).toHaveAttribute("aria-valuetext", `${args.value}%`);
  await expect(progress).toHaveAttribute("aria-valuemin", "0");
  await expect(progress).toHaveAttribute("aria-valuemax", "100");
});

export const WithLabel = meta.story({
  render: () => (
    <Field className="w-full max-w-sm">
      <FieldLabel className="w-full" id="progress-upload-label">
        <span>Upload progress</span>
        <span className="ml-auto">66%</span>
      </FieldLabel>
      <Progress aria-labelledby="progress-upload-label" value={66} />
    </Field>
  )
});

WithLabel.test("The visible label names the bar", async ({ canvas }) => {
  await expect(canvas.getByRole("progressbar", { name: /upload progress/i })).toHaveAttribute("aria-valuenow", "66");
});

export const Values = meta.story({
  render: () => (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {[0, 25, 50, 75, 100].map((value) => (
        <Progress aria-label={`Example at ${value}%`} key={value} value={value} />
      ))}
    </div>
  )
});

Values.test("Fills the bar in proportion to the value", async ({ canvas }) => {
  for (const value of [0, 25, 50, 75, 100]) {
    const progress = canvas.getByRole("progressbar", { name: `Example at ${value}%` });
    await expect(getFilledShare(progress)).toBeCloseTo(value / 100, 1);
  }
});

Values.test("The state is complete only at the maximum", async ({ canvas }) => {
  await expect(canvas.getByRole("progressbar", { name: "Example at 75%" })).toHaveAttribute("data-state", "loading");
  await expect(canvas.getByRole("progressbar", { name: "Example at 100%" })).toHaveAttribute("data-state", "complete");
});

export const Controlled = meta.story({
  render: function Render() {
    const [value, setValue] = React.useState([50]);

    return (
      <div className="flex w-full max-w-sm flex-col gap-4">
        <Progress aria-label="Current value" value={value[0]} />
        <Slider max={100} min={0} onValueChange={setValue} step={1} thumbLabels={["Set progress"]} value={value} />
      </div>
    );
  }
});

Controlled.test("The bar follows the slider", async ({ canvas, userEvent }) => {
  const progress = canvas.getByRole("progressbar", { name: "Current value" });
  canvas.getByRole("slider", { name: "Set progress" }).focus();

  await userEvent.keyboard("{ArrowRight}");
  await expect(progress).toHaveAttribute("aria-valuenow", "51");

  await userEvent.keyboard("{End}");
  await expect(progress).toHaveAttribute("aria-valuenow", "100");
  await waitFor(() => expect(getFilledShare(progress)).toBeCloseTo(1, 1));
});

export const ValueText = meta.story({
  render: () => (
    <Field className="w-full max-w-sm">
      <FieldLabel className="w-full" id="progress-files-label">
        <span>Importing files</span>
        <span className="ml-auto">3 of 5</span>
      </FieldLabel>
      <Progress aria-labelledby="progress-files-label" getValueLabel={() => "3 of 5 files"} value={60} />
    </Field>
  )
});

ValueText.test("Announces the custom text instead of the percentage", async ({ canvas }) => {
  await expect(canvas.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "3 of 5 files");
});

export const Indeterminate = meta.story({
  args: {
    "aria-label": "Preparing export",
    className: "max-w-sm"
  },
  render(args) {
    return <Progress {...args} />;
  }
});

Indeterminate.test("Has no value and shows an empty bar", async ({ canvas }) => {
  const progress = canvas.getByRole("progressbar", { name: "Preparing export" });
  await expect(progress).toHaveAttribute("data-state", "indeterminate");
  await expect(progress).not.toHaveAttribute("aria-valuenow");
  await expect(progress).not.toHaveAttribute("aria-valuetext");
  await expect(getFilledShare(progress)).toBeCloseTo(0, 1);
});

const files = [
  { id: "1", name: "document.pdf", progress: 45, timeRemaining: "2m 30s" },
  { id: "2", name: "presentation.pptx", progress: 78, timeRemaining: "45s" },
  { id: "3", name: "spreadsheet.xlsx", progress: 12, timeRemaining: "5m 12s" },
  { id: "4", name: "image.jpg", progress: 100, timeRemaining: "Complete" }
];

export const FileUploadList = meta.story({
  render: () => (
    <ItemGroup className="max-w-lg">
      {files.map((file) => (
        <Item className="px-0" key={file.id} role="listitem" size="sm">
          <ItemMedia variant="icon">
            <FileIcon />
          </ItemMedia>
          <ItemContent className="inline-block truncate">
            <ItemTitle className="inline">{file.name}</ItemTitle>
          </ItemContent>
          <ItemContent>
            <Progress aria-label={`Upload of ${file.name}`} className="w-32" value={file.progress} />
          </ItemContent>
          <ItemActions className="w-16 justify-end">
            <span className="text-mute">{file.timeRemaining}</span>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  )
});

FileUploadList.test("Every bar is named after its file", async ({ canvas }) => {
  for (const file of files) {
    await expect(canvas.getByRole("progressbar", { name: `Upload of ${file.name}` })).toHaveAttribute(
      "aria-valuenow",
      String(file.progress)
    );
  }
});

export const RightToLeft = meta.story({
  render: () => (
    <Field className="w-full max-w-sm" dir="rtl">
      <FieldLabel className="w-full" id="progress-upload-label-rtl">
        <span>تقدم الرفع</span>
        <span className="ms-auto">٦٦%</span>
      </FieldLabel>
      <Progress aria-labelledby="progress-upload-label-rtl" className="rtl:rotate-180" value={66} />
    </Field>
  )
});

RightToLeft.test("The bar fills from the right", async ({ canvas }) => {
  const progress = canvas.getByRole("progressbar", { name: /تقدم الرفع/ });
  await expect(getIndicator(progress).getBoundingClientRect().right).toBeGreaterThan(
    progress.getBoundingClientRect().right
  );
  await expect(getFilledShare(progress)).toBeCloseTo(0.66, 1);
});

function getIndicator(progress: HTMLElement) {
  return progress.querySelector('[data-slot="progress-indicator"]') as HTMLElement;
}

/** The part of the track covered by the indicator, from 0 to 1. */
function getFilledShare(progress: HTMLElement) {
  const track = progress.getBoundingClientRect();
  const indicator = getIndicator(progress).getBoundingClientRect();
  const covered = Math.min(track.right, indicator.right) - Math.max(track.left, indicator.left);
  return covered / track.width;
}
