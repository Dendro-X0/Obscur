import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { MessageStatus, type MessageStatusType } from "@dweb/ui-kit/message-status";
import {
  formatMessageTimestamp,
  type MessageTimestampMode,
} from "./format-message-timestamp";
import {
  collapseLongMessageBody,
  shouldCollapseLongMessage,
} from "./long-message-body";
import { MessageBodyLinksView } from "./MessageBodyLinksView";
import { EditedLabelView } from "./EditedLabelView";
import { FailedSendRetryChip } from "./FailedSendRetryChip";
import { formatEditedLabel } from "./format-edited-label";
import { formatFailedSendRetryLabel } from "./format-failed-send-retry-label";
import { ReplyQuotePreviewView } from "./ReplyQuotePreviewView";
import { splitReplyQuotedBody } from "./split-reply-quoted-body";
import { MessageReactionChipsView } from "./MessageReactionChipsView";
import { MessageReactionPickerView } from "./MessageReactionPickerView";
import type { MessageReactionEmoji } from "./message-reaction-emoji";
import { buildMessageBubbleOverflowItems } from "./build-message-bubble-overflow-items";
import { MessageBubbleOverflowMenuView } from "./MessageBubbleOverflowMenuView";
import { formatAttachmentFetchBusyCueLabel } from "./format-attachment-fetch-busy-cue-label";
import { formatAttachmentFetchEnabledCueLabel } from "./format-attachment-fetch-enabled-cue-label";
import { formatAttachmentLocalAvailableCueLabel } from "./format-attachment-local-available-cue-label";
import { formatAttachmentPointerCueLabel } from "./format-attachment-pointer-cue-label";
import { formatAttachmentPresentCueLabel } from "./format-attachment-present-cue-label";
import { formatCopyPlaintextAvailableCueLabel } from "./format-copy-plaintext-available-cue-label";
import { formatCopyPlaintextBusyCueLabel } from "./format-copy-plaintext-busy-cue-label";
import { formatDeleteLocalAvailableCueLabel } from "./format-delete-local-available-cue-label";
import { formatDeleteLocalBusyCueLabel } from "./format-delete-local-busy-cue-label";
import { formatDeliveryAcceptedCueLabel } from "./format-delivery-accepted-cue-label";
import { formatDeliveryFailedCueLabel } from "./format-delivery-failed-cue-label";
import { formatDeliveryPendingCueLabel } from "./format-delivery-pending-cue-label";
import { formatLongMessageCollapsedCueLabel } from "./format-long-message-collapsed-cue-label";
import { formatLongMessageCollapsibleCueLabel } from "./format-long-message-collapsible-cue-label";
import { formatLongMessageExpandedCueLabel } from "./format-long-message-expanded-cue-label";
import { formatMessageClockTimestampCueLabel } from "./format-message-clock-timestamp-cue-label";
import { formatMessageCompactDensityCueLabel } from "./format-message-compact-density-cue-label";
import { formatMessageEditedCueLabel } from "./format-message-edited-cue-label";
import { formatMessageIncomingCueLabel } from "./format-message-incoming-cue-label";
import { formatMessageOutgoingCueLabel } from "./format-message-outgoing-cue-label";
import { formatMessageRelativeTimestampCueLabel } from "./format-message-relative-timestamp-cue-label";
import { formatMessageStarredCueLabel } from "./format-message-starred-cue-label";
import { formatOverflowMenuAvailableCueLabel } from "./format-overflow-menu-available-cue-label";
import { formatReactionPickerAvailableCueLabel } from "./format-reaction-picker-available-cue-label";
import { formatReactionPickerOpenCueLabel } from "./format-reaction-picker-open-cue-label";
import { formatReactionsPresentCueLabel } from "./format-reactions-present-cue-label";
import { formatReplyActionAvailableCueLabel } from "./format-reply-action-available-cue-label";
import { formatReplyQuotePresentCueLabel } from "./format-reply-quote-present-cue-label";
import { formatRetryFailedSendAvailableCueLabel } from "./format-retry-failed-send-available-cue-label";
import { formatRetryFailedSendBusyCueLabel } from "./format-retry-failed-send-busy-cue-label";
import { formatSearchHitHighlightCueLabel } from "./format-search-hit-highlight-cue-label";
import { formatStarToggleAvailableCueLabel } from "./format-star-toggle-available-cue-label";
import { formatTimestampPresentCueLabel } from "./format-timestamp-present-cue-label";
import { AttachmentFetchBusyCueView } from "./AttachmentFetchBusyCueView";
import { AttachmentFetchEnabledCueView } from "./AttachmentFetchEnabledCueView";
import { AttachmentLocalAvailableCueView } from "./AttachmentLocalAvailableCueView";
import { AttachmentPointerCueView } from "./AttachmentPointerCueView";
import { AttachmentPresentCueView } from "./AttachmentPresentCueView";
import { CopyPlaintextAvailableCueView } from "./CopyPlaintextAvailableCueView";
import { CopyPlaintextBusyCueView } from "./CopyPlaintextBusyCueView";
import { DeleteLocalAvailableCueView } from "./DeleteLocalAvailableCueView";
import { DeleteLocalBusyCueView } from "./DeleteLocalBusyCueView";
import { DeliveryAcceptedCueView } from "./DeliveryAcceptedCueView";
import { DeliveryFailedCueView } from "./DeliveryFailedCueView";
import { DeliveryPendingCueView } from "./DeliveryPendingCueView";
import { LongMessageCollapsedCueView } from "./LongMessageCollapsedCueView";
import { LongMessageCollapsibleCueView } from "./LongMessageCollapsibleCueView";
import { LongMessageExpandedCueView } from "./LongMessageExpandedCueView";
import { MessageClockTimestampCueView } from "./MessageClockTimestampCueView";
import { MessageCompactDensityCueView } from "./MessageCompactDensityCueView";
import { MessageEditedCueView } from "./MessageEditedCueView";
import { MessageIncomingCueView } from "./MessageIncomingCueView";
import { MessageOutgoingCueView } from "./MessageOutgoingCueView";
import { MessageRelativeTimestampCueView } from "./MessageRelativeTimestampCueView";
import { MessageStarredCueView } from "./MessageStarredCueView";
import { OverflowMenuAvailableCueView } from "./OverflowMenuAvailableCueView";
import { ReactionPickerAvailableCueView } from "./ReactionPickerAvailableCueView";
import { ReactionPickerOpenCueView } from "./ReactionPickerOpenCueView";
import { ReactionsPresentCueView } from "./ReactionsPresentCueView";
import { ReplyActionAvailableCueView } from "./ReplyActionAvailableCueView";
import { ReplyQuotePresentCueView } from "./ReplyQuotePresentCueView";
import { RetryFailedSendAvailableCueView } from "./RetryFailedSendAvailableCueView";
import { RetryFailedSendBusyCueView } from "./RetryFailedSendBusyCueView";
import { SearchHitHighlightCueView } from "./SearchHitHighlightCueView";
import { StarToggleAvailableCueView } from "./StarToggleAvailableCueView";
import { TimestampPresentCueView } from "./TimestampPresentCueView";
import { copyMessagePlaintext } from "../copy-message-plaintext";

