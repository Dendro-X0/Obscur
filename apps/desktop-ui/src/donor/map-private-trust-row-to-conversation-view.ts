/**
 * U1 / U5 — map remaster PrivateTrust conversation row → ConversationRowSurface props.
 * Kernel/DmStore remain owners via PrivateTrust ports · ≠ Soft L3 invent · ≠ MainShell.
 */

import type { PrivateTrustConversationRow } from "../private-trust/ports";
import type { ConversationRowSurfaceProps } from "./ConversationRowSurface";

export type MapPrivateTrustRowToConversationViewParams = Readonly<{
  row: PrivateTrustConversationRow;
  selectedId: string | null;
  onSelect: (id: string) => void;
  pinned?: boolean;
  muted?: boolean;
  archived?: boolean;
  hasDraft?: boolean;
  hasNote?: boolean;
  density?: ConversationRowSurfaceProps["density"];
  metaTime?: string;
  presenceTone?: ConversationRowSurfaceProps["presenceTone"];
  /** Donor densify — Viewed / Active crumb · ≠ presence sync Pass. */
  presenceDetail?: string | null;
}>;

export const mapPrivateTrustRowToConversationViewProps = (
  params: MapPrivateTrustRowToConversationViewParams,
): ConversationRowSurfaceProps => ({
  id: params.row.id,
  label: params.row.peerLabel,
  preview: params.row.preview,
  selected: params.selectedId === params.row.id,
  onSelect: params.onSelect,
  unreadCount: params.row.unreadCount,
  density: params.density,
  metaTime: params.metaTime,
  pinned: params.pinned,
  muted: params.muted,
  archived: params.archived,
  hasDraft: params.hasDraft,
  hasNote: params.hasNote,
  presenceTone: params.presenceTone,
  presenceDetail: params.presenceDetail,
  avatarUrl: params.row.avatarUrl,
});
