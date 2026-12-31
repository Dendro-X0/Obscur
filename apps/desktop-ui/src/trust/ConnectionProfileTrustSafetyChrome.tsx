/**
 * Donor Trust & Safety chrome · Phase N3 local anti-abuse bar.
 * Device-local sensitivity · global bot Pass not offered · Soft L3 invent false · Pass invent false.
 */

import { useMemo, useState } from "react";
import { cn } from "@dweb/ui-kit/cn";
import type { ConnectionProfileCrmState } from "../native-faces-wave2";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type DefenseSensitivityId = "relaxed" | "standard" | "cautious" | "vigilant";

const SENSITIVITY_OPTIONS: ReadonlyArray<Readonly<{
  id: DefenseSensitivityId;
  label: string;
}>> = [
  { id: "relaxed", label: "Relaxed" },
  { id: "standard", label: "Standard" },
  { id: "cautious", label: "Cautious" },
  { id: "vigilant", label: "Vigilant" },
] as const;

const storageKey = (peer: string): string => (
  `obscur.connection-profile.defense-sensitivity.${peer.trim().toLowerCase()}`
);

const readSensitivity = (peer: string): DefenseSensitivityId => {
  if (typeof window === "undefined" || !peer) {
    return "standard";
  }
  try {
    const raw = window.localStorage.getItem(storageKey(peer));
    if (raw === "relaxed" || raw === "standard" || raw === "cautious" || raw === "vigilant") {
      return raw;
    }
  } catch {
    // ignore
  }
  return "standard";
};

const sensitivityTitle = (id: DefenseSensitivityId): string => {
  switch (id) {
    case "relaxed":
      return "Relaxed";
    case "cautious":
      return "Cautious";
    case "vigilant":
      return "Vigilant";
    default:
      return "Standard";
  }
};

const sensitivityHint = (id: DefenseSensitivityId): string => {
  switch (id) {
    case "relaxed":
      return "Lighter local cues for this contact. Device-only preference · Soft L3 invent not claimed.";
    case "cautious":
      return "Stronger local cues for this contact. Device-only preference · Soft L3 invent not claimed.";
    case "vigilant":
      return "Strictest local cues for this contact. Device-only preference · Soft L3 invent not claimed.";
    default:
      return "Default local cues for this contact. Trust invite · block · quarantine are the anti-abuse bar — global bot Pass not offered.";
  }
};

const crmConnectionLabel = (crm: ConnectionProfileCrmState): string => {
  switch (crm) {
    case "trusted":
      return "Trusted connection";
    case "pending":
      return "Pending";
    case "muted":
      return "Muted";
    case "blocked":
      return "Blocked";
    default:
      return "Not connected";
  }
};

export type ConnectionProfileTrustSafetyChromeProps = Readonly<{
  peerPubkey: string;
  crmState: ConnectionProfileCrmState;
}>;

export function ConnectionProfileTrustSafetyChrome(
  props: ConnectionProfileTrustSafetyChromeProps,
) {
  const peer = props.peerPubkey.trim().toLowerCase();
  const [sensitivity, setSensitivity] = useState<DefenseSensitivityId>(() => (
    readSensitivity(peer)
  ));
  const title = useMemo(() => sensitivityTitle(sensitivity), [sensitivity]);
  const hint = useMemo(() => sensitivityHint(sensitivity), [sensitivity]);

  const onSelect = (id: DefenseSensitivityId): void => {
    setSensitivity(id);
    if (typeof window === "undefined" || !peer) {
      return;
    }
    try {
      window.localStorage.setItem(storageKey(peer), id);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className={cn(
        "connection-profile-trust-inner",
        `connection-profile-trust-inner--${PRE_BETA8_VISUAL_PORT_STAMP}`,
      )}
      data-testid="connection-profile-trust-inner"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-soft-l3-invent="false"
      data-pass-invent="false"
    >
      <div className="connection-profile-trust-head">
        <span className="connection-profile-card-icon connection-profile-card-icon--amber" aria-hidden>
          <svg viewBox="0 0 24 24" className="connection-profile-icon-svg">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3l7 3v5c0 4.5-3 8.2-7 9.5C8 19.2 5 15.5 5 11V6l7-3z"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              d="M12 8v5M12 16.5h.01"
            />
          </svg>
        </span>
        <div className="connection-profile-trust-copy">
          <p className="connection-profile-section-kicker">Trust &amp; safety</p>
          <p className="connection-profile-trust-title" data-testid="connection-profile-trust-title">
            {title}
          </p>
          <p className="muted connection-profile-trust-hint" data-testid="connection-profile-trust-hint">
            {hint}
          </p>
          <p className="connection-profile-trust-connection" data-testid="connection-profile-trust-connection">
            Connection: {crmConnectionLabel(props.crmState)}
          </p>
        </div>
      </div>

      <div className="connection-profile-sensitivity" data-testid="connection-profile-sensitivity">
        <p className="connection-profile-section-kicker">Defense sensitivity</p>
        <div className="connection-profile-sensitivity-row" role="group" aria-label="Defense sensitivity">
          {SENSITIVITY_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={cn(
                "connection-profile-sensitivity-option",
                sensitivity === option.id && "connection-profile-sensitivity-option--active",
              )}
              data-testid={`connection-profile-sensitivity-${option.id}`}
              data-active={sensitivity === option.id ? "true" : "false"}
              onClick={() => onSelect(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="connection-profile-trust-banner"
        data-testid="connection-profile-trust-banner"
        role="status"
      >
        Local anti-abuse bar: invite/trust before dial · device blocklist · inbound quarantine.
        Global bot farm Pass not offered.
      </div>
      <p
        className="sr-only"
        data-testid="connection-profile-anti-abuse-bar"
        data-global-bot-pass-offered="false"
      >
        Phase N3 local anti-abuse bar · global bot Pass not offered
      </p>
    </div>
  );
}
