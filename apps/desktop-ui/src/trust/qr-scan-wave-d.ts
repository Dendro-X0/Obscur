/**
 * Wave D — QR scan + short pairing (OB3) helpers for Add contact.
 * Local decode only · ≠ Soft L3 invent · ≠ camera Pass · ≠ directory Pass.
 */

import jsQR from "jsqr";
import {
  decodeContactCardToken,
  decodeFriendCodeV2,
  type DecodeShareTokenResult,
} from "./share-contact-wave-b";

export const QR_SCAN_WAVE_D_STAMP = "qswd" as const;

const OB3_PREFIX = "OB3";
const HEX64 = /^(?:0x)?([0-9a-fA-F]{64})$/;

export type QrScanDecodeResult = DecodeShareTokenResult | Readonly<{
  ok: true;
  pubkey: string;
  source: "ob3" | "hex" | "sealed" | "raw";
  relays?: ReadonlyArray<string>;
  raw?: string;
}>;

const toBase64Url = (value: string): string => {
  const encoded = typeof window === "undefined"
    ? Buffer.from(value, "utf-8").toString("base64")
    : window.btoa(unescape(encodeURIComponent(value)));
  return encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
};

const fromBase64Url = (value: string): string => {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(
    Math.ceil(value.length / 4) * 4,
    "=",
  );
  if (typeof window === "undefined") {
    return Buffer.from(padded, "base64").toString("utf-8");
  }
  return decodeURIComponent(escape(window.atob(padded)));
};

const checksum6 = (value: string): string => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  const normalized = (hash >>> 0).toString(36).toUpperCase();
  return normalized.slice(-6).padStart(6, "0");
};

const makeCodeId = (payloadBody: string): string => checksum6(payloadBody).slice(0, 4);

const normalizePubkey = (value: string): string | null => {
  const match = HEX64.exec(value.trim());
  if (!match) {
    return null;
  }
  return (match[1] ?? value).trim().toLowerCase();
};

const normalizeRelays = (relays?: ReadonlyArray<string>): ReadonlyArray<string> => {
  if (!relays || relays.length === 0) {
    return [];
  }
  return Array.from(new Set(relays.map((relay) => relay.trim()).filter(Boolean))).slice(0, 4);
};

export const encodeFriendCodeV3 = (params: Readonly<{
  pubkey: string;
  relays?: ReadonlyArray<string>;
  ttlMs?: number;
  nowUnixMs?: number;
}>): string => {
  const now = params.nowUnixMs ?? Date.now();
  const ttlMs = Math.max(15_000, params.ttlMs ?? 10 * 60 * 1000);
  const payload = {
    version: 3,
    pubkey: params.pubkey.trim().toLowerCase(),
    relays: normalizeRelays(params.relays),
    issuedAt: now,
    expiresAt: now + ttlMs,
  };
  const body = toBase64Url(JSON.stringify(payload));
  const codeId = makeCodeId(body);
  const check = checksum6(`${body}.${codeId}`);
  return `${OB3_PREFIX}-${codeId}-${body}-${check}`;
};

export const decodeFriendCodeV3 = (
  input: string,
  nowUnixMs = Date.now(),
): DecodeShareTokenResult => {
  const trimmed = input.trim();
  if (!trimmed.toUpperCase().startsWith(`${OB3_PREFIX}-`)) {
    return { ok: false, reason: "invalid_prefix" };
  }
  const parts = trimmed.split("-");
  if (parts.length < 4) {
    return { ok: false, reason: "invalid_payload" };
  }
  const codeId = (parts[1] ?? "").toUpperCase();
  const body = parts.slice(2, -1).join("-");
  const check = (parts[parts.length - 1] ?? "").toUpperCase();
  if (checksum6(`${body}.${codeId}`) !== check) {
    return { ok: false, reason: "checksum_mismatch" };
  }
  try {
    const parsed = JSON.parse(fromBase64Url(body)) as {
      version?: number;
      pubkey?: string;
      relays?: ReadonlyArray<string>;
      expiresAt?: number;
    };
    if (
      parsed.version !== 3
      || typeof parsed.pubkey !== "string"
      || typeof parsed.expiresAt !== "number"
    ) {
      return { ok: false, reason: "invalid_payload" };
    }
    if (parsed.expiresAt <= nowUnixMs) {
      return { ok: false, reason: "expired" };
    }
    const pubkey = normalizePubkey(parsed.pubkey);
    if (!pubkey) {
      return { ok: false, reason: "invalid_pubkey" };
    }
    return {
      ok: true,
      pubkey,
      source: "ob3",
      relays: normalizeRelays(parsed.relays),
    };
  } catch {
    return { ok: false, reason: "invalid_payload" };
  }
};

/** Normalize camera / file / paste scan payload into Add paste text. */
export const normalizeQrScanPayload = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "";
  }
  if (trimmed.startsWith("obscur://contact")) {
    return trimmed;
  }
  if (trimmed.startsWith("obscur-card:")) {
    return trimmed;
  }
  if (/^OB[23]-/i.test(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith("obscur.trust.invite.v1:")) {
    return trimmed;
  }
  if (HEX64.test(trimmed)) {
    return trimmed.toLowerCase().replace(/^0x/, "");
  }
  try {
    const url = new URL(trimmed);
    const card = url.searchParams.get("card");
    if (card) {
      return `obscur-card:${decodeURIComponent(card)}`;
    }
  } catch {
    // not a URL
  }
  return trimmed;
};

export const resolveQrScanPayload = (raw: string, nowUnixMs = Date.now()): QrScanDecodeResult => {
  const normalized = normalizeQrScanPayload(raw);
  if (!normalized) {
    return { ok: false, reason: "empty" };
  }
  if (normalized.startsWith("obscur.trust.invite.v1:")) {
    return { ok: true, pubkey: "", source: "sealed", raw: normalized };
  }
  const hex = normalizePubkey(normalized);
  if (hex) {
    return { ok: true, pubkey: hex, source: "hex" };
  }
  if (normalized.toUpperCase().startsWith("OB3-")) {
    const decoded = decodeFriendCodeV3(normalized, nowUnixMs);
    if (decoded.ok) {
      return { ...decoded, source: "ob3" };
    }
    return decoded;
  }
  if (normalized.toUpperCase().startsWith("OB2-")) {
    return decodeFriendCodeV2(normalized);
  }
  if (
    normalized.startsWith("obscur-card:")
    || normalized.startsWith("obscur://contact")
  ) {
    return decodeContactCardToken(normalized);
  }
  return { ok: false, reason: "unsupported" };
};

export const decodeQrFromImageData = (
  imageData: ImageData,
): Readonly<{ ok: true; text: string } | { ok: false; reason: string }> => {
  const code = jsQR(imageData.data, imageData.width, imageData.height, {
    inversionAttempts: "dontInvert",
  });
  if (!code?.data) {
    return { ok: false, reason: "no_qr" };
  }
  return { ok: true, text: normalizeQrScanPayload(code.data) };
};

export const loadImageDataFromFile = async (file: File): Promise<ImageData> => {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Canvas unavailable");
  }
  ctx.drawImage(bitmap, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  bitmap.close();
  return imageData;
};

export const qrScanWaveDInternals = {
  toBase64Url,
  fromBase64Url,
  checksum6,
  makeCodeId,
};
