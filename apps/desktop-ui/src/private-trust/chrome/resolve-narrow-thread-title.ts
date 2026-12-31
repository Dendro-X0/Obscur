/**
 * U3 — presentational narrow thread title.
 * Donor: resolve-mobile-thread-title — no Messaging Conversation type.
 */

export const PLACEHOLDER_PEER_LABELS = new Set([
  "Unknown contact",
  "Direct message",
]);

export function isPlaceholderPeerLabel(value: string | null | undefined): boolean {
  if (!value) {
    return true;
  }
  const trimmed = value.trim();
  return trimmed.length === 0 || PLACEHOLDER_PEER_LABELS.has(trimmed);
}

export type ResolveNarrowThreadTitleParams = Readonly<{
  peerLabel?: string | null;
  peerId?: string | null;
  displayNameHint?: string | null;
}>;

export function resolveNarrowThreadTitle(
  params: ResolveNarrowThreadTitleParams,
): string {
  for (const candidate of [params.displayNameHint, params.peerLabel]) {
    if (!isPlaceholderPeerLabel(candidate)) {
      return candidate!.trim();
    }
  }
  const id = params.peerId?.trim() ?? "";
  if (id.length >= 8) {
    return `${id.slice(0, 8)}…`;
  }
  if (id.length > 0) {
    return id;
  }
  return "Direct message";
}
