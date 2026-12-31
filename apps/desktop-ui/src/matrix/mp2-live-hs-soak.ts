/**
 * MP2 — Matrix live-HS soak (cleartext).
 * Missing env → Blocked (operator) · ≠ invent Pass · ≠ Olm.
 */

import { classifyMatrixAuthBlockReason } from "./matrix-auth-block-reason";
import {
  matrixListRoomMessages,
  matrixLoginPassword,
  matrixSendRoomText,
  matrixSyncRooms,
  matrixWhoami,
  type MatrixClientSession,
} from "./matrix-cs-client";

export type Mp2LiveHsEnv = Readonly<{
  homeserverUrl: string;
  userId: string;
  password: string | null;
  accessToken: string | null;
  roomId: string | null;
}>;

export type Mp2LiveHsMatrix = {
  envPresent: boolean;
  loginOk: boolean;
  roomsListed: boolean;
  sendOk: boolean;
  reloadSeesMessage: boolean;
  honestyNotOlm: true;
};

export type Mp2LiveHsSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  blockReason: "operator" | "network" | null;
  liveHsClaimable: boolean;
  /** Cleartext live-HS L2 only — never Olm. */
  matrixLiveHsL2Pass: boolean;
  olmClaimable: false;
  matrix: Mp2LiveHsMatrix;
  detail: string;
  homeserverHost: string | null;
  roomId: string | null;
  eventId: string | null;
}>;

const readEnv = (key: string): string | null => {
  try {
    const value = (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env?.[key];
    const trimmed = typeof value === "string" ? value.trim() : "";
    return trimmed.length > 0 ? trimmed : null;
  } catch {
    return null;
  }
};

export const readMp2LiveHsEnv = (): Mp2LiveHsEnv => ({
  homeserverUrl: readEnv("OBSCUR_MATRIX_HS_URL") ?? "",
  userId: readEnv("OBSCUR_MATRIX_USER") ?? "",
  password: readEnv("OBSCUR_MATRIX_PASSWORD"),
  accessToken: readEnv("OBSCUR_MATRIX_ACCESS_TOKEN"),
  roomId: readEnv("OBSCUR_MATRIX_ROOM_ID"),
});

const hostOf = (url: string): string | null => {
  try {
    return new URL(url).host || null;
  } catch {
    return null;
  }
};

/** Live HS can exceed vitest's 5s default — bound each CS call so soak ends Pass|Blocked. */
const FETCH_DEADLINE_MS = 20_000;

const fetchWithDeadline: typeof fetch = (input, init) => {
  // Prefer soak deadline over caller signal — live HS must not hang vitest forever.
  return fetch(input, { ...init, signal: AbortSignal.timeout(FETCH_DEADLINE_MS) });
};

export const runMp2LiveHsSoak = async (
  env: Mp2LiveHsEnv = readMp2LiveHsEnv(),
  fetchImpl: typeof fetch = fetchWithDeadline,
): Promise<Mp2LiveHsSoakResult> => {
  const matrix: Mp2LiveHsMatrix = {
    envPresent: false,
    loginOk: false,
    roomsListed: false,
    sendOk: false,
    reloadSeesMessage: false,
    honestyNotOlm: true,
  };

  const hasPassword = Boolean(env.password && env.userId && env.homeserverUrl);
  const hasToken = Boolean(env.accessToken && env.homeserverUrl);
  matrix.envPresent = hasPassword || hasToken;

  if (!matrix.envPresent) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      liveHsClaimable: false,
      matrixLiveHsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail:
        "Missing OBSCUR_MATRIX_HS_URL + (PASSWORD path: USER+PASSWORD | ACCESS_TOKEN) · live-HS Pass not claimed",
      homeserverHost: null,
      roomId: null,
      eventId: null,
    };
  }

  let session: MatrixClientSession;
  try {
    if (hasPassword && env.password) {
      const login = await matrixLoginPassword({
        homeserverUrl: env.homeserverUrl,
        userId: env.userId,
        password: env.password,
        fetchImpl,
      });
      session = {
        homeserverUrl: login.homeserverUrl,
        userId: login.userId,
        accessToken: login.accessToken,
        deviceId: login.deviceId,
      };
    } else {
      const whoami = await matrixWhoami({
        homeserverUrl: env.homeserverUrl,
        accessToken: env.accessToken!,
        fetchImpl,
      });
      session = {
        homeserverUrl: env.homeserverUrl.trim().replace(/\/+$/, ""),
        userId: whoami.userId || env.userId,
        accessToken: env.accessToken!,
        deviceId: whoami.deviceId,
      };
    }
    matrix.loginOk = Boolean(session.accessToken && session.userId);
  } catch (error) {
    const detail = `Login/whoami failed: ${error instanceof Error ? error.message : String(error)}`;
    return {
      ok: false,
      classification: "Blocked",
      blockReason: classifyMatrixAuthBlockReason(detail),
      liveHsClaimable: false,
      matrixLiveHsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail,
      homeserverHost: hostOf(env.homeserverUrl),
      roomId: null,
      eventId: null,
    };
  }

  let roomId = env.roomId;
  try {
    const rooms = await matrixSyncRooms(session, { fetchImpl });
    matrix.roomsListed = rooms.length > 0;
    if (!roomId) {
      roomId = rooms[0]?.roomId ?? null;
    }
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      liveHsClaimable: false,
      matrixLiveHsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Sync rooms failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      roomId: null,
      eventId: null,
    };
  }

  if (!roomId) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      liveHsClaimable: false,
      matrixLiveHsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: "No room id from sync and OBSCUR_MATRIX_ROOM_ID unset · create/join a room first",
      homeserverHost: hostOf(session.homeserverUrl),
      roomId: null,
      eventId: null,
    };
  }

  const marker = `obscur-mp2-${Date.now()}`;
  let eventId: string | null = null;
  try {
    const sent = await matrixSendRoomText(session, {
      roomId,
      body: marker,
      fetchImpl,
    });
    eventId = sent.eventId;
    matrix.sendOk = Boolean(eventId);
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      liveHsClaimable: false,
      matrixLiveHsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Send failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      roomId,
      eventId: null,
    };
  }

  try {
    const rows = await matrixListRoomMessages(session, roomId, { fetchImpl });
    matrix.reloadSeesMessage = rows.some((row) => row.body === marker || row.eventId === eventId);
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      liveHsClaimable: false,
      matrixLiveHsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Reload timeline failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      roomId,
      eventId,
    };
  }

  const liveHsClaimable = (
    matrix.envPresent
    && matrix.loginOk
    && matrix.roomsListed
    && matrix.sendOk
    && matrix.reloadSeesMessage
    && matrix.honestyNotOlm
  );

  return {
    ok: liveHsClaimable,
    classification: liveHsClaimable ? "Pass" : "Blocked",
    blockReason: liveHsClaimable ? null : "network",
    liveHsClaimable,
    matrixLiveHsL2Pass: liveHsClaimable,
    olmClaimable: false,
    matrix,
    detail: liveHsClaimable
      ? "MP2 live-HS L2 Pass (cleartext) · Olm still not claimable"
      : "MP2 matrix incomplete · live-HS Pass not claimed",
    homeserverHost: hostOf(session.homeserverUrl),
    roomId,
    eventId,
  };
};