/**
 * OB3 / R16 / R83 / R87 / U18 / U19 / U20 / U23 / U26 / U44 / U46 / U47 / U48 / U49 / U50 / U51 / U52 / U53 / U54 / U55 / U56 / U57 / U58 / U59 / U60 / U61 / U62 / U63 / U64 / U65 / U66 / U67 / U68 / U69 / U70 / U71 / U72 / U73 / U74 / U75 / U76 / U77 — presentational message bubble.
 * Props only · no durability owners / voice.
 * U18 edited ≠ edit sync · U19 retry ≠ delivered invent · U20 quote ≠ multiparty reply Pass ·
 * U23/U44 reactions ≠ reaction sync · U26 overflow ≠ delete-everyone · U46 expand · U47 search-hit ·
 * U48 fetch-busy ≠ media upload Pass · U49 starred ≠ star sync Pass · U50 local-attach ≠ media upload Pass ·
 * U51 pending / U52 failed ≠ delivered invent · U53 delete-busy ≠ delete-for-everyone ·
 * U54 copy-busy ≠ peer share invent · U55 retry-busy ≠ delivered invent · U56 pointer ≠ media upload Pass ·
 * U57 compact ≠ settings sync Pass · U58 relative time ≠ clock sync Pass · U59 reply-quote ≠ multiparty reply Pass ·
 * U60 collapsed ≠ edit sync Pass · U61 edited cue ≠ edit sync Pass · U62 reactions ≠ reaction sync Pass ·
 * U63 accepted ≠ delivered invent · U64 attachment-present ≠ media upload Pass · U65 collapsible ≠ edit sync Pass ·
 * U66 fetch-enabled ≠ media upload Pass · U67 reply-available ≠ multiparty reply Pass ·
 * U68 star-available ≠ star sync Pass · U69 copy-available ≠ peer share invent ·
 * U70 delete-available ≠ delete-for-everyone · U71 retry-available ≠ delivered invent ·
 * U72 react-available ≠ reaction sync Pass · U73 more-available ≠ delete-for-everyone ·
 * U74 outgoing ≠ delivered invent · U75 incoming ≠ delivered invent ·
 * U76 timestamp-present ≠ clock sync Pass · U77 clock-time ≠ clock sync Pass.
 */

