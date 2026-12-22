import { SearchIcon } from "lucide-react";

import preview from "~/.storybook/preview";
import { Button } from "~/components/button";
import { ButtonGroup } from "~/components/button-group";
import { InputGroup, InputGroupAddon, InputGroupInput } from "~/components/input-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/tooltip";
import { Kbd, KbdGroup } from "./";

const meta = preview.meta({
  component: Kbd,
  subcomponents: { KbdGroup },
  tags: ["new", "!autodocs"],
  title: "Components/Kbd"
});

export const Playground = meta.story({
  render(args) {
    return (
      <div className="flex flex-col items-center gap-4">
        <KbdGroup>
          <Kbd {...args}>⌘</Kbd>
          <Kbd {...args}>⇧</Kbd>
          <Kbd {...args}>⌥</Kbd>
          <Kbd {...args}>⌃</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd {...args}>Ctrl</Kbd>
          <span>+</span>
          <Kbd {...args}>B</Kbd>
        </KbdGroup>
      </div>
    );
  }
});

export const KeyGroup = meta.story({
  render() {
    return (
      <div className="flex flex-col items-center gap-4">
        <p className="text-muted-foreground text-sm">
          Use{" "}
          <KbdGroup>
            <Kbd>Ctrl + B</Kbd>
            <Kbd>Ctrl + K</Kbd>
          </KbdGroup>{" "}
          to open the command palette
        </p>
      </div>
    );
  }
});

export const InButton = meta.story({
  render() {
    return (
      <Button variant="outline">
        Accept{" "}
        <Kbd className="translate-x-0.5" data-icon="inline-end">
          ⏎
        </Kbd>
      </Button>
    );
  }
});

export const InTooltip = meta.story({
  render() {
    return (
      <div className="flex flex-wrap gap-4">
        <ButtonGroup>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Save</Button>
            </TooltipTrigger>
            <TooltipContent>
              Save Changes <Kbd>S</Kbd>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Print</Button>
            </TooltipTrigger>
            <TooltipContent>
              Print Document{" "}
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <Kbd>P</Kbd>
              </KbdGroup>
            </TooltipContent>
          </Tooltip>
        </ButtonGroup>
      </div>
    );
  }
});

export const InInputGroup = meta.story({
  render() {
    return (
      <div className="flex w-full max-w-xs flex-col gap-6">
        <InputGroup>
          <InputGroupInput placeholder="Search..." />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </div>
    );
  }
});

export const RightToLeft = meta.story({
  render() {
    return (
      <div className="flex flex-col items-center gap-4" dir="rtl">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>⇧</Kbd>
          <Kbd>⌥</Kbd>
          <Kbd>⌃</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>B</Kbd>
        </KbdGroup>
      </div>
    );
  }
});
