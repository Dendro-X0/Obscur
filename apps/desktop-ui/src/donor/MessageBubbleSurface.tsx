/**
 * U6 / U8 / U10 — presentational message bubble (PWA message-list bubble donor pattern).
 * Props only · U8 overflow/picker/chips · U10 edited/retry/quote · ≠ Soft L3 invent.
 */

import { useState } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { MessageStatus, type MessageStatusType } from "@dweb/ui-kit/message-status";
import { buildMessageBubbleOverflowItems } from "../private-trust/chrome/build-message-bubble-overflow-items";
import { formatEditedLabel } from "../private-trust/chrome/format-edited-label";
import { formatFailedSendRetryLabel } from "../private-trust/chrome/format-failed-send-retry-label";
import {
  formatMessageTimestamp,
  type MessageTimestampMode,
} from "../private-trust/chrome/format-message-timestamp";
import {
  collapseLongMessageBody,
  shouldCollapseLongMessage,
} from "../private-trust/chrome/long-message-body";
import type { MessageReactionEmoji } from "../private-trust/chrome/message-reaction-emoji";
import { splitReplyQuotedBody } from "../private-trust/chrome/split-reply-quoted-body";
import { EditedLabelSurface } from "./EditedLabelSurface";
import { FailedSendRetrySurface } from "./FailedSendRetrySurface";
import { MessageBodyLinksSurface } from "./MessageBodyLinksSurface";
import { MessageOverflowMenuSurface } from "./MessageOverflowMenuSurface";
import { MessageReactionChipsSurface } from "./MessageReactionChipsSurface";
import { MessageReactionPickerSurface } from "./MessageReactionPickerSurface";
import { ReplyQuotePreviewSurface } from "./ReplyQuotePreviewSurface";

export type MessageBubbleSurfaceDensity = "default" | "compact";

export type MessageBubbleSurfaceAttachmentChip = Readonly<{
  fileName: string;
  quarantineItemId: string;
  localAvailable: boolean;
  fetchEnabled?: boolean;
  fetchBusy?: boolean;
  onFetch?: () => void;
}>;

export type MessageBubbleSurfaceProps = Readonly<{
  id: string;
  body: string;
  direction: "in" | "out";
  deliveryStatus: "accepted" | "failed" | "pending";
  sentAtUnixMs?: number;
  timestampMode?: MessageTimestampMode;
  density?: MessageBubbleSurfaceDensity;
  attachmentChip?: MessageBubbleSurfaceAttachmentChip;
  onDeleteLocal?: () => void;
  deleteLocalBusy?: boolean;
  /** F1b — device-local edit · ≠ edit sync Pass. */
  onEditLocal?: () => void;
  editLocalBusy?: boolean;
  onCopyPlaintext?: () => void;
  copyPlaintextBusy?: boolean;
  onReplyCue?: () => void;
  starred?: boolean;
  onToggleStar?: () => void;
  highlighted?: boolean;
  editedAtUnixMs?: number;
  onRetryFailedSend?: () => void;
  retryFailedSendBusy?: boolean;
  reactions?: Readonly<Partial<Record<string, number>>> | null;
  onToggleReaction?: (emoji: MessageReactionEmoji) => void;
  reactionPickerOpen?: boolean;
  onToggleReactionPicker?: () => void;
  className?: string;
}>;

const mapDeliveryStatus = (
  status: MessageBubbleSurfaceProps["deliveryStatus"],
): MessageStatusType => {
  if (status === "failed") return "failed";
  if (status === "pending") return "sending";
  return "accepted";
};

export function MessageBubbleSurface(props: MessageBubbleSurfaceProps) {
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
    canEditLocal: Boolean(props.onEditLocal),
    canDeleteLocal: Boolean(props.onDeleteLocal),
  });

  return (
    <div
      data-testid="message-bubble"
      data-message-id={props.id}
      data-obscur-visual="v3"
      data-u6-donor="true"
      data-density={density}
      data-collapsed={collapsible && !expanded ? "true" : "false"}
      data-expanded={collapsible && expanded ? "true" : "false"}
      data-highlighted={props.highlighted === true ? "true" : "false"}
      className={cn(
        "message-bubble-surface flex max-w-[85%] flex-col",
        compact ? "gap-0" : "gap-0.5",
        outgoing ? "self-end items-end" : "self-start items-start",
        props.highlighted === true ? "pt-message-bubble-highlighted" : null,
        props.className,
      )}
    >
      <div
        className={cn(
          "rounded-2xl leading-relaxed shadow-sm",
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm",
          outgoing
            ? "bg-gradient-primary text-white"
            : "border border-black/5 bg-gradient-card text-zinc-900 dark:border-white/10 dark:text-zinc-100",
        )}
      >
        <ReplyQuotePreviewSurface snippet={quoteSnippet} />
        {displayBody.trim() || !quoteSnippet ? (
          <MessageBodyLinksSurface body={displayBody} outgoing={outgoing} />
        ) : null}
        {collapsible ? (
          <button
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
            <span
              className={cn("text-[11px]", compact ? "opacity-90" : "opacity-80")}
              data-testid="message-attachment-chip-label"
            >
              {props.attachmentChip.localAvailable
                ? `Local · ${props.attachmentChip.fileName}`
                : `Pointer · ${props.attachmentChip.fileName}`}
            </span>
            {props.attachmentChip.fetchEnabled && !props.attachmentChip.localAvailable ? (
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
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-1.5 px-1">
        {typeof props.sentAtUnixMs === "number" ? (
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
        ) : null}
        <EditedLabelSurface label={editedLabel} />
        {outgoing ? (
          <MessageStatus status={mapDeliveryStatus(props.deliveryStatus)} size="small" />
        ) : null}
        {outgoing && props.onRetryFailedSend && retryLabel ? (
          <FailedSendRetrySurface
            label={retryLabel}
            onRetry={props.onRetryFailedSend}
            busy={props.retryFailedSendBusy}
          />
        ) : null}
        <MessageOverflowMenuSurface
          items={overflowItems}
          disabled={
            props.deleteLocalBusy === true
            || props.editLocalBusy === true
            || props.copyPlaintextBusy === true
          }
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
            if (id === "editLocal") {
              props.onEditLocal?.();
              return;
            }
            if (id === "deleteLocal") {
              props.onDeleteLocal?.();
            }
          }}
        />
        {props.onEditLocal ? (
          <button
            type="button"
            className="text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
            data-testid="message-edit-local"
            data-message-id={props.id}
            disabled={props.editLocalBusy === true || props.deleteLocalBusy === true}
            onClick={() => {
              props.onEditLocal?.();
            }}
          >
            {props.editLocalBusy === true ? "Editing…" : "Edit local"}
          </button>
        ) : null}
        <MessageReactionChipsSurface
          reactions={props.reactions}
          outgoing={outgoing}
          onToggle={props.onToggleReaction}
        />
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
        {props.reactionPickerOpen === true && props.onToggleReaction ? (
          <MessageReactionPickerSurface
            onSelect={(emoji) => {
              props.onToggleReaction?.(emoji);
            }}
          />
        ) : null}
        {props.starred === true ? (
          <span className="text-[10px] font-medium text-amber-600" data-testid="message-starred-mark">
            Starred
          </span>
        ) : null}
      </div>
    </div>
  );
}
