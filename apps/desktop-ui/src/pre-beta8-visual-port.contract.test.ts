import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
import { ConnectionProfileSurface } from "./donor/ConnectionProfileSurface";
import { ConversationRowSurface } from "./donor/ConversationRowSurface";
import { EmptyThreadSurface } from "./donor/EmptyThreadSurface";
import { GroupRoomRowSurface } from "./donor/GroupRoomRowSurface";
import { MediaGalleryOverlayView } from "./donor/MediaGalleryOverlayView";
import { MessageReactionPickerSurface } from "./donor/MessageReactionPickerSurface";
import { MessagingListFooterSurface } from "./donor/MessagingListFooterSurface";
import { NetworkDirectoryChromeSurface } from "./donor/NetworkDirectoryChromeSurface";
import { ReplyQuotePreviewSurface } from "./donor/ReplyQuotePreviewSurface";
import { SettingsDoorLayout } from "./donor/SettingsDoorLayout";
import { SettingsSectionPanelSurface } from "./donor/SettingsSectionPanelSurface";
import { ShellNavIcon } from "./donor/ShellNavIcon";
import { SidebarListChromeView } from "./donor/SidebarListChromeView";
import { ThreadColumnFrame } from "./donor/ThreadColumnFrame";
import { ThreadHeaderBar } from "./donor/ThreadHeaderBar";
import { TrustContactRowSurface } from "./donor/TrustContactRowSurface";
import { UnreadDividerSurface } from "./donor/UnreadDividerSurface";
import { ContinuityDeviceRow } from "./continuity/ContinuityDeviceRow";
import { ContinuityEmptyState } from "./continuity/ContinuityEmptyState";
import { ContinuityProductHeader } from "./continuity/ContinuityProductHeader";
import { ContinuityScopeNav } from "./continuity/ContinuityScopeNav";
import { ContinuitySummaryStrip } from "./continuity/ContinuitySummaryStrip";
import { ResponsiveShellFrame } from "./donor/ResponsiveShellFrame";
import { SettingsSectionGlyph } from "./donor/SettingsSectionGlyph";
import { CommunityHomePanel } from "./groups/CommunityHomePanel";
import { CommunityLeavePanel } from "./groups/CommunityLeavePanel";
import { GroupsEmptyState } from "./groups/GroupsEmptyState";
import { GroupsMembershipPanel } from "./groups/GroupsMembershipPanel";
import { GroupsProductHeader } from "./groups/GroupsProductHeader";
import { GroupsScopeNav } from "./groups/GroupsScopeNav";
import { GroupsSummaryStrip } from "./groups/GroupsSummaryStrip";
import { PrivateHomeSessionDoor } from "./private-trust/PrivateHomeSessionDoor";
import { MediaKindFilterBar } from "./quarantine/MediaKindFilterBar";
import { NotificationPreferencesPanel } from "./settings/NotificationPreferencesPanel";
import { ProfileCompletenessStrip } from "./settings/ProfileCompletenessStrip";
import { VaultPreviewPane } from "./storage/VaultPreviewPane";
import { TrustAddQrScanPanel } from "./trust/TrustAddQrScanPanel";
import { TrustInvitationRow } from "./trust/TrustInvitationRow";
import { NetworkDoor } from "./network/NetworkDoor";
import { MediaPreviewLightbox } from "./quarantine/MediaPreviewLightbox";
import { MediaPlayerChrome } from "./storage/MediaPlayerChrome";
import { NetworkSectionSummary } from "./settings/NetworkSectionSummary";
import { SettingsSectionCard } from "./settings/SettingsSectionCard";
import { SettingsSegmentedControl } from "./settings/SettingsSegmentedControl";
import { RemasterBusyProgress } from "./shell/RemasterBusyProgress";
import { RemasterStageLoading } from "./shell/RemasterStageLoading";
import { RemasterToastHost } from "./shell/RemasterToastHost";
import { TrustEmptyState } from "./trust/TrustEmptyState";
import { TrustProductHeader } from "./trust/TrustProductHeader";
import { TrustScopeNav } from "./trust/TrustScopeNav";
import { TrustSummaryStrip } from "./trust/TrustSummaryStrip";
import {
  PRE_BETA8_DONOR_COMMIT,
  PRE_BETA8_DONOR_TAG,
  PRE_BETA8_VISUAL_PORT_STAMP,
} from "./pre-beta8-visual-port";
import { findSettingsSection } from "./settings/settings-section-catalog";
import { RemasterI18nProvider } from "./i18n";

