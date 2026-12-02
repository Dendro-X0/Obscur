import { useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Textarea } from "@dweb/ui-kit/textarea";
import { cn } from "@dweb/ui-kit/cn";
import { copyMessagePlaintext } from "../copy-message-plaintext";
import {
  ComposerPendingAttachmentsSurface,
  type ComposerPendingAttachmentItem,
} from "../../donor/ComposerPendingAttachmentsSurface";
import { ComposerQuickEmojiSurface } from "../../donor/ComposerQuickEmojiSurface";
import { ActiveReplySummarySurface } from "../../donor/ActiveReplySummarySurface";
import { ComposerReplyBarSurface } from "../../donor/ComposerReplyBarSurface";
import { ComposerTransportStatusSurface } from "../../donor/ComposerTransportStatusSurface";
import { ProductStatusStrip } from "./ProductStatusStrip";
import type { ComposerTransportStatusTone } from "./format-composer-relay-status-label";
import type { MessageReactionEmoji } from "./message-reaction-emoji";

/**
 * OB3 / M1d / R7 / R16 / R244 / R287 / R304 / R310 / U21 / U22 / U24 / U33 / U39 / U41 / U43 —
 * CV1 product composer · Copy / cue theater retired · ≠ invent Pass · ≠ MainShell.
 */

export type ComposerDensity = "default" | "compact";

export type ComposerReplyCue = Readonly<{
  messageId: string;
  snippet: string;
}>;

export type ComposerViewProps = Readonly<{
  draft: string;
  onDraftChange: (value: string) => void;
  onSend: () => void | Promise<void>;
  disabled?: boolean;
  busy?: boolean;
  placeholder?: string;
  statusLine?: string | null;
  /** R244 — feedback after copying draft / status. */
  onStatusLineChange?: (next: string) => void;
  density?: ComposerDensity;
  /** M1d — optional attach control (file pick handled by parent). */
  onAttachClick?: () => void;
  attachDisabled?: boolean;
  /** U3 — safe-area bottom padding on narrow thread. */
  safeBottom?: boolean;
  /** R70 — local reply / quote cue chrome. */
  replyCue?: ComposerReplyCue | null;
  onClearReplyCue?: () => void;
  /** U21 — staged files before quarantine attach. */
  pendingAttachments?: ReadonlyArray<ComposerPendingAttachmentItem>;
  onRemovePendingAttachment?: (id: string) => void;
  onFlushPendingAttachments?: () => void | Promise<void>;
  /** U22 — transport / relay status (props only · ≠ live mesh invent). */
  transportStatus?: Readonly<{
    label: string;
    tone?: ComposerTransportStatusTone;
    detail?: string | null;
  }> | null;
  /** U24 — quick-emoji insert into draft · ≠ reaction sync Pass. */
  onInsertEmoji?: (emoji: MessageReactionEmoji) => void;
  /** U33 — device-local saved-draft cue · ≠ draft sync Pass. */
  savedDraft?: boolean;
  onClearSavedDraft?: () => void;
  /** U39 — staged pending-attachments count · ≠ media upload Pass. */
  onClearPendingAttachments?: () => void;
  /** F1b — device-local edit mode · ≠ edit sync Pass. */
  editingMessageId?: string | null;
  onClearEditing?: () => void;
}>;

