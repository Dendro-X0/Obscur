/**
 * U1 — presentational narrow list↔thread pane (PWA mobile DM donor pattern).
 * No domain owners — remaster ports stay outside this helper.
 */

export type NarrowMessengerPane = "list" | "thread" | "split";

export type ResolveNarrowMessengerPaneParams = Readonly<{
  /** Viewport is at/under MASTER `--bp-narrow` (768px). */
  narrow: boolean;
  /** Selected conversation id; null means list-first on narrow. */
  activeConversationId: string | null;
}>;

/**
 * Wide = split. Narrow + selection = thread. Narrow + no selection = list.
 */
export function resolveNarrowMessengerPane(
  params: ResolveNarrowMessengerPaneParams,
): NarrowMessengerPane {
  if (!params.narrow) {
    return "split";
  }
  if (params.activeConversationId && params.activeConversationId.trim().length > 0) {
    return "thread";
  }
  return "list";
}

/** Remaster CSS breakpoint — keep in sync with MASTER `--bp-narrow` / `@media (max-width: 768px)`. */
export const NARROW_MESSENGER_MAX_WIDTH_PX = 768;
