/**
 * PD4 / HFR14 / GA1e / PB8V1 — stranger Files door product header.
 * Human copy · invent laundry retired from stranger face · ≠ AV invent · ≠ Soft L3 invent · ≠ Search.
 */

import { cn } from "@dweb/ui-kit/cn";
import { GA1E_STAMP } from "../ga1e-files-thread-attach";
import { HUMAN_FIRST_HFR14_FILES_HONESTY } from "../human-first-remaster-hfr14";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type FilesProductHeaderProps = Readonly<{
  title?: string;
  honesty?: string;
}>;

export function FilesProductHeader(props: FilesProductHeaderProps) {
  const { t } = useRemasterI18n();
  const title = props.title ?? t("files.title");
  const honesty = props.honesty
    ?? t("files.honesty")
    ?? HUMAN_FIRST_HFR14_FILES_HONESTY;
  return (
    <header
      className={cn(
        "files-product-header files-product-header--ga1e files-product-header--pb8v1",
        "mb-3",
      )}
      data-testid="files-product-header"
      data-obscur-visual={`${GA1E_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <h2
        className="text-2xl font-bold tracking-tight text-foreground"
        data-testid="files-product-header-title"
      >
        {title}
      </h2>
      <p
        className="muted mt-1 max-w-xl text-sm text-muted-foreground"
        data-testid="files-product-header-honesty"
      >
        {honesty}
      </p>
    </header>
  );
}
