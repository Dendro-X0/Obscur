/**
 * U5 / MF3 / PB8V1 — presentational thread header bar.
 * Donor: v2.0.0-beta.7 chat-header (circular avatar · presence · action rail).
 * Props/slots only · ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Tor Verified.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { useRemasterI18n } from "../i18n";
import { MESSENGER_FIDELITY_WAVE3_STAMP } from "../messenger-fidelity-wave3";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadHeaderPresenceTone =
  | "online"
  | "recent"
  | "away"
  | "offline"
  | "unknown";

export type ThreadHeaderBarProps = Readonly<{
  title: string;
  subtitle?: string | null;
  presenceLabel?: string | null;
  presenceTone?: ThreadHeaderPresenceTone;
  avatarUrl?: string | null;
  onBack?: () => void;
  /** NFW3 — open native Connection Profile · ≠ invent contacts. */
  onOpenProfile?: () => void;
  actions?: ReactNode;
  className?: string;
}>;

export function ThreadHeaderBar(props: ThreadHeaderBarProps) {
  const { t } = useRemasterI18n();
  const presence = props.presenceLabel?.trim() || "";
  const subtitle = props.subtitle?.trim() || "";
  const tone = props.presenceTone ?? "unknown";
  const initial = (props.title.trim()[0] ?? "?").toUpperCase();
  const avatarUrl = (props.avatarUrl ?? "").trim();
  const isOnline = tone === "online";
  /** GIF-class secondary: presence wins when present; subtitle otherwise. */
  const secondary = presence || subtitle;
  const secondaryIsPresence = presence.length > 0;

  return (
    <header
      className={cn(
        "pt-narrow-thread-header",
        "thread-header-bar",
        "thread-header-bar--mf3",
        "thread-header-bar--pb8v1",
        /* Bordered chrome card · distinct from thread wash */
        "flex shrink-0",
        props.className,
      )}
      data-testid="narrow-thread-header"
      data-u5-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${MESSENGER_FIDELITY_WAVE3_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <div className="thread-header-bar-inner w-full px-3 py-1.5 sm:px-4 sm:py-2">
        <div
          className="flex min-h-[2.75rem] items-center gap-3 sm:gap-4"
          data-testid="chat-header-main-row"
        >
          {props.onBack ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="thread-header-bar-back shrink-0"
              data-testid="narrow-thread-back"
              aria-label={t("thread.back.aria")}
              onClick={props.onBack}
            >
              {t("thread.back")}
            </Button>
          ) : null}
          <div
            className="thread-header-bar-avatar relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-900 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
            data-testid="thread-header-bar-avatar"
            aria-hidden
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt=""
                className="thread-header-bar-avatar-img h-full w-full object-cover"
                data-testid="thread-header-bar-avatar-img"
              />
            ) : (
              initial
            )}
            {tone !== "unknown" ? (
              <span
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white dark:border-black",
                  isOnline ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600",
                )}
                data-testid="thread-header-presence-dot"
              />
            ) : null}
          </div>
          <div className="thread-header-bar-main min-w-0 flex-1 self-center" data-testid="thread-header-bar-main">
            {props.onOpenProfile ? (
              <button
                type="button"
                className="thread-header-bar-title-btn"
                data-testid="thread-open-connection-profile"
                onClick={props.onOpenProfile}
              >
                <strong className="truncate font-bold tracking-tight" data-testid="narrow-thread-title">
                  {props.title}
                </strong>
              </button>
            ) : (
              <strong className="truncate font-bold tracking-tight" data-testid="narrow-thread-title">
                {props.title}
              </strong>
            )}
            {secondary ? (
              <p
                className={cn(
                  "thread-header-bar-secondary mt-0.5 truncate text-[11px] font-medium text-zinc-500 dark:text-zinc-400",
                  secondaryIsPresence && "pt-presence-label",
                )}
                data-testid={secondaryIsPresence ? "presence-label" : "narrow-thread-subtitle"}
                data-tone={secondaryIsPresence ? tone : undefined}
                aria-label={secondaryIsPresence ? presence : undefined}
              >
                {secondaryIsPresence ? (
                  <span className="mr-2 inline-flex items-center gap-1.5">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        isOnline ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600",
                      )}
                      aria-hidden
                    />
                    <span
                      className={cn(
                        "font-bold uppercase tracking-wider",
                        isOnline ? "text-emerald-500" : "text-zinc-500",
                      )}
                    >
                      {presence}
                    </span>
                  </span>
                ) : (
                  secondary
                )}
                {subtitle && secondaryIsPresence ? (
                  <span className="text-zinc-500 dark:text-zinc-400"> | {subtitle}</span>
                ) : null}
              </p>
            ) : null}
            {subtitle && secondaryIsPresence ? (
              <span className="sr-only" data-testid="narrow-thread-subtitle">
                {subtitle}
              </span>
            ) : null}
          </div>
          {props.actions ? (
            <div
              className="thread-header-bar-actions flex max-w-[min(100%,20rem)] shrink-0 flex-wrap items-center justify-end gap-1.5 self-center sm:max-w-none sm:gap-2"
              data-testid="thread-header-bar-actions"
              data-chat-header-action-rail="true"
            >
              <div
                className="hidden h-8 w-px shrink-0 bg-black/10 sm:block dark:bg-white/10"
                aria-hidden
              />
              {props.actions}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
