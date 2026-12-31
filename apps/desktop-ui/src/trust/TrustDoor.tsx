import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@dweb/ui-kit/dropdown-menu";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import {
  shortPeerLabel,
  type TrustEdgeRow,
  type TrustPorts,
} from "./ports";
import { SoftL3ContactReadinessPanel } from "./SoftL3ContactReadinessPanel";
import { SoftL3FixedReadinessPanel } from "./SoftL3FixedReadinessPanel";
import { S2_VISUAL_STAMP } from "./s2-contacts-budgets";
import {
  nextTrustEdgesSort,
  sortTrustEdges,
  trustEdgesSortLabel,
  type TrustEdgesSort,
} from "./sort-trust-edges";
import type { TrustScopeId } from "../human-first-remaster-hfr17";
import {
  HUMAN_FIRST_HFR17_SCOPES,
  HUMAN_FIRST_HFR17_STAMP,
} from "../human-first-remaster-hfr17";
import { HUMAN_FIRST_HFR33_STAMP } from "../human-first-remaster-hfr33";
import { HUMAN_FIRST_HFR34_STAMP } from "../human-first-remaster-hfr34";
import { TrustDirectoryChromeSurface } from "../donor/TrustDirectoryChromeSurface";
import { ConnectionProfilePanel } from "./ConnectionProfilePanel";
import { InvitationComposerDialog } from "./InvitationComposerDialog";
import { classifyAddPeerInput } from "./classify-add-peer-input";
import { ShareContactDialog } from "./ShareContactDialog";
import { SHARE_CONTACT_WAVE_B_STAMP } from "./share-contact-wave-b";
import {
  INVITATIONS_INBOX_WAVE_C_STAMP,
  invitationsInboxHonesty,
  invitationsInboxLede,
} from "./invitations-inbox-wave-c";
import { TrustAddPeerDialog } from "./TrustAddPeerDialog";
import { TrustContactRow } from "./TrustContactRow";
import { TrustEmptyState } from "./TrustEmptyState";
import { TrustInvitationRow } from "./TrustInvitationRow";
import { TrustProductHeader } from "./TrustProductHeader";
import { TrustScopeNav } from "./TrustScopeNav";
import { TrustSummaryStrip } from "./TrustSummaryStrip";
import { ACCOUNT_SPINE_CRM_AS2_STAMP } from "../account-spine-crm-as2";
import { NATIVE_FACES_WAVE2_STAMP } from "../native-faces-wave2";
import type { NetworkProductStageId } from "../network-product-stages";
import { NETWORK_PRODUCT_STAGES_STAMP } from "../network-product-stages";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { STRANGER_FIRST_IMPRESSION_WAVE7_STAMP } from "../stranger-first-impression-wave7-network";

/**
 * PT1 / … / S2 / HFR17 / Trust visual-donor Wave 1–2 —
 * Trust product door (CRM ports + NetworkConnectionCard list migrate).
 * DM ≠ contact · ≠ Soft L3 invent · ≠ features-path import · ≠ shell dump.
 */

export type TrustDoorProps = Readonly<{
  ports: TrustPorts;
  selfPubkey?: string;
  /** Share Me card display name (Settings displayName / username). */
  selfDisplayName?: string;
  /** Share Me card avatar URL when set in Settings. */
  selfAvatarUrl?: string;
  onEdgesChanged?: () => void;
  /**
   * WS1 — bump when carrier CRM ingest mutates edges (peer invite/leave).
   * TrustDoor caches listEdges · without this, Invitations stays stale until manual Refresh.
   */
  edgesRefreshRequestId?: number;
  /** NVD1 — embed under Network directory (hide duplicate chrome). */
  embedded?: boolean;
  /** Controlled scope when Network owns DIRECTORY. */
  scope?: TrustScopeId;
  onScopeChange?: (scope: TrustScopeId) => void;
  /** Controlled search when Network owns search field. */
  searchQuery?: string;
  onSearchQueryChange?: (value: string) => void;
  /** List/grid Connections layout when Network owns the switcher. */
  viewMode?: "list" | "grid";
  /** Increment to open Add contact dialog from Network Add. */
  addPeerRequestId?: number;
  /** Optional paste seed when opening Add contact (Discovery vanity handoff). */
  addPasteSeed?: string;
  /** Increment to open Share Me dialog from Network chrome. */
  shareMeRequestId?: number;
  /** nps1 — Network owns product stage pages when embedded. */
  productStage?: NetworkProductStageId;
  onProductStageChange?: (stage: NetworkProductStageId) => void;
  profilePeerExternal?: string | null;
  onProfilePeerChange?: (peer: string | null) => void;
  /** Open Chats thread for a trusted peer from Connection Profile Message. */
  onMessageTrusted?: (peerPubkey: string) => void;
  /** Global Search lookup · preferred over Add-contact dialog. */
  onOpenGlobalSearch?: (paste?: string) => void;
  /** U-demo — remaster stranger demo face (Soft L3 invent laundry demoted). */
  demoFace?: boolean;
}>;

const copyText = async (value: string): Promise<boolean> => {
  const text = value.trim();
  if (!text) {
    return false;
  }
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through
  }
  return false;
};

