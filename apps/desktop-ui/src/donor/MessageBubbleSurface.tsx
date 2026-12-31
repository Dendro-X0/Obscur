/**
 * U6 / V3 / MF3 / MB1 — presentational message bubble (donor densify).
 * Side ⋯ / react · meta inside bubble · YOU/peer identity · ≠ Soft L3 invent · ≠ Tor Verified.
 */

import { useEffect, useRef, useState } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { MessageStatus, type MessageStatusType } from "@dweb/ui-kit/message-status";
import { MESSENGER_FIDELITY_WAVE3_STAMP } from "../messenger-fidelity-wave3";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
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
import { ComposerAnchoredFloat } from "./ComposerAnchoredFloat";
import { EditedLabelSurface } from "./EditedLabelSurface";
import { FailedSendRetrySurface } from "./FailedSendRetrySurface";
import { MessageBodyLinksSurface } from "./MessageBodyLinksSurface";
import { MessageOverflowMenuSurface } from "./MessageOverflowMenuSurface";
import { MessageReactionChipsSurface } from "./MessageReactionChipsSurface";
import { MessageReactionPickerSurface } from "./MessageReactionPickerSurface";
import { ReplyQuotePreviewSurface } from "./ReplyQuotePreviewSurface";
import { ThreadAttachmentCard } from "../storage/ThreadAttachmentCard";

export type MessageBubbleSurfaceDensity = "default" | "compact";

export type MessageBubbleSurfaceAttachmentChip = Readonly<{
  fileName: string;
  quarantineItemId: string;
  mimeType?: string | null;
  localAvailable: boolean;
  previewUrl?: string | null;
  fetchEnabled?: boolean;
  fetchBusy?: boolean;
  onFetch?: () => void;
  onOpenPreview?: () => void;
  onSaveToVaultHonesty?: () => void;
  onPlayerStatus?: (message: string) => void;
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
  /** MB1 — donor identity densify · real avatarUrl only · ≠ invent remote face. */
  showIdentity?: boolean;
  peerLabel?: string | null;
  avatarUrl?: string | null;
  className?: string;
}>;

const mapDeliveryStatus = (
  status: MessageBubbleSurfaceProps["deliveryStatus"],
): MessageStatusType => {
  if (status === "failed") return "failed";
  if (status === "pending") return "sending";
  return "accepted";
};

const identityInitial = (label: string): string => {
  const trimmed = label.trim();
  if (!trimmed) return "?";
  return trimmed[0]!.toUpperCase();
};

/** Keep side ⋯ / react dock hot while the pointer crosses the gap or aims a control. */
const MESSAGE_SIDE_ACTIONS_LINGER_MS = 700;

