/**
 * Local profile-face import/export (device chrome only).
 * ≠ Continuity sealed backup · ≠ private-key portable · ≠ relay sync Pass.
 */

import {
  buildFriendCodeFromSuffix,
  extractFriendCodeSuffix,
  isCanonicalFriendCode,
} from "./friend-code-format";
import { VITE_SETTINGS_DESCRIPTION_MAX_CHARS } from "./vite-settings-residue";

export const LOCAL_PROFILE_FACE_BUNDLE_KIND = "obscur.local-profile-face.v1" as const;

export type LocalProfileFaceBundle = Readonly<{
  kind: typeof LOCAL_PROFILE_FACE_BUNDLE_KIND;
  profileId: string;
  exportedAtUnixMs: number;
  displayName: string;
  username: string;
  avatarUrl: string;
  description: string;
  friendCode: string;
}>;

export type LocalProfileFaceFields = Readonly<{
  displayName: string;
  username: string;
  avatarUrl: string;
  description: string;
  friendCode: string;
}>;

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null && !Array.isArray(value)
);

const normalizeFriendCodeField = (value: unknown): string => {
  if (typeof value !== "string") {
    return "";
  }
  const built = buildFriendCodeFromSuffix(extractFriendCodeSuffix(value));
  return isCanonicalFriendCode(built) ? built : "";
};

const normalizeDescriptionField = (value: unknown): string => {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim().slice(0, VITE_SETTINGS_DESCRIPTION_MAX_CHARS);
};

export const buildLocalProfileFaceBundle = (params: Readonly<{
  profileId: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  description: string;
  friendCode: string;
  nowUnixMs?: number;
}>): LocalProfileFaceBundle => ({
  kind: LOCAL_PROFILE_FACE_BUNDLE_KIND,
  profileId: params.profileId.trim() || "default",
  exportedAtUnixMs: params.nowUnixMs ?? Date.now(),
  displayName: params.displayName.trim(),
  username: params.username.trim(),
  avatarUrl: params.avatarUrl.trim(),
  description: normalizeDescriptionField(params.description),
  friendCode: normalizeFriendCodeField(params.friendCode),
});

export const parseLocalProfileFaceBundle = (
  value: unknown,
): LocalProfileFaceBundle | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (value.kind !== LOCAL_PROFILE_FACE_BUNDLE_KIND) {
    return null;
  }
  if (typeof value.profileId !== "string" || typeof value.exportedAtUnixMs !== "number") {
    return null;
  }
  return {
    kind: LOCAL_PROFILE_FACE_BUNDLE_KIND,
    profileId: value.profileId.trim() || "default",
    exportedAtUnixMs: value.exportedAtUnixMs,
    displayName: typeof value.displayName === "string" ? value.displayName.trim() : "",
    username: typeof value.username === "string" ? value.username.trim() : "",
    avatarUrl: typeof value.avatarUrl === "string" ? value.avatarUrl.trim() : "",
    description: normalizeDescriptionField(value.description),
    friendCode: normalizeFriendCodeField(value.friendCode),
  };
};

export const localProfileFaceFieldsFromBundle = (
  bundle: LocalProfileFaceBundle,
): LocalProfileFaceFields => ({
  displayName: bundle.displayName,
  username: bundle.username,
  avatarUrl: bundle.avatarUrl,
  description: bundle.description,
  friendCode: bundle.friendCode,
});

export const serializeLocalProfileFaceBundle = (bundle: LocalProfileFaceBundle): string => (
  `${JSON.stringify(bundle, null, 2)}\n`
);

export const parseLocalProfileFaceBundleJson = (raw: string): LocalProfileFaceBundle | null => {
  try {
    return parseLocalProfileFaceBundle(JSON.parse(raw));
  } catch {
    return null;
  }
};
