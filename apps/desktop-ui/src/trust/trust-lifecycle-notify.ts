/**
 * Soft L3 peer CRM lifecycle notify (leave/block/add + group member remove).
 * Opaque CRM wire · ≠ Soft L3 Fixed · DM bodies never invent contacts.
 */

export const TRUST_LIFECYCLE_PREFIX = "obscur.trust.lifecycle.v1:";
export const TRUST_LIFECYCLE_VERSION = 1 as const;

export type TrustLifecycleKind =
  | "connection_cancel"
  | "connection_block"
  | "connection_added"
  | "group_member_remove";

export type TrustLifecyclePayload = Readonly<{
  v: typeof TRUST_LIFECYCLE_VERSION;
  kind: TrustLifecycleKind;
  eventId: string;
  fromPubkey: string;
  toPubkey: string;
  createdAtUnixMs: number;
  /** Present for group_member_remove · local room id. */
  groupId?: string;
}>;

const normalizeHex = (value: string): string => value.trim().toLowerCase();

const LIFECYCLE_KINDS: ReadonlySet<string> = new Set([
  "connection_cancel",
  "connection_block",
  "connection_added",
  "group_member_remove",
]);

const newEventId = (): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `life${Date.now().toString(16)}${Math.random().toString(16).slice(2, 10)}`;
};

const buildLifecycle = (params: Readonly<{
  kind: TrustLifecycleKind;
  fromPubkey: string;
  toPubkey: string;
  eventId?: string;
  createdAtUnixMs?: number;
  groupId?: string;
}>): TrustLifecyclePayload => {
  const fromPubkey = normalizeHex(params.fromPubkey);
  const toPubkey = normalizeHex(params.toPubkey);
  if (!fromPubkey || !toPubkey) {
    throw new Error("trust_lifecycle_pubkey_required");
  }
  if (fromPubkey === toPubkey) {
    throw new Error("trust_lifecycle_self_refused");
  }
  const groupId = (params.groupId ?? "").trim();
  if (params.kind === "group_member_remove" && !groupId) {
    throw new Error("trust_lifecycle_group_id_required");
  }
  return {
    v: TRUST_LIFECYCLE_VERSION,
    kind: params.kind,
    eventId: (params.eventId ?? newEventId()).trim() || newEventId(),
    fromPubkey,
    toPubkey,
    createdAtUnixMs: params.createdAtUnixMs ?? Date.now(),
    ...(groupId ? { groupId } : {}),
  };
};

export const buildTrustLifecycleCancel = (params: Readonly<{
  fromPubkey: string;
  toPubkey: string;
  eventId?: string;
  createdAtUnixMs?: number;
}>): TrustLifecyclePayload => buildLifecycle({ ...params, kind: "connection_cancel" });

export const buildTrustLifecycleBlock = (params: Readonly<{
  fromPubkey: string;
  toPubkey: string;
  eventId?: string;
  createdAtUnixMs?: number;
}>): TrustLifecyclePayload => buildLifecycle({ ...params, kind: "connection_block" });

export const buildTrustLifecycleAdded = (params: Readonly<{
  fromPubkey: string;
  toPubkey: string;
  eventId?: string;
  createdAtUnixMs?: number;
}>): TrustLifecyclePayload => buildLifecycle({ ...params, kind: "connection_added" });

export const buildTrustLifecycleGroupMemberRemove = (params: Readonly<{
  fromPubkey: string;
  toPubkey: string;
  groupId: string;
  eventId?: string;
  createdAtUnixMs?: number;
}>): TrustLifecyclePayload => buildLifecycle({
  ...params,
  kind: "group_member_remove",
});

export const encodeTrustLifecycle = (payload: TrustLifecyclePayload): string => (
  `${TRUST_LIFECYCLE_PREFIX}${JSON.stringify({
    v: payload.v,
    kind: payload.kind,
    eventId: payload.eventId,
    fromPubkey: payload.fromPubkey,
    toPubkey: payload.toPubkey,
    createdAtUnixMs: payload.createdAtUnixMs,
    ...(payload.groupId ? { groupId: payload.groupId } : {}),
  })}`
);

export const isTrustLifecyclePlaintext = (plaintext: string): boolean => (
  plaintext.trim().startsWith(TRUST_LIFECYCLE_PREFIX)
);

export const decodeTrustLifecycle = (plaintext: string): TrustLifecyclePayload | null => {
  const raw = plaintext.trim();
  if (!raw.startsWith(TRUST_LIFECYCLE_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw.slice(TRUST_LIFECYCLE_PREFIX.length)) as Record<string, unknown>;
    if (parsed.v !== TRUST_LIFECYCLE_VERSION || typeof parsed.kind !== "string") {
      return null;
    }
    if (!LIFECYCLE_KINDS.has(parsed.kind)) {
      return null;
    }
    const kind = parsed.kind as TrustLifecycleKind;
    const eventId = typeof parsed.eventId === "string" ? parsed.eventId.trim() : "";
    const fromPubkey = typeof parsed.fromPubkey === "string" ? normalizeHex(parsed.fromPubkey) : "";
    const toPubkey = typeof parsed.toPubkey === "string" ? normalizeHex(parsed.toPubkey) : "";
    const createdAtUnixMs = typeof parsed.createdAtUnixMs === "number" && Number.isFinite(parsed.createdAtUnixMs)
      ? parsed.createdAtUnixMs
      : 0;
    const groupId = typeof parsed.groupId === "string" ? parsed.groupId.trim() : "";
    if (!eventId || !fromPubkey || !toPubkey || fromPubkey === toPubkey) {
      return null;
    }
    if (kind === "group_member_remove" && !groupId) {
      return null;
    }
    return {
      v: TRUST_LIFECYCLE_VERSION,
      kind,
      eventId,
      fromPubkey,
      toPubkey,
      createdAtUnixMs,
      ...(groupId ? { groupId } : {}),
    };
  } catch {
    return null;
  }
};

/** Peer to update locally when receiving a lifecycle event addressed to self. */
export const resolveLifecycleCancelPeerForLocal = (params: Readonly<{
  payload: TrustLifecyclePayload;
  localPubkey: string;
}>): string | null => {
  const local = normalizeHex(params.localPubkey);
  if (!local || params.payload.toPubkey !== local) {
    return null;
  }
  return params.payload.fromPubkey;
};

/** Alias — all lifecycle kinds address the same peer field. */
export const resolveLifecyclePeerForLocal = resolveLifecycleCancelPeerForLocal;
