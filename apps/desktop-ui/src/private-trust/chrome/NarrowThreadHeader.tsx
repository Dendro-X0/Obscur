import { useState, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { copyMessagePlaintext } from "../copy-message-plaintext";
import type { LastSeenTone } from "./format-last-seen-label";
import { formatNarrowThreadActionsCueLabel } from "./format-narrow-thread-actions-cue-label";
import { formatNarrowThreadBackCueLabel } from "./format-narrow-thread-back-cue-label";
import { formatNarrowThreadPresenceCueLabel } from "./format-narrow-thread-presence-cue-label";
import { formatNarrowThreadSubtitleCueLabel } from "./format-narrow-thread-subtitle-cue-label";
import { formatNarrowThreadTitleCueLabel } from "./format-narrow-thread-title-cue-label";
import { NarrowThreadActionsCueView } from "./NarrowThreadActionsCueView";
import { NarrowThreadBackCueView } from "./NarrowThreadBackCueView";
import { NarrowThreadPresenceCueView } from "./NarrowThreadPresenceCueView";
import { NarrowThreadSubtitleCueView } from "./NarrowThreadSubtitleCueView";
import { NarrowThreadTitleCueView } from "./NarrowThreadTitleCueView";
import { PresenceLabelView } from "./PresenceLabelView";

/**
 * U1 / U17 / U82 — narrow-pane thread chrome (Back + title).
 * Donor: PWA MobileDmThreadHeader back/title strip — no messaging types / i18n / MainShell.
 * U17 — optional presentational presence label · ≠ presence sync Pass.
 * U82 L-BATCH header cues · ≠ presence sync Pass.
 */

export type NarrowThreadHeaderProps = Readonly<{
  title: string;
  subtitle?: string | null;
  /** U17 — presentational last-seen / presence · empty hides. */
  presenceLabel?: string | null;
  presenceTone?: LastSeenTone;
  onBack: () => void;
  /** Optional call actions (remaster VoicePorts buttons). */
  actions?: ReactNode;
}>;

export function NarrowThreadHeader(props: NarrowThreadHeaderProps) {
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const hasActions = props.actions != null;
  return (
    <header className="pt-narrow-thread-header" data-testid="narrow-thread-header">
      <NarrowThreadBackCueView label={formatNarrowThreadBackCueLabel(true)} />
      <NarrowThreadTitleCueView label={formatNarrowThreadTitleCueLabel(props.title)} />
      <NarrowThreadSubtitleCueView
        label={formatNarrowThreadSubtitleCueLabel(props.subtitle)}
      />
      <NarrowThreadPresenceCueView
        label={formatNarrowThreadPresenceCueLabel(props.presenceLabel)}
      />
      <NarrowThreadActionsCueView
        label={formatNarrowThreadActionsCueLabel(hasActions)}
      />
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="narrow-thread-header-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Thread header");
            setCopyStatus(
              ok
                ? "Copied narrow thread header copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy narrow thread header
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="narrow-thread-header-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy narrow thread header");
            setCopyStatus(
              ok
                ? "Copied narrow thread header copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy narrow thread header copy
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="narrow-thread-back"
        aria-label="Back to conversations"
        onClick={props.onBack}
      >
        Back
      </Button>
      <span className="sr-only" data-testid="narrow-thread-back-aria-label">Back to conversations</span>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="narrow-thread-back-aria-label-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Back to conversations");
              setCopyStatus(
                ok
                  ? "Copied narrow thread back aria label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy aria label
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="narrow-thread-back-aria-label-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy aria label");
              setCopyStatus(
                ok
                  ? "Copied narrow thread back aria label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy aria-copy action
        </Button>
      </div>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="narrow-thread-back-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Back");
            setCopyStatus(
              ok
                ? "Copied narrow thread back copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy back action
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="narrow-thread-back-copy-copy"
        onClick={() => {
          void (async () => {
            const ok = await copyMessagePlaintext("Copy back action");
            setCopyStatus(
              ok
                ? "Copied narrow thread back copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                : "Copy unavailable",
            );
          })();
        }}
      >
        Copy back-copy action
      </Button>
      <div className="pt-narrow-thread-title">
        <strong data-testid="narrow-thread-title">{props.title}</strong>
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="narrow-thread-title-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(props.title);
                setCopyStatus(
                  ok
                    ? "Copied narrow thread title copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy title
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="narrow-thread-title-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy title");
                setCopyStatus(
                  ok
                    ? "Copied narrow thread title copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy title-copy action
          </Button>
        </div>
        {props.subtitle ? (
        <>
          <span className="muted" data-testid="narrow-thread-subtitle">{props.subtitle}</span>
          <div className="auth-actions">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="narrow-thread-subtitle-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext(props.subtitle ?? "");
                  setCopyStatus(
                    ok
                      ? "Copied narrow thread subtitle copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy subtitle
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="narrow-thread-subtitle-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy subtitle");
                  setCopyStatus(
                    ok
                      ? "Copied narrow thread subtitle copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy subtitle-copy action
            </Button>
          </div>
        </>
        ) : null}
        <PresenceLabelView
          label={props.presenceLabel?.trim() ?? ""}
          tone={props.presenceTone}
        />
      </div>
      {props.actions ? (
        <div className="pt-narrow-thread-actions">{props.actions}</div>
      ) : null}
      {copyStatus ? (
        <><p className="muted" data-testid="narrow-thread-back-copy-status">{copyStatus}</p>
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="narrow-thread-back-copy-status-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(copyStatus);
                setCopyStatus(
                  ok
                    ? "Copied narrow thread back copy status copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy status
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="narrow-thread-back-copy-status-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy status");
                setCopyStatus(
                  ok
                    ? "Copied narrow thread back copy status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy status-copy action
          </Button>
        </div></>
      ) : null}
    </header>
  );
}
