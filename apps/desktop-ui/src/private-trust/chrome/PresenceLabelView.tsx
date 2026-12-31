/**
 * U17 / U83 — presentational peer presence / last-seen label (props-driven).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ presence sync Pass · ≠ Tor Verified.
 * U83 L-BATCH tone cues · ≠ presence sync Pass.
 */

import type { LastSeenTone } from "./format-last-seen-label";
import { formatPresenceAwayCueLabel } from "./format-presence-away-cue-label";
import { formatPresenceOfflineCueLabel } from "./format-presence-offline-cue-label";
import { formatPresenceOnlineCueLabel } from "./format-presence-online-cue-label";
import { formatPresenceRecentCueLabel } from "./format-presence-recent-cue-label";
import { formatPresenceUnknownCueLabel } from "./format-presence-unknown-cue-label";
import { PresenceAwayCueView } from "./PresenceAwayCueView";
import { PresenceOfflineCueView } from "./PresenceOfflineCueView";
import { PresenceOnlineCueView } from "./PresenceOnlineCueView";
import { PresenceRecentCueView } from "./PresenceRecentCueView";
import { PresenceUnknownCueView } from "./PresenceUnknownCueView";

export type PresenceLabelViewProps = Readonly<{
  label: string;
  tone?: LastSeenTone;
}>;

export function PresenceLabelView(props: PresenceLabelViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const tone = props.tone ?? "unknown";
  return (
    <>
      <PresenceOnlineCueView label={formatPresenceOnlineCueLabel(tone === "online")} />
      <PresenceRecentCueView label={formatPresenceRecentCueLabel(tone === "recent")} />
      <PresenceAwayCueView label={formatPresenceAwayCueLabel(tone === "away")} />
      <PresenceOfflineCueView
        label={formatPresenceOfflineCueLabel(tone === "offline")}
      />
      <PresenceUnknownCueView
        label={formatPresenceUnknownCueLabel(tone === "unknown")}
      />
      <span
        className="pt-presence-label muted"
        data-testid="presence-label"
        data-tone={tone}
        aria-label={label}
      >
        {label}
      </span>
    </>
  );
}
