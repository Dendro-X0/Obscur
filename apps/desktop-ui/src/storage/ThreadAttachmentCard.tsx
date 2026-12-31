/**
 * Visual port of v2.0.0-beta.7 `MessageAttachmentLayout` chrome.
 * Local badge · Save-to-Vault orb · beta.7 players · ≠ CDN invent · ≠ PiP Pass.
 */

import { FILES_FACES_WAVE1_STAMP } from "../files-faces-wave1";
import { FILES_FACES_WAVE2_STAMP } from "../files-faces-wave2";
import { IconVault } from "../donor/beta7-media-icons";
import { MediaPlayerChrome } from "./MediaPlayerChrome";
import { classifyVaultMediaKind } from "./vault-media-kind";

export type ThreadAttachmentCardProps = Readonly<{
  fileName: string;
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

export function ThreadAttachmentCard(props: ThreadAttachmentCardProps) {
  const kind = classifyVaultMediaKind(props.mimeType);
  const canPreview = Boolean(props.previewUrl) || props.localAvailable;
  const showSaveOrb = Boolean(props.onSaveToVaultHonesty) && !props.localAvailable;

  const localBadge = props.localAvailable ? (
    <div className="absolute left-2 top-2 z-10 rounded-md bg-emerald-500/90 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-black">
      Local
    </div>
  ) : null;

  const saveOrb = showSaveOrb ? (
    <button
      type="button"
      className="absolute right-2 top-2 z-10 rounded-md border border-white/15 bg-black/55 p-1.5 text-white backdrop-blur-sm transition hover:bg-black/70 disabled:opacity-50"
      data-testid="thread-attachment-save-vault"
      title="Save to Vault"
      aria-label="Save to Vault"
      onClick={(event) => {
        event.stopPropagation();
        props.onSaveToVaultHonesty?.();
      }}
    >
      <IconVault size={14} />
    </button>
  ) : null;

  if (kind === "image") {
    return (
      <article
        className="thread-attachment-card thread-attachment-card--ffw1 thread-attachment-card--ffw2 thread-attachment-card--beta7 relative overflow-hidden rounded-xl bg-black/5 dark:bg-white/5"
        data-testid="thread-attachment-card"
        data-files-faces={`${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE2_STAMP}`}
        data-pb8v1="pb8v1"
        data-obscur-visual="pb8v1 beta7"
        data-donor="beta7"
        data-kind={kind}
        data-local={props.localAvailable ? "true" : "false"}
      >
        {localBadge}
        {saveOrb}
        {props.previewUrl ? (
          <button
            type="button"
            className="relative block w-full min-w-0 overflow-hidden"
            data-testid="thread-attachment-image"
            onClick={() => props.onOpenPreview?.()}
          >
            <img
              src={props.previewUrl}
              alt=""
              className="aspect-video max-h-[520px] w-full min-w-0 max-w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
            {props.localAvailable ? (
              <span className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
                <IconVault size={14} />
              </span>
            ) : null}
          </button>
        ) : (
          <p className="muted p-3 text-sm">
            {canPreview ? "Hydrating local preview…" : "Attachment pointer · media bytes not on this device yet."}
          </p>
        )}
        {props.fetchEnabled && !props.localAvailable ? (
          <button
            type="button"
            className="m-2 rounded-lg border border-white/15 bg-black/45 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-white"
            data-testid="thread-attachment-fetch"
            disabled={props.fetchBusy}
            onClick={() => props.onFetch?.()}
          >
            {props.fetchBusy ? "Fetching…" : "Fetch"}
          </button>
        ) : null}
      </article>
    );
  }

  if (kind === "video" && props.previewUrl) {
    return (
      <article
        className="thread-attachment-card thread-attachment-card--ffw1 thread-attachment-card--ffw2 thread-attachment-card--beta7 relative overflow-hidden rounded-xl bg-black/5 dark:bg-white/5"
        data-testid="thread-attachment-card"
        data-files-faces={`${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE2_STAMP}`}
        data-pb8v1="pb8v1"
        data-obscur-visual="pb8v1 beta7"
        data-donor="beta7"
        data-kind={kind}
        data-local={props.localAvailable ? "true" : "false"}
      >
        {localBadge}
        {saveOrb}
        <div className="thread-attachment-card-stage" data-testid="thread-attachment-video">
          <MediaPlayerChrome
            kind="video"
            src={props.previewUrl}
            compact
            onStatus={props.onPlayerStatus}
          />
        </div>
        {props.onOpenPreview && props.localAvailable ? (
          <button
            type="button"
            className="absolute bottom-3 left-3 z-20 rounded-lg border border-white/15 bg-black/55 px-2.5 py-1.5 text-[9px] font-black uppercase tracking-widest text-white backdrop-blur-md"
            data-testid="thread-attachment-open-preview"
            onClick={() => props.onOpenPreview?.()}
          >
            Open vault preview
          </button>
        ) : null}
      </article>
    );
  }

  if (kind === "audio" && props.previewUrl) {
    return (
      <article
        className="thread-attachment-card thread-attachment-card--ffw1 thread-attachment-card--ffw2 thread-attachment-card--beta7 space-y-2 rounded-xl border border-black/10 bg-zinc-50 p-3 dark:border-white/10 dark:bg-zinc-800/70"
        data-testid="thread-attachment-card"
        data-files-faces={`${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE2_STAMP}`}
        data-pb8v1="pb8v1"
        data-obscur-visual="pb8v1 beta7"
        data-donor="beta7"
        data-kind={kind}
        data-local={props.localAvailable ? "true" : "false"}
      >
        <div className="relative flex items-start justify-between gap-2">
          {props.localAvailable ? (
            <span className="inline-flex items-center rounded-md bg-emerald-500/90 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-black">
              Local
            </span>
          ) : (
            <span />
          )}
          <span className="sr-only" data-testid="thread-attachment-filename">{props.fileName}</span>
          {saveOrb}
        </div>
        <div className="thread-attachment-card-audio" data-testid="thread-attachment-audio">
          <MediaPlayerChrome
            kind="audio"
            src={props.previewUrl}
            compact
            onStatus={props.onPlayerStatus}
          />
        </div>
        {props.onOpenPreview && props.localAvailable ? (
          <button
            type="button"
            className="rounded-lg border border-zinc-300/70 bg-white px-2.5 py-1.5 text-[9px] font-black uppercase tracking-widest text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-white"
            data-testid="thread-attachment-open-preview"
            onClick={() => props.onOpenPreview?.()}
          >
            Open vault preview
          </button>
        ) : null}
      </article>
    );
  }

  return (
    <article
      className="thread-attachment-card thread-attachment-card--ffw1 thread-attachment-card--ffw2 thread-attachment-card--beta7 flex w-full items-center gap-3 rounded-2xl border border-black/10 bg-zinc-50 p-4 dark:border-white/10 dark:bg-zinc-800/70"
      data-testid="thread-attachment-card"
      data-files-faces={`${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE2_STAMP}`}
      data-pb8v1="pb8v1"
      data-obscur-visual="pb8v1 beta7"
      data-donor="beta7"
      data-kind={kind}
      data-local={props.localAvailable ? "true" : "false"}
    >
      <span
        className="inline-flex items-center rounded-md bg-zinc-200 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-zinc-700 dark:bg-white/10 dark:text-white/70"
        data-testid="thread-attachment-kind"
      >
        {kind.toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-xs font-bold" data-testid="thread-attachment-filename">
          {props.fileName}
        </div>
        <div className="text-[10px] text-zinc-500 dark:text-white/40">
          {props.localAvailable ? "Local quarantine" : "Pointer · fetch when transport ready"}
        </div>
      </div>
      {props.fetchEnabled && !props.localAvailable ? (
        <button
          type="button"
          className="rounded-lg border px-2 py-1 text-[10px] font-black uppercase tracking-widest"
          data-testid="thread-attachment-fetch"
          disabled={props.fetchBusy}
          onClick={() => props.onFetch?.()}
        >
          {props.fetchBusy ? "Fetching…" : "Fetch"}
        </button>
      ) : null}
      {props.onOpenPreview && props.localAvailable ? (
        <button
          type="button"
          className="rounded-lg border px-2 py-1 text-[10px] font-black uppercase tracking-widest"
          data-testid="thread-attachment-open-preview"
          onClick={() => props.onOpenPreview?.()}
        >
          Open vault preview
        </button>
      ) : null}
      {props.onSaveToVaultHonesty && !props.localAvailable ? (
        <button
          type="button"
          className="rounded-lg border px-2 py-1 text-[10px] font-black uppercase tracking-widest"
          data-testid="thread-attachment-save-vault"
          onClick={() => props.onSaveToVaultHonesty?.()}
        >
          Save to Vault
        </button>
      ) : null}
      {!props.previewUrl && !props.localAvailable ? (
        <p className="muted text-[11px]">
          Attachment pointer · media bytes not on this device yet.
        </p>
      ) : null}
    </article>
  );
}