describe("pre-beta8 visual port (pb8v1)", () => {
  it("pins donor tag before v2beta.8", () => {
    expect(PRE_BETA8_VISUAL_PORT_STAMP).toBe("pb8v1");
    expect(PRE_BETA8_DONOR_TAG).toBe("v2.0.0-beta.7");
    expect(PRE_BETA8_DONOR_COMMIT.startsWith("780e927")).toBe(true);
  });

  it("lands Appearance in Settings catalog", () => {
    expect(findSettingsSection("appearance")?.label).toBe("Appearance");
  });

  it("SidebarListChromeView exposes Chat/Group mode + beta.7 search placeholder", () => {
    const html = renderToStaticMarkup(
      createElement(SidebarListChromeView, {
        activeTab: "chats",
        onTabChange: vi.fn(),
        searchQuery: "",
        onSearchChange: vi.fn(),
        chatListMode: "chat",
        onChatListModeChange: vi.fn(),
        onNewChat: vi.fn(),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("data-testid=\"donor-sidebar-mode-chat\"");
    expect(html).toContain("data-testid=\"donor-sidebar-mode-group\"");
    expect(html).toContain("Search users and communities");
  });

  it("ConversationRowSurface shows OFFLINE presence line", () => {
    const html = renderToStaticMarkup(
      createElement(ConversationRowSurface, {
        id: "c1",
        label: "Tester2",
        preview: "hello",
        selected: false,
        onSelect: vi.fn(),
        presenceTone: "offline",
        metaTime: "1h ago",
      }),
    );
    expect(html).toContain("OFFLINE");
    expect(html).toContain("data-testid=\"conversation-row-presence-status\"");
  });

  it("ThreadHeaderBar stamps pb8v1 chat-header main row", () => {
    const html = renderToStaticMarkup(
      createElement(ThreadHeaderBar, {
        title: "Tester2",
        presenceLabel: "OFFLINE",
        presenceTone: "offline",
        actions: createElement("span", null, "Voice call"),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("data-testid=\"chat-header-main-row\"");
  });

  it("NetworkDirectoryChromeSurface stamps emerald Add affordance", () => {
    const html = renderToStaticMarkup(
      createElement(NetworkDirectoryChromeSurface, {
        scopes: [{ id: "people", label: "All People", count: 1 }],
        activeScopeId: "people",
        onScopeChange: vi.fn(),
        searchValue: "",
        onSearchChange: vi.fn(),
        onAdd: vi.fn(),
        onCreateGroup: vi.fn(),
        onJoin: vi.fn(),
        children: null,
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("data-testid=\"network-action-add\"");
    expect(html).toContain("+ Add");
  });

  it("TrustContactRowSurface dual pills Offline + Trusted", () => {
    const html = renderToStaticMarkup(
      createElement(TrustContactRowSurface, {
        peerId: "abc",
        label: "Tester2",
        secondary: "3db0…",
        state: "trusted",
        stateLabel: "Trusted",
        presenceLabel: "Offline",
        presenceOnline: false,
      }),
    );
    expect(html).toContain("Offline");
    expect(html).toContain("Trusted");
    expect(html).toContain("data-testid=\"trust-edge-presence\"");
  });

  it("MessagingListFooterSurface stamps pb8v1 relay footer", () => {
    const html = renderToStaticMarkup(
      createElement(MessagingListFooterSurface, {
        connectedLabel: "Private DC",
        detailLabel: "Module face",
        brandLabel: "Preview",
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("data-testid=\"messaging-list-footer\"");
    expect(html).toContain("Preview");
  });

  it("EmptyThreadSurface stamps pb8v1 empty card", () => {
    const html = renderToStaticMarkup(
      createElement(EmptyThreadSurface, {
        title: "No chats yet",
        description: "Start from Network",
        variantTestId: "empty-no-conversations",
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("empty-thread-surface--pb8v1");
  });

  it("SettingsDoorLayout stamps pb8v1 shell", () => {
    const html = renderToStaticMarkup(
      createElement(SettingsDoorLayout, {
        nav: createElement("nav", null, "Nav"),
        panel: createElement("div", null, "Panel"),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("settings-door-layout--pb8v1");
  });

  it("SettingsSectionPanelSurface stamps pb8v1 panel card", () => {
    const html = renderToStaticMarkup(
      createElement(SettingsSectionPanelSurface, {
        title: "Appearance",
        honesty: "Theme tokens · Soft L3 invent not claimed",
        testId: "settings-appearance",
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("settings-section-panel-surface--pb8v1");
  });

  it("ThreadColumnFrame stamps pb8v1", () => {
    const html = renderToStaticMarkup(
      createElement(ThreadColumnFrame, {
        children: createElement("div", null, "thread"),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("thread-column-frame--pb8v1");
  });

  it("GroupRoomRowSurface stamps pb8v1 list row", () => {
    const html = renderToStaticMarkup(
      createElement(GroupRoomRowSurface, {
        groupId: "g1",
        label: "Lab room",
        secondary: "local",
        timeLabel: "now",
        stateChips: ["Pinned"],
        onOpen: vi.fn(),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("group-room-row--pb8v1");
  });

  it("UnreadDividerSurface stamps pb8v1 pill divider", () => {
    const html = renderToStaticMarkup(createElement(UnreadDividerSurface, {}));
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("New messages");
  });

  it("ConnectionProfileSurface seamless CRM density", () => {
    const html = renderToStaticMarkup(
      createElement(ConnectionProfileSurface, {
        open: true,
        busy: false,
        displayName: "Tester2",
        peerPubkey: "abc123def456abc123def456abc123de",
        crmState: "trusted",
        statusTitle: "Trusted",
        statusBody: "Device-local",
        onClose: vi.fn(),
        onCopyPubkey: vi.fn(),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain('data-density="donor-seamless"');
    expect(html).toContain("connection-profile-panel--pb8v1");
  });

  it("MediaGalleryOverlayView stamps pb8v1 glass panel", () => {
    const html = renderToStaticMarkup(
      createElement(MediaGalleryOverlayView, {
        open: true,
        items: [{ id: "1", label: "shot.png", kind: "image", allowPreview: true }],
        onClose: vi.fn(),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("media-gallery-panel--pb8v1");
  });

  it("MessageReactionPickerSurface stamps pb8v1", () => {
    const html = renderToStaticMarkup(
      createElement(MessageReactionPickerSurface, {
        onSelect: vi.fn(),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("message-reaction-picker-surface--pb8v1");
  });

  it("ReplyQuotePreviewSurface stamps pb8v1 bar", () => {
    const html = renderToStaticMarkup(
      createElement(ReplyQuotePreviewSurface, { snippet: "hello there" }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("hello there");
  });

  it("SettingsSectionCard stamps pb8v1 glass card", () => {
    const html = renderToStaticMarkup(
      createElement(SettingsSectionCard, {
        title: "Theme",
        children: createElement("div", null, "body"),
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("settings-section-card--pb8v1");
  });

  it("SettingsSegmentedControl stamps pb8v1 pills", () => {
    const html = renderToStaticMarkup(
      createElement(SettingsSegmentedControl, {
        ariaLabel: "Theme",
        value: "system",
        onChange: vi.fn(),
        options: [
          { value: "system", label: "System", testId: "theme-system" },
          { value: "dark", label: "Dark", testId: "theme-dark" },
        ],
      }),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("settings-segmented--pb8v1");
  });

  it("ShellNavIcon stamps pb8v1", () => {
    const html = renderToStaticMarkup(createElement(ShellNavIcon, { id: "chats" }));
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("shell-nav-icon--pb8v1");
  });

  it("Wave 6 · Groups product header / scope / summary / empty stamp pb8v1", () => {
    const wrap = (node: ReturnType<typeof createElement>) =>
      createElement(RemasterI18nProvider, { profileId: "default" }, node);
    const header = renderToStaticMarkup(
      wrap(createElement(GroupsProductHeader, {})),
    );
    expect(header).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(header).toContain("groups-product-header--pb8v1");

    const nav = renderToStaticMarkup(
      wrap(
        createElement(GroupsScopeNav, {
          active: "rooms",
          counts: { rooms: 0, unread: 0, pinned: 0, archived: 0 },
          onChange: vi.fn(),
        }),
      ),
    );
    expect(nav).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(nav).toContain("groups-scope-nav--pb8v1");

    const strip = renderToStaticMarkup(
      createElement(GroupsSummaryStrip, { roomCount: 0 }),
    );
    expect(strip).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);

    const empty = renderToStaticMarkup(
      wrap(
        createElement(GroupsEmptyState, {
          filterActive: false,
          onFocusCreate: vi.fn(),
          createAvailable: true,
        }),
      ),
    );
    expect(empty).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(empty).toContain("groups-empty-state--pb8v1");
  });

  it("Wave 6 · Trust product header / scope / summary / empty / row stamp pb8v1", () => {
    const header = renderToStaticMarkup(createElement(TrustProductHeader, {}));
    expect(header).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(header).toContain("trust-product-header--pb8v1");

    const nav = renderToStaticMarkup(
      createElement(TrustScopeNav, {
        active: "people",
        counts: { people: 0, invitations: 0, blocked: 0 },
        onChange: vi.fn(),
      }),
    );
    expect(nav).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);

    const strip = renderToStaticMarkup(
      createElement(TrustSummaryStrip, { edgeCount: 0 }),
    );
    expect(strip).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);

    const empty = renderToStaticMarkup(
      createElement(TrustEmptyState, {
        filterActive: false,
        onFocusAddPeer: vi.fn(),
        addPeerAvailable: true,
      }),
    );
    expect(empty).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(empty).toContain("trust-empty-state--pb8v1");

    const row = renderToStaticMarkup(
      createElement(TrustContactRowSurface, {
        peerId: "aa".repeat(32),
        label: "Ada",
        secondary: "Trusted connection",
        stateLabel: "Trusted",
        state: "trusted",
        presenceLabel: "Offline",
        presenceOnline: false,
      }),
    );
    expect(row).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(row).toContain("trust-contact-row-surface--pb8v1");
  });

  it("Wave 6 · Network door / media / glyph / dialogs stamp pb8v1", () => {
    const network = renderToStaticMarkup(createElement(NetworkDoor, {}));
    expect(network).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(network).toContain("network-door--pb8v1");

    const player = renderToStaticMarkup(
      createElement(MediaPlayerChrome, {
        src: "blob:local",
        kind: "audio",
        fileName: "note.ogg",
      }),
    );
    expect(player).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(player).toContain("media-player-chrome--pb8v1");

    const lightbox = renderToStaticMarkup(
      createElement(MediaPreviewLightbox, {
        src: "blob:img",
        alt: "preview",
        onClose: vi.fn(),
      }),
    );
    expect(lightbox).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(lightbox).toContain("media-preview-lightbox--pb8v1");

    const glyph = renderToStaticMarkup(
      createElement(SettingsSectionGlyph, { sectionId: "appearance" }),
    );
    expect(glyph).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(glyph).toContain("settings-section-glyph--pb8v1");

    // Radix Dialog portals skip SSR markup — stamp contracts via source.
    const confirmSrc = readFileSync(join(HERE, "shell/RemasterConfirmDialog.tsx"), "utf8");
    expect(confirmSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(confirmSrc).toContain("remaster-confirm-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const consentSrc = readFileSync(join(HERE, "quarantine/QuarantineConsentDialog.tsx"), "utf8");
    expect(consentSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(consentSrc).toContain("quarantine-consent-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}");
  });

  it("Wave 7 · Continuity header / scope / summary / empty / device row stamp pb8v1", () => {
    const wrap = (node: ReturnType<typeof createElement>) =>
      createElement(RemasterI18nProvider, { profileId: "default" }, node);

    const header = renderToStaticMarkup(wrap(createElement(ContinuityProductHeader, {})));
    expect(header).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(header).toContain("continuity-product-header--pb8v1");

    const nav = renderToStaticMarkup(
      createElement(ContinuityScopeNav, {
        active: "backup",
        onChange: vi.fn(),
        deviceCount: 0,
        hideLab: true,
      }),
    );
    expect(nav).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(nav).toContain("continuity-scope-nav--pb8v1");

    const strip = renderToStaticMarkup(
      createElement(ContinuitySummaryStrip, {
        honesty: "empty",
        linkedDeviceCount: 0,
        presentTierCount: 0,
      }),
    );
    expect(strip).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);

    const empty = renderToStaticMarkup(
      wrap(
        createElement(ContinuityEmptyState, {
          onFocusExport: vi.fn(),
          exportAvailable: true,
        }),
      ),
    );
    expect(empty).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(empty).toContain("continuity-empty-state--pb8v1");

    const row = renderToStaticMarkup(
      createElement(ContinuityDeviceRow, {
        device: {
          deviceId: "dev-1",
          label: "This laptop",
          enrolledAtUnixMs: 1,
        },
      }),
    );
    expect(row).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(row).toContain("continuity-device-row--pb8v1");
  });

  it("Wave 7 · Continuity door / Groups residual / Settings-shell stamp pb8v1", () => {
    const doorSrc = readFileSync(join(HERE, "continuity/ContinuityDoor.tsx"), "utf8");
    expect(doorSrc).toContain("continuity-door--pb8v1");
    expect(doorSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const createSrc = readFileSync(join(HERE, "groups/GroupsCreateRoomDialog.tsx"), "utf8");
    expect(createSrc).toContain("groups-create-room-dialog--pb8v1");
    expect(createSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const members = renderToStaticMarkup(
      createElement(GroupsMembershipPanel, {
        members: [],
        visibleMembers: [],
        membersFilter: "",
        invitePubkey: "",
        busy: false,
        membersError: null,
        onMembersFilterChange: vi.fn(),
        onClearMembersFilter: vi.fn(),
        onInvitePubkeyChange: vi.fn(),
        onRefreshMembers: vi.fn(),
        onInvite: vi.fn(),
        onRemoveMember: vi.fn(),
      }),
    );
    expect(members).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(members).toContain("groups-membership-panel--pb8v1");

    const networkSummary = renderToStaticMarkup(
      createElement(NetworkSectionSummary, {
        mode: "basic",
        localRelayCount: 0,
        kernelRelayCount: null,
      }),
    );
    expect(networkSummary).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);

    const identitySrc = readFileSync(join(HERE, "settings/SettingsIdentityCard.tsx"), "utf8");
    expect(identitySrc).toContain("settings-identity-card--${PRE_BETA8_VISUAL_PORT_STAMP}");

    expect(
      renderToStaticMarkup(createElement(RemasterBusyProgress, { indeterminate: true })),
    ).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(
      renderToStaticMarkup(createElement(RemasterStageLoading, { fill: false })),
    ).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(
      renderToStaticMarkup(createElement(RemasterToastHost)),
    ).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);

    const windowSrc = readFileSync(join(HERE, "shell/WindowControls.tsx"), "utf8");
    expect(windowSrc).toContain("titlebar-window-controls--pb8v1");
  });

  it("Phase 5 · ResponsiveShellFrame stamps pb8v1 + styles carry MASTER breakpoint densify", () => {
    const html = renderToStaticMarkup(
      createElement(ResponsiveShellFrame, { narrowPane: "list" }, "pane"),
    );
    expect(html).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(html).toContain("responsive-shell-frame--pb8v1");
    expect(html).toContain('data-narrow-pane="list"');

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("PB8V1 Phase 5");
    expect(css).toContain("@media (max-width: 1024px)");
    expect(css).toContain("@media (max-width: 768px)");
    expect(css).toContain("@media (max-width: 480px)");
    expect(css).toContain(".responsive-shell-frame--pb8v1");
    expect(css).toContain(".dark .continuity-backup-card--pb8v1");
  });

  it("Wave 8 · Community home / leave / session doors stamp pb8v1", () => {
    const group = {
      id: "g1",
      name: "Wave8 Room",
      kind: "private-trust",
      relayUrl: "wss://relay.example",
      joinedAtUnixMs: 1,
    };
    const home = renderToStaticMarkup(
      createElement(CommunityHomePanel, {
        group,
        memberCount: 2,
        onBackToNetwork: vi.fn(),
        onEnterChat: vi.fn(),
        onInvite: vi.fn(),
        onManage: vi.fn(),
        onOpenParticipants: vi.fn(),
        onLeave: vi.fn(),
      }),
    );
    expect(home).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(home).toContain("community-home--pb8v1");
    expect(home).toContain('data-pass-invent="false"');
    expect(home).toContain('data-soft-l3-invent="false"');

    const leave = renderToStaticMarkup(
      createElement(CommunityLeavePanel, {
        group,
        ports: {
          listJoined: vi.fn(async () => []),
          createJoined: vi.fn(),
          listMessages: vi.fn(async () => []),
          sendMessage: vi.fn(),
          listMembers: vi.fn(async () => []),
          inviteMember: vi.fn(),
          removeMember: vi.fn(),
          renameJoined: vi.fn(),
          deleteLocalMessage: vi.fn(),
          leaveJoined: vi.fn(async () => undefined),
        } as never,
        onBack: vi.fn(),
        onLeft: vi.fn(),
      }),
    );
    expect(leave).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(leave).toContain("community-leave--pb8v1");

    const homeSession = renderToStaticMarkup(
      createElement(
        RemasterI18nProvider,
        { profileId: "default" },
        createElement(PrivateHomeSessionDoor, { profileId: "default", embedded: true }),
      ),
    );
    expect(homeSession).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(homeSession).toContain("home-session-door--pb8v1");
  });

  it("Wave 8 · Community manage / invite / Matrix / DiscoveryDoor shell stamp pb8v1", () => {
    const manageSrc = readFileSync(join(HERE, "groups/CommunityManageDoor.tsx"), "utf8");
    expect(manageSrc).toContain("community-manage-overlay--pb8v1");
    expect(manageSrc).toContain("community-manage-panel--pb8v1");
    expect(manageSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const inviteSrc = readFileSync(
      join(HERE, "groups/CommunityInviteConnectionsDialog.tsx"),
      "utf8",
    );
    expect(inviteSrc).toContain("community-invite-overlay--pb8v1");
    expect(inviteSrc).toContain("community-invite-panel--pb8v1");
    expect(inviteSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const matrixSrc = readFileSync(join(HERE, "matrix/MatrixSessionDoor.tsx"), "utf8");
    expect(matrixSrc).toContain("matrix-session-door--pb8v1");
    expect(matrixSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const discoverySrc = readFileSync(join(HERE, "discovery/DiscoveryDoor.tsx"), "utf8");
    expect(discoverySrc).toContain("discovery-door--pb8v1");
    expect(discoverySrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("Wave 8 — Community manage");
    expect(css).toContain(".community-home--pb8v1");
    expect(css).toContain(".community-manage-panel--pb8v1");
    expect(css).toContain(".discovery-door--pb8v1");
  });

  it("Wave 9 · Trust invitation row / QR scan stamp pb8v1", () => {
    const row = renderToStaticMarkup(
      createElement(TrustInvitationRow, {
        row: {
          peerPubkey: "a".repeat(64),
          state: "pending",
          trustTier: null,
          displayLabel: "Wave9 Peer",
          updatedAtUnixMs: 1,
        },
        onAccept: vi.fn(),
        onBlock: vi.fn(),
        onIgnore: vi.fn(),
      }),
    );
    expect(row).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(row).toContain("trust-invitation-row--pb8v1");

    const qr = renderToStaticMarkup(
      createElement(TrustAddQrScanPanel, {
        onScanned: vi.fn(),
      }),
    );
    expect(qr).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(qr).toContain("trust-add-qr-scan--pb8v1");
  });

  it("Wave 9 · Trust Add / Share / media consent stamp pb8v1", () => {
    const addSrc = readFileSync(join(HERE, "trust/TrustAddPeerDialog.tsx"), "utf8");
    expect(addSrc).toContain("trust-add-peer-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(addSrc).toContain("trust-add-peer-dialog-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(addSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const shareSrc = readFileSync(join(HERE, "trust/ShareContactDialog.tsx"), "utf8");
    expect(shareSrc).toContain("trust-share-contact-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(shareSrc).toContain("trust-share-contact-dialog-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(shareSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const consentSrc = readFileSync(join(HERE, "shell/MediaDeviceConsentDialog.tsx"), "utf8");
    expect(consentSrc).toContain("media-device-consent--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(consentSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("Wave 9 — Trust CRM");
    expect(css).toContain(".trust-add-peer-dialog-panel--pb8v1");
    expect(css).toContain(".trust-share-contact-dialog-panel--pb8v1");
    expect(css).toContain(".trust-invitation-row--pb8v1");
  });

  it("Wave 10 · Vault preview pane / media kind filter stamp pb8v1", () => {
    const empty = renderToStaticMarkup(
      createElement(VaultPreviewPane, {
        open: false,
        src: null,
        fileName: "",
        onClose: vi.fn(),
      }),
    );
    expect(empty).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(empty).toContain("vault-preview-pane--pb8v1");

    const open = renderToStaticMarkup(
      createElement(VaultPreviewPane, {
        open: true,
        src: "blob:wave10",
        fileName: "photo.png",
        mimeType: "image/png",
        onClose: vi.fn(),
      }),
    );
    expect(open).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(open).toContain("vault-preview-pane--pb8v1");

    const filter = renderToStaticMarkup(
      createElement(MediaKindFilterBar, {
        active: "all",
        counts: { all: 0, image: 0, other: 0 },
        onChange: vi.fn(),
      }),
    );
    expect(filter).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(filter).toContain("media-kind-filter-bar--pb8v1");
  });

  it("Wave 10 · Storage / Vault preview / Profiles stamp pb8v1", () => {
    const storageSrc = readFileSync(join(HERE, "storage/StorageDoor.tsx"), "utf8");
    expect(storageSrc).toContain("storage-door--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(storageSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(storageSrc.match(/import \{ PRE_BETA8_VISUAL_PORT_STAMP \}/g)?.length).toBe(1);

    const vaultDoorSrc = readFileSync(join(HERE, "storage/VaultPreviewDoor.tsx"), "utf8");
    expect(vaultDoorSrc).toContain("vault-preview-overlay--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(vaultDoorSrc).toContain("vault-preview-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const pickerSrc = readFileSync(join(HERE, "profiles/ProfilesPickerDoor.tsx"), "utf8");
    expect(pickerSrc).toContain("profiles-picker-overlay--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(pickerSrc).toContain("profiles-picker-overlay-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const manageSrc = readFileSync(join(HERE, "profiles/ProfilesManagePanel.tsx"), "utf8");
    expect(manageSrc).toContain("profiles-manage--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(manageSrc).toContain("profiles-manage-sip1-root--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("Wave 10 — Storage/Vault + Profiles");
    expect(css).toContain(".storage-door--pb8v1");
    expect(css).toContain(".vault-preview-panel--pb8v1");
    expect(css).toContain(".profiles-picker-overlay-panel--pb8v1");
  });

  it("Wave 11 · Notifications / completeness strip stamp pb8v1", () => {
    const notes = renderToStaticMarkup(
      createElement(
        RemasterI18nProvider,
        { profileId: "default" },
        createElement(NotificationPreferencesPanel, { profileId: "default" }),
      ),
    );
    expect(notes).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(notes).toContain("notification-preferences-panel--pb8v1");

    const strip = renderToStaticMarkup(
      createElement(ProfileCompletenessStrip, {
        items: [
          { id: "avatar", label: "Avatar", complete: true },
          { id: "username", label: "Username", complete: false },
        ],
      }),
    );
    expect(strip).toContain(`data-pb8v1="${PRE_BETA8_VISUAL_PORT_STAMP}"`);
    expect(strip).toContain("profile-completeness-strip--pb8v1");
  });

  it("Wave 11 · Tor / Groups / ProductDoors / TitleBar chip stamp pb8v1", () => {
    const torSrc = readFileSync(join(HERE, "tor/TorPreferencePanel.tsx"), "utf8");
    expect(torSrc).toContain("tor-preference--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(torSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const pushSrc = readFileSync(join(HERE, "settings/PushNotificationsPanel.tsx"), "utf8");
    expect(pushSrc).toContain("push-notifications-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const blockSrc = readFileSync(join(HERE, "settings/BlocklistCrmPanel.tsx"), "utf8");
    expect(blockSrc).toContain("settings-blocklist-crm--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const groupsSrc = readFileSync(join(HERE, "groups/GroupsDoor.tsx"), "utf8");
    expect(groupsSrc).toContain("groups-door--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(groupsSrc).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const doorsSrc = readFileSync(join(HERE, "product/ProductDoors.tsx"), "utf8");
    expect(doorsSrc).toContain("product-doors--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(doorsSrc).toContain("product-doors-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const chipSrc = readFileSync(join(HERE, "shell/TitleBarProfileChip.tsx"), "utf8");
    expect(chipSrc).toContain("titlebar-profile-chip--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("Wave 11 — Settings residuals");
    expect(css).toContain(".tor-preference--pb8v1");
    expect(css).toContain(".groups-door--pb8v1");
    expect(css).toContain(".titlebar-profile-chip--pb8v1");
  });

  it("Wave 12 · SettingsSectionNav wrap / GroupRoom host / Trust Safety stamp pb8v1", () => {
    const navSrc = readFileSync(join(HERE, "settings/SettingsSectionNav.tsx"), "utf8");
    expect(navSrc).toContain("settings-section-nav-wrap--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(navSrc).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const rowSrc = readFileSync(join(HERE, "groups/GroupRoomRow.tsx"), "utf8");
    expect(rowSrc).toContain("group-room-row-host--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(rowSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");

    const trustSrc = readFileSync(
      join(HERE, "trust/ConnectionProfileTrustSafetyChrome.tsx"),
      "utf8",
    );
    expect(trustSrc).toContain("connection-profile-trust-inner--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(trustSrc).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const panelSrc = readFileSync(join(HERE, "trust/ConnectionProfilePanel.tsx"), "utf8");
    expect(panelSrc).toContain("connection-profile-durable-slot--${CONNECTION_PROFILE_PANEL_PB8V1}");
    expect(panelSrc).toContain("CONNECTION_PROFILE_PANEL_PB8V1");

    const inviteSrc = readFileSync(join(HERE, "trust/InvitationComposerDialog.tsx"), "utf8");
    expect(inviteSrc).toContain("INVITATION_COMPOSER_DIALOG_PB8V1");
    expect(inviteSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
  });

  it("Wave 12 · skeleton CSS densify pb8v1", () => {
    const skelSrc = readFileSync(join(HERE, "shell/RemasterLoadingSkeletons.tsx"), "utf8");
    expect(skelSrc).toContain("remaster-skeleton-surface--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(skelSrc).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("Wave 12 — Settings nav wrap");
    expect(css).toContain(".settings-section-nav-wrap--pb8v1");
    expect(css).toContain(".connection-profile-trust-inner--pb8v1");
    expect(css).toContain(".remaster-skeleton-surface--pb8v1");
    expect(css).toContain(".remaster-door-panel-skeleton--pb8v1");
  });

  it("Wave 13 · Search content densify · DiscoverySearch* / MessageSearch* stamp pb8v1", () => {
    const searchSurface = readFileSync(join(HERE, "donor/DiscoverySearchSurface.tsx"), "utf8");
    expect(searchSurface).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(searchSurface).toContain("discovery-search-surface--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(searchSurface).toContain("discovery-search--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(searchSurface).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const searchHistory = readFileSync(
      join(HERE, "donor/DiscoverySearchHistorySurface.tsx"),
      "utf8",
    );
    expect(searchHistory).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(searchHistory).toContain("discovery-search-history--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(searchHistory).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const messageHits = readFileSync(join(HERE, "donor/MessageSearchHitsList.tsx"), "utf8");
    expect(messageHits).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(messageHits).toContain("message-search-hits-list--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(messageHits).toContain("message-search--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(messageHits).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const messagePanel = readFileSync(join(HERE, "search/MessageSearchPanel.tsx"), "utf8");
    expect(messagePanel).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(messagePanel).toContain("message-search-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(messagePanel).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("Wave 13 — Search content densify");
    expect(css).toContain(".discovery-search--pb8v1");
    expect(css).toContain(".discovery-search-surface--pb8v1");
    expect(css).toContain(".discovery-search-history--pb8v1");
    expect(css).toContain(".message-search--pb8v1");
    expect(css).toContain(".message-search-hits-list--pb8v1");
    expect(css).toContain(".message-search-panel--pb8v1");
  });

  it("Wave 14 · soak / ConferenceRoom + Soft L3 / Continuity readiness stamp pb8v1", () => {
    const confSrc = readFileSync(join(HERE, "voice/ConferenceRoomPanel.tsx"), "utf8");
    expect(confSrc).toContain('data-lab-soak-panel="true"');
    expect(confSrc).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(confSrc).toContain("conference-room-panel--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(confSrc).toContain("data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}");

    const softFixed = readFileSync(join(HERE, "trust/SoftL3FixedReadinessPanel.tsx"), "utf8");
    expect(softFixed).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(softFixed).toContain("soft-l3-fixed-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}");
    expect(softFixed).toContain('data-lab-soak-panel="true"');

    const softContact = readFileSync(join(HERE, "trust/SoftL3ContactReadinessPanel.tsx"), "utf8");
    expect(softContact).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(softContact).toContain("soft-l3-contact-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const contPass = readFileSync(join(HERE, "continuity/ContinuityPassReadinessPanel.tsx"), "utf8");
    expect(contPass).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(contPass).toContain("continuity-pass-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const liveL3 = readFileSync(
      join(HERE, "continuity/ContinuityLiveRestoreL3ReadinessPanel.tsx"),
      "utf8",
    );
    expect(liveL3).toContain("PRE_BETA8_VISUAL_PORT_STAMP");
    expect(liveL3).toContain("continuity-live-restore-l3-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}");

    const css = readFileSync(join(HERE, "styles.css"), "utf8");
    expect(css).toContain("Wave 14 — Soak / readiness densify");
    expect(css).toContain(".conference-room-panel--pb8v1");
    expect(css).toContain(".soft-l3-fixed-readiness--pb8v1");
    expect(css).toContain(".soft-l3-contact-readiness--pb8v1");
    expect(css).toContain(".continuity-pass-readiness--pb8v1");
    expect(css).toContain(".continuity-live-restore-l3-readiness--pb8v1");
  });
});
