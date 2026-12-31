/**
 * U11 / U12 — presentational scroll to a thread row by data attribute.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ cloud search invent · ≠ multiparty sync Pass.
 */

export type ScrollThreadRowIntoViewParams = Readonly<{
  testId: string;
  dataAttr: string;
  value: string;
  /** Defaults to document. */
  root?: ParentNode | null;
  block?: ScrollLogicalPosition;
  behavior?: ScrollBehavior;
}>;

const escapeAttrValue = (value: string): string => (
  typeof CSS !== "undefined" && typeof CSS.escape === "function"
    ? CSS.escape(value)
    : value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')
);

export const scrollThreadRowIntoView = (
  params: ScrollThreadRowIntoViewParams,
): boolean => {
  const value = params.value.trim();
  const testId = params.testId.trim();
  const dataAttr = params.dataAttr.trim();
  if (!value || !testId || !dataAttr) {
    return false;
  }
  const root = params.root ?? (typeof document !== "undefined" ? document : null);
  if (!root) {
    return false;
  }
  const escaped = escapeAttrValue(value);
  const el = root.querySelector<HTMLElement>(
    `[data-testid="${escapeAttrValue(testId)}"][${dataAttr}="${escaped}"]`,
  );
  if (!el) {
    return false;
  }
  el.scrollIntoView({
    block: params.block ?? "center",
    behavior: params.behavior ?? "smooth",
  });
  return true;
};

export type ScrollMessageIntoViewParams = Readonly<{
  messageId: string;
  root?: ParentNode | null;
  block?: ScrollLogicalPosition;
  behavior?: ScrollBehavior;
}>;

export const scrollMessageIntoView = (
  params: ScrollMessageIntoViewParams,
): boolean => scrollThreadRowIntoView({
  testId: "message-bubble",
  dataAttr: "data-message-id",
  value: params.messageId,
  root: params.root,
  block: params.block,
  behavior: params.behavior,
});

export type ScrollGroupThreadMessageIntoViewParams = Readonly<{
  eventId: string;
  root?: ParentNode | null;
  block?: ScrollLogicalPosition;
  behavior?: ScrollBehavior;
}>;

export const scrollGroupThreadMessageIntoView = (
  params: ScrollGroupThreadMessageIntoViewParams,
): boolean => scrollThreadRowIntoView({
  testId: "groups-thread-message",
  dataAttr: "data-event-id",
  value: params.eventId,
  root: params.root,
  block: params.block,
  behavior: params.behavior,
});