export type MessageBubbleDensity = "default" | "compact";

export type MessageBubbleAttachmentChip = Readonly<{
  fileName: string;
  quarantineItemId: string;
  /** True when bytes already exist in local quarantine. */
  localAvailable: boolean;
  /** Show Fetch when transport injected and bytes missing locally. */
  fetchEnabled?: boolean;
  fetchBusy?: boolean;
  onFetch?: () => void;
}>;

export type MessageBubbleViewProps = Readonly<{
  id: string;
  body: string;
  direction: "in" | "out";
  deliveryStatus: "accepted" | "failed" | "pending";
  sentAtUnixMs?: number;
  /** R87 — clock vs relative presentational timestamp. */
  timestampMode?: MessageTimestampMode;
  density?: MessageBubbleDensity;
  /** G4 peer CAS — pointer chip · Fetch when missing locally. */
  attachmentChip?: MessageBubbleAttachmentChip;
  /** R57 — device-local delete · ≠ peer remote delete. */
  onDeleteLocal?: () => void;
  deleteLocalBusy?: boolean;
  /** R66 — copy plaintext to device clipboard · ≠ peer share invent. */
  onCopyPlaintext?: () => void;
  copyPlaintextBusy?: boolean;
  /** R70 — local reply / quote composer cue · ≠ multiparty reply Pass. */
  onReplyCue?: () => void;
  /** R75 — device-local star · ≠ wire star sync. */
  starred?: boolean;
  onToggleStar?: () => void;
  /** U11 — brief presentational highlight (e.g. search-hit open). */
  highlighted?: boolean;
  /** U18 — presentational edited-at · ≠ edit sync Pass invent. */
  editedAtUnixMs?: number;
  /** U19 — presentational failed-send retry · ≠ delivered invent. */
  onRetryFailedSend?: () => void;
  retryFailedSendBusy?: boolean;
  /** U23 — device-local reaction chips · ≠ reaction sync Pass. */
  reactions?: Readonly<Partial<Record<string, number>>> | null;
  onToggleReaction?: (emoji: MessageReactionEmoji) => void;
  reactionPickerOpen?: boolean;
  onToggleReactionPicker?: () => void;
}>;

const mapDeliveryStatus = (
  status: MessageBubbleViewProps["deliveryStatus"],
): MessageStatusType => {
  if (status === "failed") {
    return "failed";
  }
  if (status === "pending") {
    return "sending";
  }
  return "accepted";
};

