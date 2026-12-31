/**
 * U1–U12 / C1–C2 — remaster donor visual kit (presentational extracts).
 * ≠ @/app/features · ≠ MainShell dump · ≠ Soft L3 invent · ≠ Tor Verified.
 */

export {
  SidebarListChromeView,
  type SidebarChatListMode,
  type SidebarListChromeTab,
  type SidebarListChromeViewProps,
} from "./SidebarListChromeView";
export {
  mapPrivateTrustRowToConversationViewProps,
  type MapPrivateTrustRowToConversationViewParams,
} from "./map-private-trust-row-to-conversation-view";
export {
  ResponsiveShellFrame,
  type ResponsiveShellFrameProps,
} from "./ResponsiveShellFrame";
export {
  SettingsDoorLayout,
  type SettingsDoorLayoutProps,
  type SettingsDoorNarrowPane,
} from "./SettingsDoorLayout";
export {
  SettingsSectionGlyph,
  type SettingsSectionGlyphProps,
} from "./SettingsSectionGlyph";
export {
  SettingsSectionNavSurface,
  type SettingsSectionNavGroup,
  type SettingsSectionNavSurfaceProps,
} from "./SettingsSectionNavSurface";
export {
  SettingsSectionPanelSurface,
  type SettingsSectionPanelSurfaceProps,
} from "./SettingsSectionPanelSurface";
export {
  SettingsCallsPreferenceCard,
  type SettingsCallsPreferenceCardProps,
} from "./SettingsCallsPreferenceCard";
export {
  SettingsCallsHistorySurface,
  type SettingsCallsHistorySurfaceProps,
} from "./SettingsCallsHistorySurface";
export {
  SettingsCallsRecordRow,
  type SettingsCallsRecordRowProps,
} from "./SettingsCallsRecordRow";
export {
  MediaGalleryOverlayView,
  mediaGalleryKindFromMime,
  type MediaGalleryFilter,
  type MediaGalleryItem,
  type MediaGalleryKind,
  type MediaGalleryOverlayViewProps,
} from "./MediaGalleryOverlayView";
export { mapQuarantineItemsToMediaGallery } from "./map-quarantine-to-media-gallery";
export {
  ThreadColumnFrame,
  type ThreadColumnFrameProps,
} from "./ThreadColumnFrame";
export {
  ComposerDock,
  type ComposerDockProps,
} from "./ComposerDock";
export {
  hydrateMediaGalleryPreviews,
  type HydrateMediaGalleryPreviewsResult,
} from "./hydrate-media-gallery-previews";
export {
  hydrateThreadAttachmentPreviews,
  type HydrateThreadAttachmentPreviewsResult,
} from "./hydrate-thread-attachment-previews";
export {
  ThreadJumpChipStack,
  type ThreadJumpChipStackProps,
} from "./ThreadJumpChipStack";
export {
  ThreadChromeSeparatorView,
  type ThreadChromeSeparatorKind,
  type ThreadChromeSeparatorViewProps,
} from "./ThreadChromeSeparatorView";
export {
  EmptyThreadSurface,
  type EmptyThreadSurfaceProps,
} from "./EmptyThreadSurface";
export {
  ConversationRowSurface,
  type ConversationRowSurfaceDensity,
  type ConversationRowSurfaceProps,
} from "./ConversationRowSurface";
export { formatConversationRowPresenceDetail } from "./format-conversation-row-presence-detail";
export {
  MessagingListFooterSurface,
  type MessagingListFooterSurfaceProps,
} from "./MessagingListFooterSurface";
export {
  TrustContactRowSurface,
  type TrustContactRowSurfaceProps,
} from "./TrustContactRowSurface";
export {
  GroupRoomRowSurface,
  type GroupRoomRowSurfaceProps,
} from "./GroupRoomRowSurface";
export {
  GroupsDirectoryChromeSurface,
  type GroupsDirectoryChromeSurfaceProps,
} from "./GroupsDirectoryChromeSurface";
export {
  TrustDirectoryChromeSurface,
  type TrustDirectoryChromeSurfaceProps,
  type TrustDirectoryScope,
} from "./TrustDirectoryChromeSurface";
export {
  NetworkDirectoryChromeSurface,
  type NetworkDirectoryChromeSurfaceProps,
  type NetworkDirectoryScope,
} from "./NetworkDirectoryChromeSurface";
export {
  LayoutViewToggle,
  type LayoutViewMode,
  type LayoutViewToggleProps,
} from "./LayoutViewToggle";
export {
  DiscoverySearchSurface,
  type DiscoverySearchSurfaceProps,
} from "./DiscoverySearchSurface";
export {
  DiscoverySearchHistorySurface,
  type DiscoverySearchHistorySurfaceProps,
} from "./DiscoverySearchHistorySurface";
export {
  InvitationComposerSurface,
  type InvitationComposerSurfaceProps,
} from "./InvitationComposerSurface";
export {
  ProfilesPickerSurface,
  type ProfilesPickerCard,
  type ProfilesPickerSurfaceProps,
} from "./ProfilesPickerSurface";
export {
  ThreadHeaderBar,
  type ThreadHeaderBarProps,
  type ThreadHeaderPresenceTone,
} from "./ThreadHeaderBar";
export {
  ConversationListSectionHeader,
  type ConversationListSectionHeaderProps,
} from "./ConversationListSectionHeader";
export {
  MessageBubbleSurface,
  type MessageBubbleSurfaceAttachmentChip,
  type MessageBubbleSurfaceDensity,
  type MessageBubbleSurfaceProps,
} from "./MessageBubbleSurface";
export {
  TypingIndicatorSurface,
  type TypingIndicatorSurfaceProps,
} from "./TypingIndicatorSurface";
export {
  MessageSearchHitsList,
  type MessageSearchHitRow,
  type MessageSearchHitsListProps,
} from "./MessageSearchHitsList";
export {
  ThreadHistorySearchSurface,
  type ThreadHistorySearchHit,
  type ThreadHistorySearchSurfaceProps,
} from "./ThreadHistorySearchSurface";
export {
  matchThreadHistorySearch,
  type ThreadHistorySearchMatch,
  type ThreadHistorySearchableMessage,
} from "./thread-history-search-match";
export {
  ProductDoorsRail,
  type ProductDoorsRailDoor,
  type ProductDoorsRailDoorId,
  type ProductDoorsRailProps,
} from "./ProductDoorsRail";
export {
  ShellNavIcon,
  type ShellNavIconId,
  type ShellNavIconProps,
} from "./ShellNavIcon";
export {
  PresenceLabelSurface,
  type PresenceLabelSurfaceProps,
  type PresenceLabelTone,
} from "./PresenceLabelSurface";
export {
  ConversationListScopeBar,
  type ConversationListScopeBarProps,
} from "./ConversationListScopeBar";
export {
  MessageOverflowMenuSurface,
  type MessageOverflowMenuSurfaceProps,
} from "./MessageOverflowMenuSurface";
export {
  MessageReactionPickerSurface,
  type MessageReactionPickerSurfaceProps,
} from "./MessageReactionPickerSurface";
export {
  MessageReactionChipsSurface,
  type MessageReactionChipsSurfaceProps,
} from "./MessageReactionChipsSurface";
export {
  ComposerQuickEmojiSurface,
  type ComposerQuickEmojiSurfaceProps,
} from "./ComposerQuickEmojiSurface";
export {
  ComposerAnchoredFloat,
  type ComposerAnchoredFloatProps,
} from "./ComposerAnchoredFloat";
export {
  ComposerOfflineEmojiPicker,
  type ComposerOfflineEmojiPickerProps,
} from "./ComposerOfflineEmojiPicker";
export {
  ComposerVoiceNoteSurface,
  type ComposerVoiceNoteSurfaceProps,
} from "./ComposerVoiceNoteSurface";
export {
  ComposerPendingAttachmentsSurface,
  type ComposerPendingAttachmentItem,
  type ComposerPendingAttachmentsSurfaceProps,
} from "./ComposerPendingAttachmentsSurface";
export {
  ComposerPendingAttachmentTileSurface,
  type ComposerPendingAttachmentTileSurfaceProps,
} from "./ComposerPendingAttachmentTileSurface";
export {
  EditedLabelSurface,
  type EditedLabelSurfaceProps,
} from "./EditedLabelSurface";
export {
  FailedSendRetrySurface,
  type FailedSendRetrySurfaceProps,
} from "./FailedSendRetrySurface";
export {
  ReplyQuotePreviewSurface,
  type ReplyQuotePreviewSurfaceProps,
} from "./ReplyQuotePreviewSurface";
export {
  MessageBodyLinksSurface,
  type MessageBodyLinksSurfaceProps,
} from "./MessageBodyLinksSurface";
export {
  ThreadMutedBannerSurface,
  type ThreadMutedBannerSurfaceProps,
} from "./ThreadMutedBannerSurface";
export {
  ThreadPinnedBannerSurface,
  type ThreadPinnedBannerSurfaceProps,
} from "./ThreadPinnedBannerSurface";
export {
  ThreadArchivedBannerSurface,
  type ThreadArchivedBannerSurfaceProps,
} from "./ThreadArchivedBannerSurface";
export {
  ThreadMarkedUnreadBannerSurface,
  type ThreadMarkedUnreadBannerSurfaceProps,
} from "./ThreadMarkedUnreadBannerSurface";
export {
  ConversationListActiveScopeSummarySurface,
  type ConversationListActiveScopeSummarySurfaceProps,
} from "./ConversationListActiveScopeSummarySurface";
export {
  ConversationRowPresenceDotSurface,
  type ConversationRowPresenceDotSurfaceProps,
  type ConversationRowPresenceTone,
} from "./ConversationRowPresenceDotSurface";
export {
  JumpToLatestSurface,
  type JumpToLatestSurfaceProps,
} from "./JumpToLatestSurface";
export {
  ThreadDaySeparatorSurface,
  type ThreadDaySeparatorSurfaceProps,
} from "./ThreadDaySeparatorSurface";
export {
  ComposerReplyBarSurface,
  type ComposerReplyBarSurfaceProps,
} from "./ComposerReplyBarSurface";
export {
  ComposerTransportStatusSurface,
  type ComposerTransportStatusSurfaceProps,
} from "./ComposerTransportStatusSurface";
export {
  JumpToFirstUnreadSurface,
  type JumpToFirstUnreadSurfaceProps,
} from "./JumpToFirstUnreadSurface";
export {
  UnreadDividerSurface,
  type UnreadDividerSurfaceProps,
} from "./UnreadDividerSurface";
export {
  ActiveReplySummarySurface,
  type ActiveReplySummarySurfaceProps,
} from "./ActiveReplySummarySurface";
