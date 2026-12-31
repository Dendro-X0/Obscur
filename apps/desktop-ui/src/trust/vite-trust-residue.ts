/**
 * Hub CX — vite Trust CRM residue (localStorage).
 * Lab Map was unfeasible across reload · ≠ Soft L3 invent · ≠ Continuity invent.
 */

import type { TrustEdgeRow, TrustEdgeState } from "./ports";

export const VITE_TRUST_CRM_STORAGE_PREFIX = "obscur.desktop-ui.trust.crm.v1";

export type ViteTrustCrmResidue = Readonly<{
  edges: ReadonlyArray<TrustEdgeRow>;
  labels: Readonly<Record<string, string>>;
  avatars: Readonly<Record<string, string>>;
}>;

export const getViteTrustCrmStorageKey = (profileId: string): string => (
  `${VITE_TRUST_CRM_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const TRUST_STATES: ReadonlySet<string> = new Set([
  "none",
  "pending",
  "trusted",
  "blocked",
  "muted",
  "removed",
]);

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

const parseEdge = (value: unknown): TrustEdgeRow | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.peerPubkey !== "string"
    || typeof value.state !== "string"
    || !TRUST_STATES.has(value.state)
    || typeof value.updatedAtUnixMs !== "number"
  ) {
    return null;
  }
  return {
    peerPubkey: value.peerPubkey.trim().toLowerCase(),
    state: value.state as TrustEdgeState,
    trustTier: typeof value.trustTier === "string" ? value.trustTier : null,
    updatedAtUnixMs: value.updatedAtUnixMs,
    displayLabel: typeof value.displayLabel === "string" ? value.displayLabel : null,
    avatarUrl: typeof value.avatarUrl === "string" ? value.avatarUrl : null,
  };
};

export const parseViteTrustCrmResidue = (value: unknown): ViteTrustCrmResidue => {
  if (!isRecord(value)) {
    return { edges: [], labels: {}, avatars: {} };
  }
  const edges = Array.isArray(value.edges)
    ? value.edges.map(parseEdge).filter((row): row is TrustEdgeRow => row !== null)
    : [];
  const labels: Record<string, string> = {};
  if (isRecord(value.labels)) {
    for (const [key, label] of Object.entries(value.labels)) {
      if (typeof label === "string" && label.trim()) {
        labels[key.trim().toLowerCase()] = label.trim();
      }
    }
  }
  const avatars: Record<string, string> = {};
  if (isRecord(value.avatars)) {
    for (const [key, url] of Object.entries(value.avatars)) {
      if (typeof url === "string" && url.trim()) {
        avatars[key.trim().toLowerCase()] = url.trim();
      }
    }
  }
  return { edges, labels, avatars };
};

export const readViteTrustCrmResidue = (profileId: string): ViteTrustCrmResidue => {
  if (typeof window === "undefined") {
    return { edges: [], labels: {}, avatars: {} };
  }
  try {
    const raw = window.localStorage.getItem(getViteTrustCrmStorageKey(profileId));
    if (!raw) {
      return { edges: [], labels: {}, avatars: {} };
    }
    return parseViteTrustCrmResidue(JSON.parse(raw) as unknown);
  } catch {
    return { edges: [], labels: {}, avatars: {} };
  }
};

/** PP2 — module-level lab CRM Maps listen so identity recreate does not haunt memory. */
export const VITE_TRUST_CRM_RESIDUE_CHANGED_EVENT =
  "obscur:vite-trust-crm-residue-changed" as const;

export const writeViteTrustCrmResidue = (
  profileId: string,
  residue: ViteTrustCrmResidue,
): void => {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(
      getViteTrustCrmStorageKey(profileId),
      JSON.stringify({
        edges: residue.edges,
        labels: residue.labels,
        avatars: residue.avatars,
      }),
    );
    if (typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent(VITE_TRUST_CRM_RESIDUE_CHANGED_EVENT, {
        detail: {
          profileId: profileId.trim() || "default",
          cleared: residue.edges.length === 0
            && Object.keys(residue.labels).length === 0
            && Object.keys(residue.avatars).length === 0,
        },
      }));
    }
  } catch {
    // best-effort
  }
};