export function MessageBubbleView(props: MessageBubbleViewProps) {
  const outgoing = props.direction === "out";
  const density = props.density ?? "default";
  const compact = density === "compact";
  const [expanded, setExpanded] = useState(false);
  const { quoteSnippet, remainder } = splitReplyQuotedBody(props.body);
  const bodyForDisplay = remainder.length > 0 ? remainder : (quoteSnippet ? "" : props.body);
  const collapsible = shouldCollapseLongMessage(bodyForDisplay);
  const displayBody = collapseLongMessageBody(bodyForDisplay, expanded);
  const editedLabel = formatEditedLabel(props.editedAtUnixMs);
  const retryLabel = formatFailedSendRetryLabel(props.deliveryStatus);
  const overflowItems = buildMessageBubbleOverflowItems({
    canReply: Boolean(props.onReplyCue),
    canCopy: Boolean(props.onCopyPlaintext),
    canStar: Boolean(props.onToggleStar),
    starred: props.starred === true,
    canReact: Boolean(props.onToggleReactionPicker),
    canDeleteLocal: Boolean(props.onDeleteLocal),
  });

  return (
    <div
      data-testid="message-bubble"
      data-message-id={props.id}
      data-density={density}
      data-collapsed={collapsible && !expanded ? "true" : "false"}
      data-expanded={collapsible && expanded ? "true" : "false"}
      data-highlighted={props.highlighted === true ? "true" : "false"}
      className={cn(
        "flex max-w-[min(36rem,72%)] flex-col",
        compact ? "gap-0" : "gap-0.5",
        outgoing ? "self-end items-end" : "self-start items-start",
        props.highlighted === true ? "pt-message-bubble-highlighted" : null,
      )}
    >
      <SearchHitHighlightCueView
        label={formatSearchHitHighlightCueLabel(props.highlighted === true)}
      />
      {outgoing ? (
        <MessageOutgoingCueView label={formatMessageOutgoingCueLabel(true)} />
      ) : null}
      {!outgoing ? (
        <MessageIncomingCueView label={formatMessageIncomingCueLabel(true)} />
      ) : null}
      <MessageStarredCueView
        label={formatMessageStarredCueLabel(props.starred === true)}
        onUnstar={
          props.starred === true && props.onToggleStar
            ? () => {
                props.onToggleStar?.();
              }
            : undefined
        }
      />
      <MessageCompactDensityCueView
        label={formatMessageCompactDensityCueLabel(density)}
      />
      <MessageRelativeTimestampCueView
        label={formatMessageRelativeTimestampCueLabel(props.timestampMode)}
      />
      <MessageClockTimestampCueView
        label={formatMessageClockTimestampCueLabel(props.timestampMode)}
      />
      <button
        type="button"
        className="mt-1 text-[11px] font-medium underline-offset-2 hover:underline text-zinc-600"
        data-testid="message-bubble-copy"
        onClick={() => {
          void (async () => {
            await copyMessagePlaintext(displayBody);
          })();
        }}
      >
        Copy message bubble
      </button>
      <button
        type="button"
        className="mt-1 text-[11px] font-medium underline-offset-2 hover:underline text-zinc-600"
        data-testid="message-bubble-copy-copy"
        onClick={() => {
          void (async () => {
            await copyMessagePlaintext("Copy message bubble");
          })();
        }}
      >
        Copy message bubble copy
      </button>
      <div
        className={cn(
          "rounded-2xl leading-relaxed shadow-sm",
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm",
          outgoing
            ? "bg-gradient-primary text-white"
            : "border border-black/5 bg-gradient-card text-zinc-900 dark:border-white/10 dark:text-zinc-100",
        )}
      >
        <ReplyQuotePresentCueView
          label={formatReplyQuotePresentCueLabel(quoteSnippet)}
        />
        <ReplyQuotePreviewView snippet={quoteSnippet} />
        {displayBody.trim() || !quoteSnippet ? (
          <MessageBodyLinksView body={displayBody} outgoing={outgoing} />
        ) : null}
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="message-bubble-body-copy"
            onClick={(event) => {
              event.stopPropagation();
              void (async () => {
                await copyMessagePlaintext(displayBody);
              })();
            }}
          >
            Copy body
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="message-bubble-body-copy-copy"
            onClick={(event) => {
              event.stopPropagation();
              void (async () => {
                await copyMessagePlaintext("Copy body");
              })();
            }}
          >
            Copy body-copy action
          </Button>
        </div>
        {collapsible ? (
          <LongMessageCollapsibleCueView
            label={formatLongMessageCollapsibleCueLabel(collapsible)}
          />
        ) : null}
        {collapsible ? (
          <LongMessageCollapsedCueView
            label={formatLongMessageCollapsedCueLabel(collapsible && !expanded)}
            onExpand={
              !expanded
                ? () => {
                    setExpanded(true);
                  }
                : undefined
            }
          />
        ) : null}
        {collapsible ? (
          <LongMessageExpandedCueView
            label={formatLongMessageExpandedCueLabel(expanded)}
            onCollapse={
              expanded
                ? () => {
                    setExpanded(false);
                  }
                : undefined
            }
          />
        ) : null}
        {collapsible ? (
          <><button
            type="button"
            className={cn(
              "mt-1 text-[11px] font-medium underline-offset-2 hover:underline",
              outgoing ? "text-white/90" : "text-zinc-600 dark:text-zinc-300",
            )}
            data-testid="message-body-expand"
            data-message-id={props.id}
            data-expanded={expanded ? "true" : "false"}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Less" : "More"}
          </button>
          <button
            type="button"
            className={cn(
              "mt-1 ml-2 text-[11px] font-medium underline-offset-2 hover:underline",
              outgoing ? "text-white/90" : "text-zinc-600 dark:text-zinc-300",
            )}
            data-testid="message-body-expand-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                const text = expanded ? "Less" : "More";
                await copyMessagePlaintext(text);
              })();
            }}
          >
            Copy expand
          </button>
          <button
            type="button"
            className={cn(
              "mt-1 ml-2 text-[11px] font-medium underline-offset-2 hover:underline",
              outgoing ? "text-white/90" : "text-zinc-600 dark:text-zinc-300",
            )}
            data-testid="message-body-expand-copy-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                await copyMessagePlaintext("Copy expand");
              })();
            }}
          >
            Copy body-expand-copy action
          </button></>
        ) : null}
        {props.attachmentChip ? (
          <div
            className={cn(
              "mt-1.5 flex flex-wrap items-center gap-2 border-t pt-1.5",
              outgoing ? "border-white/20" : "border-black/10 dark:border-white/10",
            )}
            data-testid="message-attachment-chip"
            data-local={props.attachmentChip.localAvailable ? "true" : "false"}
          >
            <AttachmentPresentCueView
              label={formatAttachmentPresentCueLabel(true)}
            />
            <span className={cn("text-[11px]", compact ? "opacity-90" : "opacity-80")} data-testid="message-attachment-chip-label">
              {props.attachmentChip.localAvailable
                ? `Local · ${props.attachmentChip.fileName}`
                : `Pointer · ${props.attachmentChip.fileName}`}
            </span>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="message-attachment-chip-label-copy"
                onClick={(event) => {
                  event.stopPropagation();
                  void (async () => {
                    await copyMessagePlaintext((props.attachmentChip!.localAvailable ? `Local · ${props.attachmentChip!.fileName}` : `Pointer · ${props.attachmentChip!.fileName}`));
                  })();
                }}
              >
                Copy label
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="message-attachment-chip-label-copy-copy"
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
            <button
              type="button"
              className={cn(
                "rounded px-2 py-0.5 text-[11px] font-medium",
                outgoing
                  ? "bg-white/20 text-white hover:bg-white/30"
                  : "bg-zinc-900/10 text-zinc-900 hover:bg-zinc-900/15 dark:bg-white/10 dark:text-zinc-100",
              )}
              data-testid="message-attachment-chip-copy"
              onClick={() => {
                void (async () => {
                  const text = props.attachmentChip!.localAvailable
                    ? `Local · ${props.attachmentChip!.fileName}`
                    : `Pointer · ${props.attachmentChip!.fileName}`;
                  await copyMessagePlaintext(text);
                })();
              }}
            >
              Copy chip
            </button>
            <button
              type="button"
              className={cn(
                "rounded px-2 py-0.5 text-[11px] font-medium",
                outgoing
                  ? "bg-white/20 text-white hover:bg-white/30"
                  : "bg-zinc-900/10 text-zinc-900 hover:bg-zinc-900/15 dark:bg-white/10 dark:text-zinc-100",
              )}
              data-testid="message-attachment-chip-copy-copy"
              data-message-id={props.id}
              onClick={() => {
                void (async () => {
                  await copyMessagePlaintext("Copy chip");
                })();
              }}
            >
              Copy attachment-chip-copy action
            </button>
            <AttachmentLocalAvailableCueView
              label={formatAttachmentLocalAvailableCueLabel(
                props.attachmentChip.localAvailable === true,
              )}
            />
            <AttachmentPointerCueView
              label={formatAttachmentPointerCueLabel(
                props.attachmentChip.localAvailable !== true,
              )}
            />
            <AttachmentFetchBusyCueView
              label={formatAttachmentFetchBusyCueLabel(props.attachmentChip.fetchBusy === true)}
            />
            {props.attachmentChip.fetchEnabled && !props.attachmentChip.localAvailable ? (
              <AttachmentFetchEnabledCueView
                label={formatAttachmentFetchEnabledCueLabel(true)}
              />
            ) : null}
            {props.attachmentChip.fetchEnabled && !props.attachmentChip.localAvailable ? (
              <>
              <button
                type="button"
                className={cn(
                  "rounded px-2 py-0.5 text-[11px] font-medium",
                  outgoing
                    ? "bg-white/20 text-white hover:bg-white/30"
                    : "bg-zinc-900/10 text-zinc-900 hover:bg-zinc-900/15 dark:bg-white/10 dark:text-zinc-100",
                )}
                data-testid="message-cas-fetch"
                disabled={props.attachmentChip.fetchBusy}
                onClick={() => {
                  props.attachmentChip?.onFetch?.();
                }}
              >
                {props.attachmentChip.fetchBusy ? "Fetching…" : "Fetch"}
              </button>
              <button
                type="button"
                className={cn(
                  "rounded px-2 py-0.5 text-[11px] font-medium",
                  outgoing
                    ? "bg-white/20 text-white hover:bg-white/30"
                    : "bg-zinc-900/10 text-zinc-900 hover:bg-zinc-900/15 dark:bg-white/10 dark:text-zinc-100",
                )}
                data-testid="message-cas-fetch-copy"
                onClick={() => {
                  void (async () => {
                    const text = props.attachmentChip!.fetchBusy ? "Fetching…" : "Fetch";
                    await copyMessagePlaintext(text);
                  })();
                }}
              >
                Copy fetch action
              </button>
              <button
                type="button"
                className={cn(
                  "rounded px-2 py-0.5 text-[11px] font-medium",
                  outgoing
                    ? "bg-white/20 text-white hover:bg-white/30"
                    : "bg-zinc-900/10 text-zinc-900 hover:bg-zinc-900/15 dark:bg-white/10 dark:text-zinc-100",
                )}
                data-testid="message-cas-fetch-copy-copy"
                data-message-id={props.id}
                onClick={() => {
                  void (async () => {
                    await copyMessagePlaintext("Copy fetch action");
                  })();
                }}
              >
                Copy cas-fetch-copy action
              </button>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="flex items-center gap-1.5 px-1">
        {typeof props.sentAtUnixMs === "number" ? (
          <TimestampPresentCueView
            label={formatTimestampPresentCueLabel(true)}
          />
        ) : null}
        {typeof props.sentAtUnixMs === "number" ? (
          <>
          <span
            className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400"
            data-testid="message-timestamp"
            data-mode={props.timestampMode ?? "clock"}
          >
            {formatMessageTimestamp(
              props.sentAtUnixMs,
              props.timestampMode ?? "clock",
            )}
          </span>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-timestamp-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                const text = formatMessageTimestamp(
                  props.sentAtUnixMs!,
                  props.timestampMode ?? "clock",
                );
                await copyMessagePlaintext(text);
              })();
            }}
          >
            Copy time
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-timestamp-copy-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                await copyMessagePlaintext("Copy time");
              })();
            }}
          >
            Copy timestamp-copy action
          </button>
          </>
        ) : null}
        <MessageEditedCueView
          label={formatMessageEditedCueLabel(props.editedAtUnixMs)}
        />
        <EditedLabelView label={editedLabel} />
        {outgoing ? (
          <DeliveryPendingCueView
            label={formatDeliveryPendingCueLabel(props.deliveryStatus)}
          />
        ) : null}
        {outgoing ? (
          <DeliveryFailedCueView
            label={formatDeliveryFailedCueLabel(props.deliveryStatus)}
          />
        ) : null}
        {outgoing ? (
          <DeliveryAcceptedCueView
            label={formatDeliveryAcceptedCueLabel(props.deliveryStatus)}
          />
        ) : null}
        {outgoing ? (
          <MessageStatus status={mapDeliveryStatus(props.deliveryStatus)} size="small" />
        ) : null}
        <RetryFailedSendBusyCueView
          label={formatRetryFailedSendBusyCueLabel(props.retryFailedSendBusy === true)}
        />
        {outgoing && props.onRetryFailedSend && retryLabel ? (
          <RetryFailedSendAvailableCueView
            label={formatRetryFailedSendAvailableCueLabel(true)}
          />
        ) : null}
        {outgoing && props.onRetryFailedSend && retryLabel ? (
          <FailedSendRetryChip
            label={retryLabel}
            onRetry={props.onRetryFailedSend}
            busy={props.retryFailedSendBusy}
          />
        ) : null}
        {overflowItems.length > 0 ? (
          <OverflowMenuAvailableCueView
            label={formatOverflowMenuAvailableCueLabel(true)}
          />
        ) : null}
        <MessageBubbleOverflowMenuView
          items={overflowItems}
          disabled={props.deleteLocalBusy === true || props.copyPlaintextBusy === true}
          onAction={(id) => {
            if (id === "reply") {
              props.onReplyCue?.();
              return;
            }
            if (id === "copy") {
              props.onCopyPlaintext?.();
              return;
            }
            if (id === "star") {
              props.onToggleStar?.();
              return;
            }
            if (id === "react") {
              props.onToggleReactionPicker?.();
              return;
            }
            if (id === "deleteLocal") {
              props.onDeleteLocal?.();
            }
          }}
        />
        <ReactionsPresentCueView
          label={formatReactionsPresentCueLabel(props.reactions)}
        />
        <MessageReactionChipsView
          reactions={props.reactions}
          outgoing={outgoing}
          onToggle={props.onToggleReaction}
        />
        {props.onToggleReactionPicker ? (
          <ReactionPickerAvailableCueView
            label={formatReactionPickerAvailableCueLabel(true)}
          />
        ) : null}
        {props.onToggleReactionPicker ? (
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-reaction-picker-toggle"
            data-message-id={props.id}
            data-open={props.reactionPickerOpen === true ? "true" : "false"}
            onClick={() => {
              props.onToggleReactionPicker?.();
            }}
          >
            React
          </button>
        ) : null}
        <ReactionPickerOpenCueView
          label={formatReactionPickerOpenCueLabel(props.reactionPickerOpen === true)}
          onClose={
            props.reactionPickerOpen === true
              ? () => {
                  props.onToggleReactionPicker?.();
                }
              : undefined
          }
        />
        {props.reactionPickerOpen === true && props.onToggleReaction ? (
          <MessageReactionPickerView
            onSelect={(emoji) => {
              props.onToggleReaction?.(emoji);
            }}
          />
        ) : null}
        {props.onReplyCue ? (
          <ReplyActionAvailableCueView
            label={formatReplyActionAvailableCueLabel(true)}
          />
        ) : null}
        {props.onReplyCue ? (
          <><button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-reply-cue"
            data-message-id={props.id}
            onClick={() => {
              props.onReplyCue?.();
            }}
          >
            Reply
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-reply-cue-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                await copyMessagePlaintext("Reply");
              })();
            }}
          >
            Copy reply
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-reply-cue-copy-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                await copyMessagePlaintext("Copy reply");
              })();
            }}
          >
            Copy reply-cue-copy action
          </button></>
        ) : null}
        {props.onToggleStar ? (
          <StarToggleAvailableCueView
            label={formatStarToggleAvailableCueLabel(true)}
          />
        ) : null}
        {props.onToggleStar ? (
          <><button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-star-toggle"
            data-message-id={props.id}
            data-starred={props.starred === true ? "true" : "false"}
            onClick={() => {
              props.onToggleStar?.();
            }}
          >
            {props.starred === true ? "Unstar" : "Star"}
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-star-toggle-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                const text = props.starred === true ? "Unstar" : "Star";
                await copyMessagePlaintext(text);
              })();
            }}
          >
            Copy star
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-star-toggle-copy-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                await copyMessagePlaintext("Copy star");
              })();
            }}
          >
            Copy star-toggle-copy action
          </button></>
        ) : null}
        <CopyPlaintextBusyCueView
          label={formatCopyPlaintextBusyCueLabel(props.copyPlaintextBusy === true)}
        />
        {props.onCopyPlaintext ? (
          <CopyPlaintextAvailableCueView
            label={formatCopyPlaintextAvailableCueLabel(true)}
          />
        ) : null}
        {props.onCopyPlaintext ? (
          <><button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-copy-plaintext"
            data-message-id={props.id}
            disabled={props.copyPlaintextBusy}
            onClick={() => {
              props.onCopyPlaintext?.();
            }}
          >
            {props.copyPlaintextBusy ? "Copying…" : "Copy"}
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-copy-plaintext-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                const text = props.copyPlaintextBusy ? "Copying…" : "Copy";
                await copyMessagePlaintext(text);
              })();
            }}
          >
            Copy copy action
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-copy-plaintext-copy-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                await copyMessagePlaintext("Copy copy action");
              })();
            }}
          >
            Copy copy-plaintext-copy action
          </button></>
        ) : null}
        <DeleteLocalBusyCueView
          label={formatDeleteLocalBusyCueLabel(props.deleteLocalBusy === true)}
        />
        {props.onDeleteLocal ? (
          <DeleteLocalAvailableCueView
            label={formatDeleteLocalAvailableCueLabel(true)}
          />
        ) : null}
        {props.onDeleteLocal ? (
          <><button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-delete-local"
            data-message-id={props.id}
            disabled={props.deleteLocalBusy}
            onClick={() => {
              props.onDeleteLocal?.();
            }}
          >
            {props.deleteLocalBusy ? "Deleting…" : "Delete local"}
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-delete-local-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                const text = props.deleteLocalBusy ? "Deleting…" : "Delete local";
                await copyMessagePlaintext(text);
              })();
            }}
          >
            Copy delete
          </button>
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-delete-local-copy-copy"
            data-message-id={props.id}
            onClick={() => {
              void (async () => {
                await copyMessagePlaintext("Copy delete");
              })();
            }}
          >
            Copy delete-local-copy action
          </button></>
        ) : null}
      </div>
    </div>
  );
}
