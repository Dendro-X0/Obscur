/**
 * U4 / HFR8 / GA1a — empty / thread-empty product face.
 * ≠ MainShell dump · ≠ invent Pass · Continuity demoted on demoFace.
 */

import { Button } from "@dweb/ui-kit/button";
import { EmptyThreadSurface } from "../../donor/EmptyThreadSurface";
import { GA1A_STAMP } from "../../ga1a-empty-thread-product";
import { useRemasterI18n } from "../../i18n";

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
  /** PD4 / GA1a — open Files door from empty surfaces. */
  onOpenFiles?: () => void;
  /** HFR8 — stranger face: demote Continuity co-equal CTA. */
  demoFace?: boolean;
}>;

export function EmptyThreadView(props: EmptyThreadViewProps) {
  const { t } = useRemasterI18n();
  const density = props.density ?? "default";
  const compact = density === "compact";
  const title = t(`messenger.empty.${props.variant}.title`);
  const description = t(`messenger.empty.${props.variant}.description`);

  return (
    <EmptyThreadSurface
      title={title}
      description={description}
      variantTestId={`empty-thread-${props.variant}`}
      compact={compact}
      className="empty-thread-surface--ga1a"
      actions={(
        <div
          className="empty-thread-actions-ga1a"
          data-obscur-visual={GA1A_STAMP}
          data-testid="empty-thread-actions-ga1a"
        >
          {props.variant === "no-conversations" && props.onOpenTrust ? (
            <Button type="button" data-testid="empty-open-trust" onClick={props.onOpenTrust}>
              {t("messenger.empty.cta.openTrust")}
            </Button>
          ) : null}
          {props.variant === "no-conversations" && props.onOpenFiles ? (
            <Button
              type="button"
              variant="outline"
              data-testid="empty-open-files"
              onClick={props.onOpenFiles}
            >
              {t("messenger.empty.cta.openFiles")}
            </Button>
          ) : null}
          {props.variant === "no-conversations"
            && props.onOpenContinuity
            && props.demoFace !== true ? (
            <Button
              type="button"
              variant="outline"
              data-testid="empty-open-continuity"
              onClick={props.onOpenContinuity}
            >
              {t("messenger.empty.cta.openContinuity")}
            </Button>
          ) : null}
          {props.variant === "no-selection" && props.onSelectFirst ? (
            <Button type="button" data-testid="empty-select-first" onClick={props.onSelectFirst}>
              {t("messenger.empty.cta.selectFirst")}
            </Button>
          ) : null}
          {props.variant === "filter-empty" && props.onClearFilter ? (
            <Button
              type="button"
              variant="outline"
              data-testid="empty-clear-filter"
              onClick={props.onClearFilter}
            >
              {t("messenger.empty.cta.clearFilter")}
            </Button>
          ) : null}
          {props.variant === "empty-thread" && props.onFocusComposer ? (
            <Button
              type="button"
              data-testid="empty-focus-composer"
              onClick={props.onFocusComposer}
            >
              {t("messenger.empty.cta.writeMessage")}
            </Button>
          ) : null}
          {/* P1 densify — empty-thread primary is Write; Files CTA optional via parent */}
          {props.variant === "empty-thread" && props.onOpenFiles ? (
            <Button
              type="button"
              variant="ghost"
              data-testid="empty-open-files"
              onClick={props.onOpenFiles}
            >
              {t("messenger.empty.cta.openFiles")}
            </Button>
          ) : null}
        </div>
      )}
    />
  );
}
