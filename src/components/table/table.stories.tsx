import { MoreHorizontalIcon } from "lucide-react";
import * as React from "react";

import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";
import {
  Badge,
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem
} from "~/components";

import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "./index";

const meta = preview.meta({
  component: Table,
  subcomponents: { TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow },
  tags: ["new", "!autodocs"],
  title: "Components/Table"
});

const invoices = [
  {
    invoice: "INV001",
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    totalAmount: "$250.00"
  },
  {
    invoice: "INV002",
    paymentMethod: "PayPal",
    paymentStatus: "Pending",
    totalAmount: "$150.00"
  },
  {
    invoice: "INV003",
    paymentMethod: "Bank Transfer",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00"
  },
  {
    invoice: "INV004",
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    totalAmount: "$450.00"
  },
  {
    invoice: "INV005",
    paymentMethod: "PayPal",
    paymentStatus: "Paid",
    totalAmount: "$550.00"
  },
  {
    invoice: "INV006",
    paymentMethod: "Bank Transfer",
    paymentStatus: "Pending",
    totalAmount: "$200.00"
  },
  {
    invoice: "INV007",
    paymentMethod: "Credit Card",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00"
  }
];

const arabicInvoices = [
  { amount: "$250.00", id: "INV001", method: "بطاقة ائتمانية", status: "مدفوع" },
  { amount: "$150.00", id: "INV002", method: "PayPal", status: "قيد الانتظار" },
  { amount: "$350.00", id: "INV003", method: "تحويل بنكي", status: "غير مدفوع" }
];

