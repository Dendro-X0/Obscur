import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { EmptyState } from "@dweb/ui-kit/empty-state";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { RELAYS_EYES_POLISH_WAVE1_STAMP } from "../relays-eyes-polish-wave1";
import { SETTINGS_NETWORK_FLUSH_SNF1_STAMP } from "./settings-network-flush-snf1";
import { SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP } from "./settings-sections-densify-ssd1";
import { SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP } from "./settings-continuity-densify-scd1";
import { SETTINGS_IDENTITY_MICRO_SIM1_STAMP } from "./settings-identity-micro-sim1";
import { SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP } from "./settings-account-migrate-san1";
import { SettingsPreferenceToggle } from "./SettingsPreferenceToggle";
import { mirrorProfilesFaceChrome } from "../profiles/profiles-face-chrome";
import {
  SettingsCallsHistorySurface,
  SettingsCallsPreferenceCard,
  SettingsCallsRecordRow,
  SettingsDoorLayout,
  SettingsSectionPanelSurface,
  type SettingsDoorNarrowPane,
} from "../donor";
import { createRemasterMatrixPorts, MatrixSessionDoor } from "../matrix";
import { useNarrowViewport } from "../private-trust/chrome/use-narrow-viewport";
import {
  SETTINGS_CALLS_PANEL_WAVE3_FACETS_RESET,
  SETTINGS_CALLS_PANEL_WAVE3_FILTER_EMPTY,
  SETTINGS_CALLS_PANEL_WAVE3_REFRESH_LABEL,
  SETTINGS_CALLS_PANEL_WAVE3_STAMP,
  settingsCallsShowingCopy,
} from "../settings-calls-panel-wave3";
import {
  SETTINGS_NARROW_MAX_WIDTH_PX,
  SETTINGS_VISUAL_DONOR_WAVE1_CALLS_EMPTY,
  SETTINGS_VISUAL_DONOR_WAVE1_CALLS_PORTS_MISSING,
  SETTINGS_VISUAL_DONOR_WAVE1_STAMP,
} from "../settings-visual-donor-wave1";
import { SETTINGS_VISUAL_DONOR_WAVE3_STAMP } from "../settings-visual-donor-wave3";
import { createLabProfilesListPorts } from "../profiles/lab-profiles-list-ports";
import { createNativeProfilesListPorts } from "../profiles/native-profiles-list-ports";
import { ProfilesHonestyPanel } from "../profiles/ProfilesHonestyPanel";
import { resolveDesktopUiProfilesListPorts } from "../profiles/resolve-profiles-list-ports";
import { RemasterConfirmDialog } from "../shell/RemasterConfirmDialog";
import { RemasterStageLoading } from "../shell/RemasterStageLoading";
import { isDesktopUiTauriShell } from "../shell/window-tauri";
import { NetworkSectionSummary } from "./NetworkSectionSummary";
import { ResidualEnvHonestyPanel } from "./ResidualEnvHonestyPanel";
import { ContinuityDoor } from "../continuity/ContinuityDoor";
import type { AccountSpineSyncPorts } from "../account-sync/ports";
import type { ContinuityPorts } from "../continuity/ports";
import {
  REMASTER_OPEN_SETTINGS_SECTION_EVENT,
  takePendingSettingsSection,
  type RemasterOpenSettingsSectionDetail,
} from "./open-settings-section-event";
import { S4_VISUAL_STAMP } from "./s4-permissions-budgets";
import { SettingsSectionProductHeader } from "./SettingsSectionProductHeader";
import { SettingsIdentityCard } from "./SettingsIdentityCard";
import { SupportSurfacePanel } from "./SupportSurfacePanel";
import {
  buildLocalProfileFaceBundle,
  localProfileFaceFieldsFromBundle,
  parseLocalProfileFaceBundleJson,
  serializeLocalProfileFaceBundle,
} from "./local-profile-face-bundle";
import {
  buildFriendCodeFromSuffix,
  extractFriendCodeSuffix,
  generateRandomFriendCode,
  isCanonicalFriendCode,
  normalizeFriendCodeSuffixInput,
} from "./friend-code-format";
import {
  checkLocalFriendCodeUniqueness,
  generateUniqueLocalFriendCode,
  type FriendCodeUniqueness,
} from "./friend-code-uniqueness";
import {
  fitLocalAvatarDataUrl,
  isLocalStorageQuotaError,
  LOCAL_AVATAR_STORE_MAX_CHARS,
  localAvatarErrorMessage,
  localAvatarSaveQuotaMessage,
  readLocalAvatarFile,
} from "./local-avatar-file";
import {
  readViteIdentityRecord,
  writeViteIdentityRecord,
} from "../auth/vite-passphrase-device-unlock";
import { PrivateHomeSessionDoor } from "../private-trust/PrivateHomeSessionDoor";
import { SoftL3ExclusivePanel } from "../trust/SoftL3ExclusivePanel";
import type { TrustPorts } from "../trust/ports";
import { BlocklistCrmPanel } from "./BlocklistCrmPanel";
import { resolveDesktopUiTorPorts } from "../tor/resolve-tor-ports";
import { TorPreferencePanel } from "../tor/TorPreferencePanel";
import type {
  MessageSearchHit,
  MessageSearchPorts,
} from "../search/message-search-ports";
import type {
  CallRecordRow,
  CallRecordsPorts,
} from "../voice/call-records-ports";
import { presentCallRecordRows } from "../voice/filter-call-records";
import {
  callRecordsDurationFilterLabel,
  nextCallRecordsDurationFilter,
  type CallRecordsDurationFilter,
} from "../voice/filter-call-records-duration";
import {
  callRecordsInitiatedByFilterLabel,
  nextCallRecordsInitiatedByFilter,
  type CallRecordsInitiatedByFilter,
} from "../voice/filter-call-records-initiated-by";
import {
  callRecordsStatusFilterLabel,
  nextCallRecordsStatusFilter,
  type CallRecordsStatusFilter,
} from "../voice/filter-call-records-status";
import { formatCallDurationMs } from "../voice/format-call-duration";
import { DemoFaceHonestyPanel } from "../shell/DemoFaceHonestyPanel";
import { ConferenceRoomPanel } from "../voice/ConferenceRoomPanel";
import { MediaPartialHonestyPanel } from "../voice/MediaPartialHonestyPanel";
import { SfuHonestyPanel } from "../voice/SfuHonestyPanel";
import {
  clearPreferredDialType,
  nextPreferredDialType,
  preferredDialTypeLabel,
  readPreferredDialType,
  writePreferredDialType,
} from "../voice/preferred-dial-type";
import { remasterRingTimeoutHumanCopy } from "../voice/remaster-voice-defaults";
import {
  HUMAN_FIRST_HFR6_CALL_PREF_COPY,
  HUMAN_FIRST_HFR6_DIAL_RESET_STATUS,
} from "../human-first-remaster-hfr6";
import { GA1C_STAMP } from "../ga1c-settings-residual-headers";
import { HUMAN_FIRST_HFR9_SETTINGS_LEDE } from "../human-first-remaster-hfr9";
import { HUMAN_FIRST_HFR10_THEME_OPTIONS } from "../human-first-remaster-hfr10";
import { HUMAN_FIRST_HFR23_STAMP } from "../human-first-remaster-hfr23";
import { HUMAN_FIRST_HFR25_STAMP } from "../human-first-remaster-hfr25";
import { HUMAN_FIRST_HFR26_STAMP } from "../human-first-remaster-hfr26";
import { HUMAN_FIRST_HFR27_STAMP } from "../human-first-remaster-hfr27";
import { HUMAN_FIRST_HFR28_STAMP } from "../human-first-remaster-hfr28";
import { HUMAN_FIRST_HFR29_STAMP } from "../human-first-remaster-hfr29";
import { STRANGER_FIRST_IMPRESSION_WAVE6_STAMP } from "../stranger-first-impression-wave6-privacy";
import { STRANGER_FIRST_IMPRESSION_WAVE13_STAMP } from "../stranger-first-impression-wave13-settings-search-data";
import { STRANGER_FIRST_IMPRESSION_WAVE14_STAMP } from "../stranger-first-impression-wave14-product-i18n";
import { STRANGER_FIRST_IMPRESSION_WAVE15_STAMP } from "../stranger-first-impression-wave15-matrix";
import { HUMAN_FIRST_HFR30_STAMP } from "../human-first-remaster-hfr30";
import { HUMAN_FIRST_HFR31_STAMP } from "../human-first-remaster-hfr31";
import {
  REMASTER_LOCALES,
  remasterLocaleLabelKey,
  useRemasterI18n,
  type RemasterLocale,
} from "../i18n";
import {
  applyRemasterThemeFromResidue,
  readRemasterThemePreference,
  type RemasterThemePreference,
} from "../shell/remaster-theme";
import { toast } from "@dweb/ui-kit/toast";
import { SettingsActionDock } from "./SettingsActionDock";
import { SettingsSectionCard } from "./SettingsSectionCard";
import { SettingsSegmentedControl } from "./SettingsSegmentedControl";
import {
  callRecordsListSortLabel,
  nextCallRecordsListSort,
  type CallRecordsListSort,
} from "../voice/sort-call-records";
import type { VoiceCallType } from "../voice/ports";
import type { ConfiguredRelayUrlsPorts } from "./configured-relay-urls-ports";
import type {
  DmTombstoneRow,
  DmTombstonesPorts,
} from "./dm-tombstones-ports";
import type {
  DrSessionMetaPorts,
  DrSessionMetaRow,
} from "./dr-session-meta-ports";
import type {
  OutboxDuePorts,
  OutboxDueRow,
} from "./outbox-due-ports";
import type { ProductSignalsPorts } from "../product-signals";
import type {
  ProfileWipePorts,
  ProfileWipeReport,
} from "./profile-wipe-ports";
import {
  ACCOUNT_WINDOW_ISOLATION_AI1_STAMP,
  deleteAccountAndProfileWindow,
  isDefaultAccountProfileSlot,
} from "../account-window-isolation-ai1";
import { createLabProfilesStorePorts } from "../profiles/lab-profiles-store-ports";
import { createNativeProfilesStorePorts } from "../profiles/native-profiles-store-ports";
import { resolveDesktopUiProfilesStorePorts } from "../profiles/resolve-profiles-store-ports";
import { NotificationPreferencesPanel } from "./NotificationPreferencesPanel";
import { PushNotificationsPanel } from "./PushNotificationsPanel";
import { SettingsSecurityPanel } from "./SettingsSecurityPanel";
import type {
  RelayCheckpointRow,
  RelayCheckpointsPorts,
} from "./relay-checkpoints-ports";
import { dispatchRemasterOpenFilesDoor } from "../storage/open-files-door-event";
import { SettingsSectionNav } from "./SettingsSectionNav";
import {
  isSettingsTransportDeepLinkId,
  resolveSettingsSectionId,
  resolveSettingsTransportTabId,
  settingsNavSectionId,
  SETTINGS_PROTOCOLS_TABS_SPT1_STAMP,
  SETTINGS_TRANSPORT_TABS,
  type SettingsSectionId,
  type SettingsTransportTabId,
} from "./settings-section-catalog";
import { SETTINGS_CONTRAST_SCC1_STAMP } from "./settings-contrast-scc1";
import { SETTINGS_NAV_SCROLL_SNS1_STAMP } from "./settings-nav-scroll-sns1";
import {
  readRelayConfigMode,
  writeRelayConfigMode,
  type RelayConfigMode,
} from "./relay-config-mode";
import { applyDefaultPublicRelayPack } from "./remaster-relay-presets";
import { publishDiscoveryRelayFace } from "../discovery/discovery-relay-face-dr1";
import { publishSelfFriendCodeDeviceClaim } from "./friend-code-device-claims";
import { readSessionSigningKey } from "../auth/session-signing-key";
import {
  readViteSettingsResidue,
  removeViteSettingsRelay,
  setViteSettingsRelayEnabled,
  upsertViteSettingsRelay,
  viteSettingsDisplayName,
  writeViteSettingsResidue,
} from "./vite-settings-residue";

