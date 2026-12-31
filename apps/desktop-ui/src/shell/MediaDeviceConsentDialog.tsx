/**
 * HFR22 / CG1 / T9 — media device consent before outgoing call.
 * Product dialog · invent laundry lab-only · ≠ AV Pass · ≠ SFU video Pass · ≠ Soft L3 invent.
 */

import { RemasterConfirmDialog } from "./RemasterConfirmDialog";
import { HUMAN_FIRST_HFR22_STAMP } from "../human-first-remaster-hfr22";
import { CONSENT_GATES_POLISH_WAVE1_STAMP } from "../consent-gates-polish-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type MediaDeviceConsentDialogProps = Readonly<{
  open: boolean;
  callType: "voice" | "video";
  peerLabel: string;
  onCancel: () => void;
  onAllow: () => void | Promise<void>;
  busy?: boolean;
}>;

export function MediaDeviceConsentDialog(props: MediaDeviceConsentDialogProps) {
  const needsCamera = props.callType === "video";
  const title = needsCamera ? "Allow camera and microphone?" : "Allow microphone?";
  const description = needsCamera
    ? `Start a 1:1 video call with ${props.peerLabel}. Camera and microphone stay on this device for this call only.`
    : `Start a 1:1 voice call with ${props.peerLabel}. Microphone stays on this device for this call only.`;

  return (
    <RemasterConfirmDialog
      isOpen={props.open}
      onClose={props.onCancel}
      onConfirm={props.onAllow}
      title={title}
      description={description}
      confirmLabel={needsCamera ? "Allow camera" : "Allow mic"}
      cancelLabel="Not now"
      variant="primary"
      isLoading={props.busy}
      contentTestId="media-device-consent"
      titleTestId="media-device-consent-title"
      descriptionTestId="media-device-consent-body"
      confirmTestId="media-device-consent-allow"
      cancelTestId="media-device-consent-cancel"
      className={`remaster-confirm-dialog--${CONSENT_GATES_POLISH_WAVE1_STAMP} media-device-consent--${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <p
        className="sr-only remaster-consent-honesty remaster-consent-honesty--cg1"
        data-testid="media-device-consent-honesty"
        data-lab-soak-panel="true"
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-obscur-visual={`${HUMAN_FIRST_HFR22_STAMP} ${CONSENT_GATES_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      >
        Conference invent not claimed · Soft L3 hung-dial invent not claimed · SFU video Pass invent not claimed
      </p>
    </RemasterConfirmDialog>
  );
}