export const Playground = meta.story({
  render(args) {
    return (
      <Table {...args}>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className="font-medium">{invoice.invoice}</TableCell>
              <TableCell>{invoice.paymentStatus}</TableCell>
              <TableCell>{invoice.paymentMethod}</TableCell>
              <TableCell className="text-right">{invoice.totalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">$2,500.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    );
  }
});

Playground.test("Header cells are aligned to the start unless a class overrides it", async ({ canvas }) => {
  await expect(getComputedStyle(canvas.getByRole("columnheader", { name: "Invoice" })).textAlign).toBe("start");
  await expect(getComputedStyle(canvas.getByRole("columnheader", { name: "Amount" })).textAlign).toBe("right");
});

Playground.test("The caption names the table", async ({ canvas }) => {
  await expect(canvas.getByRole("table", { name: "A list of your recent invoices." })).toBeVisible();
});

export const WithFooter = meta.story({
  render() {
    return (
      <Table>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 3).map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className="font-medium">{invoice.invoice}</TableCell>
              <TableCell>{invoice.paymentStatus}</TableCell>
              <TableCell>{invoice.paymentMethod}</TableCell>
              <TableCell className="text-right">{invoice.totalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">$2,500.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    );
  }
});

export const Actions = meta.story({
  render() {
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Wireless Mouse</TableCell>
            <TableCell>$29.99</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="size-8" size="icon" variant="ghost">
                    <MoreHorizontalIcon />
                    <span className="sr-only">Open menu for Wireless Mouse</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="error">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Mechanical Keyboard</TableCell>
            <TableCell>$129.99</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="size-8" size="icon" variant="ghost">
                    <MoreHorizontalIcon />
                    <span className="sr-only">Open menu for Mechanical Keyboard</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="error">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">USB-C Hub</TableCell>
            <TableCell>$49.99</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="size-8" size="icon" variant="ghost">
                    <MoreHorizontalIcon />
                    <span className="sr-only">Open menu for USB-C Hub</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="error">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }
});

Actions.test("The row of an open menu is highlighted", async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole("button", { name: "Open menu for Wireless Mouse" });
  const row = canvas.getByRole("row", { name: /wireless mouse/i });
  const otherRow = canvas.getByRole("row", { name: /usb-c hub/i });
  const idleBackground = getComputedStyle(row).backgroundColor;

  await userEvent.click(trigger);
  await screen.findByRole("menuitem", { name: "Edit" });
  await waitFor(async () => {
    await expect(getComputedStyle(row).backgroundColor).not.toBe(idleBackground);
  });
  await expect(getComputedStyle(otherRow).backgroundColor).toBe(idleBackground);

  await userEvent.keyboard("{Escape}");
  await waitFor(async () => {
    await expect(getComputedStyle(row).backgroundColor).toBe(idleBackground);
  });
});

export const WithBadges = meta.story({
  render() {
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Priority</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Design homepage</TableCell>
            <TableCell>
              <Badge variant="success">Completed</Badge>
            </TableCell>
            <TableCell className="text-right">
              <Badge variant="primary">High</Badge>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Implement API</TableCell>
            <TableCell>
              <Badge variant="warning">In Progress</Badge>
            </TableCell>
            <TableCell className="text-right">
              <Badge variant="secondary">Medium</Badge>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Write tests</TableCell>
            <TableCell>
              <Badge variant="outline">Pending</Badge>
            </TableCell>
            <TableCell className="text-right">
              <Badge variant="outline">Low</Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }
});

export const WithSelect = meta.story({
  render() {
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Assignee</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Design homepage</TableCell>
            <TableCell>
              <Select aria-label="Assignee of Design homepage" className="w-40" defaultValue="sarah" size="sm">
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="sarah">Sarah Chen</SelectItem>
                    <SelectItem value="marcus">Marc Rodriguez</SelectItem>
                    <SelectItem value="emily">Emily Watson</SelectItem>
                    <SelectItem value="david">David Kim</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell>In Progress</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Implement API</TableCell>
            <TableCell>
              <Select aria-label="Assignee of Implement API" className="w-40" defaultValue="marcus" size="sm">
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="sarah">Sarah Chen</SelectItem>
                    <SelectItem value="marcus">Marc Rodriguez</SelectItem>
                    <SelectItem value="emily">Emily Watson</SelectItem>
                    <SelectItem value="david">David Kim</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell>Pending</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Write tests</TableCell>
            <TableCell>
              <Select aria-label="Assignee of Write tests" className="w-40" defaultValue="emily" size="sm">
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="sarah">Sarah Chen</SelectItem>
                    <SelectItem value="marcus">Marc Rodriguez</SelectItem>
                    <SelectItem value="emily">Emily Watson</SelectItem>
                    <SelectItem value="david">David Kim</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell>Not Started</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }
});

export const WithInput = meta.story({
  render() {
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Wireless Mouse</TableCell>
            <TableCell>
              <Input
                aria-label="Quantity of Wireless Mouse"
                className="h-8 w-20"
                defaultValue="1"
                min="0"
                type="number"
              />
            </TableCell>
            <TableCell>$29.99</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Mechanical Keyboard</TableCell>
            <TableCell>
              <Input
                aria-label="Quantity of Mechanical Keyboard"
                className="h-8 w-20"
                defaultValue="2"
                min="0"
                type="number"
              />
            </TableCell>
            <TableCell>$129.99</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">USB-C Hub</TableCell>
            <TableCell>
              <Input aria-label="Quantity of USB-C Hub" className="h-8 w-20" defaultValue="1" min="0" type="number" />
            </TableCell>
            <TableCell>$49.99</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }
});

export const SelectableRows = meta.story({
  render: function SelectableInvoices() {
    const [selected, setSelected] = React.useState<string[]>(["INV002"]);
    const rows = invoices.slice(0, 4);
    const allSelected = selected.length === rows.length;

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8">
              <Checkbox
                aria-label="Select all invoices"
                checked={allSelected}
                onCheckedChange={(checked) => setSelected(checked === true ? rows.map((row) => row.invoice) : [])}
              />
            </TableHead>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow data-state={selected.includes(row.invoice) ? "selected" : undefined} key={row.invoice}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${row.invoice}`}
                  checked={selected.includes(row.invoice)}
                  onCheckedChange={(checked) =>
                    setSelected((current) =>
                      checked === true ? [...current, row.invoice] : current.filter((id) => id !== row.invoice)
                    )
                  }
                />
              </TableCell>
              <TableCell className="font-medium">{row.invoice}</TableCell>
              <TableCell>{row.paymentStatus}</TableCell>
              <TableCell className="text-right">{row.totalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }
});

SelectableRows.test("Selecting a row changes its background", async ({ canvas, userEvent }) => {
  const row = canvas.getByRole("row", { name: /INV001/ });
  const idleBackground = getComputedStyle(row).backgroundColor;

  await userEvent.click(canvas.getByRole("checkbox", { name: "Select INV001" }));
  await waitFor(async () => {
    await expect(getComputedStyle(row).backgroundColor).not.toBe(idleBackground);
  });
  await expect(getComputedStyle(canvas.getByRole("row", { name: /INV003/ })).backgroundColor).toBe(idleBackground);
});

SelectableRows.test("Checkbox cells have no padding at the end", async ({ canvas }) => {
  const head = canvas.getAllByRole("columnheader")[0] as HTMLElement;
  const cell = canvas.getAllByRole("cell")[0] as HTMLElement;
  for (const element of [head, cell]) {
    await expect(getComputedStyle(element).paddingLeft).toBe("8px");
    await expect(getComputedStyle(element).paddingRight).toBe("0px");
  }
});

export const HorizontalScroll = meta.story({
  render() {
    return (
      <div className="max-w-xs">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Billing email</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.slice(0, 3).map((invoice) => (
              <TableRow key={invoice.invoice}>
                <TableCell className="font-medium">{invoice.invoice}</TableCell>
                <TableCell>{invoice.paymentStatus}</TableCell>
                <TableCell>{invoice.paymentMethod}</TableCell>
                <TableCell>billing@acme.com</TableCell>
                <TableCell className="text-right">{invoice.totalAmount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }
});

HorizontalScroll.test("A wide table scrolls inside its container", async ({ canvas }) => {
  const container = canvas.getByRole("table").parentElement as HTMLElement;
  const wrapper = container.parentElement as HTMLElement;
  await expect(container.scrollWidth).toBeGreaterThan(container.clientWidth);
  await expect(wrapper.scrollWidth).toBe(wrapper.clientWidth);

  container.scrollLeft = container.scrollWidth;
  await expect(container.scrollLeft).toBeGreaterThan(0);
});

export const RightToLeft = meta.story({
  render: function ArabicInvoices() {
    const [selected, setSelected] = React.useState<string[]>([]);

    return (
      <div dir="rtl" lang="ar">
        <Table>
          <TableCaption>قائمة بفواتيرك الأخيرة.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-8">
                <span className="sr-only">تحديد</span>
              </TableHead>
              <TableHead className="w-25">الفاتورة</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>الطريقة</TableHead>
              <TableHead className="text-end">المبلغ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {arabicInvoices.map((invoice) => (
              <TableRow data-state={selected.includes(invoice.id) ? "selected" : undefined} key={invoice.id}>
                <TableCell>
                  <Checkbox
                    aria-label={`تحديد ${invoice.id}`}
                    checked={selected.includes(invoice.id)}
                    onCheckedChange={(checked) =>
                      setSelected((current) =>
                        checked === true ? [...current, invoice.id] : current.filter((id) => id !== invoice.id)
                      )
                    }
                  />
                </TableCell>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{invoice.status}</TableCell>
                <TableCell>{invoice.method}</TableCell>
                <TableCell className="text-end">{invoice.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={4}>المجموع</TableCell>
              <TableCell className="text-end">$750.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    );
  }
});

RightToLeft.test("Headers and cells of a column line up on the right", async ({ canvas }) => {
  const textRight = (element: HTMLElement) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return Math.round(range.getBoundingClientRect().right);
  };
  await expect(textRight(canvas.getByRole("columnheader", { name: "الطريقة" }))).toBe(
    textRight(canvas.getByRole("cell", { name: "بطاقة ائتمانية" }))
  );
});

RightToLeft.test("Checkbox cells have no padding on the left", async ({ canvas }) => {
  const cell = canvas.getAllByRole("cell")[0] as HTMLElement;
  await expect(getComputedStyle(cell).paddingLeft).toBe("0px");
  await expect(getComputedStyle(cell).paddingRight).toBe("8px");
});
