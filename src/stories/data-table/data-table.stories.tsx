import { expect, screen, waitFor } from "storybook/test";
import preview from "~/.storybook/preview";

import { columns, type Payment } from "./columns";
import { DataTable } from "./data-table";

const payments: Array<Payment> = [
  { amount: 316, email: "ken99@example.com", id: "m5gr84i9", status: "success" },
  { amount: 242, email: "Abe45@example.com", id: "3u1reuv4", status: "success" },
  { amount: 837, email: "Monserrat44@example.com", id: "derv1ws0", status: "processing" },
  { amount: 874, email: "Silas22@example.com", id: "5kma53ae", status: "success" },
  { amount: 721, email: "carmella@example.com", id: "bhqecj4p", status: "failed" }
];

const manyPayments: Array<Payment> = Array.from({ length: 25 }, (_, index) => ({
  amount: 100 + index,
  email: `user${index + 1}@example.com`,
  id: `payment-${index + 1}`,
  status: "pending"
}));

const meta = preview.meta({
  args: { columns, data: payments },
  component: DataTable<Payment>,
  title: "Patterns/Data Table"
});

export const Playground = meta.story({});

Playground.test("Renders a row for every record", async ({ canvas }) => {
  await expect(canvas.getAllByRole("row")).toHaveLength(payments.length + 1);
  await expect(canvas.getByText("0 of 5 row(s) selected.")).toBeVisible();
});

Playground.test("Sorts from the column header menu", async ({ canvas, userEvent, step }) => {
  function firstDataRow() {
    return canvas.getAllByRole("row")[1];
  }

  await step("Sort ascending", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Email" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Asc" }));
    await waitFor(() => expect(firstDataRow()).toHaveTextContent("Abe45@example.com"));
  });

  await step("Sort descending", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Email" }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "Desc" }));
    await waitFor(() => expect(firstDataRow()).toHaveTextContent("Silas22@example.com"));
  });
});

Playground.test("Filters rows by email", async ({ canvas, userEvent, step }) => {
  const filter = canvas.getByPlaceholderText("Filter emails...");

  await step("Match one row", async () => {
    await userEvent.type(filter, "ken");
    await expect(canvas.getAllByRole("row")).toHaveLength(2);
  });

  await step("Match nothing", async () => {
    await userEvent.type(filter, "zzz");
    await expect(canvas.getByText("No results.")).toBeVisible();
  });
});

Playground.test("Selects every row on the page", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("checkbox", { name: "Select all" }));

  await expect(canvas.getByText("5 of 5 row(s) selected.")).toBeVisible();
  await expect(canvas.getAllByRole("row")[1]).toHaveAttribute("data-state", "selected");
});

Playground.test("Hides a column from the view options", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "View" }));
  await userEvent.click(await screen.findByRole("menuitemcheckbox", { name: "amount" }));

  await waitFor(() => expect(canvas.queryByText("Amount")).not.toBeInTheDocument());
});

Playground.test("Hides a column from its header menu", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Email" }));
  await userEvent.click(await screen.findByRole("menuitem", { name: "Hide" }));

  await waitFor(() => expect(canvas.queryByText("ken99@example.com")).not.toBeInTheDocument());
});

Playground.test("Opens the actions of a row", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getAllByRole("button", { name: "Open menu" })[0]);

  await expect(await screen.findByRole("menuitem", { name: "Copy payment ID" })).toBeInTheDocument();
});

export const MultiplePages = meta.story({
  args: { data: manyPayments }
});

MultiplePages.test("Moves between pages", async ({ canvas, userEvent, step }) => {
  await step("Next page", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Go to next page" }));
    await expect(canvas.getByText("Page 2 of 3")).toBeVisible();
    await expect(canvas.getByText("user11@example.com")).toBeVisible();
  });

  await step("Last page", async () => {
    await userEvent.click(canvas.getByRole("button", { name: "Go to last page" }));
    await expect(canvas.getByText("Page 3 of 3")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Go to next page" })).toBeDisabled();
  });
});

MultiplePages.test("Changes the number of rows per page", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("combobox", { name: "Rows per page" }));
  await userEvent.click(await screen.findByRole("option", { name: "20" }));

  await expect(await canvas.findByText("Page 1 of 2")).toBeInTheDocument();
});

export const NoRecords = meta.story({
  args: { data: [] }
});

NoRecords.test("Shows the empty row", async ({ canvas }) => {
  await expect(canvas.getByText("No results.")).toBeVisible();
});
