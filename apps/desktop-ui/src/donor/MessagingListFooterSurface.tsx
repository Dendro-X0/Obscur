/**
 * PB8V1 — presentational chats-list footer (beta.7 MessagingSidebarRelayFooter).
 * Props only · ≠ live mesh Pass · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type MessagingListFooterSurfaceProps = Readonly<{
  connectedLabel: string;
  detailLabel?: string | null;
  brandLabel?: string | null;
  online?: boolean;
  className?: string;
}>;

export function MessagingListFooterSurface(props: MessagingListFooterSurfaceProps) {
  const online = props.online !== false;
  const detail = (props.detailLabel ?? "").trim();
  const brand = (props.brandLabel ?? "Preview").trim();

  return (
    <footer
      className={cn(
        /* Flush with list column · no border-t (≠ broken T vs thread composer seam) */
        "messaging-list-footer-surface shrink-0 border-t-0 px-4 pt-3 pb-3",
        props.className,
      )}
      data-testid="messaging-list-footer"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <div className="flex min-h-[2.5rem] items-center gap-2">
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            online ? "bg-emerald-500" : "bg-rose-500",
          )}
          aria-hidden
          data-testid="messaging-list-footer-dot"
        />
        <div className="min-w-0 flex-1">
          <p
            className="truncate text-xs font-bold tracking-tight text-foreground"
            data-testid="messaging-list-footer-connected"
          >
            {props.connectedLabel}
          </p>
          {detail ? (
            <p
              className="truncate text-[10px] font-medium text-muted-foreground"
              data-testid="messaging-list-footer-detail"
            >
              {detail}
            </p>
          ) : null}
        </div>
      </div>
      <div
        className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground opacity-50"
        data-testid="messaging-list-footer-brand"
      >
        {brand}
      </div>
    </footer>
  );
}
