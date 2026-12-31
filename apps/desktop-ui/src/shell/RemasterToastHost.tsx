/**
 * HFR22 / UXW1 — remaster toast host (T11).
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ MainShell dump.
 */

import { ToastContainer, useToasts } from "@dweb/ui-kit/toast";
import { HUMAN_FIRST_HFR22_STAMP } from "../human-first-remaster-hfr22";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { UI_UX_WRAP_WAVE1_STAMP } from "../ui-ux-wrap-wave1";

export function RemasterToastHost() {
  const { toasts, removeToast } = useToasts();

  return (
    <div
      className="remaster-toast-host remaster-toast-host--uxw1 remaster-toast-host--pb8v1"
      data-testid="remaster-toast-host"
      data-obscur-visual={`${HUMAN_FIRST_HFR22_STAMP} ${UI_UX_WRAP_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <ToastContainer
        toasts={toasts}
        onDismiss={removeToast}
        position="bottom-right"
      />
    </div>
  );
}
