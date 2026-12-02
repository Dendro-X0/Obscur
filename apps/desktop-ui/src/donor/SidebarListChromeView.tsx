/**
 * U1 — presentational sidebar list chrome (PWA sidebar-list-chrome donor pattern).
 * Props only · no identity / search-service / provider owners · ≠ Soft L3 invent.
 */

import { cn } from "@dweb/ui-kit/cn";
import { Button } from "@dweb/ui-kit/button";

export type SidebarListChromeTab = "chats" | "requests";

export type SidebarListChromeViewProps = Readonly<{
  activeTab: SidebarListChromeTab;
  onTabChange: (tab: SidebarListChromeTab) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  chatsUnread?: number;
  requestsUnread?: number;
  onNewChat?: () => void;
  newChatDisabled?: boolean;
  className?: string;
}>;

const UnreadPill = (props: Readonly<{ count: number }>) => {
  if (props.count <= 0) {
    return null;
  }
  return (
    <span
      className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-white"
      data-testid="donor-sidebar-unread-pill"
    >
      {props.count > 99 ? "99+" : props.count}
    </span>
  );
};

export function SidebarListChromeView(props: SidebarListChromeViewProps) {
  const chatsUnread = props.chatsUnread ?? 0;
  const requestsUnread = props.requestsUnread ?? 0;

  return (
    <div
      className={cn("donor-sidebar-list-chrome", props.className)}
      data-testid="donor-sidebar-list-chrome"
      data-u1-donor="true"
    >
      <div
        className="donor-sidebar-tabs"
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
            "donor-sidebar-tab",
            props.activeTab === "chats" && "donor-sidebar-tab-active",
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
            "donor-sidebar-tab",
            props.activeTab === "requests" && "donor-sidebar-tab-active",
          )}
          onClick={() => props.onTabChange("requests")}
        >
          Requests
          <UnreadPill count={requestsUnread} />
        </button>
      </div>

      <div className="donor-sidebar-search-row" data-testid="donor-sidebar-search-row">
        <label className="donor-sidebar-search" data-testid="donor-sidebar-search">
          <span className="sr-only">Search conversations</span>
          <input
            type="search"
            value={props.searchQuery}
            onChange={(event) => props.onSearchChange(event.target.value)}
            placeholder="Search"
            data-testid="donor-sidebar-search-input"
          />
        </label>
        {props.onNewChat ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={props.newChatDisabled === true}
            data-testid="donor-sidebar-new-chat"
            onClick={props.onNewChat}
          >
            New chat
          </Button>
        ) : null}
      </div>
    </div>
  );
}
