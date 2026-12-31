import {
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Button } from "@dweb/ui-kit/button";
import { Textarea } from "@dweb/ui-kit/textarea";
import { cn } from "@dweb/ui-kit/cn";
import { copyMessagePlaintext } from "../copy-message-plaintext";
import { ComposerAnchoredFloat } from "../../donor/ComposerAnchoredFloat";
import {
  ComposerPendingAttachmentsSurface,
  type ComposerPendingAttachmentItem,
} from "../../donor/ComposerPendingAttachmentsSurface";
import { ComposerOfflineEmojiPicker } from "../../donor/ComposerOfflineEmojiPicker";
import { ComposerVoiceNoteSurface } from "../../donor/ComposerVoiceNoteSurface";
import { ActiveReplySummarySurface } from "../../donor/ActiveReplySummarySurface";
import { ComposerReplyBarSurface } from "../../donor/ComposerReplyBarSurface";
import { ComposerTransportStatusSurface } from "../../donor/ComposerTransportStatusSurface";
import { GA1B_STAMP } from "../../ga1b-composer-edit-attach-cues";
import { useRemasterI18n } from "../../i18n";
import { MESSENGER_FIDELITY_WAVE3_STAMP } from "../../messenger-fidelity-wave3";
import { RemasterBusyProgress } from "../../shell/RemasterBusyProgress";
import { UI_UX_WRAP_WAVE1_STAMP } from "../../ui-ux-wrap-wave1";
import { collectClipboardImageFiles } from "./collect-clipboard-image-files";
import { ProductStatusStrip } from "./ProductStatusStrip";
import type { ComposerTransportStatusTone } from "./format-composer-relay-status-label";
import { splitDensifyInventSoftL3Status } from "./stranger-product-status";
import { DENSIFY_INVENT_SOFT_L3_WAVE1_STAMP } from "../../densify-invent-soft-l3-wave1";

/** Donor outline glyphs · match peer-header stroke weight · ≠ invent emoji chrome. */
const ComposerIconPaperclip = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="pt-composer-action-icon" aria-hidden="true">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
    />
  </svg>
);

const ComposerIconSmile = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="pt-composer-action-icon" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.75" />
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.5 10.2h.01M15.5 10.2h.01M8.4 14.2c1 1.2 2.5 1.9 3.6 1.9s2.6-.7 3.6-1.9"
    />
  </svg>
);

const ComposerIconSend = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="pt-composer-action-icon pt-composer-action-icon--send" aria-hidden="true">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
    />
  </svg>
);

/**
 * OB3 / M1d / R7 / R16 / R244 / R287 / R304 / R310 / U21 / U22 / U24 / U33 / U39 / U41 / U43 / GA1b / DIS1 —
 * CV1 product composer · invent soak · ≠ edit sync Pass · ≠ MainShell.
 * Offline emoji packs + voice-note mic densify · ≠ reaction sync Pass · ≠ media upload Pass.
 * DIS1 — Soft L3 invent laundry demoted from product status · ≠ Soft L3 Pass invent.
 * MB1 — clipboard screenshot paste → pending strip · ≠ media upload Pass.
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
  /** Offline unicode / quick / recent pack insert · ≠ reaction sync Pass. */
  onInsertEmoji?: (emoji: string) => void;
  /** Voice-note MediaRecorder → parent stages File · ≠ media upload Pass. */
  onVoiceNoteCapture?: (file: File) => void;
  voiceNoteDisabled?: boolean;
  /**
   * MB1 — clipboard screenshot / image paste → parent stages File list.
   * ≠ media upload Pass · ≠ cross-device clipboard sync Pass.
   */
  onPasteImages?: (files: ReadonlyArray<File>) => void;
  /** U33 — device-local saved-draft cue · ≠ draft sync Pass. */
  savedDraft?: boolean;
  onClearSavedDraft?: () => void;
  /** U39 — staged pending-attachments count · ≠ media upload Pass. */
  onClearPendingAttachments?: () => void;
  /** F1b — device-local edit mode · ≠ edit sync Pass. */
  editingMessageId?: string | null;
  onClearEditing?: () => void;
  /**
   * Donor densify — composer scope chips (screenshot cue).
   * faceChip = active carrier glyph · scopes are product doors · ≠ invent Pass.
   */
  faceChipLabel?: string;
  onComposerScope?: (scope: "dms" | "groups" | "reactions" | "media") => void;
}>;

