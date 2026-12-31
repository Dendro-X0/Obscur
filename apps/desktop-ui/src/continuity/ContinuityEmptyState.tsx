/**
 * PD6 / HFR3 / HFR20 / PB8V1 — Continuity empty stranger CTA (illustrated).
 * Human export CTA · invent footer lab-soak · Continuity Pass not claimed · ≠ Search rewrite.
 */

import { EmptyState } from "@dweb/ui-kit/empty-state";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR20_STAMP } from "../human-first-remaster-hfr20";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ContinuityEmptyStateProps = Readonly<{
  onFocusExport: () => void;
  exportAvailable: boolean;
}>;

export function ContinuityEmptyState(props: ContinuityEmptyStateProps) {
  const { t } = useRemasterI18n();
  return (
    <div
      className={cn(
        "continuity-empty-state continuity-empty-state--pb8v1",
        "flex flex-col items-center rounded-[24px] border border-border/60 bg-card/55 p-6 backdrop-blur-xl",
      )}
      data-testid="continuity-empty"
      data-obscur-visual={`${HUMAN_FIRST_HFR20_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <EmptyState
        type="files"
        title={t("continuity.empty.title")}
        description={t("continuity.empty.description")}
        className="min-h-[200px] sm:min-h-[240px] p-4 sm:p-6"
      />
      <p className="sr-only" data-testid="continuity-empty-copy">
        {t("continuity.empty.sr")}
      </p>
      <div className="flex justify-center pb-3">
        <Button
          type="button"
          size="sm"
          className="rounded-full"
          disabled={!props.exportAvailable}
          data-testid="continuity-empty-export-cta"
          onClick={props.onFocusExport}
        >
          {t("continuity.empty.cta")}
        </Button>
      </div>
      <p
        className="sr-only muted"
        data-testid="continuity-empty-honesty"
        data-lab-soak-panel="true"
      >
        {t("continuity.empty.honestyLab")}
      </p>
    </div>
  );
}
