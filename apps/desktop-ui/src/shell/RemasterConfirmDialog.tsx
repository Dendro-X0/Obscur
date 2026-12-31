/**
 * HFR22 / PB8V1 — remaster confirm / destructive dialog (T7).
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ Search rewrite · ≠ MainShell dump.
 */

import type { ReactNode } from "react";
import { ConfirmDialog } from "@dweb/ui-kit/confirm-dialog";
import { HUMAN_FIRST_HFR22_STAMP } from "../human-first-remaster-hfr22";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type RemasterConfirmDialogProps = Readonly<{
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "primary";
  isLoading?: boolean;
  confirmDisabled?: boolean;
  contentTestId?: string;
  titleTestId?: string;
  descriptionTestId?: string;
  confirmTestId?: string;
  cancelTestId?: string;
  className?: string;
  children?: ReactNode;
}>;

export function RemasterConfirmDialog(props: RemasterConfirmDialogProps) {
  return (
    <ConfirmDialog
      isOpen={props.isOpen}
      onClose={props.onClose}
      onConfirm={props.onConfirm}
      title={props.title}
      description={props.description}
      confirmLabel={props.confirmLabel}
      cancelLabel={props.cancelLabel}
      variant={props.variant ?? "danger"}
      isLoading={props.isLoading}
      confirmDisabled={props.confirmDisabled}
      contentTestId={props.contentTestId ?? "remaster-confirm-dialog"}
      titleTestId={props.titleTestId}
      descriptionTestId={props.descriptionTestId}
      confirmTestId={props.confirmTestId}
      cancelTestId={props.cancelTestId}
      className={[
        "remaster-confirm-dialog",
        `remaster-confirm-dialog--${HUMAN_FIRST_HFR22_STAMP}`,
        `remaster-confirm-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      ].filter(Boolean).join(" ")}
    >
      {props.children}
    </ConfirmDialog>
  );
}