export function TrustDoor(props: TrustDoorProps) {
  const embedded = props.embedded === true;
  const viewMode = props.viewMode ?? "list";
  /** SFI7 — stranger default demotes Soft L3 invent laundry in status copy. */
  const strangerFace = props.demoFace !== false;
  const [edges, setEdges] = useState<ReadonlyArray<TrustEdgeRow>>([]);
  /** Wave A — unified Add paste (sealed · hex · deferred). */
  const [addPaste, setAddPaste] = useState("");
  const [peerPubkey, setPeerPubkey] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [lastInvitePlaintext, setLastInvitePlaintext] = useState<string | null>(null);
  const [labelDrafts, setLabelDrafts] = useState<Record<string, string>>({});
  const [edgesFilterUncontrolled, setEdgesFilterUncontrolled] = useState("");
  const edgesFilter = props.searchQuery ?? edgesFilterUncontrolled;
  const setEdgesFilter = props.onSearchQueryChange ?? setEdgesFilterUncontrolled;
  const [edgesSort, setEdgesSort] = useState<TrustEdgesSort>("name-asc");
  const [scopeUncontrolled, setScopeUncontrolled] = useState<TrustScopeId>("people");
  const scope = props.scope ?? scopeUncontrolled;
  const setScope = (next: TrustScopeId) => {
    if (props.scope === undefined) {
      setScopeUncontrolled(next);
    }
    props.onScopeChange?.(next);
  };
  const [addPeerOpenUncontrolled, setAddPeerOpenUncontrolled] = useState(false);
  const [shareMeOpenUncontrolled, setShareMeOpenUncontrolled] = useState(false);
  const [inviteComposerOpen, setInviteComposerOpen] = useState(false);
  const [editingLabelPeer, setEditingLabelPeer] = useState<string | null>(null);
  const [profilePeerUncontrolled, setProfilePeerUncontrolled] = useState<string | null>(null);
  /** WS1 — outbound Pending vs Invitations received · defaults sent (no invent Accept). */
  const [profilePendingLane, setProfilePendingLane] = useState<"sent" | "received">("sent");

  const stagePages = embedded && props.onProductStageChange !== undefined;
  const productStage = props.productStage ?? "directory";
  /** Add paste/QR is dialog-only — add-contact stage page retired for Connection Profile. */
  const addPeerOpen = addPeerOpenUncontrolled;
  const shareMeOpen = stagePages
    ? productStage === "share-me"
    : shareMeOpenUncontrolled;
  const profilePeer = stagePages
    ? (props.profilePeerExternal ?? null)
    : profilePeerUncontrolled;
  const shareLayout = stagePages ? "stage" : "dialog";
  const profileLayout = stagePages ? "stage" : "overlay";

  const setAddPeerOpen = (open: boolean): void => {
    setAddPeerOpenUncontrolled(open);
    if (!open && stagePages && productStage === "add-contact") {
      props.onProductStageChange?.("directory");
    }
  };

  const setShareMeOpen = (open: boolean): void => {
    if (stagePages) {
      props.onProductStageChange?.(open ? "share-me" : "directory");
      return;
    }
    setShareMeOpenUncontrolled(open);
  };

  const setProfilePeer = (
    peer: string | null,
    pendingLane: "sent" | "received" = "sent",
  ): void => {
    setProfilePendingLane(peer ? pendingLane : "sent");
    if (stagePages) {
      props.onProfilePeerChange?.(peer);
      props.onProductStageChange?.(peer ? "connection-profile" : "directory");
      return;
    }
    setProfilePeerUncontrolled(peer);
  };

  useEffect(() => {
    if (!props.addPeerRequestId) {
      return;
    }
    const seed = (props.addPasteSeed ?? "").trim();
    const classified = classifyAddPeerInput(seed);
    if (classified.kind === "hex" && classified.peerPubkey) {
      setAddPaste("");
      setAddPeerOpenUncontrolled(false);
      setProfilePeer(classified.peerPubkey);
      return;
    }
    setAddPaste(seed);
    setAddPeerOpen(true);
  }, [props.addPeerRequestId, props.addPasteSeed]);

  useEffect(() => {
    if (!props.shareMeRequestId) {
      return;
    }
    setShareMeOpen(true);
  }, [props.shareMeRequestId]);

  const refresh = useCallback(async () => {
    const rows = await props.ports.listEdges();
    const visible = rows.filter((row) => (
      row.state === "pending"
      || row.state === "trusted"
      || row.state === "muted"
      || row.state === "blocked"
    ));
    setEdges(visible);
    setLabelDrafts((current) => {
      const next: Record<string, string> = {};
      for (const row of visible) {
        next[row.peerPubkey] = current[row.peerPubkey]
          ?? (row.displayLabel ?? "");
      }
      return next;
    });
  }, [props.ports]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!props.edgesRefreshRequestId) {
      return;
    }
    void refresh();
  }, [props.edgesRefreshRequestId, refresh]);

  const afterMutate = async (message: string) => {
    setStatus(message);
    await refresh();
    props.onEdgesChanged?.();
  };

  const sections = useMemo(() => {
    const q = edgesFilter.trim().toLowerCase();
    const matches = (row: TrustEdgeRow): boolean => {
      if (!q) {
        return true;
      }
      const label = (row.displayLabel ?? "").toLowerCase();
      const draft = (labelDrafts[row.peerPubkey] ?? "").toLowerCase();
      return (
        row.peerPubkey.toLowerCase().includes(q)
        || label.includes(q)
        || draft.includes(q)
      );
    };
    const pending = sortTrustEdges(
      edges.filter((row) => row.state === "pending" && matches(row)),
      edgesSort,
    );
    const trusted = sortTrustEdges(
      edges.filter((row) => row.state === "trusted" && matches(row)),
      edgesSort,
    );
    const muted = sortTrustEdges(
      edges.filter((row) => row.state === "muted" && matches(row)),
      edgesSort,
    );
    const blocked = sortTrustEdges(
      edges.filter((row) => row.state === "blocked" && matches(row)),
      edgesSort,
    );
    return { pending, trusted, muted, blocked };
  }, [edges, edgesFilter, edgesSort, labelDrafts]);

  const selfPubkey = (props.selfPubkey ?? "").trim();

  const resolveHexFromPaste = (): string | null => {
    const classified = classifyAddPeerInput(addPaste);
    if (classified.kind === "hex" && classified.peerPubkey) {
      return classified.peerPubkey;
    }
    const fallback = peerPubkey.trim().toLowerCase();
    return fallback.length >= 8 ? fallback : null;
  };

  const applyShareDisplayMeta = async (peer: string): Promise<void> => {
    if (!props.ports.setPeerLabel) {
      return;
    }
    const classified = classifyAddPeerInput(addPaste);
    const label = (classified.peerLabel ?? "").trim();
    const avatarUrl = (classified.peerAvatarUrl ?? "").trim();
    if (!label && !avatarUrl) {
      return;
    }
    try {
      await props.ports.setPeerLabel({
        peerPubkey: peer,
        ...(label ? { label } : {}),
        ...(avatarUrl ? { avatarUrl } : {}),
      });
      if (label) {
        setLabelDrafts((prev) => ({ ...prev, [peer]: label }));
      }
    } catch {
      // best-effort · edge already trusted
    }
  };

  const onAddTrusted = async (event: FormEvent) => {
    event.preventDefault();
    const peer = resolveHexFromPaste();
    if (!peer) {
      setStatus("Peer pubkey required (hex)");
      return;
    }
    setBusy(true);
    try {
      await props.ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
      await applyShareDisplayMeta(peer);
      setAddPaste("");
      setPeerPubkey("");
      setAddPeerOpen(false);
      await afterMutate("Trusted peer added on this device");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Add failed");
    } finally {
      setBusy(false);
    }
  };

  const onSendInvite = () => {
    const peer = resolveHexFromPaste();
    if (!peer) {
      setStatus("Peer pubkey required (hex)");
      return;
    }
    setPeerPubkey(peer);
    setAddPeerOpen(false);
    setInviteComposerOpen(true);
    void applyShareDisplayMeta(peer);
  };

  const onIngestInvite = async (event: FormEvent) => {
    event.preventDefault();
    if (!props.ports.ingestTrustInvitePlaintext) {
      setStatus("Invite ingest unavailable");
      return;
    }
    const paste = addPaste.trim();
    setBusy(true);
    try {
      const result = await props.ports.ingestTrustInvitePlaintext(paste);
      if (!result) {
        if (paste.startsWith("obscur.trust.lifecycle.v1:")) {
          setAddPaste("");
          await afterMutate(
            strangerFace
              ? "Peer demote · lifecycle cancel applied"
              : "Peer demote · lifecycle cancel applied · Soft L3 paused",
          );
          return;
        }
        setStatus("Not a trust invite (chat text refused · DM ≠ contact)");
        return;
      }
      setAddPaste("");
      setAddPeerOpen(false);
      await afterMutate(`Ingested invite · ${result.edge.state}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Ingest failed");
    } finally {
      setBusy(false);
    }
  };

  const onSaveLabel = (peer: string) => {
    if (!props.ports.setPeerLabel) {
      setStatus("Local labels unavailable");
      return;
    }
    const label = (labelDrafts[peer] ?? "").trim();
    setBusy(true);
    void (async () => {
      try {
        await props.ports.setPeerLabel!({ peerPubkey: peer, label: label });
        setEditingLabelPeer(null);
        await afterMutate(
          label
            ? (strangerFace
              ? `Label “${label}” saved on this device`
              : `Label “${label}” saved locally · Soft L3 invent not claimed · ≠ Continuity invent`)
            : (strangerFace
              ? "Label cleared on this device"
              : "Label cleared · Soft L3 invent not claimed · ≠ Continuity invent"),
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Label save failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const renderRow = (row: TrustEdgeRow) => {
    const editing = editingLabelPeer === row.peerPubkey;

    if (row.state === "pending") {
      return (
        <TrustInvitationRow
          key={row.peerPubkey}
          row={row}
          busy={busy}
          onOpenProfile={() => setProfilePeer(row.peerPubkey, "received")}
          onCopyFingerprint={() => {
            void (async () => {
              const ok = await copyText(row.peerPubkey);
              setStatus(
                ok
                  ? `Copied fingerprint ${shortPeerLabel(row.peerPubkey)}`
                  : "Copy unavailable",
              );
            })();
          }}
          onAccept={() => {
            void (async () => {
              setBusy(true);
              try {
                const result = await props.ports.acceptTrustInvite(row.peerPubkey);
                setLastInvitePlaintext(result.plaintext ?? null);
                await afterMutate(`Accepted ${shortPeerLabel(row.peerPubkey)} · trusted`);
              } catch (error) {
                setStatus(error instanceof Error ? error.message : "Accept failed");
              } finally {
                setBusy(false);
              }
            })();
          }}
          onBlock={() => {
            void (async () => {
              setBusy(true);
              try {
                await props.ports.setBlocked(row.peerPubkey);
                await afterMutate(
                  strangerFace
                    ? `Blocked ${shortPeerLabel(row.peerPubkey)}`
                    : `Blocked ${shortPeerLabel(row.peerPubkey)} · Soft L3 invent not claimed`,
                );
              } catch (error) {
                setStatus(error instanceof Error ? error.message : "Block failed");
              } finally {
                setBusy(false);
              }
            })();
          }}
          onIgnore={() => {
            void (async () => {
              setBusy(true);
              try {
                await props.ports.removePeer(row.peerPubkey);
                await afterMutate(
                  `Ignored ${shortPeerLabel(row.peerPubkey)} · pending cleared · not trusted`,
                );
              } catch (error) {
                setStatus(error instanceof Error ? error.message : "Ignore failed");
              } finally {
                setBusy(false);
              }
            })();
          }}
        />
      );
    }

    return (
      <TrustContactRow
        key={row.peerPubkey}
        row={row}
        viewMode={viewMode}
        onOpenProfile={() => setProfilePeer(row.peerPubkey)}
        onCopyPubkey={() => {
          void (async () => {
            const ok = await copyText(row.peerPubkey);
            setStatus(ok ? `Copied ${shortPeerLabel(row.peerPubkey)}` : "Copy unavailable");
          })();
        }}
        primaryAction={null}
        labelForm={editing && props.ports.setPeerLabel ? (
          <form
            className="trust-label-form"
            data-testid="trust-label-form"
            data-peer-pubkey={row.peerPubkey}
            onSubmit={(event: FormEvent) => {
              event.preventDefault();
              onSaveLabel(row.peerPubkey);
            }}
          >
            <div className="auth-field">
              <Label
                htmlFor={`trust-label-input-${row.peerPubkey}`}
                data-testid="trust-label-input-label"
              >
                Display name
              </Label>
              <Input
                id={`trust-label-input-${row.peerPubkey}`}
                data-testid="trust-label-input"
                data-peer-pubkey={row.peerPubkey}
                value={labelDrafts[row.peerPubkey] ?? ""}
                onChange={(event) => {
                  const value = event.target.value;
                  setLabelDrafts((current) => ({
                    ...current,
                    [row.peerPubkey]: value,
                  }));
                }}
                placeholder="Display name on this device"
                disabled={busy}
                autoFocus
              />
              <span className="sr-only" data-testid="trust-label-input-placeholder">
                Display name on this device
              </span>
            </div>
            <div className="auth-actions trust-label-actions">
              <Button
                type="submit"
                size="sm"
                data-testid="trust-label-submit"
                data-peer-pubkey={row.peerPubkey}
                disabled={busy}
              >
                Save label
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="trust-label-cancel"
                disabled={busy}
                onClick={() => setEditingLabelPeer(null)}
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : null}
        actions={(
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="trust-contact-more"
                disabled={busy}
                data-testid={`trust-row-menu-${row.peerPubkey}`}
                aria-label={`Actions for ${shortPeerLabel(row.peerPubkey)}`}
              >
                ⋯
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="trust-contact-menu">
              <DropdownMenuItem
                data-testid={`trust-view-profile-${row.peerPubkey}`}
                data-native-faces={NATIVE_FACES_WAVE2_STAMP}
                onSelect={() => setProfilePeer(row.peerPubkey)}
              >
                View Connection Profile
              </DropdownMenuItem>
              {props.ports.setPeerLabel ? (
                <DropdownMenuItem
                  data-testid={`trust-rename-${row.peerPubkey}`}
                  onSelect={() => setEditingLabelPeer(row.peerPubkey)}
                >
                  Rename
                </DropdownMenuItem>
              ) : null}
              {row.state === "trusted" ? (
                <DropdownMenuItem
                  data-testid={`trust-mute-${row.peerPubkey}`}
                  onSelect={() => {
                    void (async () => {
                      await props.ports.mutePeer(row.peerPubkey);
                      await afterMutate(`Muted ${shortPeerLabel(row.peerPubkey)}`);
                    })();
                  }}
                >
                  Mute
                </DropdownMenuItem>
              ) : null}
              {row.state === "muted" ? (
                <DropdownMenuItem
                  data-testid={`trust-unmute-${row.peerPubkey}`}
                  onSelect={() => {
                    void (async () => {
                      await props.ports.unmutePeer(row.peerPubkey);
                      await afterMutate(`Unmuted ${shortPeerLabel(row.peerPubkey)} · trusted`);
                    })();
                  }}
                >
                  Unmute
                </DropdownMenuItem>
              ) : null}
              {row.state !== "blocked" ? (
                <DropdownMenuItem
                  data-testid={`trust-block-${row.peerPubkey}`}
                  onSelect={() => {
                    void (async () => {
                      await props.ports.setBlocked(row.peerPubkey);
                      await afterMutate(`Blocked ${shortPeerLabel(row.peerPubkey)}`);
                    })();
                  }}
                >
                  Block
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  data-testid={`trust-unblock-${row.peerPubkey}`}
                  onSelect={() => {
                    void (async () => {
                      await props.ports.unblockPeer(row.peerPubkey);
                      await afterMutate(
                        `Unblocked ${shortPeerLabel(row.peerPubkey)} · not trusted (no auto-resurrect)`,
                      );
                    })();
                  }}
                >
                  Unblock
                </DropdownMenuItem>
              )}
              {row.state === "trusted" ? (
                <DropdownMenuItem
                  data-testid={`trust-leave-${row.peerPubkey}`}
                  onSelect={() => {
                    void (async () => {
                      await props.ports.leavePeer(row.peerPubkey);
                      await afterMutate(`Left ${shortPeerLabel(row.peerPubkey)} · reconnect via invite`);
                    })();
                  }}
                >
                  Leave
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                data-testid={`trust-remove-${row.peerPubkey}`}
                className="text-red-600 focus:text-red-600"
                onSelect={() => {
                  void (async () => {
                    await props.ports.removePeer(row.peerPubkey);
                    await afterMutate(`Removed ${shortPeerLabel(row.peerPubkey)}`);
                  })();
                }}
              >
                Remove
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />
    );
  };

  const renderSection = (
    id: string,
    title: string,
    rows: ReadonlyArray<TrustEdgeRow>,
  ) => {
    if (rows.length === 0) {
      return null;
    }
    return (
      <div className="trust-section" data-testid={`trust-section-${id}`}>
        <h3 className="trust-section-heading px-3 pt-2 text-[11px] font-semibold tracking-wide text-zinc-500">
          <span data-testid="trust-section-title">{title}</span>
          <span className="muted" data-testid="trust-section-count"> · {rows.length}</span>
        </h3>
        <ul
          data-testid={`trust-edge-list-${id}`}
          data-view={viewMode}
          className={`trust-edge-list trust-roster divide-y-0${viewMode === "grid" ? " trust-roster--grid" : ""}`}
        >
          {rows.map(renderRow)}
        </ul>
      </div>
    );
  };

  const scopeCounts = {
    // Outbound pending belongs on All People (sent invite) · inbound consent stays Invitations.
    people: sections.pending.length + sections.trusted.length + sections.muted.length,
    invitations: sections.pending.length,
    blocked: sections.blocked.length,
  } as const;
  const showingCount = sections.pending.length
    + sections.trusted.length
    + sections.muted.length
    + sections.blocked.length;
  const filterActive = Boolean(edgesFilter.trim());
  const scopedRows = scope === "blocked"
    ? sections.blocked
    : scope === "invitations"
      ? sections.pending
      : [...sections.pending, ...sections.trusted, ...sections.muted];
  const showTrustEmpty = scopedRows.length === 0;

  const openAddPeer = (): void => {
    if (props.onOpenGlobalSearch) {
      props.onOpenGlobalSearch();
      return;
    }
    setAddPeerOpen(true);
  };

  const openShareMe = (): void => {
    setShareMeOpen(true);
  };

  const onBlockPeer = async (event: FormEvent) => {
    event.preventDefault();
    const peer = peerPubkey.trim();
    if (peer.length < 8) {
      setStatus("Peer pubkey required (hex)");
      return;
    }
    setBusy(true);
    try {
      await props.ports.setBlocked(peer);
      setPeerPubkey("");
      await afterMutate(
        strangerFace
          ? `Blocked ${shortPeerLabel(peer)}`
          : `Blocked ${shortPeerLabel(peer)} · Soft L3 invent not claimed`,
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Block failed");
    } finally {
      setBusy(false);
    }
  };

  const summaryLine = filterActive
    ? `${edges.length} contact${edges.length === 1 ? "" : "s"} on this device · showing ${showingCount}`
    : `${edges.length} contact${edges.length === 1 ? "" : "s"} on this device`;

  const trustListBody = (
    <>
      <span className="sr-only" data-testid="trust-edges-filter-label">Search contacts</span>
      <span className="sr-only" data-testid="trust-edges-filter-placeholder">Label or pubkey…</span>
      <p className="sr-only" data-testid="trust-edges-count">Showing: {showingCount}</p>
      <p
        className="sr-only"
        data-testid="trust-edges-count-honesty"
        data-lab-soak-panel="true"
      >
        CRM edges only · invent contacts from messages not claimed
      </p>
      {embedded ? (
        <div className="trust-embedded-toolbar" data-testid="trust-embedded-toolbar">
          {/* Network directory already owns Add / Share me — keep stage tools quiet (L-SEAMLESS-CRM). */}
          <span className="sr-only" data-lab-soak-panel="true" data-testid="trust-embedded-duplicate-actions">
            <Button
              type="button"
              size="sm"
              data-testid="trust-add-peer-open"
              disabled={busy || scope === "blocked"}
              onClick={openAddPeer}
            >
              Add contact
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="trust-share-me-open"
              data-share-contact={SHARE_CONTACT_WAVE_B_STAMP}
              disabled={busy || !selfPubkey}
              onClick={openShareMe}
            >
              Share me
            </Button>
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="trust-edges-refresh"
            disabled={busy}
            onClick={() => {
              void (async () => {
                try {
                  await refresh();
                  setStatus("Contacts refreshed");
                } catch (error) {
                  setStatus(error instanceof Error ? error.message : "Refresh failed");
                }
              })();
            }}
          >
            Refresh
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid="trust-edges-sort"
            data-sort={edgesSort}
            disabled={busy}
            onClick={() => setEdgesSort((value) => nextTrustEdgesSort(value))}
          >
            {trustEdgesSortLabel(edgesSort)}
          </Button>
          <p className="sr-only" data-testid="trust-summary-strip-line">{summaryLine}</p>
        </div>
      ) : null}

      {scope === "blocked" ? (
        <form
          className="trust-block-form auth-field px-2.5 pt-2"
          data-testid="trust-block-form"
          data-obscur-visual="ga8b"
          onSubmit={(event) => {
            void onBlockPeer(event);
          }}
        >
          <Label htmlFor="trust-block-peer-input" data-testid="trust-block-peer-label">
            Block by public key
          </Label>
          <Input
            id="trust-block-peer-input"
            data-testid="trust-block-peer-input"
            value={peerPubkey}
            disabled={busy}
            placeholder="Peer pubkey (hex)"
            spellCheck={false}
            onChange={(event) => setPeerPubkey(event.target.value)}
          />
          <div className="auth-actions">
            <Button
              type="submit"
              size="sm"
              disabled={busy || peerPubkey.trim().length < 8}
              data-testid="trust-block-peer-submit"
            >
              Block
            </Button>
          </div>
          <p className="muted" data-testid="trust-block-form-honesty" data-lab-soak-panel="true">
            Device-local blocklist · local anti-abuse bar · global bot Pass not offered · Soft L3 invent not claimed · ≠ Continuity invent
          </p>
        </form>
      ) : null}

      {scope === "invitations" ? (
        <div
          className="trust-invitations-inbox"
          data-testid="trust-invitations-inbox"
          data-invitations-inbox={INVITATIONS_INBOX_WAVE_C_STAMP}
        >
          <p className="trust-invitations-lede" data-testid="trust-invitations-lede">
            {invitationsInboxLede()}
          </p>
          <p
            className="muted trust-invitations-honesty"
            data-testid="trust-invitations-honesty"
            data-lab-soak-panel="true"
          >
            {invitationsInboxHonesty()}
          </p>
        </div>
      ) : null}

      {showTrustEmpty ? (
        <TrustEmptyState
          scope={scope}
          filterActive={filterActive}
          addPeerAvailable={scope !== "blocked"}
          onFocusAddPeer={openAddPeer}
        />
      ) : (
        <div className={`trust-roster-stack${viewMode === "grid" ? " trust-roster-stack--grid" : ""}`}>
          {scope === "invitations" ? renderSection("pending", "Waiting on you", sections.pending) : null}
          {scope === "people" ? (
            <>
              {sections.pending.length > 0 ? (
                <div className="trust-section" data-testid="trust-section-pending-sent">
                  <h3 className="trust-section-heading px-3 pt-2 text-[11px] font-semibold tracking-wide text-zinc-500">
                    <span data-testid="trust-section-title">Pending</span>
                    <span className="muted" data-testid="trust-section-count"> · {sections.pending.length}</span>
                  </h3>
                  <ul
                    data-testid="trust-edge-list-pending-sent"
                    data-view={viewMode}
                    className={`trust-edge-list trust-roster divide-y-0${viewMode === "grid" ? " trust-roster--grid" : ""}`}
                  >
                    {sections.pending.map((row) => (
                      <TrustContactRow
                        key={`pending-sent-${row.peerPubkey}`}
                        row={row}
                        viewMode={viewMode}
                        onOpenProfile={() => setProfilePeer(row.peerPubkey, "sent")}
                        onCopyPubkey={() => {
                          void (async () => {
                            const ok = await copyText(row.peerPubkey);
                            setStatus(
                              ok
                                ? `Copied ${shortPeerLabel(row.peerPubkey)}`
                                : "Copy unavailable",
                            );
                          })();
                        }}
                        primaryAction={(
                          <Button
                            type="button"
                            size="sm"
                            data-testid={`trust-resend-invite-${row.peerPubkey}`}
                            disabled={busy}
                            onClick={(event) => {
                              event.stopPropagation();
                              setPeerPubkey(row.peerPubkey);
                              setInviteComposerOpen(true);
                            }}
                          >
                            Resend
                          </Button>
                        )}
                        actions={(
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                className="trust-contact-more"
                                disabled={busy}
                                data-testid={`trust-row-menu-${row.peerPubkey}`}
                                aria-label={`Actions for ${shortPeerLabel(row.peerPubkey)}`}
                              >
                                ⋯
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="trust-contact-menu">
                              <DropdownMenuItem
                                data-testid={`trust-view-profile-${row.peerPubkey}`}
                                data-native-faces={NATIVE_FACES_WAVE2_STAMP}
                                onSelect={() => setProfilePeer(row.peerPubkey, "sent")}
                              >
                                Open profile
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                data-testid={`trust-cancel-invite-${row.peerPubkey}`}
                                onSelect={() => {
                                  void (async () => {
                                    setBusy(true);
                                    try {
                                      await props.ports.removePeer(row.peerPubkey);
                                      await afterMutate(
                                        strangerFace
                                          ? `Cancelled invite to ${shortPeerLabel(row.peerPubkey)}`
                                          : `Cancelled invite to ${shortPeerLabel(row.peerPubkey)} · Soft L3 invent not claimed`,
                                      );
                                    } catch (error) {
                                      setStatus(
                                        error instanceof Error
                                          ? error.message
                                          : "Cancel invite failed",
                                      );
                                    } finally {
                                      setBusy(false);
                                    }
                                  })();
                                }}
                              >
                                Cancel invite
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      />
                    ))}
                  </ul>
                </div>
              ) : null}
              {renderSection("trusted", "Trusted", sections.trusted)}
              {renderSection("muted", "Muted", sections.muted)}
            </>
          ) : null}
          {scope === "blocked" ? renderSection("blocked", "Blocked", sections.blocked) : null}
        </div>
      )}
    </>
  );

  const showDirectoryRoster = !(
    stagePages
    && (shareMeOpen || Boolean(profilePeer))
  );

  return (
    <section
      className={`trust-door trust-door--hfr33 trust-door--hfr34 trust-door--tvd1 trust-door--tvd2 trust-door--sfi7 trust-door--pb8v1 product-door product-door-surface${embedded ? " trust-door--embedded" : ""}${strangerFace ? " trust-door--stranger" : ""}`}
      data-testid="trust-door"
      data-obscur-visual={`${S2_VISUAL_STAMP} ${HUMAN_FIRST_HFR17_STAMP} ${HUMAN_FIRST_HFR33_STAMP} ${HUMAN_FIRST_HFR34_STAMP} tvd1 tvd2 ${STRANGER_FIRST_IMPRESSION_WAVE7_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-as2={ACCOUNT_SPINE_CRM_AS2_STAMP}
      data-sfi7={STRANGER_FIRST_IMPRESSION_WAVE7_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-trust-visual-donor="wave2"
      data-view={viewMode}
      data-network-stages={stagePages ? NETWORK_PRODUCT_STAGES_STAMP : undefined}
      data-product-stage={stagePages ? productStage : undefined}
      data-embedded={embedded ? "true" : "false"}
    >
      <div className="sr-only" data-lab-soak-panel="true" data-testid="trust-legacy-chrome-soak">
        <TrustProductHeader />
        <TrustSummaryStrip
          edgeCount={edges.length}
          showingCount={showingCount}
          filterActive={filterActive}
        />
        <TrustScopeNav
          active={scope}
          counts={scopeCounts}
          onChange={setScope}
          disabled={busy}
        />
      </div>
      {embedded ? null : (
        <header data-door-duplicate-header="true">
          <h2 data-testid="trust-door-title">Trust</h2>
          <p className="lede" data-testid="trust-door-lede">
            People you trust live here — not everyone you message. Invite, block, and leave stick on
            this device. Messages never invent contacts.
          </p>
        </header>
      )}
      <div className={embedded ? "sr-only" : undefined} data-lab-soak-panel="true">
        <SoftL3FixedReadinessPanel />
        <SoftL3ContactReadinessPanel />
      </div>

      {showDirectoryRoster ? (
        embedded ? (
          <div
            className="trust-directory-list trust-directory-list--embedded"
            data-testid="trust-directory-list"
          >
            {trustListBody}
          </div>
        ) : (
        <TrustDirectoryChromeSurface
          title="Trust"
          honesty="People you explicitly trust. Messages never invent contacts."
          summary={summaryLine}
          toolbar={(
            <>
              <Button
                type="button"
                size="sm"
                data-testid="trust-add-peer-open"
                disabled={busy}
                onClick={openAddPeer}
              >
                Add contact
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="trust-share-me-open"
                data-share-contact={SHARE_CONTACT_WAVE_B_STAMP}
                disabled={busy || !selfPubkey}
                onClick={openShareMe}
              >
                Share me
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="trust-edges-refresh"
                disabled={busy}
                onClick={() => {
                  void (async () => {
                    try {
                      await refresh();
                      setStatus("Contacts refreshed");
                    } catch (error) {
                      setStatus(error instanceof Error ? error.message : "Refresh failed");
                    }
                  })();
                }}
              >
                Refresh
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="trust-edges-sort"
                data-sort={edgesSort}
                disabled={busy}
                onClick={() => setEdgesSort((value) => nextTrustEdgesSort(value))}
              >
                {trustEdgesSortLabel(edgesSort)}
              </Button>
            </>
          )}
          scopes={HUMAN_FIRST_HFR17_SCOPES.map((row) => ({
            id: row.id,
            label: row.label,
            count: scopeCounts[row.id],
          }))}
          activeScopeId={scope}
          onScopeChange={(id) => setScope(id as TrustScopeId)}
          searchValue={edgesFilter}
          onSearchChange={setEdgesFilter}
          searchDisabled={busy}
          searchClear={edgesFilter.trim() ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              data-testid="trust-edges-filter-clear"
              disabled={busy}
              onClick={() => setEdgesFilter("")}
            >
              Clear
            </Button>
          ) : null}
          selfChip={selfPubkey ? (
            <div
              className="trust-self trust-self--chip"
              data-testid="trust-self-pubkey"
              data-self-pubkey={selfPubkey}
            >
              <span className="muted" data-testid="trust-self-pubkey-caption">You</span>
              <code data-testid="trust-self-pubkey-code">{shortPeerLabel(selfPubkey)}</code>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="trust-self-pubkey-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyText(selfPubkey);
                    setStatus(ok ? "Copied your pubkey" : "Copy unavailable");
                  })();
                }}
              >
                Copy
              </Button>
            </div>
          ) : null}
        >
          {trustListBody}
        </TrustDirectoryChromeSurface>
        )
      ) : null}

      <TrustAddPeerDialog
        open={addPeerOpen}
        busy={busy}
        addPaste={addPaste}
        layout="dialog"
        canIngestInvite={Boolean(props.ports.ingestTrustInvitePlaintext)}
        onAddPasteChange={(value) => {
          const classified = classifyAddPeerInput(value);
          if (classified.kind === "hex" && classified.peerPubkey) {
            setAddPaste("");
            setAddPeerOpenUncontrolled(false);
            setProfilePeer(classified.peerPubkey);
            return;
          }
          setAddPaste(value);
        }}
        onClose={() => setAddPeerOpen(false)}
        onAddTrusted={(event) => void onAddTrusted(event)}
        onSendInvite={onSendInvite}
        onIngestInvite={(event) => void onIngestInvite(event)}
        onScanStatus={setStatus}
      />

      <ShareContactDialog
        open={shareMeOpen}
        selfPubkey={selfPubkey}
        label={(props.selfDisplayName ?? "").trim() || undefined}
        avatarUrl={(props.selfAvatarUrl ?? "").trim() || undefined}
        layout={shareLayout}
        onClose={() => setShareMeOpen(false)}
        onCopied={(message) => setStatus(message)}
      />

      <InvitationComposerDialog
        open={inviteComposerOpen}
        ports={props.ports}
        recipientName={
          labelDrafts[peerPubkey.trim()]?.trim()
          || shortPeerLabel(peerPubkey.trim())
        }
        recipientPubkey={peerPubkey.trim()}
        resolvedVia={
          edges.some((row) => (
            row.peerPubkey === peerPubkey.trim().toLowerCase()
            && row.state === "pending"
          ))
            ? "Pending · resend"
            : "Add contact"
        }
        onClose={() => setInviteComposerOpen(false)}
        onSent={(message, result) => {
          setInviteComposerOpen(false);
          setPeerPubkey("");
          setAddPaste("");
          setLastInvitePlaintext(result?.plaintext ?? null);
          setStatus(message);
          void refresh().then(() => props.onEdgesChanged?.());
        }}
      />

      <ConnectionProfilePanel
        open={profilePeer !== null}
        peerPubkey={profilePeer}
        ports={props.ports}
        layout={profileLayout}
        pendingLane={profilePendingLane}
        onClose={() => setProfilePeer(null)}
        onMessageTrusted={props.onMessageTrusted}
        onInviteSent={(message, result) => {
          setLastInvitePlaintext(result?.plaintext ?? null);
          setStatus(message);
          void refresh();
          props.onEdgesChanged?.();
        }}
        onChanged={(message) => {
          setStatus(message);
          void refresh();
          props.onEdgesChanged?.();
        }}
      />

      {status ? (
        <p className="pt-status trust-status-line" data-testid="trust-status">{status}</p>
      ) : null}
      {lastInvitePlaintext ? (
        <div
          className="auth-actions trust-last-invite-lab"
          data-testid="trust-last-invite-lab"
          data-lab-soak-panel="true"
        >
          <p
            className="sr-only"
            data-testid="trust-last-invite-plaintext"
            data-invite-plaintext={lastInvitePlaintext}
          >
            Last invite plaintext (lab Soft L3 dual-CDP)
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="trust-last-invite-plaintext-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyText(lastInvitePlaintext);
                setStatus(ok ? "Copied invite plaintext" : "Copy unavailable");
              })();
            }}
          >
            Copy invite
          </Button>
        </div>
      ) : null}
    </section>
  );
}
