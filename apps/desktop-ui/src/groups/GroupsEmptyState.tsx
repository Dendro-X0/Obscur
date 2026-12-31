/**
 * PD3 / HFR15 / HFR24 / HFR34 / PB8V1 — Groups empty stranger CTA.
 * ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ Search rewrite.
 */

import { EmptyState } from "@dweb/ui-kit/empty-state";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR24_STAMP } from "../human-first-remaster-hfr24";
import { HUMAN_FIRST_HFR34_STAMP } from "../human-first-remaster-hfr34";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type GroupsEmptyStateProps = Readonly<{
  filterActive: boolean;
  onFocusCreate: () => void;
  createAvailable: boolean;
  onOpenTrust?: () => void;
}>;

export function GroupsEmptyState(props: GroupsEmptyStateProps) {
  const { t } = useRemasterI18n();
  if (props.filterActive) {
    return (
      <p className="muted" data-testid="groups-joined-filter-empty">
        {t("groups.empty.filter")}
      </p>
    );
  }

  return (
    <div
      className={cn(
        "groups-empty-state groups-empty-state--hfr34 groups-empty-state--pb8v1",
        "flex flex-col items-center rounded-[24px] border border-border/60 bg-card/55 p-6 backdrop-blur-xl",
      )}
      data-testid="groups-joined-empty"
      data-obscur-visual={`${HUMAN_FIRST_HFR24_STAMP} ${HUMAN_FIRST_HFR34_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <EmptyState
        type="rooms"
        title={t("groups.empty.title")}
        description={t("groups.empty.description")}
        className="min-h-[160px] sm:min-h-[200px] p-3 sm:p-4"
      />
      <p className="sr-only" data-testid="groups-empty-copy">
        {t("groups.empty.sr")}
      </p>
      <div className="groups-empty-actions mt-4 flex flex-wrap justify-center gap-2">
        <Button
          type="button"
          size="sm"
          className="rounded-full"
          disabled={!props.createAvailable}
          data-testid="groups-empty-create-cta"
          onClick={props.onFocusCreate}
        >
          {t("groups.empty.create")}
        </Button>
        {props.onOpenTrust ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="rounded-full"
            data-testid="groups-open-trust"
            onClick={props.onOpenTrust}
          >
            {t("groups.empty.openTrust")}
          </Button>
        ) : null}
      </div>
      <p
        className="sr-only"
        data-testid="groups-empty-honesty"
        data-lab-soak-panel="true"
      >
        {t("groups.empty.honesty")}
      </p>
    </div>
  );
}
