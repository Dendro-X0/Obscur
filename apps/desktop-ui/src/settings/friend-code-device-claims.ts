/**
 * Cross-WebView friend-code → pubkey claims (dual remaster windows).
 * localStorage is partition-local · Tauri events reach sibling profiles.
 * ≠ invent contacts · ≠ remote directory Pass · Soft L3 invent false.
 */

import { isDesktopUiTauriShell } from "../shell/window-tauri";
import { isCanonicalFriendCode } from "./friend-code-format";

export const FRIEND_CODE_DEVICE_CLAIMS_EVENT = "obscur-friend-code-claims-v1" as const;
export const FRIEND_CODE_DEVICE_CLAIMS_STORAGE_KEY = "obscur.friend-code.device-claims.v1";
/** Same-window listeners (CRM face sync) after claim upsert / inbound bus. */
export const FRIEND_CODE_DEVICE_CLAIMS_CHANGED_EVENT = "obscur-friend-code-claims-changed" as const;

export type FriendCodeDeviceClaim = Readonly<{
  profileId: string;
  friendCode: string;
  pubkey: string;
  displayName?: string;
  avatarUrl?: string;
  updatedAtUnixMs: number;
}>;

type ClaimWire =
  | Readonly<{ type: "claim"; claim: FriendCodeDeviceClaim }>
  | Readonly<{ type: "request" }>;

type TauriEventApi = Readonly<{
  emit: (event: string, payload?: unknown) => Promise<void>;
  listen: (
    event: string,
    handler: (event: { payload: unknown }) => void,
  ) => Promise<() => void>;
}>;

const memoryClaims = new Map<string, FriendCodeDeviceClaim>();

const normalizeCode = (value: string): string => value.trim().toUpperCase();
const normalizePubkey = (value: string): string => value.trim().toLowerCase();

const isClaim = (value: unknown): value is FriendCodeDeviceClaim => {
  if (!value || typeof value !== "object") {
    return false;
  }
  const row = value as Record<string, unknown>;
  return typeof row.profileId === "string"
    && typeof row.friendCode === "string"
    && typeof row.pubkey === "string"
    && typeof row.updatedAtUnixMs === "number";
};

const persistLocalMirror = (storage?: Storage): void => {
  const store = storage
    ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) {
    return;
  }
  const rows = Array.from(memoryClaims.values());
  try {
    store.setItem(FRIEND_CODE_DEVICE_CLAIMS_STORAGE_KEY, JSON.stringify(rows));
  } catch {
    // quota / private mode
  }
};

const hydrateLocalMirror = (storage?: Storage): void => {
  const store = storage
    ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!store) {
    return;
  }
  const raw = store.getItem(FRIEND_CODE_DEVICE_CLAIMS_STORAGE_KEY);
  if (!raw) {
    return;
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return;
    }
    for (const row of parsed) {
      if (!isClaim(row)) {
        continue;
      }
      upsertClaim(row, { persist: false, broadcast: false });
    }
  } catch {
    // ignore corrupt mirror
  }
};

const upsertClaim = (
  claim: FriendCodeDeviceClaim,
  opts?: Readonly<{ persist?: boolean; broadcast?: boolean }>,
): void => {
  const friendCode = normalizeCode(claim.friendCode);
  const pubkey = normalizePubkey(claim.pubkey);
  const profileId = claim.profileId.trim() || "default";
  if (!isCanonicalFriendCode(friendCode) || pubkey.length < 8) {
    return;
  }
  const next: FriendCodeDeviceClaim = {
    profileId,
    friendCode,
    pubkey,
    updatedAtUnixMs: claim.updatedAtUnixMs || Date.now(),
    ...(claim.displayName?.trim() ? { displayName: claim.displayName.trim() } : {}),
    ...(claim.avatarUrl?.trim() ? { avatarUrl: claim.avatarUrl.trim() } : {}),
  };
  const prev = memoryClaims.get(friendCode);
  if (
    prev
    && prev.profileId === next.profileId
    && prev.pubkey === next.pubkey
    && prev.displayName === next.displayName
    && prev.avatarUrl === next.avatarUrl
  ) {
    return;
  }
  // Drop stale claim for same profile under a previous code.
  for (const [code, row] of memoryClaims.entries()) {
    if (row.profileId === profileId && code !== friendCode) {
      memoryClaims.delete(code);
    }
  }
  memoryClaims.set(friendCode, next);
  if (opts?.persist !== false) {
    persistLocalMirror();
  }
  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent(FRIEND_CODE_DEVICE_CLAIMS_CHANGED_EVENT));
    } catch {
      // non-DOM test hosts
    }
  }
};

export const lookupFriendCodeDeviceClaim = (
  friendCode: string,
): FriendCodeDeviceClaim | null => {
  const code = normalizeCode(friendCode);
  if (!isCanonicalFriendCode(code)) {
    return null;
  }
  hydrateLocalMirror();
  return memoryClaims.get(code) ?? null;
};

export const listFriendCodeDeviceClaims = (): ReadonlyArray<FriendCodeDeviceClaim> => {
  hydrateLocalMirror();
  return Array.from(memoryClaims.values());
};

let emitFn: TauriEventApi["emit"] | null = null;
let started = false;
let selfPublisher: (() => FriendCodeDeviceClaim | null) | null = null;

const broadcastWire = (wire: ClaimWire): void => {
  if (!emitFn) {
    return;
  }
  void emitFn(FRIEND_CODE_DEVICE_CLAIMS_EVENT, JSON.stringify(wire)).catch(() => {
    // best-effort
  });
};

