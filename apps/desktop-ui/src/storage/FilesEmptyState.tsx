/**
 * PD4 / HFR15 / GA1e / PB8V1 — Files / quarantine empty stranger CTA.
 * Keeps quarantine-empty testid · ≠ AV invent · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { EmptyState } from "@dweb/ui-kit/empty-state";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type FilesEmptyStateProps = Readonly<{
  variant: "repository" | "thread";
  onPrimaryAction?: () => void;
  primaryAvailable?: boolean;
}>;

export function FilesEmptyState(props: FilesEmptyStateProps) {
  const { t } = useRemasterI18n();
  const isRepo = props.variant === "repository";
  const title = isRepo
    ? t("files.empty.repo.title")
    : t("files.empty.thread.title");
  const description = isRepo
    ? t("files.empty.repo.description")
    : t("files.empty.thread.description");
  const cta = isRepo
    ? t("files.empty.repo.cta")
    : t("files.empty.thread.cta");
  const copy = `${title} — ${description}`;

  return (
    <div
      className={cn(
        "files-empty-state files-empty-state--ffw3 files-empty-state--pb8v1",
        "flex flex-col items-center justify-center rounded-[24px] border border-border/60 bg-card/55 p-6 backdrop-blur-xl",
      )}
      data-testid="quarantine-empty"
      data-obscur-visual={`hfr15 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-ga1e="ga1e"
      data-files-faces="ffw3"
    >
      <EmptyState
        type="files"
        title={title}
        description={description}
        className="files-empty-illustration"
      />
      <p className="sr-only" data-testid="files-empty-copy">
        {copy}
      </p>
      {props.onPrimaryAction ? (
        <div className="files-empty-cta-row mt-4">
          <Button
            type="button"
            className="rounded-full"
            disabled={props.primaryAvailable === false}
            data-testid="files-empty-cta"
            onClick={props.onPrimaryAction}
          >
            {cta}
          </Button>
        </div>
      ) : null}
      <p
        className="sr-only"
        data-testid="files-empty-honesty"
        data-lab-soak-panel="true"
      >
        Soft L3 invent not claimed · ≠ AV invent · ≠ Tor Verified · production DHT unsupported.
      </p>
    </div>
  );
}
