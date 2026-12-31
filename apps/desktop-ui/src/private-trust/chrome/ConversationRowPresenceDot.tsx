/**
 * U25 — presentational conversation-row avatar presence dot.
 * ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";
import type { LastSeenTone } from "./format-last-seen-label";

export type ConversationRowPresenceDotProps = Readonly<{
  tone: LastSeenTone;
}>;

export function ConversationRowPresenceDot(props: ConversationRowPresenceDotProps) {
  const tone = props.tone;
  return (
    <span
      className={cn(
        "pt-conversation-row-presence-dot absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-black",
        tone === "online" && "bg-emerald-500",
        tone === "recent" && "bg-emerald-400",
        tone === "away" && "bg-amber-400",
        tone === "offline" && "bg-zinc-400 dark:bg-zinc-600",
        tone === "unknown" && "bg-zinc-300 dark:bg-zinc-700",
      )}
      data-testid="conversation-row-presence-dot"
      data-tone={tone}
      aria-hidden
    />
  );
}
