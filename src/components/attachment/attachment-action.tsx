import { Button, type ButtonProps } from "~/components/button";

export type AttachmentActionProps = ButtonProps;

export function AttachmentAction({ variant = "ghost", size = "icon-xs", ...props }: AttachmentActionProps) {
  return <Button data-slot="attachment-action" size={size} variant={variant} {...props} />;
}
