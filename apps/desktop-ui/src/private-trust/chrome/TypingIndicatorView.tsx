/**
 * U16 / U113 — presentational typing indicator (props-driven).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ typing sync Pass · ≠ Tor Verified.
 * U113 L-BATCH typing-indicator cues · ≠ typing sync Pass.
 */

import { TypingIndicatorLabelCueView } from "./TypingIndicatorLabelCueView";
import { TypingIndicatorLiveCueView } from "./TypingIndicatorLiveCueView";
import { TypingIndicatorPresentCueView } from "./TypingIndicatorPresentCueView";
import { TypingIndicatorTypingCueView } from "./TypingIndicatorTypingCueView";
import { TypingIndicatorVisibleCueView } from "./TypingIndicatorVisibleCueView";
import { formatTypingIndicatorLabelCueLabel } from "./format-typing-indicator-label-cue-label";
import { formatTypingIndicatorLiveCueLabel } from "./format-typing-indicator-live-cue-label";
import { formatTypingIndicatorPresentCueLabel } from "./format-typing-indicator-present-cue-label";
import { formatTypingIndicatorTypingCueLabel } from "./format-typing-indicator-typing-cue-label";
import { formatTypingIndicatorVisibleCueLabel } from "./format-typing-indicator-visible-cue-label";

export type TypingIndicatorViewProps = Readonly<{
  label: string;
}>;

export function TypingIndicatorView(props: TypingIndicatorViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <>
      <TypingIndicatorPresentCueView
        label={formatTypingIndicatorPresentCueLabel(label)}
      />
      <TypingIndicatorLabelCueView
        label={formatTypingIndicatorLabelCueLabel(label)}
      />
      <TypingIndicatorTypingCueView
        label={formatTypingIndicatorTypingCueLabel(label)}
      />
      <TypingIndicatorVisibleCueView
        label={formatTypingIndicatorVisibleCueLabel(label)}
      />
      <TypingIndicatorLiveCueView
        label={formatTypingIndicatorLiveCueLabel(label)}
      />
      <div
        className="pt-typing-indicator"
        data-testid="typing-indicator"
        aria-live="polite"
        aria-label={label}
      >
        <span className="pt-typing-indicator-dots" aria-hidden>
          <span className="pt-typing-indicator-dot" />
          <span className="pt-typing-indicator-dot" />
          <span className="pt-typing-indicator-dot" />
        </span>
        <span
          className="pt-typing-indicator-label muted"
          data-testid="typing-indicator-label"
        >
          {label}
        </span>
      </div>
    </>
  );
}
