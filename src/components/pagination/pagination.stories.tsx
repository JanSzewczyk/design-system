import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import * as React from "react";

import { expect } from "storybook/test";
import preview from "~/.storybook/preview";
import { Button, Field, FieldLabel, Select, SelectContent, SelectGroup, SelectItem } from "~/components";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from ".";

const meta = preview.meta({
  component: Pagination,
  subcomponents: {
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious
  },
  tags: ["new", "!autodocs"],
  title: "Components/Pagination"
});

export const Playground = meta.story({
  args: { className: "" },
  render(args) {
    return (
      <Pagination {...args}>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  }
});

Playground.test("Renders all sub-components with correct data-slots", async ({ canvas, step }) => {
  const nav = canvas.getByRole("navigation", { name: /pagination/i });

  await step("Navigation root has data-slot", async () => {
    await expect(nav).toHaveAttribute("data-slot", "pagination");
  });

  await step("Content list has data-slot", async () => {
    const content = nav.querySelector("[data-slot='pagination-content']");
    await expect(content).not.toBeNull();
  });

  await step("All list items have data-slot", async () => {
    const items = canvas.getAllByRole("listitem");
    await expect(items).toHaveLength(6);
    for (const item of items) {
      await expect(item).toHaveAttribute("data-slot", "pagination-item");
    }
  });

  await step("Renders 5 pagination links (3 pages + prev + next)", async () => {
    const links = canvas.getAllByRole("link");
    await expect(links).toHaveLength(5);
  });
});

Playground.test("Active page has aria-current and data-active, inactive pages do not", async ({ canvas, step }) => {
  await step("Active page 2 has aria-current=page and data-active=true", async () => {
    const active = canvas.getByRole("link", { name: "2" });
    await expect(active).toHaveAttribute("aria-current", "page");
    await expect(active).toHaveAttribute("data-active", "true");
  });

  await step("Inactive pages 1 and 3 have no aria-current", async () => {
    const link1 = canvas.getByRole("link", { name: "1" });
    const link3 = canvas.getByRole("link", { name: "3" });
    await expect(link1).not.toHaveAttribute("aria-current");
    await expect(link3).not.toHaveAttribute("aria-current");
  });
});

Playground.test("Previous and Next links have correct aria-labels", async ({ canvas }) => {
  const prev = canvas.getByRole("link", { name: /go to previous page/i });
  const next = canvas.getByRole("link", { name: /go to next page/i });
  await expect(prev).toBeVisible();
  await expect(next).toBeVisible();
});

Playground.test("Ellipsis has aria-hidden and sr-only text", async ({ canvas }) => {
  const nav = canvas.getByRole("navigation");
  const ellipsis = nav.querySelector("[data-slot='pagination-ellipsis']");
  await expect(ellipsis).not.toBeNull();
  await expect(ellipsis).toHaveAttribute("aria-hidden", "true");
  const srOnly = ellipsis!.querySelector(".sr-only");
  await expect(srOnly).not.toBeNull();
  await expect(srOnly!.textContent).toBe("More pages");
});

Playground.test("Tab moves through every link in order and skips the ellipsis", async ({ canvas, userEvent }) => {
  for (const link of canvas.getAllByRole("link")) {
    await userEvent.tab();
    await expect(link).toHaveFocus();
  }
});

export const Simple = meta.story({
  render() {
    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">4</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">5</PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  }
});

Simple.test("Renders five page links with only page 2 active", async ({ canvas, step }) => {
  const links = canvas.getAllByRole("link");

  await step("Renders exactly 5 page links", async () => {
    await expect(links).toHaveLength(5);
  });

  await step("Only page 2 has aria-current=page", async () => {
    for (const link of links) {
      if (link.textContent === "2") {
        await expect(link).toHaveAttribute("aria-current", "page");
      } else {
        await expect(link).not.toHaveAttribute("aria-current");
      }
    }
  });
});

export const IconsOnly = meta.story({
  render() {
    return (
      <div className="flex items-center justify-between gap-4">
        <Field className="w-fit" orientation="horizontal">
          <FieldLabel htmlFor="select-rows-per-page">Rows per page</FieldLabel>
          <Select className="w-20" defaultValue="25" id="select-rows-per-page">
            <SelectContent align="start">
              <SelectGroup>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    );
  }
});

IconsOnly.test("Renders previous and next navigation links", async ({ canvas }) => {
  const prev = canvas.getByRole("link", { name: /go to previous page/i });
  const next = canvas.getByRole("link", { name: /go to next page/i });
  await expect(prev).toBeVisible();
  await expect(next).toBeVisible();
});

IconsOnly.test("Custom className merges with pagination", async ({ canvas }) => {
  const nav = canvas.getByRole("navigation");
  await expect(nav).toHaveClass("mx-0");
  await expect(nav).toHaveClass("w-auto");
});

export const LinkComponent = meta.story({
  render() {
    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink aria-label="Go to previous page" asChild size="default">
              <a href="/projects?page=1">
                <ChevronLeftIcon data-icon="inline-start" />
                Previous
              </a>
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink asChild>
              <a href="/projects?page=1">1</a>
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink asChild isActive>
              <a href="/projects?page=2">2</a>
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink asChild>
              <a href="/projects?page=3">3</a>
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink aria-label="Go to next page" asChild size="default">
              <a href="/projects?page=3">
                Next
                <ChevronRightIcon data-icon="inline-end" />
              </a>
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  }
});

LinkComponent.test("asChild renders the child link with its own href", async ({ canvas }) => {
  const link = canvas.getByRole("link", { name: "3" });
  await expect(link).toHaveAttribute("href", "/projects?page=3");
  await expect(link).toHaveAttribute("data-slot", "pagination-link");
  await expect(canvas.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
});

export const WithButtons = meta.story({
  render: function Render() {
    const [page, setPage] = React.useState(2);

    return (
      <Pagination>
        <PaginationContent>
          {[1, 2, 3].map((number) => (
            <PaginationItem key={number}>
              <PaginationLink asChild isActive={number === page}>
                <Button onClick={() => setPage(number)} size="icon" variant="ghost">
                  {number}
                </Button>
              </PaginationLink>
            </PaginationItem>
          ))}
        </PaginationContent>
      </Pagination>
    );
  }
});

WithButtons.test("Renders buttons instead of links when asChild is used", async ({ canvas }) => {
  await expect(canvas.getAllByRole("button")).toHaveLength(3);
  await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
});

WithButtons.test("Active button has aria-current and data-active", async ({ canvas }) => {
  const activeButton = canvas.getByRole("button", { name: "2" });
  await expect(activeButton).toHaveAttribute("aria-current", "page");
  await expect(activeButton).toHaveAttribute("data-active", "true");
  await expect(activeButton).toHaveAttribute("data-variant", "outline");
});

WithButtons.test("Clicking a page button makes it the current page", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "3" }));
  await expect(canvas.getByRole("button", { name: "3" })).toHaveAttribute("aria-current", "page");
  await expect(canvas.getByRole("button", { name: "2" })).not.toHaveAttribute("aria-current");
});

export const RightToLeft = meta.story({
  render() {
    return (
      <Pagination dir="rtl" lang="ar">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious aria-label="الانتقال إلى الصفحة السابقة" href="#" text="السابق" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">١</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              ٢
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">٣</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext aria-label="الانتقال إلى الصفحة التالية" href="#" text="التالي" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  }
});

RightToLeft.test("Previous and next chevrons are mirrored", async ({ canvasElement }) => {
  const chevrons = canvasElement.querySelectorAll('[data-slot="pagination-link"] > svg');
  await expect(chevrons).toHaveLength(2);
  for (const chevron of Array.from(chevrons)) {
    await expect(getComputedStyle(chevron).rotate).toBe("180deg");
  }
});

RightToLeft.test("text replaces the visible label", async ({ canvas }) => {
  await expect(canvas.getByText("السابق")).toBeInTheDocument();
  await expect(canvas.getByText("التالي")).toBeInTheDocument();
  await expect(canvas.queryByText("Previous")).not.toBeInTheDocument();
});
