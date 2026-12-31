/**
 * PD4 / GA1e / PB8V1 — Files stranger summary (quarantine count).
 * ≠ AV invent · ≠ Soft L3 invent · ≠ Tor Verified · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { GA1E_STAMP } from "../ga1e-files-thread-attach";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type FilesSummaryStripProps = Readonly<{
  fileCount: number;
}>;

export function FilesSummaryStrip(props: FilesSummaryStripProps) {
  const { t } = useRemasterI18n();
  const line = props.fileCount === 1
    ? t("files.summary.one")
    : t("files.summary.many").replaceAll("{n}", String(props.fileCount));
  return (
    <aside
      className={cn(
        "files-summary-strip files-summary-strip--ga1e files-summary-strip--pb8v1",
        "rounded-2xl border border-border/50 bg-card/45 px-3 py-2 backdrop-blur-md",
      )}
      data-testid="files-summary-strip"
      data-obscur-visual={`${GA1E_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-file-count={String(props.fileCount)}
    >
      <p className="text-sm font-semibold" data-testid="files-summary-strip-line">{line}</p>
      <p className="muted text-xs" data-testid="files-summary-strip-honesty">
        {t("files.summary.honesty")}
      </p>
      <p
        className="muted sr-only"
        data-testid="files-summary-strip-invent"
        data-lab-soak-panel="true"
      >
        Soft L3 invent not claimed · ≠ AV invent · ≠ Tor Verified.
      </p>
    </aside>
  );
}
