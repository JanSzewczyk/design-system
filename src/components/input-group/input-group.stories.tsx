import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  CornerDownLeftIcon,
  CreditCardIcon,
  EyeOffIcon,
  FileCodeIcon,
  InfoIcon,
  LoaderIcon,
  MailIcon,
  MoreHorizontalIcon,
  RefreshCwIcon,
  SearchIcon,
  StarIcon,
  UserIcon
} from "lucide-react";
import * as React from "react";

import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "~/components/dropdown-menu";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "~/components/field";
import { Kbd } from "~/components/kbd";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/popover";
import { Spinner } from "~/components/spinner";
import { Textarea as TextareaField } from "~/components/textarea";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea } from ".";

const meta = preview.meta({
  argTypes: {
    invalid: { control: "boolean" }
  },
  component: InputGroup,
  decorators: [(Story) => <div className="w-full max-w-sm">{Story()}</div>],
  subcomponents: { InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea },
  tags: ["new", "!autodocs"],
  title: "Components/Input Group"
});

export const Playground = meta.story({
  args: { invalid: false },
  render(args) {
    return (
      <InputGroup {...args}>
        <InputGroupInput aria-label="Search" placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
      </InputGroup>
    );
  }
});

Playground.test("Clicking an addon focuses the input", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByText("12 results"));
  await expect(canvas.getByRole("textbox", { name: "Search" })).toHaveFocus();
});

export const InlineStart = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="inline-start-input">Input</FieldLabel>
      <InputGroup>
        <InputGroupInput id="inline-start-input" placeholder="Search..." />
        <InputGroupAddon align="inline-start">
          <SearchIcon className="text-muted-foreground" />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Icon positioned at the start.</FieldDescription>
    </Field>
  )
});

InlineStart.test("The addon is shown before the input it follows in the DOM", async ({ canvas, canvasElement }) => {
  const input = canvas.getByRole("textbox", { name: "Input" });
  const addon = canvasElement.querySelector("[data-align=inline-start]") as HTMLElement;
  await expect(addon.getBoundingClientRect().right).toBeLessThanOrEqual(input.getBoundingClientRect().left);
});

export const InlineEnd = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="inline-end-input">Input</FieldLabel>
      <InputGroup>
        <InputGroupInput id="inline-end-input" placeholder="Enter password" type="password" />
        <InputGroupAddon align="inline-end">
          <EyeOffIcon />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Icon positioned at the end.</FieldDescription>
    </Field>
  )
});

export const BlockStart = meta.story({
  render: () => (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="block-start-input">Input</FieldLabel>
        <InputGroup className="h-auto">
          <InputGroupInput id="block-start-input" placeholder="Enter your name" />
          <InputGroupAddon align="block-start">
            <InputGroupText>Full Name</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>Header positioned above the input.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="block-start-textarea">Textarea</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
            className="font-mono text-sm"
            id="block-start-textarea"
            placeholder="console.log('Hello, world!');"
          />
          <InputGroupAddon align="block-start">
            <FileCodeIcon className="text-muted-foreground" />
            <InputGroupText className="font-mono">script.js</InputGroupText>
            <InputGroupButton className="ml-auto" size="icon-xs">
              <CopyIcon />
              <span className="sr-only">Copy</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>Header positioned above the textarea.</FieldDescription>
      </Field>
    </FieldGroup>
  )
});

BlockStart.test("The addon is shown above the textarea it follows in the DOM", async ({ canvas }) => {
  const textarea = canvas.getByRole("textbox", { name: "Textarea" });
  const header = canvas.getByText("script.js");
  await expect(header.getBoundingClientRect().bottom).toBeLessThanOrEqual(textarea.getBoundingClientRect().top);
});

export const BlockEnd = meta.story({
  render: () => (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="block-end-input">Input</FieldLabel>
        <InputGroup className="h-auto">
          <InputGroupInput id="block-end-input" placeholder="Enter amount" />
          <InputGroupAddon align="block-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>Footer positioned below the input.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="block-end-textarea">Textarea</FieldLabel>
        <InputGroup>
          <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
          <InputGroupAddon align="block-end">
            <InputGroupText>0/280</InputGroupText>
            <InputGroupButton className="ml-auto" size="sm" variant="default">
              Post
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>Footer positioned below the textarea.</FieldDescription>
      </Field>
    </FieldGroup>
  )
});

