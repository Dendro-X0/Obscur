import { Button } from "@dweb/ui-kit/button";
import { EmptyThreadSurface } from "../../donor";

/**
 * OB3 / PT2 / R8 / R15 / U81 / U4 / V3 / HFR2 — empty thread / empty list chrome (presentational).
 * HFR2: human empty copy · DM ≠ contact honesty retained · cue-mine retired.
 */

export type EmptyThreadVariant =
  | "no-conversations"
  | "no-selection"
  | "empty-thread"
  | "filter-empty";

export type EmptyThreadViewProps = Readonly<{
  variant: EmptyThreadVariant;
  density?: "default" | "compact";
  onOpenTrust?: () => void;
  onOpenContinuity?: () => void;
  onSelectFirst?: () => void;
  onClearFilter?: () => void;
  onFocusComposer?: () => void;
  /** PD4 — open Files door from empty thread. */
  onOpenFiles?: () => void;
}>;

const COPY: Record<EmptyThreadVariant, Readonly<{ title: string; description: string }>> = {
  "no-conversations": {
    title: "No conversations yet",
    description:
      "Add someone in Trust first. Messages never invent contacts. Restoring another device lives under Continuity.",
  },
  "no-selection": {
    title: "Select a conversation",
    description: "Choose a chat from the list — or press ↑ / ↓ when the list is focused.",
  },
  "empty-thread": {
    title: "No messages yet",
    description: "Say hello below. Delivery status appears after the message is accepted.",
  },
  "filter-empty": {
    title: "No matches",
    description: "Nothing matches this filter. Clear it to see everyone again.",
  },
};

export function EmptyThreadView(props: EmptyThreadViewProps) {
  const copy = COPY[props.variant];
  const density = props.density ?? "default";
  const compact = density === "compact";

  return (
    <EmptyThreadSurface
      title={copy.title}
      description={copy.description}
      variantTestId={`empty-thread-${props.variant}`}
      compact={compact}
      actions={(
        <>
          {props.variant === "no-conversations" && props.onOpenTrust ? (
            <Button type="button" data-testid="empty-open-trust" onClick={props.onOpenTrust}>
              Open Trust
            </Button>
          ) : null}
          {props.variant === "no-conversations" && props.onOpenContinuity ? (
            <Button
              type="button"
              variant="outline"
              data-testid="empty-open-continuity"
              onClick={props.onOpenContinuity}
            >
              Open Continuity
            </Button>
          ) : null}
          {props.variant === "no-selection" && props.onSelectFirst ? (
            <Button type="button" data-testid="empty-select-first" onClick={props.onSelectFirst}>
              Select first chat
            </Button>
          ) : null}
          {props.variant === "filter-empty" && props.onClearFilter ? (
            <Button
              type="button"
              variant="outline"
              data-testid="empty-clear-filter"
              onClick={props.onClearFilter}
            >
              Clear filter
            </Button>
          ) : null}
          {props.variant === "empty-thread" && props.onFocusComposer ? (
            <Button
              type="button"
              variant="outline"
              data-testid="empty-focus-composer"
              onClick={props.onFocusComposer}
            >
              Write a message
            </Button>
          ) : null}
          {props.variant === "empty-thread" && props.onOpenFiles ? (
            <Button
              type="button"
              variant="outline"
              data-testid="empty-open-files"
              onClick={props.onOpenFiles}
            >
              Open Files
            </Button>
          ) : null}
        </>
      )}
    />
  );
}
