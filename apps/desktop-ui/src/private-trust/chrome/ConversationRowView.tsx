import { cn } from "@dweb/ui-kit/cn";
import { Button } from "@dweb/ui-kit/button";
import { copyMessagePlaintext } from "../copy-message-plaintext";
import { ConversationRowArchivedCueView } from "./ConversationRowArchivedCueView";
import { ConversationRowCompactCueView } from "./ConversationRowCompactCueView";
import { ConversationRowDraftCueView } from "./ConversationRowDraftCueView";
import { ConversationRowMetaTimeCueView } from "./ConversationRowMetaTimeCueView";
import { ConversationRowMutedCueView } from "./ConversationRowMutedCueView";
import { ConversationRowNoteCueView } from "./ConversationRowNoteCueView";
import { ConversationRowPinnedCueView } from "./ConversationRowPinnedCueView";
import { ConversationRowPresenceCueView } from "./ConversationRowPresenceCueView";
import { ConversationRowPresenceDot } from "./ConversationRowPresenceDot";
import { ConversationRowSelectedCueView } from "./ConversationRowSelectedCueView";
import { ConversationRowUnreadCueView } from "./ConversationRowUnreadCueView";
import { formatConversationRowArchivedCueLabel } from "./format-conversation-row-archived-cue-label";
import { formatConversationRowCompactCueLabel } from "./format-conversation-row-compact-cue-label";
import { formatConversationRowDraftCueLabel } from "./format-conversation-row-draft-cue-label";
import { formatConversationRowMetaTimeCueLabel } from "./format-conversation-row-meta-time-cue-label";
import { formatConversationRowMutedCueLabel } from "./format-conversation-row-muted-cue-label";
import { formatConversationRowNoteCueLabel } from "./format-conversation-row-note-cue-label";
import { formatConversationRowPinnedCueLabel } from "./format-conversation-row-pinned-cue-label";
import { formatConversationRowPresenceChip } from "./format-conversation-row-presence-chip";
import { formatConversationRowPresenceCueLabel } from "./format-conversation-row-presence-cue-label";
import { formatConversationRowSelectedCueLabel } from "./format-conversation-row-selected-cue-label";
import { formatConversationRowUnreadCueLabel } from "./format-conversation-row-unread-cue-label";
import type { LastSeenTone } from "./format-last-seen-label";

/**
 * OB3 / R7 / R16 / U25 / U79 / U80 — presentational conversation row (denser remaster list).
 * Props only — no identity/metadata/voice owners · no PWA feature imports.
 * U25 presence cue ≠ presence sync Pass ·
 * U79 L-BATCH pinned/muted/archived/draft/note cues ≠ sync Pass ·
 * U80 L-BATCH unread/selected/meta/compact/presence cues ≠ sync Pass.
 */

export type ConversationRowDensity = "default" | "compact";

export type ConversationRowViewProps = Readonly<{
  id: string;
  label: string;
  preview: string;
  selected: boolean;
  onSelect: (id: string) => void;
  unreadCount?: number;
  density?: ConversationRowDensity;
  /** U6 — presentational updated-at / relative time (preformatted). */
  metaTime?: string;
  /** R58 — device-local pin marker. */
  pinned?: boolean;
  /** R62 — device-local mute marker. */
  muted?: boolean;
  /** R64 — device-local archive marker (visible when Show archived). */
  archived?: boolean;
  /** R104 — device-local composer draft marker. */
  hasDraft?: boolean;
  /** R108 — device-local thread note marker. */
  hasNote?: boolean;
  /** U25 — presentational presence tone · omit when unknown · ≠ presence sync Pass. */
  presenceTone?: LastSeenTone | null;
}>;

