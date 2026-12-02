/**
 * U1–U12 / C1–C2 — remaster donor visual kit (presentational extracts).
 * ≠ @/app/features · ≠ MainShell dump · ≠ Soft L3 invent · ≠ Tor Verified.
 */

export {
  SidebarListChromeView,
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
} from "./SettingsDoorLayout";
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
  ProductDoorsRail,
  type ProductDoorsRailDoor,
  type ProductDoorsRailDoorId,
  type ProductDoorsRailProps,
} from "./ProductDoorsRail";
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
