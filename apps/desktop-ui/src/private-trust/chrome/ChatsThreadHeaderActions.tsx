/**
 * Donor densify / PB8V1 — thread header essentials (Voice call / Video call / Media) + More.
 * Donor cue: v2.0.0-beta.7 chat-header action rail · Soft L3 invent not claimed · ≠ AV Pass.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@dweb/ui-kit/dropdown-menu";
import { NATIVE_FACES_WAVE3_STAMP } from "../../native-faces-wave3";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../../pre-beta8-visual-port";

const headerActionButtonClass =
  "chat-header-action-btn h-8 gap-1 rounded-lg px-2.5 text-[11px] font-semibold";

const IconPhone = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="chat-header-action-icon" aria-hidden="true">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
    />
  </svg>
);

const IconVideo = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="chat-header-action-icon" aria-hidden="true">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M23 7l-7 5 7 5V7zM14 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"
    />
  </svg>
);

const IconShield = (): ReactNode => (
  <svg
    viewBox="0 0 24 24"
    className="chat-header-action-icon chat-header-action-icon--shield"
    aria-hidden="true"
  >
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3l7 3v5c0 4.5-3 8.2-7 9.5C8 19.2 5 15.5 5 11V6l7-3z"
    />
  </svg>
);

const IconChevronDown = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="chat-header-action-icon" aria-hidden="true">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 9l6 6 6-6"
    />
  </svg>
);

export type ChatsThreadHeaderActionsProps = Readonly<{
  busy: boolean;
  callBusy: boolean;
  /**
   * Accepted contact only · pending invite ≠ dialable contact.
   * When false, Call/Video stay disabled (Accept owed).
   */
  dialAllowed: boolean;
  preferredDial: "voice" | "video";
  hasTrustPorts: boolean;
  hasVoicePorts: boolean;
  canClearHistory: boolean;
  pinned: boolean;
  muted: boolean;
  archived: boolean;
  unread: boolean;
  starredCount: number;
  relativeTimestamps: boolean;
  showStarredOnly: boolean;
  threadEmpty: boolean;
  /** MGD1 — thread-scoped media count (attachments in this chat). */
  mediaCount?: number;
  onOpenProfile?: () => void;
  /** MGD1 — open thread media gallery overlay. */
  onOpenMedia?: () => void;
  onCopyScopeId: () => void;
  onRefreshThread: () => void;
  onLoadOlder: () => void;
  onTogglePin: () => void;
  onToggleMute: () => void;
  onToggleArchive: () => void;
  onToggleUnread: () => void;
  onExportThread: () => void;
  onExportStarred: () => void;
  onClearStars: () => void;
  onToggleRelativeTimestamps: () => void;
  onJumpLatest: () => void;
  onToggleStarredOnly: () => void;
  onClearHistory: () => void;
  onStartVoice: (type: "voice" | "video") => void;
}>;