export function ConversationRowView(props: ConversationRowViewProps) {
  const initial = (props.label.trim()[0] ?? "?").toUpperCase();
  const unread = props.unreadCount ?? 0;
  const density = props.density ?? "default";
  const compact = density === "compact";
  const presenceTone = props.presenceTone ?? null;
  const presenceChip = presenceTone
    ? formatConversationRowPresenceChip(presenceTone)
    : "";
  const labelPrefix = props.pinned
    ? "Pinned · "
    : props.archived
      ? "Archived · "
      : props.muted
        ? "Muted · "
        : props.hasDraft
          ? "Draft · "
          : props.hasNote
            ? "Note · "
            : "";

  return (
    <div className="flex w-full items-stretch gap-1">
        <button
          type="button"
          data-testid="conversation-row"
          data-conversation-id={props.id}
          data-pinned={props.pinned ? "true" : "false"}
          data-muted={props.muted ? "true" : "false"}
          data-archived={props.archived ? "true" : "false"}
          data-has-draft={props.hasDraft ? "true" : "false"}
          data-has-note={props.hasNote ? "true" : "false"}
          data-unread={unread > 0 ? "true" : "false"}
          data-presence-tone={presenceTone ?? undefined}
          data-density={density}
          aria-pressed={props.selected}
          onClick={() => props.onSelect(props.id)}
          className={cn(
            "group flex w-full cursor-pointer items-center border-b border-black/5 text-left outline-none transition-all",
            "hover:bg-zinc-50/80 focus-visible:bg-zinc-50/80 dark:border-white/5 dark:hover:bg-zinc-900/40 dark:focus-visible:bg-zinc-900/40",
            props.selected && "bg-zinc-100/50 dark:bg-zinc-900/60",
            compact ? "gap-2 px-2 py-1.5" : "gap-2.5 px-2.5 py-2",
          )}
        >
          <div
            className={cn(
              "relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg",
              "bg-gradient-to-br from-zinc-800 to-black font-black text-white shadow-sm",
              "dark:from-zinc-100 dark:to-zinc-300 dark:text-black",
              compact ? "h-7 w-7 text-[10px]" : "h-9 w-9 text-xs",
            )}
            aria-hidden
          >
            {initial}
            {presenceTone ? (
              <ConversationRowPresenceDot tone={presenceTone} />
            ) : null}
          </div>
          <div className={cn(
            "flex min-w-0 flex-1 flex-col justify-center",
            compact ? "gap-0 py-0" : "gap-0.5 py-0.5",
          )}
          >
            <ConversationRowPinnedCueView
              label={formatConversationRowPinnedCueLabel(props.pinned === true)}
            />
            <ConversationRowMutedCueView
              label={formatConversationRowMutedCueLabel(props.muted === true)}
            />
            <ConversationRowArchivedCueView
              label={formatConversationRowArchivedCueLabel(props.archived === true)}
            />
            <ConversationRowDraftCueView
              label={formatConversationRowDraftCueLabel(props.hasDraft === true)}
            />
            <ConversationRowNoteCueView
              label={formatConversationRowNoteCueLabel(props.hasNote === true)}
            />
            <ConversationRowUnreadCueView
              label={formatConversationRowUnreadCueLabel(unread > 0)}
            />
            <ConversationRowSelectedCueView
              label={formatConversationRowSelectedCueLabel(props.selected === true)}
            />
            <ConversationRowMetaTimeCueView
              label={formatConversationRowMetaTimeCueLabel(
                Boolean(props.metaTime?.trim()),
              )}
            />
            <ConversationRowCompactCueView
              label={formatConversationRowCompactCueLabel(compact)}
            />
            <ConversationRowPresenceCueView
              label={formatConversationRowPresenceCueLabel(presenceTone != null)}
            />
            <div className="flex min-w-0 items-baseline justify-between gap-2">
              <span className={cn(
                "flex min-w-0 items-center gap-1.5 truncate font-bold tracking-tight text-zinc-900 dark:text-zinc-100",
                compact ? "text-xs" : "text-sm",
              )}
                data-testid="conversation-row-label"
              >
                <span className="truncate">{`${labelPrefix}${props.label}`}</span>
                {compact && presenceChip ? (
                  <span
                    className="pt-conversation-row-presence-chip shrink-0 rounded-full bg-zinc-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
                    data-testid="conversation-row-presence-chip"
                  >
                    {presenceChip}
                  </span>
                ) : null}
              </span>
              {props.metaTime?.trim() ? (
                <span
                  className={cn(
                    "shrink-0 font-medium text-zinc-500 dark:text-zinc-400",
                    compact ? "text-[10px]" : "text-[11px]",
                  )}
                  data-testid="conversation-row-meta-time"
                >
                  {props.metaTime.trim()}
                </span>
              ) : null}
            </div>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="conversation-row-label-copy"
                onClick={(event) => {
                  event.stopPropagation();
                  void (async () => {
                    await copyMessagePlaintext(`${labelPrefix}${props.label}`);
                  })();
                }}
              >
                Copy label
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="conversation-row-label-copy-copy"
                onClick={(event) => {
                  event.stopPropagation();
                  void (async () => {
                    await copyMessagePlaintext("Copy label");
                  })();
                }}
              >
                Copy label-copy action
              </Button>
            </div>
            <div className="flex items-center justify-between gap-1 overflow-hidden">
              <p className={cn(
                "flex-1 truncate font-medium leading-normal text-zinc-600 dark:text-zinc-400",
                compact ? "text-[11px]" : "text-xs",
              )}
                data-testid="conversation-row-preview"
              >
                {props.preview || "No messages yet"}
              </p>
              <div className="auth-actions">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="conversation-row-preview-copy"
                  onClick={(event) => {
                    event.stopPropagation();
                    void (async () => {
                      await copyMessagePlaintext(props.preview || "No messages yet");
                    })();
                  }}
                >
                  Copy preview
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="conversation-row-preview-copy-copy"
                  onClick={(event) => {
                    event.stopPropagation();
                    void (async () => {
                      await copyMessagePlaintext("Copy preview");
                    })();
                  }}
                >
                  Copy preview-copy action
                </Button>
              </div>
              {unread > 0 ? (
                <><span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-black text-white shadow-sm ring-2 ring-white dark:ring-black"
                  data-testid="conversation-row-unread"
                >
                  {unread}
                </span>
                <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="conversation-row-unread-copy"
                    onClick={(event) => {
                      event.stopPropagation();
                      void (async () => {
                        await copyMessagePlaintext(String(unread));
                      })();
                    }}
                  >
                    Copy unread
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="conversation-row-unread-copy-copy"
                    onClick={(event) => {
                      event.stopPropagation();
                      void (async () => {
                        await copyMessagePlaintext("Copy unread");
                      })();
                    }}
                  >
                    Copy unread-copy action
                  </Button>
                </div></>
              ) : null}
            </div>
          </div>
        </button>
      <button
        type="button"
        data-testid="conversation-row-copy"
        data-conversation-id={props.id}
        className={cn(
          "shrink-0 self-center px-1 text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline",
          "dark:text-zinc-400",
        )}
        onClick={(event) => {
          event.stopPropagation();
          void (async () => {
            await copyMessagePlaintext(props.id);
          })();
        }}
      >
        Copy id
      </button>
      <button
        type="button"
        data-testid="conversation-row-copy-copy"
        data-conversation-id={props.id}
        className={cn(
          "shrink-0 self-center px-1 text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline",
          "dark:text-zinc-400",
        )}
        onClick={(event) => {
          event.stopPropagation();
          void (async () => {
            await copyMessagePlaintext("Copy id");
          })();
        }}
      >
        Copy row-copy action
      </button>
    </div>
  );
}