export const Icon = meta.story({
  render: () => (
    <div className="grid gap-6">
      <InputGroup>
        <InputGroupInput aria-label="Search" placeholder="Search..." />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Email" placeholder="Enter your email" type="email" />
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Card number" placeholder="Card number" />
        <InputGroupAddon>
          <CreditCardIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <CheckIcon />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Backup card number" placeholder="Card number" />
        <InputGroupAddon align="inline-end">
          <StarIcon />
          <InfoIcon />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
});

export const Text = meta.story({
  render: () => (
    <div className="grid gap-6">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Amount in USD" placeholder="0.00" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Domain" className="pl-0.5!" placeholder="example.com" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Username" placeholder="Enter your username" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@company.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Message" placeholder="Enter your message" />
        <InputGroupAddon align="block-end">
          <InputGroupText className="text-muted-foreground text-xs">120 characters left</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
});

export const Button = meta.story({
  render() {
    const [isCopied, setIsCopied] = React.useState(false);
    const [isFavorite, setIsFavorite] = React.useState(false);

    function handleCopy() {
      void navigator.clipboard.writeText("https://x.com/shadcn").then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      });
    }

    return (
      <div className="grid gap-6">
        <InputGroup>
          <InputGroupInput aria-label="Profile link" placeholder="https://x.com/shadcn" readOnly />
          <InputGroupAddon align="inline-end">
            <InputGroupButton aria-label="Copy" onClick={handleCopy} size="icon-xs" title="Copy">
              {isCopied ? <CheckIcon /> : <CopyIcon />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <Popover>
            <InputGroupAddon>
              <PopoverTrigger asChild>
                <InputGroupButton aria-label="Connection info" size="icon-xs" variant="secondary">
                  <InfoIcon />
                </InputGroupButton>
              </PopoverTrigger>
            </InputGroupAddon>
            <PopoverContent align="start" className="flex flex-col gap-1 text-sm">
              <p className="font-medium">Your connection is not secure.</p>
              <p>You should not enter any sensitive information on this site.</p>
            </PopoverContent>
          </Popover>
          <InputGroupAddon className="text-muted-foreground pl-1.5">https://</InputGroupAddon>
          <InputGroupInput aria-label="Site address" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              aria-label="Favorite"
              aria-pressed={isFavorite}
              onClick={() => setIsFavorite(!isFavorite)}
              size="icon-xs"
            >
              <StarIcon
                className="data-[favorite=true]:fill-primary data-[favorite=true]:stroke-primary"
                data-favorite={isFavorite}
              />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput aria-label="Search" placeholder="Type to search..." />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="secondary">Search</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    );
  }
});

Button.test("Clicking a button in an addon keeps focus on the button", async ({ canvas, userEvent }) => {
  const button = canvas.getByRole("button", { name: "Search" });
  await userEvent.click(button);
  await expect(button).toHaveFocus();
  await expect(canvas.getByRole("textbox", { name: "Search" })).not.toHaveFocus();
});

Button.test("Clicking the favorite button toggles its pressed state", async ({ canvas, userEvent }) => {
  const favorite = canvas.getByRole("button", { name: "Favorite" });
  await expect(favorite).toHaveAttribute("aria-pressed", "false");
  await userEvent.click(favorite);
  await expect(favorite).toHaveAttribute("aria-pressed", "true");
});

Button.test("Clicking the info button opens the popover", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Connection info" }));
  const message = await screen.findByText("Your connection is not secure.");
  await waitFor(() => expect(message).toBeVisible());
});

export const ButtonSizes = meta.story({
  render: () => (
    <div className="grid gap-6">
      <InputGroup>
        <InputGroupInput aria-label="Coupon code" placeholder="xs" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="xs" variant="secondary">
            Apply
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Invite link" placeholder="icon-xs" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton aria-label="Copy invite link" size="icon-xs" variant="secondary">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Reply" placeholder="icon-sm and sm" />
        <InputGroupAddon align="block-end">
          <InputGroupButton aria-label="Refresh suggestion" size="icon-sm" variant="secondary">
            <RefreshCwIcon />
          </InputGroupButton>
          <InputGroupButton className="ml-auto" size="sm" variant="secondary">
            Reply
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
});

export const WithKbd = meta.story({
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Search" placeholder="Search..." />
      <InputGroupAddon>
        <SearchIcon className="text-muted-foreground" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  )
});

export const Dropdown = meta.story({
  render: () => (
    <div className="grid gap-4">
      <InputGroup>
        <InputGroupInput aria-label="File name" placeholder="Enter file name" />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton aria-label="More" size="icon-xs" variant="ghost">
                <MoreHorizontalIcon />
              </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Copy path</DropdownMenuItem>
                <DropdownMenuItem>Open location</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Search query" placeholder="Enter search query" />
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton className="pr-1.5! text-xs" variant="ghost">
                Search In... <ChevronDownIcon className="size-3" />
              </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Blog Posts</DropdownMenuItem>
                <DropdownMenuItem>Changelog</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
});

Dropdown.test("Clicking the more button opens the menu", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "More" }));
  const item = await screen.findByRole("menuitem", { name: "Settings" });
  await waitFor(() => expect(item).toBeVisible());
});