export function ComposerView(props: ComposerViewProps) {
  const disabled = props.disabled === true || props.busy === true;
  const canSend = !disabled && props.draft.trim().length > 0;
  const canAttach = props.onAttachClick !== undefined
    && props.attachDisabled !== true
    && !disabled;
  const canEmoji = props.onInsertEmoji !== undefined && !disabled;
  const density = props.density ?? "default";
  const compact = density === "compact";
  const safeBottom = props.safeBottom === true;
  const [emojiOpen, setEmojiOpen] = useState(false);
  const pendingCount = props.pendingAttachments?.length ?? 0;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSend) {
      return;
    }
    void props.onSend();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) {
      return;
    }
    event.preventDefault();
    if (!canSend) {
      return;
    }
    void props.onSend();
  };

  return (
    <form
      className={cn(
        "pt-composer flex flex-col border-t border-black/5 dark:border-white/10",
        compact ? "gap-1.5 pt-1.5" : "gap-2 pt-2.5",
        safeBottom ? "pt-composer-safe" : null,
      )}
      data-testid="composer"
      data-density={density}
      data-safe-bottom={safeBottom ? "true" : "false"}
      data-obscur-visual="cv1"
      onSubmit={submit}
    >
      <ActiveReplySummarySurface
        label={props.replyCue ? "Replying" : ""}
        clearBusy={props.busy === true}
        onClear={props.replyCue ? props.onClearReplyCue : undefined}
      />
      {props.replyCue ? (
        <ComposerReplyBarSurface
          messageId={props.replyCue.messageId}
          snippet={props.replyCue.snippet}
          compact={compact}
          disabled={disabled}
          onClear={props.onClearReplyCue}
        />
      ) : null}
      {props.editingMessageId ? (
        <ProductStatusStrip
          label="Editing local message · ≠ edit sync Pass"
          testId="composer-editing-cue"
          actionLabel="Cancel"
          actionTestId="composer-editing-cancel"
          actionDisabled={props.busy === true}
          onAction={props.onClearEditing}
        />
      ) : null}
      {pendingCount > 0 ? (
        <ProductStatusStrip
          label={`${pendingCount} pending attachment${pendingCount === 1 ? "" : "s"}`}
          testId="composer-pending-count"
          actionLabel={props.onClearPendingAttachments ? "Clear" : undefined}
          actionTestId="composer-pending-count-clear"
          actionDisabled={props.busy === true}
          onAction={props.onClearPendingAttachments}
        />
      ) : null}
      {props.pendingAttachments && props.pendingAttachments.length > 0
        && props.onRemovePendingAttachment ? (
        <ComposerPendingAttachmentsSurface
          items={props.pendingAttachments}
          onRemove={props.onRemovePendingAttachment}
          onAttachMore={canAttach ? props.onAttachClick : undefined}
          onFlush={props.onFlushPendingAttachments}
          disabled={disabled}
          busy={props.busy === true}
        />
      ) : null}
      {canEmoji && emojiOpen ? (
        <ProductStatusStrip
          label="Emoji strip open"
          testId="composer-emoji-strip-open"
          actionLabel="Close"
          actionTestId="composer-emoji-strip-close"
          actionDisabled={disabled}
          onAction={() => {
            setEmojiOpen(false);
          }}
        />
      ) : null}
      {canEmoji && emojiOpen ? (
        <ComposerQuickEmojiSurface
          open
          disabled={disabled}
          onSelect={(emoji) => {
            props.onInsertEmoji?.(emoji);
          }}
        />
      ) : null}
      {props.savedDraft === true ? (
        <ProductStatusStrip
          label="Saved draft on this device"
          testId="composer-saved-draft"
          actionLabel={props.onClearSavedDraft ? "Clear" : undefined}
          actionTestId="composer-saved-draft-clear"
          actionDisabled={props.busy === true}
          onAction={props.onClearSavedDraft}
        />
      ) : null}
      <Textarea
        value={props.draft}
        onChange={(event) => props.onDraftChange(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={props.placeholder ?? "Message…"}
        rows={compact ? 1 : 2}
        disabled={disabled}
        className={compact ? "min-h-[2.25rem] resize-y" : "min-h-[3.25rem] resize-y"}
        data-testid="composer-draft"
        aria-label="Message draft"
      />
      <div className={cn(
        "pt-composer-toolbar flex flex-wrap items-center",
        compact ? "gap-1.5" : "gap-2",
      )}
      >
        {canEmoji ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={!canEmoji}
            data-testid="composer-emoji-toggle"
            data-open={emojiOpen ? "true" : "false"}
            onClick={() => {
              setEmojiOpen((prev) => !prev);
            }}
          >
            {emojiOpen ? "Hide emoji" : "Emoji"}
          </Button>
        ) : null}
        {props.onAttachClick ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={!canAttach}
            data-testid="composer-attach"
            onClick={props.onAttachClick}
          >
            Attach
          </Button>
        ) : null}
        <Button
          type="submit"
          size="sm"
          disabled={!canSend}
          data-testid="composer-send"
        >
          {props.busy
            ? (props.editingMessageId ? "Saving…" : "Sending…")
            : (props.editingMessageId ? "Save edit" : "Send")}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="composer-draft-copy"
          disabled={disabled || !props.draft.trim()}
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(props.draft.trim());
              props.onStatusLineChange?.(
                ok
                  ? "Copied composer draft · Soft L3 invent not claimed · cloud drafts invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy draft
        </Button>
        <span className="pt-composer-hint muted" data-testid="composer-hint">
          {compact ? "Enter · Shift+Enter" : "Enter to send · Shift+Enter for newline"}
        </span>
        {props.transportStatus?.label ? (
          <ComposerTransportStatusSurface
            label={props.transportStatus.label}
            tone={props.transportStatus.tone}
            detail={props.transportStatus.detail}
          />
        ) : null}
        {props.statusLine ? (
          <p
            className={cn("m-0 text-sm text-zinc-500 dark:text-zinc-400")}
            data-testid="composer-status"
          >
            {props.statusLine}
          </p>
        ) : null}
      </div>
    </form>
  );
}
