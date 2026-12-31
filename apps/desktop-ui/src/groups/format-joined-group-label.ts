/**
 * Stranger Groups densify — soften opaque lab/explore ids in the face label.
 * ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ invent display-name directory.
 */

const OPAQUE_NAME =
  /^(explore|diag|lab-pt|pt|g4|tmp)[-_][a-z0-9][-a-z0-9]{3,}$/i;

export const looksLikeOpaqueGroupLabel = (
  name: string,
  groupId?: string,
): boolean => {
  const trimmed = name.trim();
  if (!trimmed) {
    return true;
  }
  const id = (groupId ?? "").trim();
  if (id && trimmed.toLowerCase() === id.toLowerCase()) {
    return true;
  }
  if (/\s/.test(trimmed)) {
    return false;
  }
  return OPAQUE_NAME.test(trimmed);
};

/** Primary face label · keep real names; soften machine-ish ids. */
export const formatJoinedGroupLabel = (
  name: string,
  groupId?: string,
): string => {
  const trimmed = name.trim();
  if (!trimmed) {
    return "Community";
  }
  if (!looksLikeOpaqueGroupLabel(trimmed, groupId)) {
    return trimmed;
  }
  const short = (groupId ?? trimmed).trim().slice(-6);
  return short ? `Community · ${short}` : "Community";
};

/** List secondary · device-local honesty without inventory jargon. */
export const formatJoinedGroupSecondary = (params: Readonly<{
  relayUrl: string;
  kind?: string;
  memberCount?: number;
}>): string => {
  const members = params.memberCount;
  const memberPart = typeof members === "number" && members >= 0
    ? members === 1
      ? "1 member on this device"
      : `${members} members on this device`
    : null;
  const relay = params.relayUrl.trim();
  let host = "";
  if (relay) {
    try {
      host = new URL(relay).hostname || relay.replace(/^wss?:\/\//i, "");
    } catch {
      host = relay.replace(/^wss?:\/\//i, "");
    }
  }
  if (memberPart && host) {
    return `${memberPart} · ${host}`;
  }
  if (memberPart) {
    return memberPart;
  }
  if (host) {
    return host;
  }
  return "On this device";
};
