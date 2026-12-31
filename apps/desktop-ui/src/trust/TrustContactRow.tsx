/**
 * Trust contact row — visual-donor Wave 2 (NetworkConnectionCard list) + remaster ports.
 * Surface already stamps pb8v1 · ≠ Soft L3 invent · ≠ Search rewrite · ≠ features-path import.
 */

import type { ReactNode } from "react";
import { TrustContactRowSurface } from "../donor/TrustContactRowSurface";
import { resolvePeerDisplayLabel, shortPeerLabel, type TrustEdgeRow } from "./ports";

export type TrustContactRowProps = Readonly<{
  row: TrustEdgeRow;
  actions: ReactNode;
  labelForm?: ReactNode;
  onCopyPubkey?: () => void;
  onOpenProfile?: () => void;
  primaryAction?: ReactNode;
  viewMode?: "list" | "grid";
}>;

const humanStateLabel = (state: string): string => {
  switch (state) {
    case "trusted":
      return "Trusted";
    case "pending":
      return "Pending";
    case "muted":
      return "Muted";
    case "blocked":
      return "Blocked";
    default:
      return state;
  }
};

const humanSecondary = (
  state: string,
  hasHumanLabel: boolean,
  keyPreview: string,
): string => {
  if (hasHumanLabel) {
    return keyPreview;
  }
  switch (state) {
    case "trusted":
      return "Trusted connection";
    case "pending":
      return "Waiting for Accept";
    case "muted":
      return "Muted on this device";
    case "blocked":
      return "Blocked on this device";
    default:
      return keyPreview;
  }
};

export function TrustContactRow(props: TrustContactRowProps) {
  const humanLabel = (props.row.displayLabel ?? "").trim();
  const hasHumanLabel = humanLabel.length > 0;
  const label = resolvePeerDisplayLabel(props.row.peerPubkey, props.row.displayLabel);
  const keyPreview = shortPeerLabel(props.row.peerPubkey);

  return (
    <TrustContactRowSurface
      peerId={props.row.peerPubkey}
      label={label}
      secondary={humanSecondary(props.row.state, hasHumanLabel, keyPreview)}
      stateLabel={humanStateLabel(props.row.state)}
      state={props.row.state}
      /** Device-local default · ≠ presence sync Pass (beta.7 connection-card cue). */
      presenceLabel="Offline"
      presenceOnline={false}
      avatarUrl={props.row.avatarUrl}
      viewMode={props.viewMode}
      onSelect={props.onOpenProfile}
      onCopySecondary={props.onCopyPubkey}
      primaryAction={props.primaryAction}
      overflow={props.actions}
      labelForm={props.labelForm}
    />
  );
}
