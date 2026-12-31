/**
 * U26 — presentational overflow action list from available bubble callbacks.
 * ≠ Soft L3 invent · ≠ delete-for-everyone invent · ≠ Tor Verified.
 */

export type MessageBubbleOverflowActionId =
  | "reply"
  | "copy"
  | "star"
  | "react"
  | "editLocal"
  | "deleteLocal";

export type MessageBubbleOverflowItem = Readonly<{
  id: MessageBubbleOverflowActionId;
  label: string;
}>;

export const buildMessageBubbleOverflowItems = (params: Readonly<{
  canReply?: boolean;
  canCopy?: boolean;
  canStar?: boolean;
  starred?: boolean;
  canReact?: boolean;
  canEditLocal?: boolean;
  canDeleteLocal?: boolean;
}>): ReadonlyArray<MessageBubbleOverflowItem> => {
  const items: MessageBubbleOverflowItem[] = [];
  if (params.canReply === true) {
    items.push({ id: "reply", label: "Reply" });
  }
  if (params.canCopy === true) {
    items.push({ id: "copy", label: "Copy" });
  }
  if (params.canStar === true) {
    items.push({
      id: "star",
      label: params.starred === true ? "Unstar" : "Star",
    });
  }
  if (params.canReact === true) {
    items.push({ id: "react", label: "React" });
  }
  if (params.canEditLocal === true) {
    items.push({ id: "editLocal", label: "Edit locally" });
  }
  if (params.canDeleteLocal === true) {
    items.push({ id: "deleteLocal", label: "Delete locally" });
  }
  return items;
};