export function MessageBubbleSurface(props: MessageBubbleSurfaceProps) {
  const outgoing = props.direction === "out";
  const density = props.density ?? "default";
  const compact = density === "compact";
  const [expanded, setExpanded] = useState(false);
  const [sideActionsHot, setSideActionsHot] = useState(false);
  const sideActionsLeaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reactionToggleRef = useRef<HTMLSpanElement | null>(null);

  const clearSideActionsLeaveTimer = () => {
    if (sideActionsLeaveTimerRef.current != null) {
      clearTimeout(sideActionsLeaveTimerRef.current);
      sideActionsLeaveTimerRef.current = null;
    }
  };

  const armSideActionsHot = () => {
    clearSideActionsLeaveTimer();
    setSideActionsHot(true);
  };

  const scheduleSideActionsCold = () => {
    clearSideActionsLeaveTimer();
    sideActionsLeaveTimerRef.current = setTimeout(() => {
      sideActionsLeaveTimerRef.current = null;
      setSideActionsHot(false);
    }, MESSAGE_SIDE_ACTIONS_LINGER_MS);
  };

  useEffect(() => () => {
    clearSideActionsLeaveTimer();
  }, []);
  const { quoteSnippet, remainder } = splitReplyQuotedBody(props.body);
  const bodyForDisplay = remainder.length > 0 ? remainder : (quoteSnippet ? "" : props.body);
  /** Wire body is `Attachment: file` — chip owns the single filename label. */
  const attachmentFileName = (props.attachmentChip?.fileName ?? "").trim();
  const bodyIsAttachmentMarker = Boolean(
    attachmentFileName
    && bodyForDisplay.trim().toLowerCase() === `attachment: ${attachmentFileName}`.toLowerCase(),
  );
  const bodyForBubble = bodyIsAttachmentMarker ? "" : bodyForDisplay;
  const collapsible = shouldCollapseLongMessage(bodyForBubble);
  const displayBody = collapseLongMessageBody(bodyForBubble, expanded);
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
  const showSideActions = overflowItems.length > 0 || Boolean(props.onToggleReactionPicker);
  const sideActionsPinned = sideActionsHot || props.reactionPickerOpen === true;
  const showIdentity = props.showIdentity === true;
  const peerLabel = (props.peerLabel ?? "").trim();
  const identityLabel = outgoing ? "YOU" : (peerLabel || "Peer");
  const avatarUrl = (props.avatarUrl ?? "").trim();

  const avatar = showIdentity ? (
    <span
      className="message-bubble-avatar"
      data-testid="message-bubble-avatar"
      data-has-url={avatarUrl ? "true" : "false"}
      aria-hidden={avatarUrl ? undefined : true}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt=""
          className="message-bubble-avatar-img"
          data-testid="message-bubble-avatar-img"
        />
      ) : (
        <span data-testid="message-bubble-avatar-initial">
          {identityInitial(identityLabel)}
        </span>
      )}
    </span>
  ) : null;

  return (
    <div
      data-testid="message-bubble"
      data-message-id={props.id}
      data-obscur-visual={`v3 ${MESSENGER_FIDELITY_WAVE3_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-u6-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-mf3={MESSENGER_FIDELITY_WAVE3_STAMP}
      data-density={density}
      data-collapsed={collapsible && !expanded ? "true" : "false"}
      data-expanded={collapsible && expanded ? "true" : "false"}
      data-highlighted={props.highlighted === true ? "true" : "false"}
      data-direction={props.direction}
      data-identity={showIdentity ? "true" : "false"}
      className={cn(
        "message-bubble-surface flex w-fit max-w-full flex-col",
        compact ? "gap-0" : "gap-0.5",
        outgoing ? "self-end items-end" : "self-start items-start",
        props.highlighted === true ? "pt-message-bubble-highlighted" : null,
        props.className,
      )}
    >
      <div
        className="message-bubble-cluster"
        data-direction={props.direction}
        data-testid="message-bubble-cluster"
      >
        <div
          className="message-bubble-with-avatar"
          data-direction={props.direction}
        >
          {avatar}
          {/* Stack keeps YOU / peerLabel flush with the bubble edge (≠ over avatar). */}
          <div
            className="message-bubble-stack"
            data-direction={props.direction}
            data-testid="message-bubble-stack"
          >
            {showIdentity ? (
              <div
                className="message-bubble-identity"
                data-testid="message-bubble-identity"
                data-direction={props.direction}
              >
                <span
                  className="message-bubble-identity-label"
                  data-testid="message-bubble-identity-label"
                >
                  {identityLabel}
                </span>
              </div>
            ) : null}
            <div
              className="message-bubble-row"
              data-direction={props.direction}
              data-side-actions={showSideActions ? "true" : "false"}
              data-actions-hot={sideActionsPinned ? "true" : "false"}
              onMouseEnter={showSideActions ? armSideActionsHot : undefined}
              onMouseLeave={showSideActions ? scheduleSideActionsCold : undefined}
              onFocusCapture={showSideActions ? armSideActionsHot : undefined}
              onBlurCapture={showSideActions ? ((event) => {
                const next = event.relatedTarget;
                if (next instanceof Node && event.currentTarget.contains(next)) {
                  return;
                }
                scheduleSideActionsCold();
              }) : undefined}
            >
            <div
              className={cn(
                /* MB1 pixel · 1rem stadium · quiet hairline · dual-theme tokens */
                "message-bubble-body message-bubble-body--pb8v1 rounded-2xl leading-relaxed",
                props.attachmentChip && !bodyForBubble.trim() && !quoteSnippet
                  ? "message-bubble-body--attachment-only px-2.5 py-2 text-sm"
                  : compact
                    ? "px-2.5 py-2 text-xs"
                    : "px-3.5 py-2.5 text-sm",
                outgoing
                  ? "rounded-br-md bg-gradient-primary text-primary-foreground"
                  : "rounded-bl-md border border-[color-mix(in_oklch,var(--border)_55%,transparent)] bg-gradient-card text-foreground",
              )}
              data-attachment-only={
                props.attachmentChip && !bodyForBubble.trim() && !quoteSnippet
                  ? "true"
                  : "false"
              }
            >
              <ReplyQuotePreviewSurface snippet={quoteSnippet} />
              {displayBody.trim() ? (
                <MessageBodyLinksSurface
                  body={displayBody}
                  outgoing={outgoing}
                  className="message-bubble-body-text"
                />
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
                    "message-attachment-chip",
                    bodyForBubble.trim() || quoteSnippet
                      ? cn(
                        "mt-1.5 border-t pt-1.5",
                        outgoing ? "border-white/20" : "border-black/10 dark:border-white/10",
                      )
                      : null,
                  )}
                  data-testid="message-attachment-chip"
                  data-local={props.attachmentChip.localAvailable ? "true" : "false"}
                >
                  <p
                    className={cn(
                      "message-attachment-chip-label mb-1.5 text-[12px] font-medium leading-snug",
                      outgoing ? "text-white/95" : "text-foreground",
                    )}
                    data-testid="message-attachment-chip-label"
                  >
                    Attachment: {props.attachmentChip.fileName}
                  </p>
                  <ThreadAttachmentCard
                    fileName={props.attachmentChip.fileName}
                    mimeType={props.attachmentChip.mimeType}
                    localAvailable={props.attachmentChip.localAvailable}
                    previewUrl={props.attachmentChip.previewUrl}
                    fetchEnabled={props.attachmentChip.fetchEnabled}
                    fetchBusy={props.attachmentChip.fetchBusy}
                    onFetch={props.attachmentChip.onFetch}
                    onOpenPreview={props.attachmentChip.onOpenPreview}
                    onSaveToVaultHonesty={props.attachmentChip.onSaveToVaultHonesty}
                    onPlayerStatus={props.attachmentChip.onPlayerStatus}
                  />
                  {props.attachmentChip.fetchEnabled && !props.attachmentChip.localAvailable ? (
                    <button
                      type="button"
                      className="sr-only"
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
              <div
                className={cn(
                  "message-bubble-meta-inside",
                  "message-bubble-meta-inside--mf3",
                  outgoing ? "message-bubble-meta-inside--out" : "message-bubble-meta-inside--in",
                )}
              >
                {typeof props.sentAtUnixMs === "number" ? (
                  <span
                    className="text-[10px] font-medium tabular-nums tracking-tight"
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
                {props.starred === true ? (
                  <span
                    className={cn(
                      "text-[10px] font-medium",
                      outgoing ? "text-amber-200" : "text-amber-600",
                    )}
                    data-testid="message-starred-mark"
                  >
                    ★
                  </span>
                ) : null}
              </div>
            </div>
            {showSideActions ? (
              <div
                className="message-bubble-side-actions"
                data-testid="message-bubble-side-actions"
                data-open={props.reactionPickerOpen === true ? "true" : "false"}
                data-hot={sideActionsPinned ? "true" : "false"}
                onMouseEnter={armSideActionsHot}
                onMouseLeave={scheduleSideActionsCold}
              >
                <MessageOverflowMenuSurface
                  items={overflowItems}
                  variant="side"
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
                {props.onToggleReactionPicker ? (
                  <span ref={reactionToggleRef} className="inline-flex">
                    <button
                      type="button"
                      className="message-bubble-side-btn"
                      data-testid="message-reaction-picker-toggle"
                      data-message-id={props.id}
                      data-open={props.reactionPickerOpen === true ? "true" : "false"}
                      aria-label="React"
                      aria-pressed={props.reactionPickerOpen === true}
                      onClick={() => {
                        props.onToggleReactionPicker?.();
                      }}
                    >
                      <span aria-hidden>🙂</span>
                    </button>
                  </span>
                ) : null}
              </div>
            ) : null}
            </div>
          </div>
        </div>
      </div>
      {props.onEditLocal ? (
        <button
          type="button"
          className="sr-only"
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
      {props.onToggleReaction ? (
        <ComposerAnchoredFloat
          open={props.reactionPickerOpen === true}
          anchorRef={reactionToggleRef}
          testId="message-reaction-picker-float"
          className="pt-message-reaction-float"
          widthPx={260}
          gapPx={6}
        >
          <MessageReactionPickerSurface
            onSelect={(emoji) => {
              props.onToggleReaction?.(emoji);
            }}
          />
        </ComposerAnchoredFloat>
      ) : null}
    </div>
  );
}
