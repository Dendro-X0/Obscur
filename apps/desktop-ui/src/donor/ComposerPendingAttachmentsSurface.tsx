/**
 * U9 / CPT1 / PB8V1 — presentational pending-attachments strip (beta.7 densify).
 * Props only · ≠ Soft L3 invent · ≠ media upload Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { ComposerPendingAttachmentTileSurface } from "./ComposerPendingAttachmentTileSurface";

export type ComposerPendingAttachmentItem = Readonly<{
  id: string;
  fileName: string;
  mimeType: string;
  previewUrl: string;
}>;

export type ComposerPendingAttachmentsSurfaceProps = Readonly<{
  items: ReadonlyArray<ComposerPendingAttachmentItem>;
  onRemove: (id: string) => void;
  onAttachMore?: () => void;
  onFlush?: () => void | Promise<void>;
  disabled?: boolean;
  busy?: boolean;
  /** GA1b — product labels (caller owns i18n). */
  addMoreLabel?: string;
  flushBusyLabel?: string;
  flushOneLabel?: string;
  flushManyLabel?: string;
}>;

export function ComposerPendingAttachmentsSurface(
  props: ComposerPendingAttachmentsSurfaceProps,
) {
  if (props.items.length === 0) {
    return null;
  }
  const disabled = props.disabled === true || props.busy === true;
  const count = props.items.length;
  const addMoreLabel = props.addMoreLabel?.trim() || "Add more";
  const flushBusyLabel = props.flushBusyLabel?.trim() || "Attaching…";
  const flushOneLabel = props.flushOneLabel?.trim() || "Attach 1 file to Files";
  const flushManyLabel = (props.flushManyLabel?.trim() || "Attach {n} files to Files")
    .replaceAll("{n}", String(count));

  return (
    <div
      className={cn(
        "pt-composer-pending-strip composer-pending-attachments-surface composer-pending-attachments-surface--pb8v1",
        "rounded-2xl border border-border/50 bg-card/60 p-2.5 backdrop-blur-md",
      )}
      data-testid="composer-pending-attachments-strip"
      data-u9-donor="true"
      data-obscur-visual={`cpt1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-count={String(count)}
      data-busy={props.busy === true ? "true" : "false"}
    >
      <p
        className="pt-composer-pending-honesty muted mb-2 text-[10px] font-bold uppercase tracking-widest"
        data-testid="composer-pending-honesty"
      >
        Staged on this device
      </p>
      <span
        className="sr-only"
        data-lab-soak-panel="true"
        data-testid="composer-pending-honesty-lab"
      >
        Staged on this device · media upload Pass not claimed · Soft L3 invent not claimed
      </span>
      <div className="pt-composer-pending-row flex flex-wrap items-start gap-2">
        {props.items.map((item) => (
          <ComposerPendingAttachmentTileSurface
            key={item.id}
            id={item.id}
            fileName={item.fileName}
            mimeType={item.mimeType}
            previewUrl={item.previewUrl}
            onRemove={props.onRemove}
            disabled={disabled}
            progressPercent={props.busy === true ? -1 : null}
          />
        ))}
        {props.onAttachMore ? (
          <button
            type="button"
            className={cn(
              "pt-composer-pending-add-more",
              "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-dashed border-border/70",
              "bg-muted/30 text-[10px] font-bold uppercase tracking-wide text-muted-foreground",
              "hover:border-foreground/30 hover:bg-muted/50 disabled:opacity-50",
            )}
            data-testid="composer-pending-attach-more"
            disabled={disabled}
            onClick={() => {
              props.onAttachMore?.();
            }}
          >
            {addMoreLabel}
          </button>
        ) : null}
      </div>
      {props.onFlush ? (
        <div className="pt-composer-pending-flush mt-2">
          <Button
            type="button"
            size="sm"
            className="rounded-full"
            disabled={disabled}
            data-testid="composer-pending-flush"
            onClick={() => {
              void props.onFlush?.();
            }}
          >
            {props.busy
              ? flushBusyLabel
              : count === 1
                ? flushOneLabel
                : flushManyLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
