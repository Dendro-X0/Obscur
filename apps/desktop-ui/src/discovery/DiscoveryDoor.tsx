/**
 * PFW1 / NFW2 / DSE1 / NWP1 — Discovery search-engine door.
 * Abortable local orchestrator · people tokens + CRM edge match + message hits.
 * ≠ invent contacts · ≠ relay discovery Pass · ≠ plugin marketplace Pass.
 */

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@dweb/ui-kit/avatar";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { DiscoverySearchHistorySurface } from "../donor/DiscoverySearchHistorySurface";
import { DiscoverySearchSurface } from "../donor/DiscoverySearchSurface";
import {
  defaultDiscoverySearchPlugins,
  DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP,
  type DiscoverySearchPluginId,
} from "../discovery-search-engine-wave1";
import {
  CONNECTION_PROFILE_NO_INVENT,
  NATIVE_FACES_WAVE2_STAMP,
} from "../native-faces-wave2";
import { NETWORK_POLISH_WAVE1_STAMP } from "../network-polish-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { STRANGER_FIRST_IMPRESSION_WAVE4_STAMP } from "../stranger-first-impression-wave4-discovery";
import {
  DEFAULT_INVITATION_INTRO,
  PRODUCT_FACES_WAVE1_STAMP,
  shortFingerprint,
  type DiscoverySurfaceId,
} from "../product-faces-wave1";
import type { MessageSearchHit, MessageSearchPorts } from "../search/message-search-ports";
import { classifyAddPeerInput } from "../trust/classify-add-peer-input";
import { ConnectionProfilePanel } from "../trust/ConnectionProfilePanel";
import { formatSaveOnlyOutcomeStatus } from "../trust/format-invite-outcome-status";
import { InvitationComposerDialog } from "../trust/InvitationComposerDialog";
import { TrustAddQrScanPanel } from "../trust/TrustAddQrScanPanel";
import { shortPeerLabel, type TrustPorts } from "../trust/ports";
import {
  resolveDiscoveryPeopleQuery,
  type DiscoveryPeopleResolve,
} from "./discovery-people-resolve";
import {
  clearDiscoverySearchHistory,
  pushDiscoverySearchHistory,
  readDiscoverySearchHistory,
  removeDiscoverySearchHistoryEntry,
  type DiscoverySearchHistoryEntry,
} from "./discovery-search-history";
import {
  runDiscoverySearch,
  type DiscoveryEdgeMatch,
} from "./discovery-search-run";

export type DiscoveryDoorProps = Readonly<{
  trustPorts?: TrustPorts | null;
  messageSearchPorts?: MessageSearchPorts | null;
  /** Hard profile id for device-local search history scope. */
  profileId?: string;
  embedded?: boolean;
  onOpenNetworkPeople?: () => void;
  /**
   * @deprecated Global Search owns lookup · kept for transitional callers.
   * Prefer lookupRequestId / lookupPasteSeed.
   */
  onOpenAddContact?: (paste?: string) => void;
  /** Increment to seed query from Network Add / handoff (Add friend surface). */
  lookupRequestId?: number;
  lookupPasteSeed?: string;
  /** Connection Profile Message → Chats thread. */
  onMessageTrusted?: (peerPubkey: string) => void;
  /** Open a local message hit in chats / groups. */
  onOpenSearchHit?: (hit: MessageSearchHit) => void;
  /** After Connect / Accept / Share Me CRM apply · refresh Chats list labels. */
  onEdgesChanged?: () => void;
  /** U-demo — remaster stranger demo face. */
  demoFace?: boolean;
}>;