const onWire = (payload: unknown): void => {
  const raw = typeof payload === "string" ? payload : "";
  if (!raw) {
    return;
  }
  try {
    const parsed = JSON.parse(raw) as ClaimWire;
    if (parsed?.type === "request") {
      const own = selfPublisher?.() ?? null;
      if (own) {
        upsertClaim(own);
        broadcastWire({ type: "claim", claim: own });
      }
      return;
    }
    if (parsed?.type === "claim" && isClaim(parsed.claim)) {
      upsertClaim(parsed.claim, { broadcast: false });
    }
  } catch {
    // ignore
  }
};

/** Build + publish this profile's claim from Settings residue + identity pubkey. */
export const publishSelfFriendCodeDeviceClaim = (
  profileId: string,
  readResidue: (id: string) => Readonly<{
    friendCode: string;
    displayName: string;
    avatarUrl: string;
    boundIdentityPublicKeyHex: string;
  }>,
  readIdentityPubkey: (id: string) => string | null | undefined,
): FriendCodeDeviceClaim | null => {
  const id = profileId.trim() || "default";
  const residue = readResidue(id);
  const pubkey = normalizePubkey(
    residue.boundIdentityPublicKeyHex || readIdentityPubkey(id) || "",
  );
  return publishFriendCodeDeviceClaim({
    profileId: id,
    friendCode: residue.friendCode,
    pubkey,
    displayName: residue.displayName,
    avatarUrl: residue.avatarUrl,
  });
};

export const publishFriendCodeDeviceClaim = (
  claim: Readonly<{
    profileId: string;
    friendCode: string;
    pubkey: string;
    displayName?: string | null;
    avatarUrl?: string | null;
  }>,
): FriendCodeDeviceClaim | null => {
  const next: FriendCodeDeviceClaim = {
    profileId: claim.profileId,
    friendCode: claim.friendCode,
    pubkey: claim.pubkey,
    updatedAtUnixMs: Date.now(),
    ...(claim.displayName?.trim() ? { displayName: claim.displayName.trim() } : {}),
    ...(claim.avatarUrl?.trim() ? { avatarUrl: claim.avatarUrl.trim() } : {}),
  };
  if (!isCanonicalFriendCode(normalizeCode(next.friendCode))
    || normalizePubkey(next.pubkey).length < 8) {
    return null;
  }
  upsertClaim(next);
  broadcastWire({ type: "claim", claim: memoryClaims.get(normalizeCode(next.friendCode))! });
  return memoryClaims.get(normalizeCode(next.friendCode)) ?? null;
};

export type StartFriendCodeDeviceClaimBusParams = Readonly<{
  /** Returns this window's current claim for request/response sync. */
  readSelfClaim: () => FriendCodeDeviceClaim | null;
  eventApi?: TauriEventApi;
  forceEnable?: boolean;
}>;

/**
 * Boot once per remaster window — listen + announce + request peer claims.
 */
export const startFriendCodeDeviceClaimBus = (
  params: StartFriendCodeDeviceClaimBusParams,
): (() => void) => {
  selfPublisher = params.readSelfClaim;
  hydrateLocalMirror();
  const own = params.readSelfClaim();
  if (own) {
    upsertClaim(own);
  }

  const enabled = params.forceEnable === true
    || Boolean(params.eventApi)
    || isDesktopUiTauriShell();
  if (!enabled) {
    // Still keep local mirror for Discovery in this window.
    return () => {
      selfPublisher = null;
    };
  }
  // Allow re-bind after unlock remount · always refresh own claim + request peers.
  if (started && !params.eventApi && emitFn) {
    if (own) {
      broadcastWire({ type: "claim", claim: own });
    }
    broadcastWire({ type: "request" });
    return () => {
      // keep singleton listener
    };
  }
  started = true;

  let unlisten: (() => void) | null = null;
  let closed = false;

  const bind = (api: TauriEventApi) => {
    emitFn = api.emit;
    void api.listen(FRIEND_CODE_DEVICE_CLAIMS_EVENT, (event) => {
      onWire(event.payload);
    }).then((stop) => {
      if (closed) {
        try {
          stop();
        } catch {
          // ignore
        }
        return;
      }
      unlisten = stop;
      const fresh = params.readSelfClaim();
      if (fresh) {
        upsertClaim(fresh);
        broadcastWire({ type: "claim", claim: fresh });
      }
      broadcastWire({ type: "request" });
    }).catch(() => {
      // listen failed
    });
  };

  if (params.eventApi) {
    bind(params.eventApi);
  } else {
    void import("@tauri-apps/api/event").then((mod) => {
      if (closed) {
        return;
      }
      bind({ emit: mod.emit, listen: mod.listen });
    }).catch(() => {
      // not in Tauri
    });
  }

  return () => {
    closed = true;
    started = false;
    emitFn = null;
    selfPublisher = null;
    try {
      unlisten?.();
    } catch {
      // ignore
    }
    unlisten = null;
  };
};

/** Test helper — clear in-memory + optional storage mirror. */
export const resetFriendCodeDeviceClaimsForTests = (storage?: Storage): void => {
  memoryClaims.clear();
  started = false;
  emitFn = null;
  selfPublisher = null;
  const store = storage
    ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  try {
    store?.removeItem(FRIEND_CODE_DEVICE_CLAIMS_STORAGE_KEY);
  } catch {
    // ignore
  }
};
