/**
 * U24 — presentational draft emoji insert helper.
 * ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Tor Verified.
 */

export const insertComposerQuickEmoji = (params: Readonly<{
  draft: string;
  emoji: string;
  cursorIndex?: number | null;
}>): string => {
  const emoji = params.emoji;
  if (!emoji) {
    return params.draft;
  }
  const draft = params.draft;
  const cursor = params.cursorIndex;
  if (
    typeof cursor === "number"
    && Number.isFinite(cursor)
    && cursor >= 0
    && cursor <= draft.length
  ) {
    const at = Math.floor(cursor);
    return `${draft.slice(0, at)}${emoji}${draft.slice(at)}`;
  }
  return `${draft}${emoji}`;
};