const COMPOSER_SCOPE_CHIPS: ReadonlyArray<Readonly<{
  id: "face" | "dms" | "groups" | "reactions" | "media";
  label: string;
}>> = [
  { id: "face", label: "NOSTR" },
  { id: "dms", label: "DMS" },
  { id: "groups", label: "GROUPS" },
  { id: "reactions", label: "REACTIONS" },
  { id: "media", label: "MEDIA" },
];

export function ComposerView(props: ComposerViewProps) {
  const { t } = useRemasterI18n();
  const disabled = props.disabled === true || props.busy === true;
  const density = props.density ?? "default";
  const compact = density === "compact";
  const safeBottom = props.safeBottom === true;
  const [emojiOpen, setEmojiOpen] = useState(false);
  const emojiToggleRef = useRef<HTMLSpanElement | null>(null);
  const pendingCount = props.pendingAttachments?.length ?? 0;
  const editing = Boolean(props.editingMessageId);
  const ga1bActive = editing || pendingCount > 0;
  /** Text send, or staged files → quarantine + thread (messenger Send). */
  const canSend = !disabled && (
    editing
      ? props.draft.trim().length > 0
      : (props.draft.trim().length > 0 || pendingCount > 0)
  );
  const canAttach = props.onAttachClick !== undefined
    && props.attachDisabled !== true
    && !disabled;
  const canEmoji = props.onInsertEmoji !== undefined && !disabled;
  const canVoice = props.onVoiceNoteCapture !== undefined
    && props.voiceNoteDisabled !== true
    && !disabled;

  const pendingCountLabel = pendingCount === 1
    ? t("messenger.composer.pending.count.one")
    : t("messenger.composer.pending.count.many").replaceAll("{n}", String(pendingCount));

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

  const onPaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    if (!props.onPasteImages || disabled) {
      return;
    }
    const images = collectClipboardImageFiles(event.clipboardData);
    if (images.length === 0) {
      return;
    }
    event.preventDefault();
    props.onPasteImages(images);
  };

  return (
    <form
      className={cn(
        "pt-composer pt-composer--mf3 pt-composer--pb8v1 relative z-20 flex shrink-0 flex-col",
        /* Single full-bleed hairline · gutter matches Local note (0.75rem via CSS) */
        "border-t border-[color-mix(in_oklch,var(--border)_45%,transparent)] bg-transparent",
        compact ? "gap-1.5 pt-0 pb-2" : "gap-1.5 pt-0 pb-2",
        safeBottom ? "pt-composer-safe" : null,
        ga1bActive ? "pt-composer--ga1b" : null,
      )}
      data-testid="composer"
      data-density={density}
      data-safe-bottom={safeBottom ? "true" : "false"}
      data-pb8v1="pb8v1"
      data-obscur-visual={ga1bActive
        ? `${GA1B_STAMP} ${MESSENGER_FIDELITY_WAVE3_STAMP} ${UI_UX_WRAP_WAVE1_STAMP} pb8v1`
        : `cv1 ${MESSENGER_FIDELITY_WAVE3_STAMP} ${UI_UX_WRAP_WAVE1_STAMP} pb8v1`}
      data-mf3={MESSENGER_FIDELITY_WAVE3_STAMP}
      data-uxw1={UI_UX_WRAP_WAVE1_STAMP}
      onSubmit={submit}
    >
      {props.busy === true ? (
        <RemasterBusyProgress
          indeterminate
          label={editing
            ? t("messenger.composer.savingEdit")
            : t("messenger.composer.sending")}
          testId="composer-busy-progress"
        />
      ) : null}
      <ActiveReplySummarySurface
        label={props.replyCue ? t("messenger.composer.replying") : ""}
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
      {editing ? (
        <ProductStatusStrip
          label={t("messenger.composer.editing.label")}
          testId="composer-editing-cue"
          actionLabel={t("messenger.composer.editing.cancel")}
          actionTestId="composer-editing-cancel"
          actionDisabled={props.busy === true}
          onAction={props.onClearEditing}
        />
      ) : null}
      {pendingCount > 0 ? (
        <ProductStatusStrip
          label={pendingCountLabel}
          testId="composer-pending-count"
          actionLabel={props.onClearPendingAttachments
            ? t("messenger.composer.pending.clear")
            : undefined}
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
          addMoreLabel={t("messenger.composer.pending.addMore")}
          flushBusyLabel={t("messenger.composer.pending.flush.busy")}
          flushOneLabel={t("messenger.composer.pending.flush.one")}
          flushManyLabel={t("messenger.composer.pending.flush.many")}
        />
      ) : null}
      {props.savedDraft === true ? (
        <ProductStatusStrip
          label={t("messenger.composer.savedDraft")}
          testId="composer-saved-draft"
          actionLabel={props.onClearSavedDraft
            ? t("messenger.composer.savedDraft.clear")
            : undefined}
          actionTestId="composer-saved-draft-clear"
          actionDisabled={props.busy === true}
          onAction={props.onClearSavedDraft}
        />
      ) : null}

      <div className="pt-composer-emoji-dock" data-emoji-open={emojiOpen ? "true" : "false"}>
      <ComposerAnchoredFloat
        open={canEmoji && emojiOpen}
        anchorRef={emojiToggleRef}
        testId="composer-emoji-float"
        className="pt-composer-emoji-float"
        widthPx={360}
      >
        <span className="sr-only" data-testid="composer-emoji-strip-open">
          {t("messenger.composer.emoji.open")}
        </span>
        <ComposerOfflineEmojiPicker
          open
          disabled={disabled}
          searchPlaceholder={t("messenger.composer.emoji.search")}
          packUnicodeLabel={t("messenger.composer.emoji.pack.unicode")}
          packQuickLabel={t("messenger.composer.emoji.pack.quick")}
          packRecentLabel={t("messenger.composer.emoji.pack.recent")}
          emptyLabel={t("messenger.composer.emoji.empty")}
          moodLabel={t("messenger.composer.emoji.mood")}
          closeLabel={t("messenger.composer.emoji.close")}
          onClose={() => {
            setEmojiOpen(false);
          }}
          onSelect={(emoji) => {
            props.onInsertEmoji?.(emoji);
          }}
        />
      </ComposerAnchoredFloat>

      {/* Lab soak · stranger CSS also hides composer-scope-chips */}
      <div
        className="pt-composer-scope-chips"
        role="toolbar"
        aria-label="Composer scopes"
        data-testid="composer-scope-chips"
        data-lab-soak-panel="true"
      >
        {COMPOSER_SCOPE_CHIPS.map((chip) => {
          const faceActive = chip.id === "face";
          const label = faceActive
            ? (props.faceChipLabel?.trim().toUpperCase() || chip.label)
            : chip.label;
          return (
            <button
              key={chip.id}
              type="button"
              className={cn(
                "pt-composer-scope-chip",
                faceActive && "pt-composer-scope-chip--active",
              )}
              data-testid={`composer-scope-chip-${chip.id}`}
              data-active={faceActive ? "true" : "false"}
              disabled={disabled || faceActive || !props.onComposerScope}
              onClick={() => {
                if (chip.id === "face") {
                  return;
                }
                props.onComposerScope?.(chip.id);
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          "pt-composer-input-bar pt-composer-input-bar--mf3 pt-composer-input-bar--pb8v1 relative flex min-h-[2.75rem] items-center gap-1 transition-colors",
          /* Equal L/R inset · vertical center · stadium against lighter thread */
          compact
            ? "rounded-full border border-[color-mix(in_oklch,var(--border)_55%,transparent)] bg-[color-mix(in_oklch,var(--muted)_28%,var(--background))] py-1 px-1"
            : "rounded-full border border-[color-mix(in_oklch,var(--border)_55%,transparent)] bg-[color-mix(in_oklch,var(--muted)_22%,var(--background))] py-1 px-1.5 focus-within:border-[color-mix(in_oklch,var(--border)_70%,transparent)]",
          disabled && "pointer-events-none opacity-50 grayscale",
        )}
        data-testid="composer-input-bar"
      >
        {props.onAttachClick ? (
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="pt-composer-action-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full p-0 text-muted-foreground hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5"
            disabled={!canAttach}
            data-testid="composer-attach"
            aria-label={t("messenger.composer.attach")}
            onClick={props.onAttachClick}
          >
            <ComposerIconPaperclip />
          </Button>
        ) : null}
        <Textarea
          value={props.draft}
          onChange={(event) => props.onDraftChange(event.target.value)}
          onKeyDown={onKeyDown}
          onPaste={onPaste}
          placeholder={props.placeholder ?? t("messenger.composer.placeholder")}
          rows={1}
          disabled={disabled}
          className={cn(
            "min-h-[2.15rem] min-w-0 flex-1 resize-none overflow-y-auto border-0 bg-transparent py-[0.45rem] text-sm leading-snug shadow-none focus-visible:ring-0 focus-visible:ring-offset-0",
            "placeholder:text-muted-foreground/70 dark:bg-transparent",
          )}
          data-testid="composer-draft"
          aria-label={t("messenger.composer.placeholder")}
        />
        <div className="pt-composer-trailing-actions flex shrink-0 items-center gap-0.5 self-center">
          {canEmoji ? (
            <span ref={emojiToggleRef} className="inline-flex shrink-0">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className={cn(
                  "pt-composer-action-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full p-0 text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5",
                  emojiOpen && "bg-black/5 text-foreground dark:bg-white/5",
                )}
                disabled={!canEmoji}
                data-testid="composer-emoji-toggle"
                data-open={emojiOpen ? "true" : "false"}
                aria-label={emojiOpen
                  ? t("messenger.composer.emoji.hide")
                  : t("messenger.composer.emoji")}
                aria-pressed={emojiOpen}
                onClick={() => {
                  setEmojiOpen((prev) => !prev);
                }}
              >
                <ComposerIconSmile />
              </Button>
            </span>
          ) : null}
          {canVoice ? (
            <ComposerVoiceNoteSurface
              disabled={!canVoice}
              onCaptured={(file) => {
                props.onVoiceNoteCapture?.(file);
              }}
              onStatusLineChange={props.onStatusLineChange}
              unsupportedLabel={t("messenger.composer.voice.unsupported")}
              permissionDeniedLabel={t("messenger.composer.voice.denied")}
              emptyLabel={t("messenger.composer.voice.empty")}
              recordingLabel={t("messenger.composer.voice.recording")}
              startLabel={t("messenger.composer.voice")}
              stopLabel={t("messenger.composer.voice.stop")}
              cancelLabel={t("messenger.composer.voice.cancel")}
            />
          ) : null}
          <Button
            type="submit"
            size="icon"
            className={cn(
              "pt-composer-send-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full p-0 transition-colors active:scale-95",
              canSend
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "cursor-not-allowed bg-[color-mix(in_oklch,var(--muted)_55%,var(--background))] text-muted-foreground/55 shadow-none",
            )}
            disabled={!canSend}
            data-testid="composer-send"
            aria-label={props.busy
              ? (editing ? t("messenger.composer.savingEdit") : t("messenger.composer.sending"))
              : (editing ? t("messenger.composer.saveEdit") : t("messenger.composer.send"))}
          >
            <span className="sr-only">
              {props.busy
                ? (editing ? t("messenger.composer.savingEdit") : t("messenger.composer.sending"))
                : (editing ? t("messenger.composer.saveEdit") : t("messenger.composer.send"))}
            </span>
            {props.busy ? (
              <span className="text-sm leading-none" aria-hidden>…</span>
            ) : (
              <ComposerIconSend />
            )}
          </Button>
        </div>
      </div>
      </div>

      <div
        className={cn(
          "pt-composer-toolbar pt-composer-status-row--pb8v1 mt-1.5 flex min-h-5 items-center justify-between gap-3 px-1.5",
          compact ? "gap-1.5" : "gap-2",
        )}
        data-testid="composer-status-row"
        data-lab-soak-panel="true"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {props.transportStatus?.label ? (
            <ComposerTransportStatusSurface
              label={props.transportStatus.label}
              tone={props.transportStatus.tone}
              detail={props.transportStatus.detail}
            />
          ) : (
            <span className="flex items-center gap-1.5 opacity-60" data-testid="composer-hint">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
              {pendingCount > 0
                ? t("messenger.composer.hint.pending")
                : compact
                  ? t("messenger.composer.hint.compact")
                  : t("messenger.composer.hint")}
            </span>
          )}
          {props.statusLine ? (() => {
            const { product, lab } = splitDensifyInventSoftL3Status(props.statusLine);
            return (
              <>
                <p
                  className="m-0 normal-case tracking-normal text-[11px] font-semibold text-muted-foreground"
                  data-testid="composer-status"
                  data-obscur-visual={DENSIFY_INVENT_SOFT_L3_WAVE1_STAMP}
                >
                  {product}
                </p>
                {lab ? (
                  <span
                    className="sr-only"
                    data-lab-soak-panel="true"
                    data-testid="composer-status-lab-honesty"
                  >
                    {lab}
                  </span>
                ) : null}
              </>
            );
          })() : null}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="sr-only"
            data-testid="composer-draft-copy"
            disabled={disabled || !props.draft.trim()}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(props.draft.trim());
                props.onStatusLineChange?.(
                  ok
                    ? t("messenger.composer.copyDraft.ok")
                    : t("messenger.composer.copyDraft.fail"),
                );
              })();
            }}
          >
            {t("messenger.composer.copyDraft")}
          </Button>
          <span
            className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/70"
            data-testid="composer-encryption-cue"
            data-encrypted-face-priority="true"
            title="Hosts and relays should carry ciphertext · cleartext ≠ product north star"
          >
            E2E ENCRYPTED
          </span>
        </div>
      </div>
    </form>
  );
}