export function DiscoveryDoor(props: DiscoveryDoorProps) {
  const embedded = props.embedded === true;
  const historyProfileId = props.profileId?.trim() || "default";
  const [query, setQuery] = useState("");
  const [surface, setSurface] = useState<DiscoverySurfaceId>("everything");
  const [plugins, setPlugins] = useState<ReadonlyArray<DiscoverySearchPluginId>>(
    () => defaultDiscoverySearchPlugins("everything"),
  );
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [hits, setHits] = useState<ReadonlyArray<MessageSearchHit>>([]);
  const [edgeMatches, setEdgeMatches] = useState<ReadonlyArray<DiscoveryEdgeMatch>>([]);
  const [exactPubkey, setExactPubkey] = useState<string | null>(null);
  const [peopleResolve, setPeopleResolve] = useState<DiscoveryPeopleResolve>({ kind: "none" });
  const [searched, setSearched] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profilePeer, setProfilePeer] = useState<string | null>(null);
  /** Vanity friend-code Contact sheet · ≠ invent pubkey from label. */
  const [unresolvedFriendCode, setUnresolvedFriendCode] = useState<string | null>(null);
  const [historyEntries, setHistoryEntries] = useState<ReadonlyArray<DiscoverySearchHistoryEntry>>(
    () => readDiscoverySearchHistory(historyProfileId),
  );
  /** After submit/select/Esc, keep the dropdown closed until focus/type again. */
  const [historySuppressed, setHistorySuppressed] = useState(false);
  const [historyFocused, setHistoryFocused] = useState(false);
  const [sealedStatus, setSealedStatus] = useState<string | null>(null);
  const historyBlurTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setPlugins(defaultDiscoverySearchPlugins(surface));
  }, [surface]);

  useEffect(() => {
    if (!props.lookupRequestId) {
      return;
    }
    const seed = (props.lookupPasteSeed ?? "").trim();
    setSurface("add_friend");
    setHistorySuppressed(true);
    setSealedStatus(null);
    if (!seed) {
      setQuery("");
      clearResults();
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLInputElement>(
          "[data-testid='discovery-search-query']",
        )?.focus();
      });
      return;
    }
    setQuery(seed);
    runSearchWithQuery(seed);
    // request id is the open cue; seed applied for that open only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.lookupRequestId]);

  useEffect(() => {
    setHistoryEntries(readDiscoverySearchHistory(historyProfileId));
    setHistorySuppressed(false);
  }, [historyProfileId]);

  useEffect(() => () => {
    if (historyBlurTimerRef.current) {
      clearTimeout(historyBlurTimerRef.current);
    }
  }, []);

  const historySuggestions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      // Google-style: recent list while the field is focused.
      return historyEntries;
    }
    return historyEntries.filter((row) => row.query.toLowerCase().includes(needle));
  }, [historyEntries, query]);

  const historyDropdownOpen = historyFocused
    && !historySuppressed
    && historySuggestions.length > 0;

  useEffect(() => () => {
    searchAbortRef.current?.abort();
  }, []);

  const exactEdge = useMemo(
    () => edgeMatches.find((row) => (
      row.matchedOn === "exact"
      && row.edge.peerPubkey.toLowerCase() === (exactPubkey ?? "")
    ))?.edge
      ?? edgeMatches.find((row) => (
        row.edge.peerPubkey.toLowerCase() === (exactPubkey ?? "")
      ))?.edge
      ?? null,
    [edgeMatches, exactPubkey],
  );

  const shareCardLabel = peopleResolve.kind === "pubkey"
    ? (peopleResolve.label ?? "").trim()
    : "";
  const shareCardAvatar = peopleResolve.kind === "pubkey"
    ? (peopleResolve.avatarUrl ?? "").trim()
    : peopleResolve.kind === "local_friend_code"
      ? (peopleResolve.avatarUrl ?? "").trim()
      : "";
  const recipientName = peopleResolve.kind === "local_friend_code"
    ? peopleResolve.displayName
    : shareCardLabel
      || exactEdge?.displayLabel?.trim()
      || (exactPubkey ? shortPeerLabel(exactPubkey) : "Contact");

  const applyResolvedShareDisplayMeta = async (
    peer: string,
    label?: string,
    avatarUrl?: string,
  ): Promise<void> => {
    if (!props.trustPorts?.setPeerLabel) {
      return;
    }
    const nextLabel = (label ?? "").trim();
    const nextAvatar = (avatarUrl ?? "").trim();
    if (!nextLabel && !nextAvatar) {
      return;
    }
    try {
      // Stash before Connect · setPeerLabel no longer requires directory edge.
      await props.trustPorts.setPeerLabel({
        peerPubkey: peer,
        ...(nextLabel ? { label: nextLabel } : {}),
        ...(nextAvatar ? { avatarUrl: nextAvatar } : {}),
      });
      props.onEdgesChanged?.();
    } catch {
      // best-effort · Exact Match still shows share-card face
    }
  };

  const classifiedQuery = useMemo(() => classifyAddPeerInput(query), [query]);
  const sealedPaste = classifiedQuery.kind === "sealed" || classifiedQuery.kind === "lifecycle";
  const hasPeopleCard = exactPubkey !== null
    || peopleResolve.kind === "local_friend_code"
    || peopleResolve.kind === "vanity_unresolved"
    || edgeMatches.length > 0
    || sealedPaste;
  const resultCount = (exactPubkey || peopleResolve.kind === "local_friend_code"
    || peopleResolve.kind === "vanity_unresolved"
    || sealedPaste
    ? 1
    : 0)
    + edgeMatches.filter((row) => !(exactPubkey && row.edge.peerPubkey.toLowerCase() === exactPubkey)).length
    + hits.length;

  const onIngestSealedInvite = (): void => {
    if (!props.trustPorts?.ingestTrustInvitePlaintext || busy || !sealedPaste) {
      return;
    }
    const paste = query.trim();
    setBusy(true);
    setSealedStatus(null);
    void (async () => {
      try {
        const result = await props.trustPorts!.ingestTrustInvitePlaintext!(paste);
        if (!result) {
          setSealedStatus("Invite paste not recognized");
          setStatus("Invite paste not recognized");
          return;
        }
        setSealedStatus(`Invite accepted locally · ${shortPeerLabel(result.edge.peerPubkey)}`);
        setStatus(`Invite accepted locally · ${shortPeerLabel(result.edge.peerPubkey)}`);
        setExactPubkey(result.edge.peerPubkey);
        setPeopleResolve({ kind: "none" });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Invite ingest failed";
        setSealedStatus(message);
        setStatus(message);
      } finally {
        setBusy(false);
      }
    })();
  };

  const clearResults = (): void => {
    searchAbortRef.current?.abort();
    searchAbortRef.current = null;
    setExactPubkey(null);
    setPeopleResolve({ kind: "none" });
    setEdgeMatches([]);
    setHits([]);
    setSearched(false);
    setStatus(null);
  };

  const runSearchWithQuery = (rawQuery: string): void => {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      setStatus("Query required");
      return;
    }
    searchAbortRef.current?.abort();
    const controller = new AbortController();
    searchAbortRef.current = controller;
    setBusy(true);
    setStatus(null);
    setSearched(true);
    setHistorySuppressed(true);
    setHistoryEntries(pushDiscoverySearchHistory(historyProfileId, trimmed));
    void (async () => {
      try {
        const result = await runDiscoverySearch({
          query: trimmed,
          plugins,
          trustPorts: props.trustPorts,
          messageSearchPorts: props.messageSearchPorts,
          signal: controller.signal,
          activeProfileId: historyProfileId,
        });
        if (controller.signal.aborted) {
          return;
        }
        setPeopleResolve(result.people);
        setExactPubkey(result.exactPubkey);
        setEdgeMatches(result.edgeMatches);
        setHits(result.hits);
        setStatus(result.status);
        if (
          result.people.kind === "pubkey"
          && result.exactPubkey
          && (result.people.label || result.people.avatarUrl)
        ) {
          void applyResolvedShareDisplayMeta(
            result.exactPubkey,
            result.people.label,
            result.people.avatarUrl,
          );
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setHits([]);
        setExactPubkey(null);
        setPeopleResolve({ kind: "none" });
        setEdgeMatches([]);
        setStatus(error instanceof Error ? error.message : "Search failed");
      } finally {
        if (searchAbortRef.current === controller) {
          searchAbortRef.current = null;
          setBusy(false);
          const region = document.getElementById("discovery-results-region");
          region?.focus({ preventScroll: false });
        }
      }
    })();
  };

  const onSearch = (): void => {
    runSearchWithQuery(query);
  };

  const strangerFace = props.demoFace !== false;
  const phaseLabel = searched
    ? (strangerFace
      ? "Local results"
      : "Local resolve · durable share for strangers")
    : (strangerFace
      ? "Press Enter to search · Esc clears"
      : "Enter to search · Esc clears · OB2 / hex / contacts / messages");

  const resolvedViaLabel = exactEdge
    ? `CRM · ${exactEdge.state}`
    : peopleResolve.kind === "pubkey"
      ? (
        peopleResolve.via === "legacy_code"
          ? "Resolved via legacy code"
          : peopleResolve.via === "hex"
            ? "Resolved via pubkey"
            : `Resolved via ${peopleResolve.via.toUpperCase()}`
      )
      : "Pubkey search";

  /** Old Exact Match face meta — code echo / via (≠ invent remote directory). */
  const exactFaceMeta = peopleResolve.kind === "pubkey" && peopleResolve.via === "legacy_code"
    ? `LEGACY CODE · Find me on Obscur with this code: ${query.trim().toUpperCase()}`
    : peopleResolve.kind === "pubkey" && peopleResolve.via === "relay_face"
      ? `RELAY FACE · ${shortFingerprint(peopleResolve.pubkey)}`
    : peopleResolve.kind === "pubkey" && (peopleResolve.via === "ob2" || peopleResolve.via === "ob3")
      ? `${peopleResolve.via.toUpperCase()} · ${shortFingerprint(peopleResolve.pubkey)}`
      : resolvedViaLabel;

  const exactFaceInitials = (() => {
    const name = recipientName.trim();
    if (!name) {
      return "??";
    }
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  })();

  const closeContactDetails = (): void => {
    setProfileOpen(false);
    setProfilePeer(null);
    setUnresolvedFriendCode(null);
  };

  const openProfileFor = (pubkey: string): void => {
    setUnresolvedFriendCode(null);
    setProfilePeer(pubkey);
    setProfileOpen(true);
  };

  /** Connection Profile for resolved keys · stranger vs trusted via CRM (≠ invent contacts). */
  const openContactDetails = (pubkey: string | null | undefined): void => {
    const peer = (pubkey ?? "").trim().toLowerCase();
    if (!props.trustPorts || busy || peer.length < 8) {
      return;
    }
    openProfileFor(peer);
  };

  /**
   * Save on this device only — Network bookmark · they will not see you until Accept.
   * Exact Match primary path for OOB add · ≠ invent mutual trust · Soft L3 invent false.
   */
  const saveExactContactOnDevice = (pubkey: string | null | undefined): void => {
    const peer = (pubkey ?? "").trim().toLowerCase();
    if (!props.trustPorts || busy || peer.length < 8) {
      return;
    }
    setBusy(true);
    void (async () => {
      try {
        const label = (
          peopleResolve.kind === "pubkey"
            ? (peopleResolve.label ?? "").trim()
            : peopleResolve.kind === "local_friend_code"
              ? peopleResolve.displayName.trim()
              : ""
        ) || recipientName;
        const avatarUrl = (
          peopleResolve.kind === "pubkey" || peopleResolve.kind === "local_friend_code"
            ? (peopleResolve.avatarUrl ?? "").trim()
            : ""
        );
        await props.trustPorts!.upsertPeer({ peerPubkey: peer, state: "trusted" });
        if (props.trustPorts!.setPeerLabel && (label || avatarUrl)) {
          await props.trustPorts!.setPeerLabel({
            peerPubkey: peer,
            ...(label ? { label } : {}),
            ...(avatarUrl ? { avatarUrl } : { avatarUrl: null }),
          });
        }
        props.onEdgesChanged?.();
        setStatus(
          formatSaveOnlyOutcomeStatus(label || shortPeerLabel(peer)),
        );
        openProfileFor(peer);
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Save on this device failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  /**
   * Vanity Contact — prefer same-device profile key / former-label → pubkey so Add contact works.
   * Only open unresolved honesty when no prior key stash exists.
   */
  const openUnresolvedContactDetails = (friendCode: string): void => {
    const code = friendCode.trim();
    if (!code || busy) {
      return;
    }
    void (async () => {
      try {
        const onDevice = resolveDiscoveryPeopleQuery(code, undefined, {
          activeProfileId: historyProfileId,
        });
        if (onDevice.kind === "pubkey" && onDevice.pubkey.trim().length >= 8) {
          const peer = onDevice.pubkey.trim().toLowerCase();
          setUnresolvedFriendCode(null);
          setExactPubkey(peer);
          setPeopleResolve(onDevice);
          openProfileFor(peer);
          setStatus(`On-device profile · ${code} · Add contact`);
          return;
        }
        const former = await props.trustPorts?.resolvePeerByLabel?.(code);
        const peer = (former?.peerPubkey ?? "").trim().toLowerCase();
        if (peer.length >= 8) {
          setUnresolvedFriendCode(null);
          setExactPubkey(peer);
          setPeopleResolve({
            kind: "pubkey",
            pubkey: peer,
            via: "legacy_code",
            label: code,
            ...(former?.avatarUrl ? { avatarUrl: former.avatarUrl } : {}),
          });
          openProfileFor(peer);
          setStatus(`Former contact · ${code} · Add contact to reconnect`);
          return;
        }
      } catch {
        // fall through to unresolved honesty
      }
      setProfilePeer(null);
      setUnresolvedFriendCode(code);
      setProfileOpen(true);
    })();
  };

  const stopCardAction = (event: MouseEvent | KeyboardEvent): void => {
    event.stopPropagation();
  };

  /** Vanity labels are device-local — focus paste so Contact opens after key resolve. */
  const focusPasteDurableShare = (): void => {
    setQuery("");
    setStatus(
      "Paste OB2 / QR text / sealed invite / hex in Search — contact details open when the key resolves",
    );
    window.requestAnimationFrame(() => {
      const input = document.querySelector<HTMLInputElement>(
        "[data-testid='discovery-search-query']",
      );
      input?.focus();
      input?.select();
    });
  };

  const onCardKeyActivate = (
    event: KeyboardEvent<HTMLElement>,
    activate: () => void,
  ): void => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    event.preventDefault();
    activate();
  };

  const edgeRowsForList = edgeMatches.filter((row) => !(
    exactPubkey && row.edge.peerPubkey.toLowerCase() === exactPubkey
  ));
  const canOpenContact = Boolean(props.trustPorts) && !busy;

  return (
    <section
      className={`discovery-door discovery-door--pfw1 discovery-door--nfw2 discovery-door--dse1 discovery-door--nwp1 discovery-door--sfi4 discovery-door--pb8v1 product-door product-door-surface${embedded ? " discovery-door--embedded" : ""}${strangerFace ? " discovery-door--stranger" : ""}`}
      data-testid="discovery-door"
      data-sfi4={STRANGER_FIRST_IMPRESSION_WAVE4_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-obscur-visual={`${PRODUCT_FACES_WAVE1_STAMP} ${NETWORK_POLISH_WAVE1_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE4_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-product-faces={PRODUCT_FACES_WAVE1_STAMP}
      data-native-faces={NATIVE_FACES_WAVE2_STAMP}
      data-discovery-engine={DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP}
      data-nwp1={NETWORK_POLISH_WAVE1_STAMP}
      data-embedded={embedded ? "true" : "false"}
    >
      {embedded ? null : (
        <header data-door-duplicate-header="true" className="sr-only">
          <h2 data-testid="discovery-door-title">Discovery</h2>
        </header>
      )}

      <DiscoverySearchSurface
        query={query}
        onQueryChange={(value) => {
          setHistorySuppressed(false);
          setQuery(value);
        }}
        onQueryFocus={() => {
          if (historyBlurTimerRef.current) {
            clearTimeout(historyBlurTimerRef.current);
            historyBlurTimerRef.current = null;
          }
          setHistoryFocused(true);
          setHistorySuppressed(false);
        }}
        onQueryBlur={() => {
          historyBlurTimerRef.current = setTimeout(() => {
            setHistoryFocused(false);
            historyBlurTimerRef.current = null;
          }, 160);
        }}
        historyOpen={historyDropdownOpen}
        onHistoryEscape={() => {
          if (!historyDropdownOpen) {
            return false;
          }
          setHistorySuppressed(true);
          return true;
        }}
        surface={surface}
        onSurfaceChange={setSurface}
        plugins={plugins}
        onPluginsChange={setPlugins}
        onSearch={onSearch}
        onClear={clearResults}
        busy={busy}
        phaseLabel={phaseLabel}
        resultCount={searched ? resultCount : undefined}
        hasResults={searched && (hasPeopleCard || hits.length > 0)}
        historySlot={historyDropdownOpen ? (
          <DiscoverySearchHistorySurface
            entries={historySuggestions}
            open
            disabled={busy}
            onSelect={(nextQuery) => {
              setHistorySuppressed(true);
              setQuery(nextQuery);
              runSearchWithQuery(nextQuery);
            }}
            onRemove={(nextQuery) => {
              setHistoryEntries(
                removeDiscoverySearchHistoryEntry(historyProfileId, nextQuery),
              );
            }}
            onClearAll={() => {
              clearDiscoverySearchHistory(historyProfileId);
              setHistoryEntries([]);
              setHistorySuppressed(true);
            }}
          />
        ) : null}
      >
        {surface === "communities" && searched ? (
          <div
            className="discovery-honesty-card"
            data-testid="discovery-communities-honesty"
          >
            <h3>Communities</h3>
            <p className="muted">
              {strangerFace
                ? "Group messages on this device when Communities is on."
                : "Public community directory Pass not claimed. Local group message search stays on this device when the Communities source is enabled."}
            </p>
            {strangerFace ? (
              <p className="sr-only" data-lab-soak-panel="true">
                Public community directory Pass not claimed.
              </p>
            ) : null}
          </div>
        ) : null}

        {surface === "add_friend" && !searched ? (
          <div
            className="discovery-add-friend-tools"
            data-testid="discovery-add-friend-tools"
          >
            <p className="muted discovery-add-friend-lede" data-testid="discovery-add-friend-lede">
              Paste a sealed invite, OB2 / OB3, or hex in Search — or scan a Share Me QR.
            </p>
            <TrustAddQrScanPanel
              busy={busy}
              onScanned={(payload) => {
                setSurface("add_friend");
                setQuery(payload);
                runSearchWithQuery(payload);
              }}
              onStatus={(message) => setStatus(message)}
            />
          </div>
        ) : null}

        {sealedPaste && searched ? (
          <div
            className="discovery-exact-card discovery-sealed-invite"
            data-testid="discovery-sealed-invite"
          >
            <div className="discovery-exact-card-head">
              <div className="discovery-exact-card-intro">
                <p className="discovery-result-eyebrow">Sealed invite</p>
                <p className="discovery-exact-lede">
                  Accept on this device · stranger stays pending until they accept
                </p>
              </div>
              <span className="discovery-exact-via-badge">
                {classifiedQuery.pathChip}
              </span>
            </div>
            <div className="discovery-exact-actions">
              <Button
                type="button"
                className="bg-gradient-primary"
                data-testid="discovery-ingest-sealed"
                disabled={!props.trustPorts?.ingestTrustInvitePlaintext || busy}
                onClick={onIngestSealedInvite}
              >
                Accept invite
              </Button>
            </div>
            {sealedStatus ? (
              <p className="muted" data-testid="discovery-sealed-status" role="status">
                {sealedStatus}
              </p>
            ) : null}
          </div>
        ) : null}

        {exactPubkey ? (
          <div
            className={cn(
              "discovery-exact-card discovery-exact-match",
              canOpenContact && "discovery-exact-card--interactive",
            )}
            data-testid="discovery-exact-match"
            data-contact-open={canOpenContact ? "true" : "false"}
            role={canOpenContact ? "button" : undefined}
            tabIndex={canOpenContact ? 0 : undefined}
            aria-label={`Open contact details for ${recipientName}`}
            onClick={() => openContactDetails(exactPubkey)}
            onKeyDown={(event) => onCardKeyActivate(event, () => openContactDetails(exactPubkey))}
          >
            <div className="discovery-exact-card-head">
              <div className="discovery-exact-card-intro">
                <p className="discovery-result-eyebrow">Exact match</p>
                <p className="discovery-exact-lede" data-testid="discovery-exact-lede">
                  Use this person or reject the token
                </p>
              </div>
              <span className="discovery-exact-via-badge" data-testid="discovery-exact-via">
                {resolvedViaLabel}
              </span>
            </div>
            <div className="discovery-exact-face-row" data-testid="discovery-exact-face">
              <Avatar className="discovery-exact-avatar">
                {shareCardAvatar ? (
                  <AvatarImage
                    src={shareCardAvatar}
                    alt=""
                    data-testid="discovery-exact-avatar"
                  />
                ) : null}
                <AvatarFallback>{exactFaceInitials}</AvatarFallback>
              </Avatar>
              <div className="discovery-exact-face-copy">
                <h3 className="discovery-result-title" data-testid="discovery-exact-name">
                  {recipientName}
                </h3>
                <p className="discovery-exact-chip">Legacy / share resolve</p>
                <p className="discovery-exact-face-meta" data-testid="discovery-exact-honesty">
                  {exactFaceMeta}
                </p>
              </div>
              <div className="discovery-exact-actions" onClick={stopCardAction} onKeyDown={stopCardAction}>
                <Button
                  type="button"
                  className="bg-gradient-primary discovery-exact-cta"
                  data-testid="discovery-send-invitation"
                  disabled={!props.trustPorts || busy}
                  onClick={() => {
                    setProfilePeer(exactPubkey);
                    setComposerOpen(true);
                  }}
                >
                  Send invitation
                </Button>
                {!exactEdge || exactEdge.state === "pending" || exactEdge.state === "removed" || exactEdge.state === "none" ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="discovery-exact-cta discovery-exact-cta--secondary"
                    data-testid="discovery-add-contact"
                    disabled={!props.trustPorts || busy}
                    onClick={() => saveExactContactOnDevice(exactPubkey)}
                  >
                    Save on this device
                  </Button>
                ) : null}
                <Button
                  type="button"
                  variant="outline"
                  className="discovery-exact-cta discovery-exact-cta--secondary"
                  data-testid="discovery-open-connection-profile"
                  disabled={!props.trustPorts || busy}
                  onClick={() => openContactDetails(exactPubkey)}
                >
                  View profile
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="discovery-exact-cta discovery-exact-cta--secondary"
                  data-testid="discovery-copy-pubkey"
                  onClick={() => {
                    void (async () => {
                      try {
                        await navigator.clipboard?.writeText(exactPubkey);
                        setStatus("Copied pubkey");
                      } catch {
                        setStatus("Copy unavailable");
                      }
                    })();
                  }}
                >
                  Copy pubkey
                </Button>
              </div>
            </div>
            <div
              className="discovery-fingerprint-verify"
              data-testid="discovery-fingerprint-verify"
              onClick={stopCardAction}
              onKeyDown={stopCardAction}
            >
              <p className="discovery-result-eyebrow">Verify identity fingerprint</p>
              <p className="discovery-result-body">
                Display names can be faked — confirm the fingerprint below matches who you expect.
              </p>
              <div className="discovery-fingerprint-grid">
                <div className="discovery-fingerprint-cell">
                  <span className="muted">Hex fingerprint</span>
                  <code data-testid="discovery-exact-pubkey">{exactPubkey}</code>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="discovery-copy-hex-fingerprint"
                    onClick={() => {
                      void (async () => {
                        try {
                          await navigator.clipboard?.writeText(exactPubkey);
                          setStatus("Copied hex fingerprint");
                        } catch {
                          setStatus("Copy unavailable");
                        }
                      })();
                    }}
                  >
                    Copy hex
                  </Button>
                </div>
                <div className="discovery-fingerprint-cell">
                  <span className="muted">Resolved via</span>
                  <code data-testid="discovery-exact-resolved-via">{resolvedViaLabel}</code>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {peopleResolve.kind === "local_friend_code" ? (
          <div
            className="discovery-exact-card discovery-local-friend-code"
            data-testid="discovery-local-friend-code"
          >
            <div className="discovery-exact-card-head">
              <div className="discovery-exact-card-intro">
                <p className="discovery-result-eyebrow">Exact match</p>
                <p className="discovery-exact-lede">
                  On this device · local friend code
                </p>
              </div>
              <span
                className="discovery-exact-via-badge"
                data-testid="discovery-local-friend-code-via"
              >
                Local profile store
              </span>
            </div>
            <div className="discovery-exact-face-row" data-testid="discovery-local-friend-code-face">
              <Avatar className="discovery-exact-avatar">
                {peopleResolve.avatarUrl ? (
                  <AvatarImage
                    src={peopleResolve.avatarUrl}
                    alt=""
                    data-testid="discovery-local-friend-code-avatar"
                  />
                ) : null}
                <AvatarFallback data-testid="discovery-local-friend-code-avatar-fallback">
                  {(() => {
                    const name = peopleResolve.displayName.trim();
                    const parts = name.split(/\s+/).filter(Boolean);
                    if (parts.length >= 2) {
                      return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
                    }
                    return (name || peopleResolve.username || "??").slice(0, 2).toUpperCase();
                  })()}
                </AvatarFallback>
              </Avatar>
              <div className="discovery-exact-face-copy">
                <h3
                  className="discovery-result-title"
                  data-testid="discovery-local-friend-code-name"
                >
                  {peopleResolve.displayName}
                </h3>
                {peopleResolve.username ? (
                  <p
                    className="discovery-exact-username"
                    data-testid="discovery-local-friend-code-username"
                  >
                    @{peopleResolve.username}
                  </p>
                ) : null}
                <p
                  className="discovery-result-code"
                  data-testid="discovery-local-friend-code-value"
                >
                  {peopleResolve.friendCode}
                </p>
                {peopleResolve.description ? (
                  <p
                    className="discovery-exact-description"
                    data-testid="discovery-local-friend-code-description"
                  >
                    {peopleResolve.description}
                  </p>
                ) : null}
                <p
                  className="discovery-exact-face-meta"
                  data-testid="discovery-local-friend-code-honesty"
                >
                  Settings friend codes are local profile labels — not a stranger directory.
                  Ask them for Share Me OB2 / QR when connecting across devices.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {peopleResolve.kind === "vanity_unresolved" ? (
          <div
            className="discovery-exact-card discovery-vanity-unresolved discovery-exact-card--interactive"
            data-testid="discovery-vanity-unresolved"
            data-contact-open="unresolved"
            role="button"
            tabIndex={0}
            aria-label={`Open contact details for ${peopleResolve.friendCode}`}
            onClick={() => openUnresolvedContactDetails(peopleResolve.friendCode)}
            onKeyDown={(event) => onCardKeyActivate(
              event,
              () => openUnresolvedContactDetails(peopleResolve.friendCode),
            )}
          >
            <div className="discovery-exact-card-head">
              <div className="discovery-exact-card-intro">
                <p className="discovery-result-eyebrow">Local friend code</p>
                <p
                  className="discovery-exact-lede"
                  data-testid="discovery-vanity-unresolved-title"
                >
                  Add this contact
                </p>
              </div>
              <span
                className="discovery-exact-via-badge"
                data-testid="discovery-vanity-unresolved-via"
              >
                No face yet
              </span>
            </div>
            <div
              className="discovery-exact-face-row"
              data-testid="discovery-vanity-unresolved-face"
            >
              <Avatar className="discovery-exact-avatar">
                <AvatarFallback data-testid="discovery-vanity-unresolved-avatar-fallback">
                  {peopleResolve.friendCode.slice(-2)}
                </AvatarFallback>
              </Avatar>
              <div className="discovery-exact-face-copy">
                <p
                  className="discovery-result-title discovery-result-code"
                  data-testid="discovery-vanity-unresolved-code"
                >
                  {peopleResolve.friendCode}
                </p>
                <p className="discovery-exact-chip">Unresolved</p>
                <p
                  className="discovery-exact-face-meta"
                  data-testid="discovery-vanity-unresolved-honesty"
                >
                  No on-device claim and no relay face for this code yet. Ask them to Save
                  Identity (publishes face) or paste Share Me OB2 / card / hex, then Send
                  invitation or Save on this device.
                </p>
              </div>
              <div className="discovery-exact-actions" onClick={stopCardAction} onKeyDown={stopCardAction}>
                <Button
                  type="button"
                  className="bg-gradient-primary discovery-exact-cta"
                  data-testid="discovery-vanity-add-contact"
                  onClick={() => openUnresolvedContactDetails(peopleResolve.friendCode)}
                >
                  Add contact
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="discovery-exact-cta discovery-exact-cta--secondary"
                  data-testid="discovery-vanity-paste-durable"
                  onClick={focusPasteDurableShare}
                >
                  Paste in Search
                </Button>
              </div>
            </div>
          </div>
        ) : null}

        {edgeRowsForList.length > 0 ? (
          <div
            className="discovery-result-card discovery-edge-matches"
            data-testid="discovery-edge-matches"
          >
            <p className="discovery-result-eyebrow">Contacts</p>
            <h3 className="discovery-result-title">On this device</h3>
            <p className="discovery-result-body" data-testid="discovery-edge-matches-honesty">
              {strangerFace
                ? "People on this device · former contacts stay re-addable"
                : "Local CRM + former-label match · remote directory Pass not claimed"}
            </p>
            <ul>
              {edgeRowsForList.slice(0, 12).map((row) => {
                const peer = row.edge.peerPubkey;
                const label = row.edge.displayLabel?.trim() || shortPeerLabel(peer);
                const former = row.edge.state === "removed" || row.edge.state === "none";
                return (
                  <li
                    key={peer}
                    className={cn(
                      "discovery-edge-match-row",
                      canOpenContact && "discovery-edge-match-row--interactive",
                    )}
                    data-testid="discovery-edge-match-row"
                    data-former-contact={former ? "true" : "false"}
                    data-contact-open={canOpenContact ? "true" : "false"}
                    role={canOpenContact ? "button" : undefined}
                    tabIndex={canOpenContact ? 0 : undefined}
                    aria-label={
                      former
                        ? `Former contact ${label} · open to Add contact`
                        : `Open contact details for ${label}`
                    }
                    onClick={() => openContactDetails(peer)}
                    onKeyDown={(event) => onCardKeyActivate(event, () => openContactDetails(peer))}
                  >
                    <strong>{label}</strong>
                    <span className="muted">{shortFingerprint(peer)}</span>
                    <span className="muted">{former ? "former" : row.matchedOn}</span>
                    <Button
                      type="button"
                      size="sm"
                      variant={former ? undefined : "outline"}
                      className={former ? "bg-gradient-primary" : undefined}
                      data-testid={
                        former ? "discovery-edge-add-contact" : "discovery-edge-open-profile"
                      }
                      disabled={!props.trustPorts || busy}
                      onClick={(event) => {
                        stopCardAction(event);
                        openContactDetails(peer);
                      }}
                    >
                      {former ? "Add contact" : "Profile"}
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        {hits.length > 0 ? (
          <div className="discovery-result-card discovery-hits" data-testid="discovery-hits">
            <p className="discovery-result-eyebrow">Messages</p>
            <h3 className="discovery-result-title">On this device</h3>
            <p className="discovery-result-body" data-testid="discovery-hits-no-invent">
              {CONNECTION_PROFILE_NO_INVENT}
            </p>
            <ul>
              {hits.slice(0, 12).map((hit) => (
                <li key={`${hit.source}-${hit.eventId}`} data-testid="discovery-hit-row">
                  <strong>{hit.source}</strong>
                  <span className="muted">{hit.scopeId.slice(0, 16)}…</span>
                  <span>{hit.plaintext.slice(0, 80) || hit.eventId.slice(0, 12)}</span>
                  {props.onOpenSearchHit ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="discovery-open-hit"
                      onClick={() => props.onOpenSearchHit?.(hit)}
                    >
                      Open
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {searched && !hasPeopleCard && hits.length === 0 ? (
          <div
            className="discovery-result-card discovery-empty-card"
            data-testid="discovery-empty-no-results"
          >
            <p className="discovery-result-eyebrow">No local match</p>
            <h3 className="discovery-result-title" data-testid="discovery-empty-title">
              {classifiedQuery.kind === "hex"
                ? "Try a durable share token"
                : "Names aren’t a global directory"}
            </h3>
            <p className="discovery-result-body" data-testid="discovery-empty-body">
              {classifiedQuery.kind === "hex"
                ? "Paste OB2, OB3, a contact card, or a 64-char pubkey for Exact Match. Contact labels and message text stay on this device — remote directories stay Pass-not-claimed."
                : "Display names stay on each device. Ask them for an OBSCUR friend code or Share Me card, paste it here, then Send invitation (mutual) or Save on this device."}
            </p>
            {classifiedQuery.kind !== "hex" ? (
              <Button
                type="button"
                variant="outline"
                className="discovery-exact-cta discovery-exact-cta--secondary mt-3"
                data-testid="discovery-empty-paste-hint"
                onClick={() => {
                  focusPasteDurableShare();
                }}
              >
                Paste friend code or Share Me
              </Button>
            ) : null}
          </div>
        ) : null}
        {/* Idle empty card retired — NTP stage is the first impression. */}
        <div className="sr-only" data-testid="discovery-empty-card">
          Idle search stage · type a query to begin
        </div>
      </DiscoverySearchSurface>

      {status ? (
        <p className="pt-status" data-testid="discovery-status" role="status" aria-live="polite">
          {status}
        </p>
      ) : null}

      {profileOpen && (profilePeer || exactPubkey || unresolvedFriendCode) ? (
        <ConnectionProfilePanel
          open={profileOpen}
          peerPubkey={profilePeer ?? (unresolvedFriendCode ? null : exactPubkey)}
          unresolvedFriendCode={unresolvedFriendCode}
          pendingLane="sent"
          resolvedDisplayLabel={
            peopleResolve.kind === "pubkey"
              ? (peopleResolve.label ?? null)
              : peopleResolve.kind === "local_friend_code"
                ? peopleResolve.displayName
                : null
          }
          resolvedAvatarUrl={
            peopleResolve.kind === "pubkey" || peopleResolve.kind === "local_friend_code"
              ? (peopleResolve.avatarUrl ?? null)
              : null
          }
          ports={props.trustPorts}
          onClose={closeContactDetails}
          onChanged={(message) => {
            setStatus(message);
            props.onEdgesChanged?.();
          }}
          onMessageTrusted={props.onMessageTrusted}
          onPasteDurableShare={focusPasteDurableShare}
          onOpenNetworkPeople={props.onOpenNetworkPeople}
          onContactAdded={({ peerPubkey, displayLabel, avatarUrl }) => {
            const peer = peerPubkey.trim().toLowerCase();
            setUnresolvedFriendCode(null);
            setProfilePeer(peer);
            setExactPubkey(peer);
            setPeopleResolve({
              kind: "pubkey",
              pubkey: peer,
              via: "hex",
              label: displayLabel ?? undefined,
              avatarUrl: avatarUrl ?? undefined,
            });
            setStatus(
              displayLabel
                ? `Contact added · ${displayLabel}`
                : `Contact added · ${peer.slice(0, 8)}…`,
            );
            props.onEdgesChanged?.();
          }}
        />
      ) : null}
      {props.trustPorts && composerOpen ? (
        <InvitationComposerDialog
          open={composerOpen}
          ports={props.trustPorts}
          recipientName={
            profilePeer && profilePeer !== exactPubkey
              ? shortPeerLabel(profilePeer)
              : recipientName
          }
          recipientPubkey={profilePeer ?? exactPubkey ?? ""}
          resolvedVia={resolvedViaLabel}
          defaultIntro={DEFAULT_INVITATION_INTRO}
          onClose={() => setComposerOpen(false)}
          onSent={(message) => {
            setComposerOpen(false);
            setStatus(message);
          }}
        />
      ) : null}
    </section>
  );
}
