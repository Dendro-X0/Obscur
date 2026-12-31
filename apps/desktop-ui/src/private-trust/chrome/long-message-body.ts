/**
 * R83 — presentational long-message collapse threshold.
 * Preview raised so collapsed bubbles show more body by default (MB1 densify).
 * ≠ Soft L3 invent · ≠ Continuity invent.
 */

export const LONG_MESSAGE_COLLAPSE_CHARS = 520;

export const shouldCollapseLongMessage = (body: string): boolean => (
  body.length > LONG_MESSAGE_COLLAPSE_CHARS
);

export const collapseLongMessageBody = (
  body: string,
  expanded: boolean,
): string => {
  if (expanded || !shouldCollapseLongMessage(body)) {
    return body;
  }
  return `${body.slice(0, LONG_MESSAGE_COLLAPSE_CHARS)}…`;
};
