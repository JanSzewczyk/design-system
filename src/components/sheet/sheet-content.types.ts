import { type VariantProps } from "class-variance-authority";

import { type sheetContentVariants } from "./sheet-content.styles";

type SheetContentCvaProps = VariantProps<typeof sheetContentVariants>;

export type SheetContentSide = NonNullable<SheetContentCvaProps["side"]>;
