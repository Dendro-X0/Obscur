/**
 * C1 / PB8V1 — presentational conversation-row avatar presence dot.
 * Props only · ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ConversationRowPresenceTone =
  | "online"
  | "recent"
  | "away"
  | "offline"
  | "unknown";

export type ConversationRowPresenceDotSurfaceProps = Readonly<{
  tone: ConversationRowPresenceTone;
}>;

export function ConversationRowPresenceDotSurface(
  props: ConversationRowPresenceDotSurfaceProps,
) {
  const tone = props.tone;
  return (
    <span
      className={cn(
        "pt-conversation-row-presence-dot conversation-row-presence-dot-surface conversation-row-presence-dot-surface--pb8v1",
        "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-background ring-1 ring-black/5 dark:ring-white/10",
        tone === "online" && "bg-emerald-500",
        tone === "recent" && "bg-emerald-400",
        tone === "away" && "bg-amber-400",
        tone === "offline" && "bg-zinc-400 dark:bg-zinc-600",
        tone === "unknown" && "bg-zinc-300 dark:bg-zinc-700",
      )}
      data-testid="conversation-row-presence-dot"
      data-c1-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-tone={tone}
      aria-hidden
    />
  );
}
