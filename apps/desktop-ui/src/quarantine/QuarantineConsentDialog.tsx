/**
 * CG1 / T9 / PB8V1 — quarantine export / discard consent product dialog.
 * RemasterConfirmDialog face · invent laundry lab-only · ≠ AV Pass · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { RemasterConfirmDialog } from "../shell/RemasterConfirmDialog";
import { CONSENT_GATES_POLISH_WAVE1_STAMP } from "../consent-gates-polish-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { formatByteLength } from "../storage/format-bytes";
import type { QuarantineItem } from "./ports";

export type QuarantineConsentMode = "export" | "discard";

export type QuarantineConsentDialogProps = Readonly<{
  item: QuarantineItem;
  mode: QuarantineConsentMode;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
}>;

export function QuarantineConsentDialog(props: QuarantineConsentDialogProps) {
  const isExport = props.mode === "export";
  const meta = `${props.item.fileName} · ${formatByteLength(props.item.byteLength)} · ${props.item.contentAvailabilityState}.`;
  const description = isExport
    ? `${meta} Saves a copy only — does not open with the system.`
    : `${meta} Removes the sandboxed copy on this device.`;

  return (
    <RemasterConfirmDialog
      isOpen
      onClose={props.onCancel}
      onConfirm={props.onConfirm}
      title={isExport ? "Export from quarantine?" : "Discard from quarantine?"}
      description={description}
      confirmLabel={isExport ? "Confirm export" : "Confirm discard"}
      cancelLabel="Cancel"
      variant={isExport ? "primary" : "danger"}
      contentTestId={isExport ? "quarantine-export-confirm" : "quarantine-discard-confirm"}
      titleTestId={isExport ? "quarantine-export-confirm-title" : "quarantine-discard-confirm-title"}
      descriptionTestId={isExport ? "quarantine-export-confirm-body" : "quarantine-discard-confirm-body"}
      confirmTestId={isExport ? "quarantine-export-confirm-yes" : "quarantine-discard-confirm-yes"}
      cancelTestId={isExport ? "quarantine-export-confirm-no" : "quarantine-discard-confirm-no"}
      className={`remaster-confirm-dialog--${CONSENT_GATES_POLISH_WAVE1_STAMP} remaster-confirm-dialog--${PRE_BETA8_VISUAL_PORT_STAMP} quarantine-consent-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <p
        className="sr-only remaster-consent-honesty remaster-consent-honesty--cg1"
        data-testid={isExport ? "quarantine-export-consent-honesty" : "quarantine-discard-consent-honesty"}
        data-lab-soak-panel="true"
        data-obscur-visual={`${CONSENT_GATES_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · no system auto-open
      </p>
    </RemasterConfirmDialog>
  );
}
