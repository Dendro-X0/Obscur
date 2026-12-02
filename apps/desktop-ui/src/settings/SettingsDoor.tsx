import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { createRemasterMatrixPorts, MatrixSessionDoor } from "../matrix";
import { createLabProfilesListPorts } from "../profiles/lab-profiles-list-ports";
import { createLabProfilesStorePorts } from "../profiles/lab-profiles-store-ports";
import { createNativeProfilesListPorts } from "../profiles/native-profiles-list-ports";
import { createNativeProfilesStorePorts } from "../profiles/native-profiles-store-ports";
import { ProfilesHonestyPanel } from "../profiles/ProfilesHonestyPanel";
import { ProfilesManagePanel } from "../profiles/ProfilesManagePanel";
import { resolveDesktopUiProfilesListPorts } from "../profiles/resolve-profiles-list-ports";
import { resolveDesktopUiProfilesStorePorts } from "../profiles/resolve-profiles-store-ports";
import { isDesktopUiTauriShell } from "../shell/window-tauri";
import { NetworkSectionSummary } from "./NetworkSectionSummary";
import { ResidualEnvHonestyPanel } from "./ResidualEnvHonestyPanel";
import {
  REMASTER_OPEN_SETTINGS_SECTION_EVENT,
  type RemasterOpenSettingsSectionDetail,
} from "./open-settings-section-event";
import { S4_VISUAL_STAMP } from "./s4-permissions-budgets";
import { SettingsSectionProductHeader } from "./SettingsSectionProductHeader";
import { PrivateHomeSessionDoor } from "../private-trust/PrivateHomeSessionDoor";
import { SoftL3ExclusivePanel } from "../trust/SoftL3ExclusivePanel";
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
import { remasterRingTimeoutHonesty } from "../voice/remaster-voice-defaults";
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
import { PushNotificationsPanel } from "./PushNotificationsPanel";
import type {
  RelayCheckpointRow,
  RelayCheckpointsPorts,
} from "./relay-checkpoints-ports";
import { SettingsDoorLayout } from "../donor";
import { dispatchRemasterOpenFilesDoor } from "../storage/open-files-door-event";
import { SettingsSectionNav } from "./SettingsSectionNav";
import {
  resolveSettingsSectionId,
  type SettingsSectionId,
} from "./settings-section-catalog";
import {
  readRelayConfigMode,
  writeRelayConfigMode,
  type RelayConfigMode,
} from "./relay-config-mode";
import { applyDefaultPublicRelayPack } from "./remaster-relay-presets";
import {
  readViteSettingsResidue,
  removeViteSettingsRelay,
  setViteSettingsRelayEnabled,
  upsertViteSettingsRelay,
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
  const [torPorts] = useState(() => resolveDesktopUiTorPorts({
    profileId: props.profileId,
  }).ports);
  const matrixPorts = useMemo(
    () => createRemasterMatrixPorts({ profileId: props.profileId }),
    [props.profileId],
  );
  const initial = readViteSettingsResidue(props.profileId);
  const [displayName, setDisplayName] = useState(initial.displayName);
  const profilesListPorts = useMemo(
    () => resolveDesktopUiProfilesListPorts({
      isNativeRuntime: isDesktopUiTauriShell(),
      labPorts: createLabProfilesListPorts(props.profileId, displayName),
      nativePorts: createNativeProfilesListPorts(),
    }).ports,
    [props.profileId, displayName],
  );
  const profilesStorePorts = useMemo(
    () => resolveDesktopUiProfilesStorePorts({
      isNativeRuntime: isDesktopUiTauriShell(),
      labPorts: createLabProfilesStorePorts({
        activeProfileId: props.profileId,
        activeLabel: displayName,
      }),
      nativePorts: createNativeProfilesStorePorts(),
    }).ports,
    [props.profileId, displayName],
  );
  const [relayUrl, setRelayUrl] = useState("");
  const [hideReadReceipts, setHideReadReceipts] = useState(
    initial.privacySettings.hideReadReceipts === true,
  );
  const [compactUi, setCompactUi] = useState(initial.uiSettings.compact === true);
  const [relayConfigMode, setRelayConfigMode] = useState<RelayConfigMode>(() => (
    readRelayConfigMode(props.profileId)
  ));
  const isRelayAdvanced = relayConfigMode === "advanced";
  const [residue, setResidue] = useState(initial);
  const [status, setStatus] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SettingsSectionId>("identity");

  useEffect(() => {
    const onOpenSection = (event: Event): void => {
      const detail = (event as CustomEvent<RemasterOpenSettingsSectionDetail>).detail;
      setActiveSection(resolveSettingsSectionId(detail?.section));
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
    if (!props.profileWipePorts || !wipeConfirm) {
      return;
    }
    setWipeBusy(true);
    void (async () => {
      try {
        const report = await props.profileWipePorts!.wipeLocalData({
          removeProfileRow: false,
        });
        setWipeReport(report);
        setWipeError(null);
        setWipeConfirm(false);
      } catch (error) {
        setWipeReport(null);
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

  const persistIdentity = (event: FormEvent) => {
    event.preventDefault();
    const current = readViteSettingsResidue(props.profileId);
    const next = writeViteSettingsResidue(props.profileId, {
      ...current,
      displayName,
      privacySettings: { hideReadReceipts },
      uiSettings: {
        ...current.uiSettings,
        compact: compactUi,
      },
    });
    setResidue(next);
    setStatus("Identity saved · local residue (≠ Continuity Pass · ≠ Soft L3 Fixed)");
  };

  const persistPrivacy = (event: FormEvent) => {
    event.preventDefault();
    const current = readViteSettingsResidue(props.profileId);
    const next = writeViteSettingsResidue(props.profileId, {
      ...current,
      displayName,
      privacySettings: { hideReadReceipts },
      uiSettings: {
        ...current.uiSettings,
        compact: compactUi,
      },
    });
    setResidue(next);
    setStatus("Privacy / UI saved · local residue (≠ Continuity Pass · ≠ Soft L3 Fixed)");
  };

  const onSetRelayConfigMode = (mode: RelayConfigMode) => {
    const next = writeRelayConfigMode(props.profileId, mode);
    setRelayConfigMode(next);
  };

  const onApplyDefaultPublicRelays = () => {
    const next = applyDefaultPublicRelayPack(props.profileId);
    setResidue(next);
    setStatus(
      "Default public relays applied · local residue only · ≠ live mesh · ≠ Tor Verified",
    );
  };

  const onAddRelay = (event: FormEvent) => {
    event.preventDefault();
    const url = relayUrl.trim();
    if (!url) {
      setStatus("Relay URL required");
      return;
    }
    const next = upsertViteSettingsRelay(props.profileId, { url, enabled: true });
    setResidue(next);
    setRelayUrl("");
    setStatus(`Relay added · local residue only (≠ live mesh)`);
  };

  const onRemoveRelay = (url: string) => {
    const next = removeViteSettingsRelay(props.profileId, url);
    setResidue(next);
    setStatus(`Relay removed · ${url}`);
  };

  const onToggleRelay = (url: string, enabled: boolean) => {
    const next = setViteSettingsRelayEnabled(props.profileId, url, enabled);
    setResidue(next);
    setStatus(`Relay ${enabled ? "enabled" : "disabled"} · local residue only (≠ live mesh)`);
  };

  return (
    <section className="settings-door product-door product-door-surface" data-testid="settings-door" data-obscur-visual={S4_VISUAL_STAMP}>
      
      
      <header>
        <h2 data-testid="settings-door-title">Settings</h2>
        <p className="lede" data-testid="settings-door-lede">
          Identity, privacy, and network for this device. Lab and operator tools stay hidden on the
          everyday face.
        </p>
      </header>

      <SettingsDoorLayout compact={compactUi}>
      <SettingsSectionNav
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        demoFace={props.demoFace}
      />

      {activeSection === "identity" ? (
        <div className="settings-section" data-testid="settings-section-identity">
          <SettingsSectionProductHeader
            testId="settings-identity-product-header"
            title="Identity"
            honesty="Your display name and profiles for this window."
          />
          
          
          <form className="auth-form" onSubmit={persistIdentity}>
            <h3 data-testid="settings-identity-title">Identity</h3>
            <div className="auth-field">
              <Label htmlFor="settings-display-name" data-testid="settings-display-name-label">Display name</Label>
              
              
              <Input
                id="settings-display-name"
                type="text"
                data-testid="settings-display-name"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Optional display name"
              />
              <span className="sr-only" data-testid="settings-display-name-placeholder">Optional display name</span>
            </div>
            <div className="auth-actions">
              
              
              <Button type="submit" data-testid="settings-save-identity">
                Save identity
              </Button>
              
              
            </div>
          </form>
          <ProfilesHonestyPanel
            activeProfileId={props.profileId}
            ports={profilesListPorts}
          />
          <ProfilesManagePanel
            activeProfileId={props.profileId}
            ports={profilesStorePorts}
          />
        </div>
      ) : null}

      {activeSection === "privacy" ? (
        <div className="settings-section" data-testid="settings-section-privacy">
          
          
          <form className="auth-form" onSubmit={persistPrivacy}>
            <h3 data-testid="settings-privacy-title">Privacy / UI</h3>
            <label data-testid="settings-hide-read-receipts-label" className="settings-check">
              <input
                type="checkbox"
                data-testid="settings-hide-read-receipts"
                checked={hideReadReceipts}
                onChange={(event) => setHideReadReceipts(event.target.checked)}
              />
              Prefer hide read receipts (this device only)
            </label>
            <label data-testid="settings-compact-ui-label" className="settings-check">
              <input
                type="checkbox"
                data-testid="settings-compact-ui"
                checked={compactUi}
                onChange={(event) => setCompactUi(event.target.checked)}
              />
              Compact UI preference
            </label>
            <div className="auth-actions">
              <Button type="submit" data-testid="settings-save">
                Save privacy &amp; UI
              </Button>
              
              
              
              
              
              
            </div>
          </form>
        </div>
      ) : null}

      {activeSection === "private-home" ? (
        <div className="settings-section" data-testid="settings-section-private-home">
          
          
          <h3 data-testid="settings-private-home-title">Private home</h3>
          <p className="continuity-door-sub" data-testid="settings-private-home-sub">
            Private home endpoint for Continuity and trusted delivery on this device.
          </p>
          <PrivateHomeSessionDoor profileId={props.profileId} embedded />
          {props.productSignalsPorts ? (
            <PushNotificationsPanel ports={props.productSignalsPorts} />
          ) : null}
        </div>
      ) : null}

      {activeSection === "matrix" ? (
        <div className="settings-section" data-testid="settings-section-matrix">
          <MatrixSessionDoor ports={matrixPorts} />
        </div>
      ) : null}

      {activeSection === "tor" ? (
        <div className="settings-section" data-testid="settings-section-tor">
          <TorPreferencePanel ports={torPorts} profileId={props.profileId} />
        </div>
      ) : null}

      {activeSection === "network" ? (
        <div className="settings-section" data-testid="settings-section-network">
          <SettingsSectionProductHeader
            testId="settings-network-product-header"
            title="Network"
            honesty="Choose how this device reaches the network."
          />
          <NetworkSectionSummary
            mode={relayConfigMode}
            localRelayCount={residue.relayList.length}
            kernelRelayCount={props.configuredRelayUrlsPorts ? kernelRelays.length : null}
          />
          <ResidualEnvHonestyPanel />
          <SoftL3ExclusivePanel />
            <div
            className="continuity-actions"
            data-testid="relay-config-mode"
            data-mode={relayConfigMode}
            >
            <button
                type="button"
              data-testid="relay-config-mode-basic"
              aria-pressed={relayConfigMode === "basic"}
              onClick={() => onSetRelayConfigMode("basic")}
            >
              Basic
            </button>
            <button
                type="button"
              data-testid="relay-config-mode-advanced"
              aria-pressed={relayConfigMode === "advanced"}
              onClick={() => onSetRelayConfigMode("advanced")}
            >
              Advanced
            </button>
          </div>
          <p className="continuity-door-sub" data-testid="relay-config-mode-help">
            {isRelayAdvanced
              ? "Advanced relays — add/edit URLs and kernel readouts · ≠ live mesh · ≠ Tor Verified"
              : "Basic relays — apply a default public pack or review stored URLs · ≠ live mesh · ≠ Tor Verified"}
          </p>
          <div className="continuity-actions">
            <button
                  type="button"
              data-testid="relay-pack-default-public"
              onClick={onApplyDefaultPublicRelays}
            >
              Use default public relays
            </button>
              </div>
          {isRelayAdvanced && props.configuredRelayUrlsPorts ? (
            <div
              className="settings-kernel-relays"
              data-testid="settings-kernel-relays"
            >
              
              
              <h3 data-testid="settings-kernel-relays-title">Kernel configured relays (read-only)</h3>
              <p className="continuity-door-sub" data-testid="settings-groups-checkpoints-sub">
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
                <div className="auth-actions">
                  <p className="muted" role="alert" data-testid="settings-kernel-relay-error">
                    {kernelRelayError}
                  </p>
                  
                  
                </div>
              ) : null}
              {kernelRelays.length > 0 ? (
                <ul data-testid="settings-kernel-relay-list">
                
                
                  {kernelRelays.map((url) => (
                    <li key={url} data-testid="settings-kernel-relay-row">
                      {url}
                      {" "}
                      
                      
                      
                      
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
              className="settings-kernel-checkpoints"
              data-testid="settings-kernel-checkpoints"
            >
              
              
              <h3 data-testid="settings-kernel-checkpoints-title">Kernel relay checkpoints (read-only)</h3>
              <p className="continuity-door-sub" data-testid="settings-resume-points-sub">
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
                <div className="auth-actions">
                  <p
                    className="muted"
                    role="alert"
                    data-testid="settings-kernel-checkpoint-error"
                  >
                    {kernelCheckpointError}
                  </p>
                  
                  
                </div>
              ) : null}
              {kernelCheckpoints.length > 0 ? (
                <ul data-testid="settings-kernel-checkpoint-list">
                
                
                  {kernelCheckpoints.map((row) => (
                    <li key={row.relayUrl} data-testid="settings-kernel-checkpoint-row">
                      
                      
                      {row.relayUrl} · last_event_at {row.lastEventAt}
                      {" "}
                      
                      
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
          <form className="auth-form" onSubmit={onAddRelay}>
            <h3 data-testid="settings-network-title">Network (local relay list)</h3>
            <p className="continuity-door-sub" data-testid="settings-relays-sub">
              Stored for Continuity export — not a live relay pool claim · ≠ Tor Verified.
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
              {" · Continuity export residue · live mesh invent not claimed · Tor Verified invent not claimed"}
            </p>
            <ul data-testid="settings-relay-list">
            
            
              {residue.relayList.length === 0 ? (
                <>
                  <li className="muted" data-testid="settings-relays-empty">No local relays</li>
                </>
              ) : (
                residue.relayList.map((row) => (
                  <li key={row.url} data-testid={`settings-relay-row-${row.url}`}>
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
                        {row.enabled ? "Disable" : "Enable"}
                      </Button>
                      
                      
                      
                      
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        data-testid={`settings-relay-remove-${row.url}`}
                        onClick={() => onRemoveRelay(row.url)}
                      >
                        Remove
                      </Button>
                      
                      
                      
                      
                    </div>
                    </>
                    ) : null}
                  </li>
                ))
              )}
            </ul>
          </form>
        </div>
      ) : null}

      {activeSection === "calls" ? (
        <div className="settings-section" data-testid="settings-section-calls">
          
          
          <MediaPartialHonestyPanel />
          <ConferenceRoomPanel />
          <SfuHonestyPanel />
          <DemoFaceHonestyPanel demoFace={props.demoFace} />
          <aside
            className="settings-ring-timeout-honesty"
            data-testid="settings-ring-timeout-honesty"
          >
            <h3 data-testid="settings-ring-timeout-title">Outgoing ring timeout</h3>
            <p className="muted" data-testid="settings-ring-timeout-honesty">{remasterRingTimeoutHonesty()}</p>
          </aside>
          <div className="auth-actions">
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
                setStatus(
                  "Preferred dial reset to voice · Soft L3 invent not claimed · video usable invent not claimed · conference invent not claimed",
                );
              }}
            >
              Reset dial
            </Button>
                        
                        


            <p className="muted" data-testid="settings-call-pref-honesty">
              Local preference · video usable not claimed · conference invent not claimed
            </p>
          </div>
          <div
            className="settings-call-records"
            data-testid="settings-call-records"
          >
            
            
            <h3 data-testid="settings-call-history-title">Call history (read-only)</h3>
            <p className="continuity-door-sub" data-testid="settings-call-history-sub">
              1:1 kernel records via persistence · ≠ conference invent · Soft L3 Fixed not claimed.
            </p>
            {props.callRecordsPorts ? (
              <>
                <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="settings-call-records-refresh"
                    onClick={refreshCallRecords}
                  >
                    Refresh call records
                  </Button>
                                    
                                    



                </div>
                <div className="auth-actions">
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
                      Reset facets
                    </Button>
                  ) : null}
                                    
                                    


                  
                  
                  
                  
                </div>
                <div className="auth-actions">
                  <Label htmlFor="settings-call-records-filter" data-testid="settings-call-records-filter-label">Filter call records</Label>
                  
                  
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
                  <span className="sr-only" data-testid="settings-call-records-filter-placeholder">peer · status · call id</span>
                  {callRecordsFilter.trim() ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="settings-call-records-filter-clear"
                      onClick={() => setCallRecordsFilter("")}
                    >
                      Clear records filter
                    </Button>
                  ) : null}
                  
                  
                  
                  
                </div>
                <p data-testid="settings-call-records-count">
                  Records: {filteredCallRecords.length}
                  {(callRecordsFilter.trim()
                    || callRecordsStatus !== "all"
                    || callRecordsDuration !== "all"
                    || callRecordsInitiatedBy !== "all")
                    ? ` of ${callRecords.length}`
                    : ""}
                </p>
                {callRecordsError ? (
                  <div className="auth-actions">
                    <p
                      className="muted"
                      role="alert"
                      data-testid="settings-call-records-error"
                    >
                      {callRecordsError}
                    </p>
                    
                    
                  </div>
                ) : null}
                {callRecords.length > 0 ? (
                  filteredCallRecords.length > 0 ? (
                    <ul data-testid="settings-call-records-list">
                    
                    
                      {filteredCallRecords.map((row) => (
                        <li key={row.callId} data-testid="settings-call-records-row">
                          {shortPeer(row.peerPubkey)} · {row.status || "unknown"}
                          {` · ${formatCallDurationMs(row.durationMs)}`}
                          {" "}
                          
                          
                          {" "}
                          
                          {" "}
                          

                          {" "}
                          
                          {" "}
                          

                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="auth-actions">
                      <p className="muted" data-testid="settings-call-records-filter-empty">
                        No call records match this filter.
                      </p>
                      
                      
                    </div>
                  )
                ) : (
                  <div className="auth-actions">
                    <p className="muted" data-testid="settings-call-records-empty">
                      No call records in kernel store yet.
                    </p>
                    
                    
                  </div>
                )}
              </>
            ) : (
              <div className="auth-actions">
                <p className="muted" data-testid="settings-call-records-empty">
                  Call records ports not wired.
                </p>
                
              </div>
            )}
          </div>
        </div>
      ) : null}

      {activeSection === "search" ? (
        <div className="settings-section" data-testid="settings-section-search">
          
          
          <div
            className="settings-message-search"
            data-testid="settings-message-search"
          >
            <h3 data-testid="settings-message-search-title">Message search</h3>
            <p className="continuity-door-sub" data-testid="settings-message-search-sub">
              Kernel FTS / lab corpus · Soft L3 Fixed not claimed · Continuity Pass not claimed.
            </p>
            {props.messageSearchPorts ? (
              <form onSubmit={runMessageSearch}>
                <Label htmlFor="settings-message-search-input" data-testid="settings-message-search-input-label">Query</Label>
                
                
                <Input
                  id="settings-message-search-input"
                  data-testid="settings-message-search-input"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search local messages"
                />
                <span className="sr-only" data-testid="settings-message-search-input-placeholder">Search local messages</span>
                <Button
                  type="submit"
                  size="sm"
                  disabled={searchBusy}
                  data-testid="settings-message-search-submit"
                >
                  {searchBusy ? "Searching…" : "Search"}
                </Button>
                
                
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
                  Clear
                </Button>
                
                
                
                
                <p data-testid="settings-message-search-count">
                  Hits: {searchHits.length}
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
          </div>
        </div>
      ) : null}

      {activeSection === "data" ? (
        <div className="settings-section" data-testid="settings-section-data">
          <SettingsSectionProductHeader
            testId="settings-data-product-header"
            title="Data"
            honesty="Wipe local data and manage quarantined files on this device."
          />
          <div
            className="settings-open-files"
            data-testid="settings-open-files"
          >
            <p className="continuity-door-sub" data-testid="settings-open-files-sub">
              Quarantine / sandboxed attachments live on the Files door · ≠ production DHT · ≠ peer CAS invent.
            </p>
            <div className="auth-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="settings-open-files-cta"
                onClick={() => {
                  dispatchRemasterOpenFilesDoor();
                  setStatus("Opened Files door · quarantine path · productionDhtPass false");
                }}
              >
                Open Files quarantine
              </Button>
            </div>
          </div>
          <div
            className="settings-profile-wipe"
            data-testid="settings-profile-wipe"
          >
          
          
            <h3 data-testid="settings-local-wipe-title">Local data wipe</h3>
            <p className="continuity-door-sub" data-testid="settings-profile-wipe-sub">
              Kernel SQLite wipe · keeps profile row · Soft L3 Fixed not claimed · Continuity Pass not claimed.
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
            {props.profileWipePorts ? (
              <>
                <label data-testid="settings-profile-wipe-confirm-label" className="settings-wipe-confirm">
                  <input
                    type="checkbox"
                    checked={wipeConfirm}
                    data-testid="settings-profile-wipe-confirm"
                    onChange={(event) => setWipeConfirm(event.target.checked)}
                  />
                  {" "}I understand this deletes local messages, groups, calls, and checkpoints on this device.
                </label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={!wipeConfirm || wipeBusy}
                  data-testid="settings-profile-wipe-submit"
                  onClick={runProfileWipe}
                >
                  {wipeBusy ? "Wiping…" : "Wipe local data"}
                </Button>
                
                
                {wipeReport ? (
                  <div className="auth-actions">
                    <p data-testid="settings-profile-wipe-report">
                      Deleted {wipeReport.rowsDeleted} rows · profile row{" "}
                      {wipeReport.profileRowDeleted ? "removed" : "kept"}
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
              </>
            ) : (
              <div className="auth-actions">
                <p className="muted" data-testid="settings-profile-wipe-error">
                  Profile wipe ports not wired.
                </p>
                
              </div>
            )}
          </div>
        </div>
      ) : null}

      <footer
        className="settings-honesty"
        data-testid="settings-honesty"
        data-lab-soak-panel="true"
        data-obscur-visual="hfr3"
      >
        Soft L3 Fixed not claimed · Continuity Pass not claimed · Tor Verified not claimed ·
        Matrix remaster face ≠ Olm · live mesh not claimed · conference not claimed · ≠ PWA Settings dump
      </footer>
      {status ? (
        <div className="auth-actions">
          <p className="pt-status" data-testid="settings-status">{status}</p>
          
          
        </div>
      ) : null}
      </SettingsDoorLayout>
    </section>
  );
}
