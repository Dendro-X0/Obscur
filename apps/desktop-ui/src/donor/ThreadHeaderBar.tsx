/**
 * U5 — presentational thread header bar (PWA MobileDmThreadHeader donor pattern).
 * Props/slots only · ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Tor Verified.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";

export type ThreadHeaderPresenceTone =
  | "online"
  | "recent"
  | "away"
  | "offline"
  | "unknown";

export type ThreadHeaderBarProps = Readonly<{
  title: string;
  subtitle?: string | null;
  presenceLabel?: string | null;
  presenceTone?: ThreadHeaderPresenceTone;
  onBack?: () => void;
  actions?: ReactNode;
  className?: string;
}>;

export function ThreadHeaderBar(props: ThreadHeaderBarProps) {
  const presence = props.presenceLabel?.trim() || "";
  const tone = props.presenceTone ?? "unknown";
  return (
    <header
      className={cn("pt-narrow-thread-header", "thread-header-bar", props.className)}
      data-testid="narrow-thread-header"
      data-u5-donor="true"
    >
      {props.onBack ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="narrow-thread-back"
          aria-label="Back to conversations"
          onClick={props.onBack}
        >
          Back
        </Button>
      ) : null}
      <div className="thread-header-bar-main" data-testid="thread-header-bar-main">
        <strong data-testid="narrow-thread-title">{props.title}</strong>
        {props.subtitle?.trim() ? (
          <span className="muted" data-testid="narrow-thread-subtitle">
            {props.subtitle.trim()}
          </span>
        ) : null}
        {presence ? (
          <span
            className="pt-presence-label muted"
            data-testid="presence-label"
            data-tone={tone}
            aria-label={presence}
          >
            {presence}
          </span>
        ) : null}
      </div>
      {props.actions ? (
        <div className="thread-header-bar-actions" data-testid="thread-header-bar-actions">
          {props.actions}
        </div>
      ) : null}
    </header>
  );
}