/**
 * Cut 14.3 / OB4 / M1b / R6d1 / R14 / U2 / MP1 / R21–R31 / R43 / R6j — Settings product door.
 * ≠ Continuity Pass · Soft L3 paused · ≠ apps/pwa Settings · ≠ live mesh · ≠ Tor Verified · ≠ Olm · ≠ multi-profile Pass.
 */

export type SettingsDoorProps = Readonly<{
  profileId: string;
  /** R21 — optional kernel configured relay URLs (read-only). */
  configuredRelayUrlsPorts?: ConfiguredRelayUrlsPorts;
  /** R22 — optional kernel relay checkpoints (read-only). */
  relayCheckpointsPorts?: RelayCheckpointsPorts;
  /** R24 — optional kernel call records (read-only). */
  callRecordsPorts?: CallRecordsPorts;
  /** R25/R50 — optional kernel/lab message search. */
  messageSearchPorts?: MessageSearchPorts;
  /** R50 — open a search hit in chats (DM scope). */
  onOpenSearchHit?: (hit: MessageSearchHit) => void;
  /** R26 — optional kernel profile local wipe. */
  profileWipePorts?: ProfileWipePorts;
  /** B5p — local push token register/clear (≠ push delivery Pass). */
  productSignalsPorts?: ProductSignalsPorts;
  /** R27 — optional kernel DM tombstones (read-only). */
  dmTombstonesPorts?: DmTombstonesPorts;
  /** R28/R30 — kernel outbox due queue (list · bump retry · drop). */
  outboxDuePorts?: OutboxDuePorts;
  /** R29 — optional kernel DR session meta (read-only · no blob). */
  drSessionMetaPorts?: DrSessionMetaPorts;
  /** U-demo — remaster stranger demo face (hide copy chrome). */
  demoFace?: boolean;
  /** NFW3 — Trust CRM ports for Settings blocklist face. */
  trustPorts?: TrustPorts;
  /** Continuity lives in Settings (rail door retired). */
  continuityPorts?: ContinuityPorts;
  /** AS4b — Plane A account-state sync · claimable false. */
  accountSyncPorts?: AccountSpineSyncPorts;
}>;

const shortPeer = (value: string): string => {
  const trimmed = value.trim();
  if (trimmed.length <= 12) {
    return trimmed || "—";
  }
  return `${trimmed.slice(0, 6)}…${trimmed.slice(-4)}`;
};

export type { SettingsSectionId };