export const WithSpinner = meta.story({
  render: () => (
    <div className="grid gap-4">
      <InputGroup>
        <InputGroupInput aria-label="Search" placeholder="Searching..." />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Order" placeholder="Processing..." />
        <InputGroupAddon>
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Title" placeholder="Saving changes..." />
        <InputGroupAddon align="inline-end">
          <InputGroupText>Saving...</InputGroupText>
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Data source" placeholder="Refreshing data..." />
        <InputGroupAddon>
          <LoaderIcon className="animate-spin" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText className="text-muted-foreground">Please wait...</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
});

export const Textarea = meta.story({
  render: () => (
    <InputGroup>
      <InputGroupTextarea aria-label="Code" className="min-h-50" placeholder="console.log('Hello, world!');" />
      <InputGroupAddon align="block-end" className="border-t">
        <InputGroupText>Line 1, Column 1</InputGroupText>
        <InputGroupButton className="ml-auto" size="sm" variant="default">
          Run <CornerDownLeftIcon />
        </InputGroupButton>
      </InputGroupAddon>
      <InputGroupAddon align="block-start" className="border-b">
        <InputGroupText className="font-mono font-medium">
          <FileCodeIcon />
          script.js
        </InputGroupText>
        <InputGroupButton aria-label="Refresh" className="ml-auto" size="icon-xs">
          <RefreshCwIcon />
        </InputGroupButton>
        <InputGroupButton aria-label="Copy" size="icon-xs" variant="ghost">
          <CopyIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
});

export const CustomControl = meta.story({
  render: () => (
    <InputGroup>
      <TextareaField
        aria-label="Feedback"
        className="resize-none rounded-none border-0 bg-transparent focus-visible:ring-0 dark:bg-transparent"
        data-slot="input-group-control"
        placeholder="Autoresize textarea..."
      />
      <InputGroupAddon align="block-end">
        <InputGroupButton className="ml-auto" size="sm" variant="default">
          Submit
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
});

CustomControl.test("Focusing the control shows the focus ring on the group", async ({ canvas, userEvent }) => {
  const group = canvas.getByRole("group");
  const shadow = getComputedStyle(group).boxShadow;
  await userEvent.tab();
  await expect(canvas.getByRole("textbox", { name: "Feedback" })).toHaveFocus();
  await waitFor(() => expect(getComputedStyle(group).boxShadow).not.toBe(shadow));
});

export const RightToLeft = meta.story({
  render: () => (
    <div className="grid gap-6" dir="rtl">
      <InputGroup>
        <InputGroupInput aria-label="بحث" placeholder="بحث..." />
        <InputGroupAddon className="pr-2 pl-0">
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end" className="pr-0 pl-2">
          ١٢ نتيجة
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="جاري البحث" placeholder="جاري البحث..." />
        <InputGroupAddon align="inline-end" className="pr-0 pl-2">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="جاري حفظ التغييرات" placeholder="جاري حفظ التغييرات..." />
        <InputGroupAddon align="inline-end" className="pr-0 pl-2">
          <InputGroupText>جاري الحفظ...</InputGroupText>
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
      <Field>
        <FieldLabel htmlFor="rtl-textarea">منطقة النص</FieldLabel>
        <InputGroup>
          <InputGroupTextarea id="rtl-textarea" placeholder="اكتب تعليقًا..." />
          <InputGroupAddon align="block-end">
            <InputGroupText>٠/٢٨٠</InputGroupText>
            <InputGroupButton className="ms-auto" size="sm" variant="default">
              نشر
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>تذييل موضع أسفل منطقة النص.</FieldDescription>
      </Field>
    </div>
  )
});

export const Disabled = meta.story({
  render: () => (
    <InputGroup data-disabled="true">
      <InputGroupInput aria-label="Username" disabled placeholder="Username" />
      <InputGroupAddon>
        <UserIcon />
      </InputGroupAddon>
    </InputGroup>
  )
});

Disabled.test("The input is disabled and the group is dimmed", async ({ canvas }) => {
  await expect(canvas.getByRole("textbox", { name: "Username" })).toBeDisabled();
  await expect(canvas.getByRole("group")).toHaveStyle({ opacity: "0.5" });
});

export const Invalid = meta.story({
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="invalid-email">Email</FieldLabel>
      <InputGroup invalid>
        <InputGroupInput
          aria-describedby="invalid-email-error"
          defaultValue="anna.nowak@"
          id="invalid-email"
          invalid
          type="email"
        />
        <InputGroupAddon>
          <MailIcon />
        </InputGroupAddon>
      </InputGroup>
      <FieldError id="invalid-email-error">Enter a complete email address.</FieldError>
    </Field>
  )
});

Invalid.test("The input is announced as invalid with its error message", async ({ canvas }) => {
  const input = canvas.getByRole("textbox", { name: "Email" });
  await expect(input).toBeInvalid();
  await expect(input).toHaveAccessibleDescription("Enter a complete email address.");
});
