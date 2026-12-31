/**
 * R8 — pure conversation list step for keyboard nav.
 */

export type ConversationStepDirection = "prev" | "next";

export const stepConversationSelection = (
  ids: ReadonlyArray<string>,
  currentId: string | null,
  direction: ConversationStepDirection,
): string | null => {
  if (ids.length === 0) {
    return null;
  }
  const currentIndex = currentId
    ? ids.findIndex((id) => id === currentId)
    : -1;

  if (direction === "next") {
    if (currentIndex < 0) {
      return ids[0] ?? null;
    }
    return ids[Math.min(currentIndex + 1, ids.length - 1)] ?? null;
  }

  if (currentIndex < 0) {
    return ids[ids.length - 1] ?? null;
  }
  return ids[Math.max(currentIndex - 1, 0)] ?? null;
};

export const isTypingTarget = (target: EventTarget | null): boolean => {
  if (!target || typeof target !== "object") {
    return false;
  }
  const el = target as { tagName?: string; isContentEditable?: boolean };
  const tag = (el.tagName ?? "").toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  return el.isContentEditable === true;
};
