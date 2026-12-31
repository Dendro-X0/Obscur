/**
 * Trusted-peer delete marker over DM carrier (dual-profile remaster).
 * Target message by id · ≠ Continuity / delete-for-everyone Pass invent · Soft L3 invent false.
 */

export const DELETE_WIRE_V1_PREFIX = "obscur-del-v1:" as const;

export type DeleteWireV1Payload = Readonly<{
  v: 1;
  messageId: string;
  deletedAtUnixMs: number;
}>;

export const encodeDeleteWireV1 = (
  params: Readonly<{
    messageId: string;
    deletedAtUnixMs?: number;
  }>,
): string => {
  const payload: DeleteWireV1Payload = {
    v: 1,
    messageId: params.messageId.trim(),
    deletedAtUnixMs: typeof params.deletedAtUnixMs === "number"
      && Number.isFinite(params.deletedAtUnixMs)
      && params.deletedAtUnixMs > 0
      ? params.deletedAtUnixMs
      : Date.now(),
  };
  return `${DELETE_WIRE_V1_PREFIX}${JSON.stringify(payload)}`;
};

export const decodeDeleteWireV1 = (raw: string): DeleteWireV1Payload | null => {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(DELETE_WIRE_V1_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(trimmed.slice(DELETE_WIRE_V1_PREFIX.length)) as Partial<DeleteWireV1Payload>;
    if (parsed.v !== 1 || typeof parsed.messageId !== "string") {
      return null;
    }
    const messageId = parsed.messageId.trim();
    if (!messageId) {
      return null;
    }
    const deletedAtUnixMs = typeof parsed.deletedAtUnixMs === "number"
      && Number.isFinite(parsed.deletedAtUnixMs)
      && parsed.deletedAtUnixMs > 0
      ? parsed.deletedAtUnixMs
      : Date.now();
    return { v: 1, messageId, deletedAtUnixMs };
  } catch {
    return null;
  }
};

export const isDeleteWireV1Body = (body: string): boolean => (
  body.trim().startsWith(DELETE_WIRE_V1_PREFIX)
);