export function SettingsDoor(props: SettingsDoorProps) {
  const { t, language, setLanguage } = useRemasterI18n();
  const [torPorts] = useState(() => resolveDesktopUiTorPorts({
    profileId: props.profileId,
  }).ports);
  const matrixPorts = useMemo(
    () => createRemasterMatrixPorts({ profileId: props.profileId }),
    [props.profileId],
  );
  const initial = readViteSettingsResidue(props.profileId);
  const [displayName, setDisplayName] = useState(initial.displayName);
  const [savedDisplayName, setSavedDisplayName] = useState(initial.displayName);
  const [username, setUsername] = useState(initial.username);
  const [savedUsername, setSavedUsername] = useState(initial.username);
  const [description, setDescription] = useState(initial.description);
  const [savedDescription, setSavedDescription] = useState(initial.description);
  const [avatarUrl, setAvatarUrl] = useState(initial.avatarUrl);
  const [savedAvatarUrl, setSavedAvatarUrl] = useState(initial.avatarUrl);
  const bootFriendCodeSuffixRef = useRef(
    extractFriendCodeSuffix(initial.friendCode)
    || extractFriendCodeSuffix(generateRandomFriendCode()),
  );
  const [friendCodeSuffix, setFriendCodeSuffix] = useState(bootFriendCodeSuffixRef.current);
  const [savedFriendCodeSuffix, setSavedFriendCodeSuffix] = useState(
    extractFriendCodeSuffix(initial.friendCode) || bootFriendCodeSuffixRef.current,
  );
  const [friendCodeUniqueness, setFriendCodeUniqueness] = useState<FriendCodeUniqueness>(() => (
    checkLocalFriendCodeUniqueness({
      profileId: props.profileId,
      friendCode: buildFriendCodeFromSuffix(bootFriendCodeSuffixRef.current),
    })
  ));
  const [identityProfileCount, setIdentityProfileCount] = useState(0);
  const profilesListPorts = useMemo(
    () => resolveDesktopUiProfilesListPorts({
      isNativeRuntime: isDesktopUiTauriShell(),
      labPorts: createLabProfilesListPorts(props.profileId, displayName),
      nativePorts: createNativeProfilesListPorts(),
    }).ports,
    [props.profileId, displayName],
  );
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const rows = await profilesListPorts.listProfiles();
        if (!cancelled) {
          setIdentityProfileCount(rows.length);
        }
      } catch {
        if (!cancelled) {
          setIdentityProfileCount(0);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [profilesListPorts]);
  const [relayUrl, setRelayUrl] = useState("");
  const [hideReadReceipts, setHideReadReceipts] = useState(
    initial.privacySettings.hideReadReceipts === true,
  );
  /** GA8c — device-local typing/presence honesty prefs (≠ sync Pass). */
  const [hideTypingIndicators, setHideTypingIndicators] = useState(
    initial.privacySettings.hideTypingIndicators === true,
  );
  const [hidePresenceShare, setHidePresenceShare] = useState(
    initial.privacySettings.hidePresenceShare === true,
  );
  const [compactUi, setCompactUi] = useState(initial.uiSettings.compact === true);
  const [themePreference, setThemePreference] = useState<RemasterThemePreference>(() => (
    readRemasterThemePreference(initial)
  ));
  const [relayConfigMode, setRelayConfigMode] = useState<RelayConfigMode>(() => (
    readRelayConfigMode(props.profileId)
  ));
  const isRelayAdvanced = relayConfigMode === "advanced";
  const [residue, setResidue] = useState(initial);
  const friendCode = buildFriendCodeFromSuffix(friendCodeSuffix);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (isCanonicalFriendCode(initial.friendCode)) {
      return;
    }
    const current = readViteSettingsResidue(props.profileId);
    if (isCanonicalFriendCode(current.friendCode)) {
      const suffix = extractFriendCodeSuffix(current.friendCode);
      setFriendCodeSuffix(suffix);
      setSavedFriendCodeSuffix(suffix);
      return;
    }
    const seeded = buildFriendCodeFromSuffix(bootFriendCodeSuffixRef.current);
    if (!isCanonicalFriendCode(seeded)) {
      return;
    }
    const next = writeViteSettingsResidue(props.profileId, {
      ...current,
      friendCode: seeded,
    });
    setResidue(next);
    setSavedFriendCodeSuffix(extractFriendCodeSuffix(seeded));
  }, [props.profileId, initial.friendCode]);
  const pendingSection = useMemo(() => takePendingSettingsSection(), []);
  const [activeSection, setActiveSection] = useState<SettingsSectionId>(
    () => settingsNavSectionId(resolveSettingsSectionId(pendingSection)),
  );
  /** SPT1 — Nostr / Matrix / Tor tab inside Protocols (network deep-link → Nostr). */
  const [transportTab, setTransportTab] = useState<SettingsTransportTabId>(
    () => resolveSettingsTransportTabId(pendingSection),
  );
  /** SVD1 — narrow Settings master-detail (menu ↔ panel). */
  const isNarrowSettings = useNarrowViewport(SETTINGS_NARROW_MAX_WIDTH_PX);
  const [showMobileMenu, setShowMobileMenu] = useState(true);
  const settingsNarrowPane: SettingsDoorNarrowPane = !isNarrowSettings
    ? "split"
    : showMobileMenu
      ? "menu"
      : "panel";

  const onSectionChange = (sectionId: SettingsSectionId): void => {
    setStatus(null);
    if (sectionId === "protocols") {
      setActiveSection("protocols");
    } else if (isSettingsTransportDeepLinkId(sectionId)) {
      setActiveSection("protocols");
      setTransportTab(resolveSettingsTransportTabId(sectionId));
    } else {
      setActiveSection(sectionId);
    }
    setShowMobileMenu(false);
  };

  const onTransportTabChange = (value: string): void => {
    setStatus(null);
    setTransportTab(resolveSettingsTransportTabId(value));
  };

  const onBackToSettingsMenu = (): void => {
    setShowMobileMenu(true);
  };

  useEffect(() => {
    const onOpenSection = (event: Event): void => {
      const detail = (event as CustomEvent<RemasterOpenSettingsSectionDetail>).detail;
      const resolved = resolveSettingsSectionId(detail?.section);
      setStatus(null);
      setActiveSection(settingsNavSectionId(resolved));
      if (resolved === "protocols" || isSettingsTransportDeepLinkId(resolved)) {
        setTransportTab(resolveSettingsTransportTabId(resolved));
      }
      setShowMobileMenu(false);
    };
    if (typeof window === "undefined") {
      return;
    }
    window.addEventListener(REMASTER_OPEN_SETTINGS_SECTION_EVENT, onOpenSection);
    return () => {
      window.removeEventListener(REMASTER_OPEN_SETTINGS_SECTION_EVENT, onOpenSection);
    };
  }, []);

  const [kernelRelays, setKernelRelays] = useState<ReadonlyArray<string>>([]);
  const [kernelRelayError, setKernelRelayError] = useState<string | null>(null);
  const [kernelCheckpoints, setKernelCheckpoints] = useState<ReadonlyArray<RelayCheckpointRow>>([]);
  const [kernelCheckpointError, setKernelCheckpointError] = useState<string | null>(null);
  const [callRecords, setCallRecords] = useState<ReadonlyArray<CallRecordRow>>([]);
  const [callRecordsError, setCallRecordsError] = useState<string | null>(null);
  const [callRecordsFilter, setCallRecordsFilter] = useState("");
  const [callRecordsSort, setCallRecordsSort] = useState<CallRecordsListSort>("newest");
  const [callRecordsStatus, setCallRecordsStatus] = useState<CallRecordsStatusFilter>("all");
  const [callRecordsDuration, setCallRecordsDuration] = useState<CallRecordsDurationFilter>("all");
  const [callRecordsInitiatedBy, setCallRecordsInitiatedBy] = useState<CallRecordsInitiatedByFilter>("all");
  const [preferredDial, setPreferredDial] = useState<VoiceCallType>(() => (
    readPreferredDialType(props.profileId)
  ));
  const filteredCallRecords = useMemo(
    () => presentCallRecordRows(callRecords, {
      query: callRecordsFilter,
      status: callRecordsStatus,
      duration: callRecordsDuration,
      initiatedBy: callRecordsInitiatedBy,
      sort: callRecordsSort,
    }),
    [
      callRecords,
      callRecordsFilter,
      callRecordsSort,
      callRecordsStatus,
      callRecordsDuration,
      callRecordsInitiatedBy,
    ],
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [searchHits, setSearchHits] = useState<ReadonlyArray<MessageSearchHit>>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchBusy, setSearchBusy] = useState(false);
  const [wipeConfirm, setWipeConfirm] = useState(false);
  const [wipeBusy, setWipeBusy] = useState(false);
  const [wipeReport, setWipeReport] = useState<ProfileWipeReport | null>(null);
  const [wipeError, setWipeError] = useState<string | null>(null);
  const [accountDeleteSummary, setAccountDeleteSummary] = useState<string | null>(null);
  const profilesStorePorts = useMemo(
    () => resolveDesktopUiProfilesStorePorts({
      isNativeRuntime: isDesktopUiTauriShell(),
      labPorts: createLabProfilesStorePorts({
        activeProfileId: props.profileId,
        activeLabel: viteSettingsDisplayName(readViteSettingsResidue(props.profileId)),
      }),
      nativePorts: createNativeProfilesStorePorts(),
    }).ports,
    [props.profileId],
  );
  const [dmTombstones, setDmTombstones] = useState<ReadonlyArray<DmTombstoneRow>>([]);
  const [dmTombstonesError, setDmTombstonesError] = useState<string | null>(null);
  const [outboxDue, setOutboxDue] = useState<ReadonlyArray<OutboxDueRow>>([]);
  const [outboxDueError, setOutboxDueError] = useState<string | null>(null);
  const [drSessions, setDrSessions] = useState<ReadonlyArray<DrSessionMetaRow>>([]);
  const [drSessionsError, setDrSessionsError] = useState<string | null>(null);

  const refreshKernelRelays = () => {
    if (!props.configuredRelayUrlsPorts) {
      setKernelRelays([]);
      setKernelRelayError(null);
      return;
    }
    void (async () => {
      try {
        const rows = await props.configuredRelayUrlsPorts!.listConfigured();
        setKernelRelays(rows);
        setKernelRelayError(null);
      } catch (error) {
        setKernelRelays([]);
        setKernelRelayError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  const refreshKernelCheckpoints = () => {
    if (!props.relayCheckpointsPorts) {
      setKernelCheckpoints([]);
      setKernelCheckpointError(null);
      return;
    }
    void (async () => {
      try {
        const rows = await props.relayCheckpointsPorts!.listCheckpoints();
        setKernelCheckpoints(rows);
        setKernelCheckpointError(null);
      } catch (error) {
        setKernelCheckpoints([]);
        setKernelCheckpointError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  useEffect(() => {
    if (!props.configuredRelayUrlsPorts) {
      setKernelRelays([]);
      setKernelRelayError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.configuredRelayUrlsPorts!.listConfigured();
        if (!cancelled) {
          setKernelRelays(rows);
          setKernelRelayError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setKernelRelays([]);
          setKernelRelayError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.configuredRelayUrlsPorts]);

  useEffect(() => {
    if (!props.relayCheckpointsPorts) {
      setKernelCheckpoints([]);
      setKernelCheckpointError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.relayCheckpointsPorts!.listCheckpoints();
        if (!cancelled) {
          setKernelCheckpoints(rows);
          setKernelCheckpointError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setKernelCheckpoints([]);
          setKernelCheckpointError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.relayCheckpointsPorts]);

  const refreshCallRecords = () => {
    if (!props.callRecordsPorts) {
      setCallRecords([]);
      setCallRecordsError(null);
      return;
    }
    void (async () => {
      try {
        const rows = await props.callRecordsPorts!.listRecords();
        setCallRecords(rows);
        setCallRecordsError(null);
      } catch (error) {
        setCallRecords([]);
        setCallRecordsError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  useEffect(() => {
    if (!props.callRecordsPorts) {
      setCallRecords([]);
      setCallRecordsError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.callRecordsPorts!.listRecords();
        if (!cancelled) {
          setCallRecords(rows);
          setCallRecordsError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setCallRecords([]);
          setCallRecordsError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.callRecordsPorts]);

  const refreshDmTombstones = () => {
    if (!props.dmTombstonesPorts) {
      setDmTombstones([]);
      setDmTombstonesError(null);
      return;
    }
    void (async () => {
      try {
        const rows = await props.dmTombstonesPorts!.list();
        setDmTombstones(rows);
        setDmTombstonesError(null);
      } catch (error) {
        setDmTombstones([]);
        setDmTombstonesError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  useEffect(() => {
    if (!props.dmTombstonesPorts) {
      setDmTombstones([]);
      setDmTombstonesError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.dmTombstonesPorts!.list();
        if (!cancelled) {
          setDmTombstones(rows);
          setDmTombstonesError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setDmTombstones([]);
          setDmTombstonesError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.dmTombstonesPorts, wipeReport]);

  const refreshOutboxDue = () => {
    if (!props.outboxDuePorts) {
      setOutboxDue([]);
      setOutboxDueError(null);
      return;
    }
    void (async () => {
      try {
        const rows = await props.outboxDuePorts!.listDue();
        setOutboxDue(rows);
        setOutboxDueError(null);
      } catch (error) {
        setOutboxDue([]);
        setOutboxDueError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  useEffect(() => {
    if (!props.outboxDuePorts) {
      setOutboxDue([]);
      setOutboxDueError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.outboxDuePorts!.listDue();
        if (!cancelled) {
          setOutboxDue(rows);
          setOutboxDueError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setOutboxDue([]);
          setOutboxDueError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.outboxDuePorts, wipeReport]);

  const bumpOutboxRetry = (messageEventId: string) => {
    if (!props.outboxDuePorts) {
      return;
    }
    void (async () => {
      try {
        await props.outboxDuePorts!.bumpRetry({
          messageEventId,
          nextAttemptAt: Date.now() + 60_000,
          lastError: "manual-retry-scheduled",
        });
        refreshOutboxDue();
      } catch (error) {
        setOutboxDueError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  const dropOutboxRow = (messageEventId: string) => {
    if (!props.outboxDuePorts) {
      return;
    }
    void (async () => {
      try {
        await props.outboxDuePorts!.remove(messageEventId);
        refreshOutboxDue();
      } catch (error) {
        setOutboxDueError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  const refreshDrSessions = () => {
    if (!props.drSessionMetaPorts) {
      setDrSessions([]);
      setDrSessionsError(null);
      return;
    }
    void (async () => {
      try {
        const rows = await props.drSessionMetaPorts!.listMeta();
        setDrSessions(rows);
        setDrSessionsError(null);
      } catch (error) {
        setDrSessions([]);
        setDrSessionsError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  useEffect(() => {
    if (!props.drSessionMetaPorts) {
      setDrSessions([]);
      setDrSessionsError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.drSessionMetaPorts!.listMeta();
        if (!cancelled) {
          setDrSessions(rows);
          setDrSessionsError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setDrSessions([]);
          setDrSessionsError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.drSessionMetaPorts, wipeReport]);

  const runProfileWipe = () => {
    setWipeBusy(true);
    void (async () => {
      try {
        const identity = readViteIdentityRecord(props.profileId);
        const result = await deleteAccountAndProfileWindow({
          profileId: props.profileId,
          previousPublicKeyHex: identity?.publicKeyHex ?? null,
          profileWipePorts: props.profileWipePorts ?? null,
          profilesStorePorts,
        });
        setWipeReport({
          profileId: result.profileId,
          rowsDeleted: result.residueCleared ? 1 : 0,
          profileRowDeleted: result.profileWindowRemoved,
        });
        setAccountDeleteSummary(
          result.profileWindowRemoved
            ? "Account deleted · profile window removed"
            : result.defaultSlotRecycled
              ? "Account deleted · default window recycled empty"
              : "Account deleted · local residue cleared",
        );
        setWipeError(null);
        setWipeConfirm(false);
        // Default slot stays open as empty AuthDoor · non-default window closes via removeProfile.
        if (
          isDefaultAccountProfileSlot(props.profileId)
          && typeof window !== "undefined"
          && typeof window.location?.reload === "function"
        ) {
          window.location.reload();
          return;
        }
      } catch (error) {
        setWipeReport(null);
        setAccountDeleteSummary(null);
        setWipeError(error instanceof Error ? error.message : String(error));
      } finally {
        setWipeBusy(false);
      }
    })();
  };

  const runMessageSearch = (event: FormEvent) => {
    event.preventDefault();
    if (!props.messageSearchPorts) {
      setSearchHits([]);
      setSearchError(null);
      return;
    }
    const query = searchQuery.trim();
    if (!query) {
      setSearchHits([]);
      setSearchError(null);
      return;
    }
    setSearchBusy(true);
    void (async () => {
      try {
        const rows = await props.messageSearchPorts!.search(query);
        setSearchHits(rows);
        setSearchError(null);
      } catch (error) {
        setSearchHits([]);
        setSearchError(error instanceof Error ? error.message : String(error));
      } finally {
        setSearchBusy(false);
      }
    })();
  };

  const persistUiSettings = (nextTheme: RemasterThemePreference = themePreference) => {
    const current = readViteSettingsResidue(props.profileId);
    const next = writeViteSettingsResidue(props.profileId, {
      ...current,
      displayName,
      username,
      description,
      avatarUrl,
      friendCode: buildFriendCodeFromSuffix(friendCodeSuffix),
      privacySettings: {
        hideReadReceipts,
        hideTypingIndicators,
        hidePresenceShare,
      },
      uiSettings: {
        ...current.uiSettings,
        compact: compactUi,
        theme: nextTheme,
      },
    });
    setResidue(next);
    applyRemasterThemeFromResidue(next);
    // Cross-WebView Add contact: announce friend code → pubkey to sibling profiles.
    publishSelfFriendCodeDeviceClaim(
      props.profileId,
      readViteSettingsResidue,
      (id) => readViteIdentityRecord(id)?.publicKeyHex,
    );
    return next;
  };

  const persistIdentity = (event: FormEvent) => {
    event.preventDefault();
    void (async () => {
      const nextSuffix = normalizeFriendCodeSuffixInput(friendCodeSuffix);
      const nextCode = buildFriendCodeFromSuffix(nextSuffix);
      const uniqueness = checkLocalFriendCodeUniqueness({
        profileId: props.profileId,
        friendCode: nextCode,
      });
      setFriendCodeUniqueness(uniqueness);
      if (uniqueness.status === "duplicate") {
        setStatus("Friend code already used on this device");
        toast.error("This friend code is already used by another profile on this device.", {
          title: "Identity",
        });
        return;
      }
      let nextAvatarUrl = avatarUrl;
      if (
        nextAvatarUrl.startsWith("data:image/")
        && nextAvatarUrl.length > LOCAL_AVATAR_STORE_MAX_CHARS
      ) {
        const fitted = await fitLocalAvatarDataUrl(nextAvatarUrl);
        if (!fitted) {
          setStatus("Profile picture is too large to keep locally");
          toast.error(localAvatarSaveQuotaMessage(), { title: "Identity" });
          return;
        }
        nextAvatarUrl = fitted;
        setAvatarUrl(fitted);
      }
      setFriendCodeSuffix(nextSuffix);
      try {
        const current = readViteSettingsResidue(props.profileId);
        const next = writeViteSettingsResidue(props.profileId, {
          ...current,
          displayName,
          username,
          description,
          avatarUrl: nextAvatarUrl,
          friendCode: buildFriendCodeFromSuffix(nextSuffix),
          privacySettings: {
            hideReadReceipts,
            hideTypingIndicators,
            hidePresenceShare,
          },
          uiSettings: {
            ...current.uiSettings,
            compact: compactUi,
            theme: themePreference,
          },
        });
        setResidue(next);
        applyRemasterThemeFromResidue(next);
        void mirrorProfilesFaceChrome({
          profileId: props.profileId,
          displayName,
          username,
          avatarUrl: nextAvatarUrl,
        });
        publishSelfFriendCodeDeviceClaim(
          props.profileId,
          readViteSettingsResidue,
          (id) => readViteIdentityRecord(id)?.publicKeyHex,
        );
      } catch (error) {
        if (isLocalStorageQuotaError(error)) {
          setStatus("Could not save — local storage full");
          toast.error(localAvatarSaveQuotaMessage(), { title: "Identity" });
          return;
        }
        setStatus("Could not save identity");
        toast.error("Could not save identity on this device.", { title: "Identity" });
        return;
      }
      setSavedDisplayName(displayName);
      setSavedUsername(username);
      setSavedDescription(description);
      setSavedAvatarUrl(nextAvatarUrl);
      setSavedFriendCodeSuffix(nextSuffix);
      const record = readViteIdentityRecord(props.profileId);
      if (record) {
        writeViteIdentityRecord(props.profileId, {
          ...record,
          username: username.trim() || undefined,
        });
      }
      // DR1 — best-effort kind-0 + friend-code alias so peers can enrich faces from relays.
      const pubkey = (
        record?.publicKeyHex
        || readViteIdentityRecord(props.profileId)?.publicKeyHex
        || ""
      ).trim().toLowerCase();
      if (pubkey.length === 64 && readSessionSigningKey(props.profileId)) {
        void publishDiscoveryRelayFace({
          profileId: props.profileId,
          publicKeyHex: pubkey,
          friendCode: nextCode,
          displayName,
          username,
          description,
          avatarUrl: nextAvatarUrl,
        }).catch(() => undefined);
      }
      setStatus(t("settings.status.identitySaved"));
      toast.success(t("settings.toast.identitySaved"), {
        title: t("settings.toast.identityTitle"),
      });
    })();
  };

  const onFriendCodeSuffixChange = (value: string): void => {
    const nextSuffix = normalizeFriendCodeSuffixInput(value);
    setFriendCodeSuffix(nextSuffix);
    setFriendCodeUniqueness(checkLocalFriendCodeUniqueness({
      profileId: props.profileId,
      friendCode: buildFriendCodeFromSuffix(nextSuffix),
    }));
  };

  const onRandomFriendCode = (): void => {
    const unique = generateUniqueLocalFriendCode({
      profileId: props.profileId,
      generate: generateRandomFriendCode,
    });
    const next = extractFriendCodeSuffix(unique);
    setFriendCodeSuffix(next);
    setFriendCodeUniqueness(checkLocalFriendCodeUniqueness({
      profileId: props.profileId,
      friendCode: unique,
    }));
  };

  const onAvatarFileSelected = (file: File): void => {
    void readLocalAvatarFile(file).then((result) => {
      if (!result.ok) {
        toast.error(localAvatarErrorMessage(result.reason), { title: "Identity" });
        return;
      }
      setAvatarUrl(result.dataUrl);
      setStatus("Local profile picture ready — Save identity to keep it");
    });
  };

  const onClearAvatar = (): void => {
    setAvatarUrl("");
  };

  const onCopyFriendCode = async (): Promise<void> => {
    const code = friendCode.trim();
    if (!isCanonicalFriendCode(code)) {
      setStatus("Enter a full 6-character friend code first");
      return;
    }
    if (friendCodeUniqueness.status === "duplicate") {
      setStatus("Friend code already used on this device");
      return;
    }
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        setStatus("Friend code copied");
        toast.success("Friend code copied", { title: "Identity" });
        return;
      }
    } catch {
      // fall through
    }
    setStatus("Could not copy friend code");
  };

  const onExportLocalFace = (): void => {
    const bundle = buildLocalProfileFaceBundle({
      profileId: props.profileId,
      displayName,
      username,
      avatarUrl,
      description,
      friendCode,
    });
    const payload = serializeLocalProfileFaceBundle(bundle);
    if (typeof document === "undefined") {
      return;
    }
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `obscur-local-profile-face-${props.profileId || "default"}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus("Local profile face exported");
    toast.success("Local profile face exported", { title: "Identity" });
  };

  const onImportLocalFace = (raw: string): void => {
    const bundle = parseLocalProfileFaceBundleJson(raw);
    if (!bundle) {
      setStatus("Invalid local profile face file");
      toast.error("Invalid local profile face file", { title: "Identity" });
      return;
    }
    const fields = localProfileFaceFieldsFromBundle(bundle);
    const nextSuffix = extractFriendCodeSuffix(fields.friendCode);
    setDisplayName(fields.displayName);
    setUsername(fields.username);
    setDescription(fields.description);
    setAvatarUrl(fields.avatarUrl);
    setFriendCodeSuffix(nextSuffix);
    const current = readViteSettingsResidue(props.profileId);
    const next = writeViteSettingsResidue(props.profileId, {
      ...current,
      displayName: fields.displayName,
      username: fields.username,
      description: fields.description,
      avatarUrl: fields.avatarUrl,
      friendCode: fields.friendCode,
    });
    setResidue(next);
    setSavedDisplayName(fields.displayName);
    setSavedUsername(fields.username);
    setSavedDescription(fields.description);
    setSavedAvatarUrl(fields.avatarUrl);
    setSavedFriendCodeSuffix(nextSuffix);
    setFriendCodeUniqueness(checkLocalFriendCodeUniqueness({
      profileId: props.profileId,
      friendCode: fields.friendCode,
    }));
    const record = readViteIdentityRecord(props.profileId);
    if (record) {
      writeViteIdentityRecord(props.profileId, {
        ...record,
        username: fields.username.trim() || undefined,
      });
    }
    setStatus("Local profile face imported");
    toast.success("Local profile face imported", { title: "Identity" });
  };

  const persistPrivacy = (event: FormEvent) => {
    event.preventDefault();
    persistUiSettings();
    setStatus(t("settings.status.privacySaved"));
    toast.success(t("settings.toast.privacySaved"), {
      title: t("settings.toast.privacyTitle"),
    });
  };

  const onThemePreferenceChange = (nextTheme: RemasterThemePreference) => {
    setThemePreference(nextTheme);
    persistUiSettings(nextTheme);
    // Theme is visible on the Appearance control · no sticky footer chrome.
    setStatus(null);
  };

  const onSetRelayConfigMode = (mode: RelayConfigMode) => {
    const next = writeRelayConfigMode(props.profileId, mode);
    setRelayConfigMode(next);
  };

  const onApplyDefaultPublicRelays = () => {
    const next = applyDefaultPublicRelayPack(props.profileId);
    setResidue(next);
    setStatus(t("settings.status.relaysDefault"));
  };

  const onAddRelay = (event: FormEvent) => {
    event.preventDefault();
    const url = relayUrl.trim();
    if (!url) {
      setStatus(t("settings.status.relayUrlRequired"));
      return;
    }
    const next = upsertViteSettingsRelay(props.profileId, { url, enabled: true });
    setResidue(next);
    setRelayUrl("");
    setStatus(t("settings.status.relayAdded"));
  };

  const onRemoveRelay = (url: string) => {
    const next = removeViteSettingsRelay(props.profileId, url);
    setResidue(next);
    setStatus(t("settings.status.relayRemoved").replace("{url}", url));
  };

  const onToggleRelay = (url: string, enabled: boolean) => {
    const next = setViteSettingsRelayEnabled(props.profileId, url, enabled);
    setResidue(next);
    setStatus(
      enabled ? t("settings.status.relayEnabled") : t("settings.status.relayDisabled"),
    );
  };

  const settingsMobileBack: ReactNode = isNarrowSettings && settingsNarrowPane === "panel" ? (
    <div className="settings-mobile-panel-toolbar" data-testid="settings-mobile-panel-toolbar">
      <Button
        type="button"
        size="sm"
        variant="ghost"
        data-testid="settings-mobile-back"
        onClick={onBackToSettingsMenu}
      >
        Back
      </Button>
    </div>
  ) : null;

  const settingsStageBusy = wipeBusy || searchBusy;

  return (
    <section
      className={`settings-door settings-door--svd3 settings-door--sfi2 settings-door--sfi6 settings-door--sfi13 settings-door--sfi14 settings-door--sfi15 settings-door--${SETTINGS_CONTRAST_SCC1_STAMP} product-door product-door-surface${props.demoFace === true ? " settings-door--stranger" : ""}`}
      data-obscur-visual-scc1={SETTINGS_CONTRAST_SCC1_STAMP}
      data-testid="settings-door"
      data-obscur-visual={HUMAN_FIRST_HFR29_STAMP}
      data-settings-visual={SETTINGS_VISUAL_DONOR_WAVE1_STAMP}
      data-settings-svd3={SETTINGS_VISUAL_DONOR_WAVE3_STAMP}
      data-sfi2="sfi2"
      data-sfi6={STRANGER_FIRST_IMPRESSION_WAVE6_STAMP}
      data-sfi13={STRANGER_FIRST_IMPRESSION_WAVE13_STAMP}
      data-sfi14={STRANGER_FIRST_IMPRESSION_WAVE14_STAMP}
      data-sfi15={STRANGER_FIRST_IMPRESSION_WAVE15_STAMP}
      data-stranger-first={props.demoFace === true ? "true" : "false"}
      data-s4-visual={S4_VISUAL_STAMP}
      data-hfr23={HUMAN_FIRST_HFR23_STAMP}
      data-hfr26={HUMAN_FIRST_HFR26_STAMP}
      data-hfr27={HUMAN_FIRST_HFR27_STAMP}
      data-hfr28={HUMAN_FIRST_HFR28_STAMP}
      data-hfr29={HUMAN_FIRST_HFR29_STAMP}
      data-settings-busy={settingsStageBusy ? "true" : "false"}
    >
      {settingsStageBusy ? (
        <div
          className="settings-stage-loading-overlay"
          data-testid="settings-stage-loading"
          aria-busy="true"
        >
          <RemasterStageLoading
            fill={false}
            visual="settings-stage"
            label={
              wipeBusy
                ? t("settings.data.wipe.busy")
                : t("settings.search.busy")
            }
            showLabel
          />
        </div>
      ) : null}
      <header className="settings-door-chrome-header" data-lab-soak-panel={props.demoFace ? "true" : undefined}>
        <h2 data-testid="settings-door-title" className="settings-door-chrome-title">{t("settings.title")}</h2>
        <p className="lede settings-door-chrome-lede" data-testid="settings-door-lede">
          {HUMAN_FIRST_HFR9_SETTINGS_LEDE}
        </p>
      </header>

      <SettingsDoorLayout
        compact={compactUi}
        narrowPane={settingsNarrowPane}
        className={`settings-door-layout--hfr23 settings-door-layout--hfr26 settings-door-layout--hfr27 settings-door-layout--hfr28 settings-door-layout--hfr29 settings-door-layout--svd3 settings-door-layout--sir1 settings-door-layout--${SETTINGS_PROTOCOLS_TABS_SPT1_STAMP} settings-door-layout--${SETTINGS_CONTRAST_SCC1_STAMP} settings-door-layout--${SETTINGS_NAV_SCROLL_SNS1_STAMP} settings-composition-center`}
        nav={(
          <SettingsSectionNav
            activeSection={activeSection}
            onSectionChange={onSectionChange}
            demoFace={props.demoFace}
            density={isNarrowSettings ? "mobile" : "desktop"}
          />
        )}
        panel={(
          <>
            {settingsMobileBack}

      {activeSection === "identity" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr30 settings-section--sir1 settings-section--spde1 settings-section--sip1 settings-section--${SETTINGS_IDENTITY_MICRO_SIM1_STAMP}`}
          data-testid="settings-section-identity"
          data-obscur-visual={`${HUMAN_FIRST_HFR30_STAMP} ${SETTINGS_IDENTITY_MICRO_SIM1_STAMP}`}
          data-sip1="sip1"
          data-sim1={SETTINGS_IDENTITY_MICRO_SIM1_STAMP}
        >
          <SettingsSectionProductHeader
            testId="settings-identity-product-header"
            title={t("settings.identity.title")}
            honesty={t("settings.identity.honesty")}
          />
          <div className="settings-stage-stack">
            <SettingsIdentityCard
              profileId={props.profileId}
              displayName={displayName}
              savedDisplayName={savedDisplayName}
              onDisplayNameChange={setDisplayName}
              username={username}
              savedUsername={savedUsername}
              onUsernameChange={setUsername}
              description={description}
              savedDescription={savedDescription}
              onDescriptionChange={setDescription}
              avatarUrl={avatarUrl}
              savedAvatarUrl={savedAvatarUrl}
              onAvatarFileSelected={onAvatarFileSelected}
              onClearAvatar={onClearAvatar}
              friendCodeSuffix={friendCodeSuffix}
              savedFriendCodeSuffix={savedFriendCodeSuffix}
              onFriendCodeSuffixChange={onFriendCodeSuffixChange}
              onRandomFriendCode={onRandomFriendCode}
              friendCodeUniqueness={friendCodeUniqueness}
              onCopyFriendCode={() => {
                void onCopyFriendCode();
              }}
              onExportLocalFace={onExportLocalFace}
              onImportLocalFace={onImportLocalFace}
              onSubmit={persistIdentity}
              profileCount={identityProfileCount}
            />
            {props.demoFace !== true ? (
              <div data-lab-soak-panel="true">
                <ProfilesHonestyPanel
                  activeProfileId={props.profileId}
                  ports={profilesListPorts}
                />
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {activeSection === "notifications" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31 settings-section--${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}`}
          data-testid="settings-section-notifications"
          data-san1={SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}
          data-obscur-visual={`${HUMAN_FIRST_HFR31_STAMP} ${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}`}
        >
          <SettingsSectionProductHeader
            testId="settings-notifications-product-header"
            title={t("settings.notifications.title")}
            honesty={t("settings.notifications.honesty")}
          />
          <div
            className={`settings-notifications-composition settings-notifications-composition--${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}`}
            data-testid="settings-notifications-composition"
            data-san1={SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}
          >
            <NotificationPreferencesPanel profileId={props.profileId} embedded />
            {props.productSignalsPorts ? (
              <details
                className={`settings-notifications-advanced settings-notifications-advanced--${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}`}
                data-testid="settings-notifications-advanced"
              >
                <summary data-testid="settings-notifications-advanced-summary">
                  Advanced · device token
                </summary>
                <PushNotificationsPanel ports={props.productSignalsPorts} />
              </details>
            ) : null}
          </div>
        </div>
      ) : null}

      {activeSection === "privacy" ? (
        <div
          className="settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr28 settings-section--hfr29 settings-section--sfi6"
          data-testid="settings-section-privacy"
          data-obscur-visual="ga8c"
          data-sfi6={STRANGER_FIRST_IMPRESSION_WAVE6_STAMP}
        >
          <SettingsSectionProductHeader
            testId="settings-privacy-product-header"
            title={t("settings.privacy.title")}
            honesty={t("settings.privacy.honesty")}
          />
          <form className="settings-privacy-form" onSubmit={persistPrivacy}>
            <h3 className="sr-only" data-testid="settings-privacy-title">{t("settings.privacy.sr")}</h3>
            <SettingsSectionCard
              title={t("settings.privacy.receiptsCard")}
              testId="settings-privacy-receipts-card"
            >
              <p className="muted settings-theme-lede" data-testid="settings-privacy-receipts-lede">
                {t("settings.privacy.receiptsLede")}
              </p>
              <p
                className="muted"
                data-testid="settings-privacy-receipts-honesty"
                data-lab-soak-panel="true"
              >
                {t("settings.privacy.receiptsHonesty")}
              </p>
              <div data-testid="settings-hide-read-receipts-label" className="settings-preference-row">
                <span className="settings-preference-copy">
                  <span className="settings-preference-title">{t("settings.privacy.hideReadReceipts")}</span>
                  <span className="muted settings-preference-help">{t("settings.privacy.hideReadReceipts.help")}</span>
                </span>
                <SettingsPreferenceToggle
                  testId="settings-hide-read-receipts"
                  ariaLabel={t("settings.privacy.hideReadReceipts")}
                  checked={hideReadReceipts}
                  onCheckedChange={setHideReadReceipts}
                />
              </div>
              <div data-testid="settings-hide-typing-label" className="settings-preference-row">
                <span className="settings-preference-copy">
                  <span className="settings-preference-title">{t("settings.privacy.hideTyping")}</span>
                  <span className="muted settings-preference-help">{t("settings.privacy.hideTyping.help")}</span>
                </span>
                <SettingsPreferenceToggle
                  testId="settings-hide-typing"
                  ariaLabel={t("settings.privacy.hideTyping")}
                  checked={hideTypingIndicators}
                  onCheckedChange={setHideTypingIndicators}
                />
              </div>
              <div data-testid="settings-hide-presence-label" className="settings-preference-row">
                <span className="settings-preference-copy">
                  <span className="settings-preference-title">{t("settings.privacy.hidePresence")}</span>
                  <span className="muted settings-preference-help">{t("settings.privacy.hidePresence.help")}</span>
                </span>
                <SettingsPreferenceToggle
                  testId="settings-hide-presence"
                  ariaLabel={t("settings.privacy.hidePresence")}
                  checked={hidePresenceShare}
                  onCheckedChange={setHidePresenceShare}
                />
              </div>
            </SettingsSectionCard>
            {props.trustPorts ? (
              <BlocklistCrmPanel ports={props.trustPorts} />
            ) : null}
            <SettingsActionDock testId="settings-privacy-action-dock">
              <Button type="submit" data-testid="settings-save">
                {t("settings.privacy.save")}
              </Button>
            </SettingsActionDock>
          </form>
        </div>
      ) : null}

      {activeSection === "security" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31 settings-section--${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}`}
          data-testid="settings-section-security"
          data-san1={SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}
          data-obscur-visual={`${HUMAN_FIRST_HFR31_STAMP} ${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}`}
        >
          <SettingsSectionProductHeader
            testId="settings-security-product-header"
            title={t("settings.security.title")}
            honesty={t("settings.security.honesty")}
          />
          <SettingsSecurityPanel profileId={props.profileId} />
        </div>
      ) : null}

      {activeSection === "appearance" ? (
        <div
          className="settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr28 settings-section--pb8v1"
          data-testid="settings-section-appearance"
          data-pb8v1="pb8v1"
        >
          <SettingsSectionProductHeader
            testId="settings-appearance-product-header"
            title="Appearance"
            honesty="Customize theme, language, and layout density on this device."
          />
          <form
            className="settings-appearance-form space-y-4"
            data-testid="settings-appearance-form"
            onSubmit={(event) => {
              event.preventDefault();
              persistUiSettings();
              setStatus("Appearance saved on this device.");
            }}
          >
            <SettingsSectionCard
              title={t("settings.privacy.language")}
              testId="settings-language-fieldset"
              titleTestId="settings-language-legend"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="muted settings-theme-lede" data-testid="settings-language-lede">
                  {`Current language: ${language.toUpperCase()}`}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-[10px] font-black uppercase tracking-widest text-zinc-400"
                  data-testid="settings-appearance-reset-language"
                  onClick={() => setLanguage("en")}
                >
                  Reset
                </Button>
              </div>
              <SettingsSegmentedControl
                ariaLabel={t("settings.privacy.language")}
                testId="settings-language-options"
                value={language}
                onChange={(value) => setLanguage(value as RemasterLocale)}
                options={REMASTER_LOCALES.map((locale) => ({
                  value: locale,
                  label: t(remasterLocaleLabelKey(locale)),
                  testId: `settings-language-${locale}`,
                }))}
              />
            </SettingsSectionCard>
            <SettingsSectionCard
              title={t("settings.privacy.theme")}
              testId="settings-theme-fieldset"
              titleTestId="settings-theme-legend"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="muted settings-theme-lede" data-testid="settings-theme-lede">
                  {`Current theme preference: ${themePreference.toUpperCase()}`}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-[10px] font-black uppercase tracking-widest text-zinc-400"
                  data-testid="settings-appearance-reset-theme"
                  onClick={() => onThemePreferenceChange("system")}
                >
                  Reset
                </Button>
              </div>
              <SettingsSegmentedControl
                ariaLabel="Theme"
                testId="settings-theme-options"
                value={themePreference}
                onChange={(value) => onThemePreferenceChange(value as RemasterThemePreference)}
                options={HUMAN_FIRST_HFR10_THEME_OPTIONS.map((option) => ({
                  value: option,
                  label: option === "system" ? "System" : option === "light" ? "Light" : "Dark",
                  testId: `settings-theme-${option}`,
                }))}
              />
              <div className="sr-only" aria-hidden="true">
                {HUMAN_FIRST_HFR10_THEME_OPTIONS.map((option) => (
                  <label key={option} data-testid={`settings-theme-${option}-label`}>
                    <input
                      type="radio"
                      name="settings-theme"
                      data-testid={`settings-theme-${option}-radio`}
                      value={option}
                      checked={themePreference === option}
                      onChange={() => onThemePreferenceChange(option)}
                    />
                  </label>
                ))}
              </div>
            </SettingsSectionCard>
            <SettingsSectionCard title={t("settings.privacy.layoutCard")} testId="settings-privacy-layout-card">
              <div className="flex items-start justify-between gap-3">
                <p className="muted settings-theme-lede">Layout density for Settings and list chrome.</p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-[10px] font-black uppercase tracking-widest text-zinc-400"
                  data-testid="settings-appearance-reset-layout"
                  onClick={() => setCompactUi(false)}
                >
                  Reset
                </Button>
              </div>
              <div data-testid="settings-compact-ui-label" className="settings-preference-row">
                <span className="settings-preference-copy">
                  <span className="settings-preference-title">{t("settings.privacy.compact")}</span>
                  <span className="muted settings-preference-help">{t("settings.privacy.compact.help")}</span>
                </span>
                <SettingsPreferenceToggle
                  testId="settings-compact-ui"
                  ariaLabel={t("settings.privacy.compact")}
                  checked={compactUi}
                  onCheckedChange={setCompactUi}
                />
              </div>
            </SettingsSectionCard>
            <SettingsActionDock testId="settings-appearance-action-dock">
              <Button type="submit" data-testid="settings-appearance-save">
                Save appearance
              </Button>
            </SettingsActionDock>
          </form>
        </div>
      ) : null}

      {activeSection === "private-home" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31 settings-section--${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
          data-testid="settings-section-private-home"
          data-ssd1={SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}
          data-obscur-visual={`${HUMAN_FIRST_HFR31_STAMP} ${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
        >
          <SettingsSectionProductHeader
            testId="settings-private-home-product-header"
            title={t("settings.home.title")}
            honesty={t("settings.home.honesty")}
          />
          <h3 className="sr-only" data-testid="settings-private-home-title">Private home</h3>
          <p className="sr-only" data-testid="settings-private-home-sub">
            Optional private delivery server URL for Continuity and sealed send on this device.
          </p>
          {/* SSD1/SAN1 — Private home composition · alerts live under Notifications */}
          <div
            className={`settings-home-composition settings-home-composition--${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
            data-testid="settings-home-composition"
            data-ssd1={SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}
          >
            <PrivateHomeSessionDoor profileId={props.profileId} embedded />
          </div>
        </div>
      ) : null}

      {activeSection === "protocols" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31 settings-section--${SETTINGS_PROTOCOLS_TABS_SPT1_STAMP}`}
          data-testid="settings-section-protocols"
          data-protocols-tab={transportTab}
          data-obscur-visual={SETTINGS_PROTOCOLS_TABS_SPT1_STAMP}
        >
          <SettingsSectionProductHeader
            testId="settings-protocols-product-header"
            title={t("settings.protocols.title")}
            honesty={t("settings.protocols.honesty")}
          />
          <SettingsSegmentedControl
            ariaLabel={t("settings.protocols.tabs.aria")}
            testId="settings-protocols-tabs"
            value={transportTab}
            onChange={onTransportTabChange}
            options={SETTINGS_TRANSPORT_TABS.map((tab) => ({
              value: tab.id,
              label: t(`settings.tabs.${tab.id}`),
              testId: `settings-protocols-tab-${tab.id}`,
            }))}
          />

          {transportTab === "matrix" ? (
            <div
              className="settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31"
              data-testid="settings-section-matrix"
              data-obscur-visual={HUMAN_FIRST_HFR31_STAMP}
            >
              <MatrixSessionDoor ports={matrixPorts} demoFace={props.demoFace === true} />
            </div>
          ) : null}

          {transportTab === "tor" ? (
            <div
              className="settings-section settings-section--hfr23 settings-section--hfr26"
              data-testid="settings-section-tor"
              data-obscur-visual={GA1C_STAMP}
            >
              <TorPreferencePanel ports={torPorts} profileId={props.profileId} />
            </div>
          ) : null}

          {transportTab === "nostr" ? (
            <div
              className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31 settings-section--${RELAYS_EYES_POLISH_WAVE1_STAMP} settings-section--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
              data-testid="settings-section-network"
              data-protocols-carrier="nostr"
              data-snf1={SETTINGS_NETWORK_FLUSH_SNF1_STAMP}
              data-obscur-visual={`${HUMAN_FIRST_HFR25_STAMP} ${HUMAN_FIRST_HFR31_STAMP} ${RELAYS_EYES_POLISH_WAVE1_STAMP} ${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
            >
              <SettingsSectionProductHeader
                testId="settings-network-product-header"
                title={t("settings.network.title")}
                honesty={t("settings.network.honesty")}
              />
              <div data-lab-soak-panel="true" data-testid="settings-network-lab-soak">
                <ResidualEnvHonestyPanel />
                <SoftL3ExclusivePanel />
              </div>
              {/* SNF1 — one Relay frame · status strip + hairline panes · ≠ nested card desert */}
              <div
                className={`settings-network-relay-frame settings-network-relay-frame--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
                data-testid="settings-network-relay-frame"
                data-snf1={SETTINGS_NETWORK_FLUSH_SNF1_STAMP}
              >
              <NetworkSectionSummary
                mode={relayConfigMode}
                localRelayCount={residue.relayList.length}
                kernelRelayCount={props.configuredRelayUrlsPorts ? kernelRelays.length : null}
              />
              <div className={`settings-stage-grid settings-stage-grid--network settings-stage-grid--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}>
              <div className="settings-stage-grid-primary">
              <div
                className={`settings-network-mode-pane settings-network-mode-pane--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP} settings-section-card--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                data-testid="settings-network-mode-card"
                data-obscur-visual={`${RELAYS_EYES_POLISH_WAVE1_STAMP} ${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
              >
                <p className="settings-section-card-title">{t("settings.network.relayMode")}</p>
                <div data-mode={relayConfigMode} data-testid="relay-config-mode-face">
                  {/* R6j pin: data-testid="relay-config-mode-basic" · data-testid="relay-config-mode-advanced" */}
                  <SettingsSegmentedControl
                    ariaLabel={t("settings.network.relayMode.aria")}
                    testId="relay-config-mode"
                    value={relayConfigMode}
                    onChange={(value) => onSetRelayConfigMode(value === "advanced" ? "advanced" : "basic")}
                    options={[
                      {
                        value: "basic",
                        label: t("settings.network.basic"),
                        testId: "relay-config-mode-basic",
                      },
                      {
                        value: "advanced",
                        label: t("settings.network.advanced"),
                        testId: "relay-config-mode-advanced",
                      },
                    ]}
                  />
                </div>
                <p className="muted" data-testid="relay-config-mode-help-human">
                  {isRelayAdvanced
                    ? t("settings.network.help.advanced")
                    : t("settings.network.help.basic")}
                </p>
                <p
                  className="continuity-door-sub"
                  data-testid="relay-config-mode-help"
                  data-lab-soak-panel="true"
                >
                  {isRelayAdvanced
                    ? "Advanced relays — add/edit URLs and kernel readouts · ≠ live mesh · ≠ Tor Verified"
                    : "Basic relays — apply a default public pack or review stored URLs · ≠ live mesh · ≠ Tor Verified"}
                </p>
                <SettingsActionDock>
                  <Button
                    type="button"
                    data-testid="relay-pack-default-public"
                    onClick={onApplyDefaultPublicRelays}
                  >
                    Use default public relays
                  </Button>
                </SettingsActionDock>
              </div>
              </div>
              <div className="settings-stage-grid-secondary">
              {isRelayAdvanced && props.configuredRelayUrlsPorts ? (
                <div
                  className={`settings-kernel-relays settings-network-side-pane settings-network-side-pane--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
                  data-testid="settings-kernel-relays"
                >
                  <h3 className="settings-section-card-title" data-testid="settings-kernel-relays-title">
                    Transport relays
                  </h3>
                  <p className="muted" data-testid="settings-kernel-relays-lede">
                    Read-only relays reported by this device’s transport.
                  </p>
                  <p
                    className="continuity-door-sub"
                    data-testid="settings-groups-checkpoints-sub"
                    data-lab-soak-panel="true"
                  >
                    From groups + checkpoints via transport · ≠ live mesh · ≠ Tor Verified.
                  </p>
                  <div className="auth-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-kernel-relay-refresh"
                      onClick={refreshKernelRelays}
                    >
                      Refresh kernel relays
                    </Button>
                  </div>
                  <p data-testid="settings-kernel-relay-count">
                    Kernel URLs: {kernelRelays.length}
                  </p>
                  {kernelRelayError ? (
                    <div
                      className={`settings-relay-callout settings-relay-callout--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                      role="alert"
                      data-testid="settings-kernel-relay-error"
                      data-obscur-visual={RELAYS_EYES_POLISH_WAVE1_STAMP}
                    >
                      <p className="settings-relay-callout-body">{kernelRelayError}</p>
                    </div>
                  ) : null}
                  {kernelRelays.length > 0 ? (
                    <ul
                      className={`settings-kernel-relay-list settings-kernel-relay-list--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                      data-testid="settings-kernel-relay-list"
                      data-obscur-visual={RELAYS_EYES_POLISH_WAVE1_STAMP}
                    >
                      {kernelRelays.map((url) => (
                        <li
                          key={url}
                          className={`settings-kernel-relay-row settings-kernel-relay-row--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                          data-testid="settings-kernel-relay-row"
                        >
                          {url}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="auth-actions">
                      <p className="muted" data-testid="settings-kernel-relay-empty">
                        No kernel-configured relay URLs yet.
                      </p>
                    </div>
                  )}
                </div>
              ) : null}
              {props.relayCheckpointsPorts ? (
                <div
                  className={`settings-kernel-checkpoints settings-network-side-pane settings-network-side-pane--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
                  data-testid="settings-kernel-checkpoints"
                >
                  <h3 className="settings-section-card-title" data-testid="settings-kernel-checkpoints-title">
                    Relay checkpoints
                  </h3>
                  <p className="muted" data-testid="settings-kernel-checkpoints-lede">
                    Resume points saved for reconnect on this device.
                  </p>
                  <p
                    className="continuity-door-sub"
                    data-testid="settings-resume-points-sub"
                    data-lab-soak-panel="true"
                  >
                    Resume points via transport · ≠ live mesh · ≠ Tor Verified.
                  </p>
                  <div className="auth-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-kernel-checkpoint-refresh"
                      onClick={refreshKernelCheckpoints}
                    >
                      Refresh checkpoints
                    </Button>
                  </div>
                  <p data-testid="settings-kernel-checkpoint-count">
                    Checkpoints: {kernelCheckpoints.length}
                  </p>
                  {kernelCheckpointError ? (
                    <div
                      className={`settings-relay-callout settings-relay-callout--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                      role="alert"
                      data-testid="settings-kernel-checkpoint-error"
                      data-obscur-visual={RELAYS_EYES_POLISH_WAVE1_STAMP}
                    >
                      <p className="settings-relay-callout-body">{kernelCheckpointError}</p>
                    </div>
                  ) : null}
                  {kernelCheckpoints.length > 0 ? (
                    <ul data-testid="settings-kernel-checkpoint-list">
                      {kernelCheckpoints.map((row) => (
                        <li key={row.relayUrl} data-testid="settings-kernel-checkpoint-row">
                          {row.relayUrl} · last_event_at {row.lastEventAt}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="auth-actions">
                      <p className="muted" data-testid="settings-kernel-checkpoint-empty">
                        No kernel relay checkpoints yet.
                      </p>
                    </div>
                  )}
                </div>
              ) : null}
              </div>
              <form
                className={`auth-form settings-network-local-pane settings-network-local-pane--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP} settings-stage-span`}
                onSubmit={onAddRelay}
              >
                <h3 className="settings-section-card-title" data-testid="settings-network-title">
                  Local relays
                </h3>
                <p className="muted" data-testid="settings-relays-lede">
                  Saved on this device for Continuity export.
                </p>
                <p
                  className="continuity-door-sub"
                  data-testid="settings-relays-sub"
                  data-lab-soak-panel="true"
                >
                  Stored for Continuity export — not a live relay pool claim · ≠ Tor Verified · ≠ live mesh.
                </p>
                {isRelayAdvanced ? (
                <div data-testid="settings-relays-advanced-editor">
                <div className="auth-field">
                  <Label htmlFor="settings-relay-url" data-testid="settings-relay-url-label">Relay URL</Label>
                  <Input
                    id="settings-relay-url"
                    type="url"
                    data-testid="settings-relay-url"
                    value={relayUrl}
                    onChange={(event) => setRelayUrl(event.target.value)}
                    placeholder="wss://relay.example"
                  />
                  <span className="sr-only" data-testid="settings-relay-url-placeholder">wss://relay.example</span>
                </div>
                <div className="auth-actions">
                  <Button type="submit" data-testid="settings-relay-add">
                    Add relay
                  </Button>
                </div>
                </div>
                ) : null}
                <p className="muted" data-testid="settings-relay-count">
                  Local relays: {residue.relayList.length}
                </p>
                {residue.relayList.length === 0 ? (
                  <div
                    className={`settings-relays-empty-face settings-relays-empty-face--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                    data-testid="settings-relays-empty-face"
                    data-obscur-visual={RELAYS_EYES_POLISH_WAVE1_STAMP}
                  >
                    <span className="sr-only" data-testid="settings-relays-empty">No local relays</span>
                    <EmptyState
                      type="relays"
                      title="No local relays"
                      description="Add a relay URL on this device, or use the default public pack in Basic mode."
                      className="min-h-[10rem] p-3 sm:p-4"
                      actions={
                        !isRelayAdvanced
                          ? [{
                              label: "Use default public relays",
                              onClick: onApplyDefaultPublicRelays,
                              variant: "primary",
                            }]
                          : undefined
                      }
                    />
                  </div>
                ) : (
                <ul
                  className={`settings-relay-list settings-relay-list--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                  data-testid="settings-relay-list"
                  data-obscur-visual={RELAYS_EYES_POLISH_WAVE1_STAMP}
                >
                    {residue.relayList.map((row) => (
                      <li
                        key={row.url}
                        className={`settings-relay-row settings-relay-row--${RELAYS_EYES_POLISH_WAVE1_STAMP}`}
                        data-testid={`settings-relay-row-${row.url}`}
                      >
                        <span data-testid="settings-relay-row-label">{row.url}{row.enabled ? "" : " ·off"}</span>
                        {isRelayAdvanced ? (
                        <>
                        <div className="settings-relay-actions">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            data-testid={`settings-relay-toggle-${row.url}`}
                            aria-pressed={row.enabled}
                            onClick={() => onToggleRelay(row.url, !row.enabled)}
                          >
                            {row.enabled ? t("settings.network.disable") : t("settings.network.enable")}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            data-testid={`settings-relay-remove-${row.url}`}
                            onClick={() => onRemoveRelay(row.url)}
                          >
                            {t("settings.network.remove")}
                          </Button>
                        </div>
                        </>
                        ) : null}
                      </li>
                    ))}
                </ul>
                )}
              </form>
              </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {activeSection === "calls" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
          data-testid="settings-section-calls"
          data-settings-calls-visual={SETTINGS_CALLS_PANEL_WAVE3_STAMP}
          data-ssd1={SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}
          data-obscur-visual={`${GA1C_STAMP} ${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
        >
          <SettingsSectionPanelSurface
            title={t("settings.calls.title")}
            honesty={t("settings.calls.honesty")}
            testId="settings-calls-product-header"
          >
            <div data-lab-soak-panel="true" data-testid="settings-calls-lab-soak">
              <MediaPartialHonestyPanel />
              <ConferenceRoomPanel />
              <SfuHonestyPanel />
              <DemoFaceHonestyPanel demoFace={props.demoFace} />
            </div>
            <SettingsCallsPreferenceCard
              ringSlot={(
                <aside
                  className="settings-ring-timeout-honesty"
                  data-testid="settings-ring-timeout-honesty"
                >
                  <h3 data-testid="settings-ring-timeout-title">Outgoing ring timeout</h3>
                  <p className="muted" data-testid="settings-ring-timeout-honesty">
                    {remasterRingTimeoutHumanCopy()}
                  </p>
                </aside>
              )}
              dialSlot={(
                <div className="settings-calls-dial-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="settings-preferred-dial"
                    data-dial={preferredDial}
                    onClick={() => {
                      const next = nextPreferredDialType(preferredDial);
                      setPreferredDial(writePreferredDialType(props.profileId, next));
                    }}
                  >
                    Prefer dial: {preferredDialTypeLabel(preferredDial)}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="settings-preferred-dial-reset"
                    disabled={preferredDial === "voice"}
                    onClick={() => {
                      setPreferredDial(clearPreferredDialType(props.profileId));
                      setStatus(HUMAN_FIRST_HFR6_DIAL_RESET_STATUS);
                    }}
                  >
                    Reset dial
                  </Button>
                  <p className="muted" data-testid="settings-call-pref-honesty">
                    {HUMAN_FIRST_HFR6_CALL_PREF_COPY}
                  </p>
                </div>
              )}
            />
            <SettingsCallsHistorySurface
              title={t("settings.calls.history.title")}
              subtitle={t("settings.calls.history.subtitle")}
              toolbarSlot={props.callRecordsPorts ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="settings-call-records-refresh"
                  onClick={refreshCallRecords}
                >
                  {SETTINGS_CALLS_PANEL_WAVE3_REFRESH_LABEL}
                </Button>
              ) : null}
              facetsSlot={props.callRecordsPorts ? (
                <>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="settings-call-records-sort"
                    data-sort={callRecordsSort}
                    onClick={() => {
                      setCallRecordsSort((value) => nextCallRecordsListSort(value));
                    }}
                  >
                    Sort: {callRecordsListSortLabel(callRecordsSort)}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="settings-call-records-status"
                    data-status-filter={callRecordsStatus}
                    onClick={() => {
                      setCallRecordsStatus((value) => nextCallRecordsStatusFilter(value));
                    }}
                  >
                    Status: {callRecordsStatusFilterLabel(callRecordsStatus)}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="settings-call-records-duration"
                    data-duration-filter={callRecordsDuration}
                    onClick={() => {
                      setCallRecordsDuration((value) => nextCallRecordsDurationFilter(value));
                    }}
                  >
                    Duration: {callRecordsDurationFilterLabel(callRecordsDuration)}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="settings-call-records-initiated"
                    data-initiated-filter={callRecordsInitiatedBy}
                    onClick={() => {
                      setCallRecordsInitiatedBy((value) => nextCallRecordsInitiatedByFilter(value));
                    }}
                  >
                    Initiator: {callRecordsInitiatedByFilterLabel(callRecordsInitiatedBy)}
                  </Button>
                  {(callRecordsStatus !== "all"
                    || callRecordsDuration !== "all"
                    || callRecordsInitiatedBy !== "all") ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-call-records-facets-reset"
                      onClick={() => {
                        setCallRecordsStatus("all");
                        setCallRecordsDuration("all");
                        setCallRecordsInitiatedBy("all");
                      }}
                    >
                      {SETTINGS_CALLS_PANEL_WAVE3_FACETS_RESET}
                    </Button>
                  ) : null}
                </>
              ) : null}
              searchSlot={props.callRecordsPorts ? (
                <>
                  <Label
                    htmlFor="settings-call-records-filter"
                    data-testid="settings-call-records-filter-label"
                  >
                    Search calls
                  </Label>
                  <Input
                    id="settings-call-records-filter"
                    data-testid="settings-call-records-filter"
                    value={callRecordsFilter}
                    onChange={(event) => {
                      setCallRecordsFilter(event.target.value);
                    }}
                    placeholder="peer · status · call id"
                    autoComplete="off"
                  />
                  <span className="sr-only" data-testid="settings-call-records-filter-placeholder">
                    peer · status · call id
                  </span>
                  {callRecordsFilter.trim() ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-call-records-filter-clear"
                      onClick={() => setCallRecordsFilter("")}
                    >
                      Clear search
                    </Button>
                  ) : null}
                </>
              ) : null}
              countSlot={props.callRecordsPorts ? (
                <p data-testid="settings-call-records-count">
                  {settingsCallsShowingCopy(
                    filteredCallRecords.length,
                    callRecords.length,
                    Boolean(
                      callRecordsFilter.trim()
                      || callRecordsStatus !== "all"
                      || callRecordsDuration !== "all"
                      || callRecordsInitiatedBy !== "all",
                    ),
                  )}
                </p>
              ) : null}
              listSlot={props.callRecordsPorts && callRecordsError ? (
                <p
                  className="muted"
                  role="alert"
                  data-testid="settings-call-records-error"
                >
                  {callRecordsError}
                </p>
              ) : props.callRecordsPorts && callRecords.length > 0 && filteredCallRecords.length > 0 ? (
                <ul
                  className="settings-call-records-list"
                  data-testid="settings-call-records-list"
                >
                  {filteredCallRecords.map((row) => (
                    <SettingsCallsRecordRow
                      key={row.callId}
                      peerLabel={shortPeer(row.peerPubkey)}
                      status={row.status || "unknown"}
                      durationLabel={formatCallDurationMs(row.durationMs)}
                    />
                  ))}
                </ul>
              ) : null}
              emptySlot={!props.callRecordsPorts ? (
                <p className="muted" data-testid="settings-call-records-empty">
                  {SETTINGS_VISUAL_DONOR_WAVE1_CALLS_PORTS_MISSING}
                </p>
              ) : callRecordsError ? null : callRecords.length === 0 ? (
                <p className="muted" data-testid="settings-call-records-empty">
                  {SETTINGS_VISUAL_DONOR_WAVE1_CALLS_EMPTY}
                </p>
              ) : filteredCallRecords.length === 0 ? (
                <p className="muted" data-testid="settings-call-records-filter-empty">
                  {SETTINGS_CALLS_PANEL_WAVE3_FILTER_EMPTY}
                </p>
              ) : null}
            />
          </SettingsSectionPanelSurface>
        </div>
      ) : null}

      {activeSection === "search" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--sfi13 settings-section--${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
          data-testid="settings-section-search"
          data-obscur-visual={`${GA1C_STAMP} ${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
          data-sfi13={STRANGER_FIRST_IMPRESSION_WAVE13_STAMP}
          data-ssd1={SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}
        >
          <SettingsSectionProductHeader
            testId="settings-search-product-header"
            title={t("settings.search.title")}
            honesty={t("settings.search.honesty")}
          />
          <SettingsSectionCard
            className="settings-message-search"
            testId="settings-message-search"
            title={t("settings.search.title")}
            titleTestId="settings-message-search-title"
          >
            <p className="muted" data-testid="settings-message-search-lede">
              {t("settings.search.honesty")}
            </p>
            <p
              className="continuity-door-sub"
              data-testid="settings-message-search-sub"
              data-lab-soak-panel="true"
            >
              Kernel FTS / lab corpus · Soft L3 Fixed not claimed · Continuity Pass not claimed.
            </p>
            {props.messageSearchPorts ? (
              <form onSubmit={runMessageSearch}>
                <Label htmlFor="settings-message-search-input" data-testid="settings-message-search-input-label">
                  {t("settings.search.query")}
                </Label>
                <Input
                  id="settings-message-search-input"
                  data-testid="settings-message-search-input"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={t("settings.search.placeholder")}
                />
                <span className="sr-only" data-testid="settings-message-search-input-placeholder">
                  {t("settings.search.placeholder")}
                </span>
                <SettingsActionDock>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={searchBusy}
                    data-testid="settings-message-search-clear"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchHits([]);
                      setSearchError(null);
                    }}
                  >
                    {t("common.clear")}
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={searchBusy}
                    data-testid="settings-message-search-submit"
                  >
                    {searchBusy ? t("settings.search.busy") : t("common.search")}
                  </Button>
                </SettingsActionDock>
                <p data-testid="settings-message-search-count">
                  {t("settings.search.hits").replaceAll("{n}", String(searchHits.length))}
                </p>
                {searchError ? (
                  <div className="auth-actions">
                    <p
                      className="muted"
                      role="alert"
                      data-testid="settings-message-search-error"
                    >
                      {searchError}
                    </p>
                  </div>
                ) : null}
                {searchHits.length > 0 ? (
                  <ul data-testid="settings-message-search-list">
                    {searchHits.map((hit) => (
                      <li key={`${hit.source}:${hit.eventId}`} data-testid="settings-message-search-row">
                        <span data-testid="settings-message-search-row-label">
                          {hit.source || "?"} · {shortPeer(hit.scopeId)} · {hit.plaintext || "—"}
                        </span>
                        {" "}
                        {props.onOpenSearchHit ? (
                          <>
                            {" "}
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              data-testid="settings-message-search-open"
                              onClick={() => props.onOpenSearchHit?.(hit)}
                            >
                              Open
                            </Button>
                          </>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="auth-actions">
                    <p className="muted" data-testid="settings-message-search-empty">
                      No hits yet · run a query against the local store.
                    </p>
                  </div>
                )}
              </form>
            ) : (
              <div className="auth-actions">
                <p className="muted" data-testid="settings-message-search-empty">
                  Message search ports not wired.
                </p>
              </div>
            )}
          </SettingsSectionCard>
        </div>
      ) : null}

      {activeSection === "data" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr28 settings-section--hfr29 settings-section--hfr31 settings-section--sfi13 settings-section--${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
          data-testid="settings-section-data"
          data-obscur-visual={`${HUMAN_FIRST_HFR31_STAMP} ${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
          data-sfi13={STRANGER_FIRST_IMPRESSION_WAVE13_STAMP}
          data-ssd1={SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}
        >
          <SettingsSectionProductHeader
            testId="settings-data-product-header"
            title={t("settings.data.title")}
            honesty={t("settings.data.honesty")}
          />
          <div
            className="settings-open-files settings-section-card"
            data-testid="settings-open-files"
          >
            <div className="settings-rail-row" data-testid="settings-open-files-rail">
              <div className="settings-rail-row-copy">
                <p className="settings-section-card-title">{t("settings.data.quarantine.title")}</p>
                <p className="muted" data-testid="settings-open-files-lede">
                  {t("settings.data.quarantine.lede")}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="settings-open-files-cta"
                onClick={() => {
                  dispatchRemasterOpenFilesDoor();
                  setStatus(t("settings.status.openedFiles"));
                }}
              >
                {t("settings.data.quarantine.open")}
              </Button>
            </div>
            <p
              className="continuity-door-sub"
              data-testid="settings-open-files-sub"
              data-lab-soak-panel="true"
            >
              Quarantine / sandboxed attachments live on the Files door · ≠ production DHT · ≠ peer CAS invent.
            </p>
          </div>
          <div
            className="settings-profile-wipe settings-section-card settings-danger-zone"
            data-testid="settings-profile-wipe"
          >
            <h3
              className="settings-section-card-title"
              data-testid="settings-local-wipe-title"
              data-ai1={ACCOUNT_WINDOW_ISOLATION_AI1_STAMP}
            >
              {t("settings.data.wipe.title")}
            </h3>
            <p className="muted" data-testid="settings-profile-wipe-lede">
              {t("settings.data.wipe.lede")}
            </p>
            <p
              className="continuity-door-sub"
              data-testid="settings-profile-wipe-sub"
              data-lab-soak-panel="true"
              data-ai1={ACCOUNT_WINDOW_ISOLATION_AI1_STAMP}
            >
              AI1 · 1 account ↔ 1 profile window · Soft L3 invent not claimed · Continuity Pass not claimed.
            </p>
            <div
              className="settings-dm-tombstones"
              data-testid="settings-dm-tombstones"
              data-lab-soak-panel="true"
            >
              <h4 data-testid="settings-dm-markers-title">DM delete markers (read-only)</h4>
              {props.dmTombstonesPorts ? (
                <>
                  <div className="auth-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-dm-tombstones-refresh"
                      onClick={refreshDmTombstones}
                    >
                      Refresh tombstones
                    </Button>
                    
                    
                  </div>
                  <p data-testid="settings-dm-tombstones-count">
                    Markers: {dmTombstones.length}
                  </p>
                  {dmTombstonesError ? (
                    <div className="auth-actions">
                      <p
                        className="muted"
                        role="alert"
                        data-testid="settings-dm-tombstones-error"
                      >
                        {dmTombstonesError}
                      </p>
                      
                      
                    </div>
                  ) : null}
                  {dmTombstones.length > 0 ? (
                    <ul data-testid="settings-dm-tombstones-list">
                    
                    
                      {dmTombstones.map((row) => (
                        <li key={row.eventId} data-testid="settings-dm-tombstones-row">
                          
                          
                          {shortPeer(row.eventId)}
                          {row.deletedAt ? ` · ${row.deletedAt}` : ""}
                          {" "}
                          
                          
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="auth-actions">
                      <p className="muted" data-testid="settings-dm-tombstones-empty">
                        No DM tombstones in kernel store yet.
                      </p>
                      
                      
                    </div>
                  )}
                </>
              ) : (
                <div className="auth-actions">
                  <p className="muted" data-testid="settings-dm-tombstones-empty">
                    DM tombstones ports not wired.
                  </p>
                  
                </div>
              )}
            </div>
            <div
              className="settings-outbox-due"
              data-testid="settings-outbox-due"
              data-lab-soak-panel="true"
            >
              <h4 data-testid="settings-outbox-title">Outbox due</h4>
              <p className="continuity-door-sub" data-testid="settings-outbox-sub">
                Durable send queue · schedule retry / drop · delivered invent not claimed · Soft L3 Fixed not claimed.
              </p>
              {props.outboxDuePorts ? (
                <>
                  <div className="auth-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-outbox-due-refresh"
                      onClick={refreshOutboxDue}
                    >
                      Refresh due
                    </Button>
                    
                    
                  </div>
                  <p data-testid="settings-outbox-due-count">
                    Due: {outboxDue.length}
                  </p>
                  {outboxDueError ? (
                    <div className="auth-actions">
                      <p
                        className="muted"
                        role="alert"
                        data-testid="settings-outbox-due-error"
                      >
                        {outboxDueError}
                      </p>
                      
                      
                    </div>
                  ) : null}
                  {outboxDue.length > 0 ? (
                    <ul data-testid="settings-outbox-due-list">
                    
                    
                      {outboxDue.map((row) => (
                        <li key={row.messageEventId} data-testid="settings-outbox-due-row">
                          
                          
                          {shortPeer(row.messageEventId)} · {shortPeer(row.conversationId)}
                          {` · attempts ${row.attemptCount}`}
                          {row.lastError ? ` · ${row.lastError}` : ""}
                          {" "}
                          
                          
                          {" "}
                          
                          
                          {" "}
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="settings-outbox-due-retry"
                            onClick={() => bumpOutboxRetry(row.messageEventId)}
                          >
                            Schedule retry
                          </Button>
                          
                          
                          {" "}
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="settings-outbox-due-drop"
                            onClick={() => dropOutboxRow(row.messageEventId)}
                          >
                            Drop
                          </Button>
                          
                          
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="auth-actions">
                      <p className="muted" data-testid="settings-outbox-due-empty">
                        No due outbox rows in kernel store yet.
                      </p>
                      
                      
                    </div>
                  )}
                </>
              ) : (
                <div className="auth-actions">
                  <p className="muted" data-testid="settings-outbox-due-empty">
                    Outbox due ports not wired.
                  </p>
                  
                </div>
              )}
            </div>
            <div
              className="settings-dr-sessions"
              data-testid="settings-dr-sessions"
              data-lab-soak-panel="true"
            >
              <h4 data-testid="settings-dr-sessions-title">DR sessions (meta · read-only)</h4>
              <p className="continuity-door-sub" data-testid="settings-ratchet-sub">
                Opaque ratchet rows · session_blob not shown · Soft L3 Fixed / Olm invent not claimed.
              </p>
              {props.drSessionMetaPorts ? (
                <>
                  <div className="auth-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-dr-sessions-refresh"
                      onClick={refreshDrSessions}
                    >
                      Refresh DR meta
                    </Button>
                    
                    
                  </div>
                  <p data-testid="settings-dr-sessions-count">
                    Sessions: {drSessions.length}
                  </p>
                  {drSessionsError ? (
                    <div className="auth-actions">
                      <p
                        className="muted"
                        role="alert"
                        data-testid="settings-dr-sessions-error"
                      >
                        {drSessionsError}
                      </p>
                      
                      
                    </div>
                  ) : null}
                  {drSessions.length > 0 ? (
                    <ul data-testid="settings-dr-sessions-list">
                    
                    
                      {drSessions.map((row) => (
                        <li key={row.conversationId} data-testid="settings-dr-sessions-row">
                          
                          
                          {shortPeer(row.conversationId)} · {shortPeer(row.peerPubkey)}
                          {` · blob ${row.blobLen}B`}
                          {row.updatedAt ? ` · ${row.updatedAt}` : ""}
                          {" "}
                          
                          
                          {" "}
                          
                          
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="auth-actions">
                      <p className="muted" data-testid="settings-dr-sessions-empty">
                        No DR session meta in kernel store yet.
                      </p>
                      
                      
                    </div>
                  )}
                </>
              ) : (
                <div className="auth-actions">
                  <p className="muted" data-testid="settings-dr-sessions-empty">
                    DR session meta ports not wired.
                  </p>
                  
                </div>
              )}
            </div>
            <SettingsActionDock testId="settings-profile-wipe-dock">
              <Button
                type="button"
                size="sm"
                variant="danger"
                disabled={wipeBusy}
                data-testid="settings-profile-wipe-submit"
                data-obscur-visual="cfd1"
                data-ai1={ACCOUNT_WINDOW_ISOLATION_AI1_STAMP}
                onClick={() => setWipeConfirm(true)}
              >
                {wipeBusy ? t("settings.data.wipe.busy") : t("settings.data.wipe.submit")}
              </Button>
            </SettingsActionDock>
            <RemasterConfirmDialog
              isOpen={wipeConfirm}
              onClose={() => {
                if (!wipeBusy) {
                  setWipeConfirm(false);
                }
              }}
              onConfirm={runProfileWipe}
              title={t("settings.data.wipe.title")}
              description={t("settings.data.wipe.confirm")}
              confirmLabel={t("settings.data.wipe.submit")}
              cancelLabel={t("common.cancel")}
              variant="danger"
              isLoading={wipeBusy}
              contentTestId="settings-profile-wipe-confirm-dialog"
              titleTestId="settings-profile-wipe-confirm-title"
              descriptionTestId="settings-profile-wipe-confirm-label"
              confirmTestId="settings-profile-wipe-confirm"
              cancelTestId="settings-profile-wipe-confirm-cancel"
            >
              <p
                className="muted"
                data-testid="settings-profile-wipe-confirm-honesty"
                data-lab-soak-panel="true"
                data-obscur-visual="cfd1"
                data-ai1={ACCOUNT_WINDOW_ISOLATION_AI1_STAMP}
              >
                AI1 · deletes account + removes window (default recycled) · Soft L3 invent not claimed · Continuity Pass not claimed.
              </p>
            </RemasterConfirmDialog>
            {accountDeleteSummary || wipeReport ? (
              <div className="auth-actions">
                <p data-testid="settings-profile-wipe-report">
                  {accountDeleteSummary
                    ?? `Deleted ${wipeReport?.rowsDeleted ?? 0} rows · profile window ${
                      wipeReport?.profileRowDeleted ? "removed" : "kept"
                    }`}
                </p>
              </div>
            ) : null}
            {wipeError ? (
              <div className="auth-actions">
                <p
                  className="muted"
                  role="alert"
                  data-testid="settings-profile-wipe-error"
                >
                  {wipeError}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {activeSection === "continuity" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31 settings-section--${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}`}
          data-testid="settings-section-continuity"
          data-scd1={SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}
          data-obscur-visual={`${HUMAN_FIRST_HFR31_STAMP} ${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}`}
        >
          <SettingsSectionProductHeader
            testId="settings-continuity-product-header"
            title={t("settings.continuity.title")}
            honesty={t("settings.continuity.honesty")}
          />
          {props.continuityPorts ? (
            <ContinuityDoor
              ports={props.continuityPorts}
              accountSyncPorts={props.accountSyncPorts}
              embedded
              demoFace={props.demoFace}
            />
          ) : (
            <p className="muted" data-testid="settings-continuity-ports-missing">
              Continuity ports not wired on this runtime.
            </p>
          )}
        </div>
      ) : null}

      {activeSection === "support" ? (
        <div
          className={`settings-section settings-section--hfr23 settings-section--hfr26 settings-section--hfr29 settings-section--hfr31 settings-section--${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
          data-testid="settings-section-support"
          data-p23="p23"
          data-ssd1={SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}
          data-obscur-visual={`${HUMAN_FIRST_HFR31_STAMP} ${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}`}
        >
          <SettingsSectionProductHeader
            testId="settings-support-product-header"
            title={t("settings.support.title")}
            honesty={t("settings.support.honesty")}
          />
          <SupportSurfacePanel />
        </div>
      ) : null}

      <footer
        className="settings-honesty"
        data-testid="settings-honesty"
        data-lab-soak-panel="true"
        data-obscur-visual="hfr3"
      >
        Soft L3 Fixed not claimed · Continuity Pass not claimed · Tor Verified not claimed ·
        Matrix encrypted-face priority · cleartext ≠ north star · ≠ Olm Pass invent · live mesh not claimed · conference not claimed · free DC ≠ core · crowdfunded E2EE replica later only · ≠ PWA Settings dump
      </footer>
      {status ? (
        <div className="auth-actions">
          <p className="pt-status" data-testid="settings-status">{status}</p>
        </div>
      ) : null}
          </>
        )}
      />
    </section>
  );
}
