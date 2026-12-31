/**
 * CFW1 — Leave community confirm + staged local exit.
 * ≠ multiparty leave Pass · ≠ invent Soft L3.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import {
  COMMUNITY_FACES_WAVE1_STAMP,
  type CommunityLeaveStepId,
  type CommunityLeaveStepState,
} from "../community-faces-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_LAB,
  STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_RELAY_STEP_LAB,
  STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_RELAY_STEP_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_STAMP,
} from "../stranger-first-impression-wave12-community";
import type { JoinedGroupRow, JoinedGroupsPorts } from "./ports";

export type CommunityLeavePanelProps = Readonly<{
  group: JoinedGroupRow;
  ports: JoinedGroupsPorts;
  onBack: () => void;
  onLeft: () => void;
  /** SFI12 — stranger face demotes multiparty leave Pass invent. */
  demoFace?: boolean;
}>;

type StepMap = Record<CommunityLeaveStepId, CommunityLeaveStepState>;

const initialSteps = (): StepMap => ({
  relay: "pending",
  directory: "skipped",
  local: "pending",
});

export function CommunityLeavePanel(props: CommunityLeavePanelProps) {
  const strangerFace = props.demoFace !== false;
  const [busy, setBusy] = useState(false);
  const [working, setWorking] = useState(false);
  const [steps, setSteps] = useState<StepMap>(initialSteps);
  const [error, setError] = useState<string | null>(null);

  const runLeave = () => {
    setBusy(true);
    setWorking(true);
    setError(null);
    setSteps({
      relay: "done",
      directory: "skipped",
      local: "active",
    });
    void (async () => {
      try {
        await props.ports.leaveJoined(props.group.id);
        setSteps({
          relay: "done",
          directory: "skipped",
          local: "done",
        });
        props.onLeft();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Leave failed");
        setSteps((current) => ({ ...current, local: "pending" }));
        setWorking(false);
      } finally {
        setBusy(false);
      }
    })();
  };

  const stepLabel = (id: CommunityLeaveStepId): string => {
    switch (id) {
      case "relay":
        return "Relay proof";
      case "directory":
        return "Directory";
      case "local":
        return "Local exit";
    }
  };

  const stepBody = (id: CommunityLeaveStepId): string => {
    switch (id) {
      case "relay":
        return strangerFace
          ? STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_RELAY_STEP_PRODUCT
          : STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_RELAY_STEP_LAB;
      case "directory":
        return "Optional — coordination not configured on remaster.";
      case "local":
        return "Remove room key and participation on this device after confirmation.";
    }
  };

  return (
    <section
      className={`community-leave community-leave--cfw1 community-leave--sfi12 community-leave--pb8v1${strangerFace ? " community-leave--stranger" : ""}`}
      data-testid="community-leave"
      data-community-faces={COMMUNITY_FACES_WAVE1_STAMP}
      data-obscur-visual={`${COMMUNITY_FACES_WAVE1_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE12_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-sfi12={STRANGER_FIRST_IMPRESSION_WAVE12_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-working={working ? "true" : "false"}
    >
      <button
        type="button"
        className="community-home-back"
        data-testid="community-leave-back"
        onClick={props.onBack}
        disabled={busy}
      >
        ← Back to Community
      </button>

      <p className="community-leave-eyebrow" data-testid="community-leave-eyebrow">
        Exit community
      </p>
      <h2 data-testid="community-leave-title">Leave {props.group.name}</h2>
      <p className="muted" data-testid="community-leave-lede">
        This action disconnects you from this community space on this device. You will stop
        receiving future local membership updates unless invited back later.
      </p>

      {!working ? (
        <div className="community-leave-grid">
          <article className="community-home-card" data-testid="community-leave-what-next">
            <h3>What happens next</h3>
            <ul>
              <li>
                You leave the current community instance
                {props.group.relayUrl.trim()
                  ? ` on relay scope ${props.group.relayUrl.trim()}`
                  : " on this device"}
                .
              </li>
              <li>Your local participation state for this community is cleared.</li>
              <li>You can return later with a fresh invite on this device.</li>
            </ul>
          </article>
          <article
            className="community-home-card community-leave-confirm-card"
            data-testid="community-leave-confirm-card"
          >
            <h3>Confirm exit</h3>
            <p className="muted" data-testid="community-leave-confirm-honesty">
              {strangerFace
                ? STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_PRODUCT
                : STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_LAB}
            </p>
            <div className="community-leave-actions">
              <Button
                type="button"
                variant="outline"
                data-testid="community-leave-stay"
                disabled={busy}
                onClick={props.onBack}
              >
                Stay in Community
              </Button>
              <Button
                type="button"
                data-testid="community-leave-confirm"
                disabled={busy}
                onClick={runLeave}
              >
                Leave Community
              </Button>
            </div>
          </article>
        </div>
      ) : (
        <div className="community-leave-working" data-testid="community-leave-working">
          <p className="community-leave-working-eyebrow">Working</p>
          <h3 data-testid="community-leave-working-title">Removing {props.group.name}</h3>
          <p className="muted">
            Coordination leave is attempted first, then local data is removed on this device.
          </p>
          <ul className="community-leave-steps" data-testid="community-leave-steps">
            {(["relay", "directory", "local"] as const).map((id) => (
              <li
                key={id}
                className="community-leave-step"
                data-testid={`community-leave-step-${id}`}
                data-state={steps[id]}
              >
                <strong>{stepLabel(id)}</strong>
                <span className="muted">{stepBody(id)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {error ? (
        <p className="muted" role="alert" data-testid="community-leave-error">
          {error}
        </p>
      ) : null}
    </section>
  );
}
