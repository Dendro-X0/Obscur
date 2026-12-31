/**
 * Trusted-peer edit marker over DM carrier (dual-profile remaster).
 * Target message by id · ≠ Continuity / edit sync Pass invent · Soft L3 invent false.
 */

export const EDIT_WIRE_V1_PREFIX = "obscur-edit-v1:" as const;

export type EditWireV1Payload = Readonly<{
  v: 1;
  messageId: string;
  body: string;
  editedAtUnixMs: number;
}>;

export const encodeEditWireV1 = (
  params: Readonly<{
    messageId: string;
    body: string;
    editedAtUnixMs: number;
  }>,
): string => {
  const payload: EditWireV1Payload = {
    v: 1,
    messageId: params.messageId.trim(),
    body: params.body,
    editedAtUnixMs: Number.isFinite(params.editedAtUnixMs) && params.editedAtUnixMs > 0
      ? params.editedAtUnixMs
      : Date.now(),
  };
  return `${EDIT_WIRE_V1_PREFIX}${JSON.stringify(payload)}`;
};

export const decodeEditWireV1 = (raw: string): EditWireV1Payload | null => {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(EDIT_WIRE_V1_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(trimmed.slice(EDIT_WIRE_V1_PREFIX.length)) as Partial<EditWireV1Payload>;
    if (parsed.v !== 1 || typeof parsed.messageId !== "string" || typeof parsed.body !== "string") {
      return null;
    }
    const messageId = parsed.messageId.trim();
    if (!messageId || !parsed.body.trim()) {
      return null;
    }
    const editedAtUnixMs = typeof parsed.editedAtUnixMs === "number"
      && Number.isFinite(parsed.editedAtUnixMs)
      && parsed.editedAtUnixMs > 0
      ? parsed.editedAtUnixMs
      : Date.now();
    return {
      v: 1,
      messageId,
      body: parsed.body,
      editedAtUnixMs,
    };
  } catch {
    return null;
  }
};

export const isEditWireV1Body = (body: string): boolean => (
  body.trim().startsWith(EDIT_WIRE_V1_PREFIX)
);