export function ChatsThreadHeaderActions(props: ChatsThreadHeaderActionsProps) {
  const mediaCount = props.mediaCount ?? 0;
  return (
    <div
      className="pt-peer-call-actions pt-peer-call-actions--donor pt-peer-call-actions--mf3 pt-peer-call-actions--pb8v1"
      data-testid="chats-thread-header-actions"
      data-obscur-visual={`mf3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-header-actions-icons="donor-v1"
    >
      {props.hasVoicePorts ? (
        <>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className={headerActionButtonClass}
            data-testid="voice-call-start"
            data-preferred-dial={props.preferredDial === "voice" ? "true" : "false"}
            data-dial-allowed={props.dialAllowed ? "true" : "false"}
            disabled={props.callBusy || !props.dialAllowed}
            title={props.dialAllowed ? undefined : "Accept owed · pending ≠ contact"}
            onClick={() => {
              props.onStartVoice("voice");
            }}
          >
            <IconPhone />
            Voice call
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className={headerActionButtonClass}
            data-testid="voice-video-start"
            data-preferred-dial={props.preferredDial === "video" ? "true" : "false"}
            data-dial-allowed={props.dialAllowed ? "true" : "false"}
            disabled={props.callBusy || !props.dialAllowed}
            title={props.dialAllowed ? undefined : "Accept owed · pending ≠ contact"}
            onClick={() => {
              // Contract pin: onStartVoice("video")
              props.onStartVoice("video");
            }}
          >
            <IconVideo />
            Video call
          </Button>
        </>
      ) : null}

      {props.onOpenMedia ? (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className={headerActionButtonClass}
          data-testid="thread-media-gallery-open"
          data-obscur-visual="mgd1"
          data-media-count={mediaCount}
          disabled={props.busy || mediaCount === 0}
          onClick={() => {
            props.onOpenMedia?.();
          }}
        >
          {mediaCount > 0 ? `Media (${mediaCount})` : "Media"}
        </Button>
      ) : null}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className={headerActionButtonClass}
            data-testid="chats-thread-more"
            disabled={props.busy}
            aria-label="More thread actions"
          >
            <IconShield />
            Standard
            <IconChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="chats-thread-more-menu">
          {props.hasTrustPorts && props.onOpenProfile ? (
            <DropdownMenuItem
              data-testid="thread-view-connection-profile"
              data-native-faces={NATIVE_FACES_WAVE3_STAMP}
              disabled={props.busy}
              onSelect={() => {
                props.onOpenProfile?.();
              }}
            >
              View profile
            </DropdownMenuItem>
          ) : null}
          {props.onOpenMedia ? (
            <DropdownMenuItem
              data-testid="thread-media-gallery-open-menu"
              disabled={props.busy || mediaCount === 0}
              onSelect={() => {
                props.onOpenMedia?.();
              }}
            >
              {mediaCount > 0 ? `Media gallery (${mediaCount})` : "Media gallery"}
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuItem
            data-testid="message-thread-copy-scope-id"
            disabled={props.busy}
            onSelect={props.onCopyScopeId}
          >
            Copy id
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="message-thread-refresh"
            disabled={props.busy}
            onSelect={props.onRefreshThread}
          >
            Refresh thread
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="message-thread-load-older"
            disabled={props.busy || props.threadEmpty}
            onSelect={props.onLoadOlder}
          >
            Load older
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            data-testid="chats-pin-conversation"
            disabled={props.busy}
            onSelect={props.onTogglePin}
          >
            {props.pinned ? "Unpin" : "Pin"}
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-mute-toggle"
            disabled={props.busy}
            onSelect={props.onToggleMute}
          >
            {props.muted ? "Unmute" : "Mute"}
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-archive-toggle"
            disabled={props.busy}
            onSelect={props.onToggleArchive}
          >
            {props.archived ? "Unarchive" : "Archive"}
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-unread-toggle"
            disabled={props.busy}
            onSelect={props.onToggleUnread}
          >
            {props.unread ? "Mark read" : "Mark unread"}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            data-testid="chats-export-thread"
            disabled={props.busy}
            onSelect={props.onExportThread}
          >
            Export
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-export-starred"
            disabled={props.busy}
            onSelect={props.onExportStarred}
          >
            Export starred
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-clear-stars"
            disabled={props.busy || props.starredCount === 0}
            onSelect={props.onClearStars}
          >
            {`Clear stars (${props.starredCount})`}
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-relative-time"
            data-active={props.relativeTimestamps ? "true" : "false"}
            disabled={props.busy}
            onSelect={props.onToggleRelativeTimestamps}
          >
            {props.relativeTimestamps ? "Clock time" : "Relative time"}
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-jump-latest"
            disabled={props.busy}
            onSelect={props.onJumpLatest}
          >
            Latest
          </DropdownMenuItem>
          <DropdownMenuItem
            data-testid="chats-starred-only"
            data-active={props.showStarredOnly ? "true" : "false"}
            disabled={props.busy}
            onSelect={props.onToggleStarredOnly}
          >
            {props.showStarredOnly ? "Show all" : "Starred only"}
          </DropdownMenuItem>
          {props.canClearHistory ? (
            <DropdownMenuItem
              data-testid="chats-clear-history"
              disabled={props.busy}
              onSelect={props.onClearHistory}
            >
              Clear history
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

