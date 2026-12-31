/**
 * U1 / PB8V1 — presentational sidebar list chrome.
 * Donor: v2.0.0-beta.7 DesktopSidebarListChrome (segmented pills · Chat/Group · +).
 * Props only · no identity / search-service / provider owners · ≠ Soft L3 invent.
 */

import { cn } from "@dweb/ui-kit/cn";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SidebarListChromeTab = "chats" | "requests" | "junk";

export type SidebarChatListMode = "chat" | "group";

export type SidebarListChromeViewProps = Readonly<{
  activeTab: SidebarListChromeTab;
  onTabChange: (tab: SidebarListChromeTab) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  chatsUnread?: number;
  requestsUnread?: number;
  junkUnread?: number;
  onNewChat?: () => void;
  newChatDisabled?: boolean;
  /** Beta.7 Chat / Group segmented control under search when on Chats tab. */
  chatListMode?: SidebarChatListMode;
  onChatListModeChange?: (mode: SidebarChatListMode) => void;
  chatUnread?: number;
  groupUnread?: number;
  searchPlaceholder?: string;
  className?: string;
}>;

const UnreadPill = (props: Readonly<{ count: number; tone?: "default" | "amber"; className?: string }>) => {
  if (props.count <= 0) {
    return null;
  }
  return (
    <span
      className={cn(
        "inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9px] font-bold text-white",
        props.tone === "amber" ? "bg-amber-500" : "bg-emerald-500",
        props.className,
      )}
      data-testid="donor-sidebar-unread-pill"
    >
      {props.count > 99 ? "99+" : props.count}
    </span>
  );
};

export function SidebarListChromeView(props: SidebarListChromeViewProps) {
  const chatsUnread = props.chatsUnread ?? 0;
  const requestsUnread = props.requestsUnread ?? 0;
  const junkUnread = props.junkUnread ?? 0;
  const chatListMode = props.chatListMode ?? "chat";
  const chatUnread = props.chatUnread ?? 0;
  const groupUnread = props.groupUnread ?? 0;
  const showChatMode = props.activeTab === "chats" && props.onChatListModeChange !== undefined;

  return (
    <div
      className={cn(
        "donor-sidebar-list-chrome donor-sidebar-list-chrome--pb8v1 space-y-3 border-b border-black/[0.03] p-3 dark:border-white/[0.03]",
        props.className,
      )}
      data-testid="donor-sidebar-list-chrome"
      data-u1-donor="true"
      data-obscur-visual={`jit1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <div
        className="donor-sidebar-tabs relative flex rounded-xl bg-black/[0.03] p-1 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/5"
        role="tablist"
        aria-label="Conversation lists"
        data-testid="donor-sidebar-tabs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={props.activeTab === "chats"}
          data-testid="donor-sidebar-tab-chats"
          className={cn(
            "donor-sidebar-tab z-10 flex flex-1 items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-bold transition-all",
            props.activeTab === "chats"
              ? "donor-sidebar-tab-active bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:text-white dark:ring-white/5"
              : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300",
          )}
          onClick={() => props.onTabChange("chats")}
        >
          Chats
          <UnreadPill count={chatsUnread} />
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={props.activeTab === "requests"}
          data-testid="donor-sidebar-tab-requests"
          className={cn(
            "donor-sidebar-tab z-10 flex flex-1 items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-bold transition-all",
            props.activeTab === "requests"
              ? "donor-sidebar-tab-active bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:text-white dark:ring-white/5"
              : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300",
          )}
          onClick={() => props.onTabChange("requests")}
        >
          Requests
          <UnreadPill count={requestsUnread} />
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={props.activeTab === "junk"}
          data-testid="donor-sidebar-tab-junk"
          className={cn(
            "donor-sidebar-tab z-10 flex flex-1 items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-bold transition-all",
            props.activeTab === "junk"
              ? "donor-sidebar-tab-active bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:text-white dark:ring-white/5"
              : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300",
          )}
          onClick={() => props.onTabChange("junk")}
        >
          Junk
          <UnreadPill count={junkUnread} tone="amber" />
        </button>
      </div>

      <div className="donor-sidebar-search-row" data-testid="donor-sidebar-search-row">
        <label className="donor-sidebar-search" data-testid="donor-sidebar-search">
          <span className="sr-only">Search conversations</span>
          <input
            type="search"
            value={props.searchQuery}
            onChange={(event) => props.onSearchChange(event.target.value)}
            placeholder={props.searchPlaceholder ?? "Search users and communities…"}
            data-testid="donor-sidebar-search-input"
          />
        </label>
      </div>

      {showChatMode ? (
        <div className="donor-sidebar-mode-row flex items-center gap-2" data-testid="donor-sidebar-mode-row">
          <div className="relative flex flex-1 rounded-xl bg-black/[0.03] p-1 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/5">
            <button
              type="button"
              data-testid="donor-sidebar-mode-chat"
              aria-pressed={chatListMode === "chat"}
              className={cn(
                "z-10 flex flex-1 items-center justify-center rounded-lg py-2 text-[11px] font-bold transition-all",
                chatListMode === "chat"
                  ? "bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:text-white dark:ring-white/5"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300",
              )}
              onClick={() => props.onChatListModeChange?.("chat")}
            >
              Chat
              <UnreadPill count={chatUnread} className="ml-1 h-3.5 min-w-[14px] text-[8px]" />
            </button>
            <button
              type="button"
              data-testid="donor-sidebar-mode-group"
              aria-pressed={chatListMode === "group"}
              className={cn(
                "z-10 flex flex-1 items-center justify-center rounded-lg py-2 text-[11px] font-bold transition-all",
                chatListMode === "group"
                  ? "bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:text-white dark:ring-white/5"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300",
              )}
              onClick={() => props.onChatListModeChange?.("group")}
            >
              Group
              <UnreadPill count={groupUnread} className="ml-1 h-3.5 min-w-[14px] text-[8px]" />
            </button>
          </div>
          {props.onNewChat ? (
            <Button
              type="button"
              size="icon"
              variant="secondary"
              disabled={props.newChatDisabled === true}
              data-testid="donor-sidebar-new-chat"
              className="donor-sidebar-new-chat h-11 w-11 shrink-0 rounded-xl"
              aria-label={chatListMode === "group" ? "New group" : "New chat"}
              onClick={props.onNewChat}
            >
              <span className="text-lg leading-none" aria-hidden>+</span>
            </Button>
          ) : null}
        </div>
      ) : props.onNewChat ? (
        <div className="donor-sidebar-search-row flex justify-end">
          <Button
            type="button"
            size="icon"
            variant="secondary"
            disabled={props.newChatDisabled === true}
            data-testid="donor-sidebar-new-chat"
            className="donor-sidebar-new-chat h-11 w-11 shrink-0 rounded-xl"
            aria-label="New chat"
            onClick={props.onNewChat}
          >
            <span className="text-lg leading-none" aria-hidden>+</span>
          </Button>
        </div>
      ) : null}
    </div>
  );
}
