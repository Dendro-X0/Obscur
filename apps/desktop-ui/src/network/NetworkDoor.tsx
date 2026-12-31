/**
 * NVD1 / nps1 / NWP1 — Network product door (Trust CRM + Groups + product stage pages).
 * ≠ Soft L3 invent · ≠ MainShell dump · ≠ features import · ≠ invent Pass · ≠ invent contacts.
 */

import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "@dweb/ui-kit/empty-state";
import { NetworkDirectoryChromeSurface } from "../donor/NetworkDirectoryChromeSurface";
import { GroupInvitePendingInbox } from "../groups/GroupInvitePendingInbox";
import { GroupsDoor, type GroupsDoorProps } from "../groups/GroupsDoor";
import type { DmCarrierPort } from "../private-trust/broadcast-channel-dm-carrier";
import type { TrustScopeId } from "../human-first-remaster-hfr17";
import {
  isNetworkTrustScope,
  NETWORK_DIRECTORY_SCOPES,
  NETWORK_VISUAL_DONOR_WAVE1_STAMP,
  type NetworkDirectoryScopeId,
} from "../network-visual-donor-wave1";
import {
  NETWORK_PRODUCT_STAGES_STAMP,
  networkProductStageTitle,
  type NetworkProductStageId,
} from "../network-product-stages";
import { NETWORK_POLISH_WAVE1_STAMP } from "../network-polish-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { STRANGER_FIRST_IMPRESSION_WAVE2_STAMP } from "../stranger-first-impression-wave2";
import { STRANGER_FIRST_IMPRESSION_WAVE7_STAMP } from "../stranger-first-impression-wave7-network";
import type { MessageSearchHit, MessageSearchPorts } from "../search/message-search-ports";
import { classifyAddPeerInput } from "../trust/classify-add-peer-input";
import {
  readViteSettingsResidue,
  viteSettingsDisplayName,
} from "../settings/vite-settings-residue";
import { TrustDoor } from "../trust/TrustDoor";
import type { TrustPorts } from "../trust/ports";

export type NetworkDoorProps = Readonly<{
  trustPorts?: TrustPorts | null;
  selfPubkey?: string;
  /** Hard profile id — Discovery search history scope when embedded. */
  profileId?: string;
  onEdgesChanged?: () => void;
  /** Bump when peer CRM carrier mutates edges · forwards to TrustDoor refresh. */
  edgesRefreshRequestId?: number;
  messageSearchPorts?: MessageSearchPorts | null;
  groups?: Omit<
    GroupsDoorProps,
    "embedded" | "createOpenRequestId" | "onOpenTrust" | "searchQuery"
  > | null;
  initialScope?: NetworkDirectoryScopeId;
  scopeNonce?: number;
  onOpenTrustPeople?: () => void;
  /**
   * Global Search is the single lookup page.
   * Network Add / discovery scope hand off here (≠ second Add-contact invent).
   */
  onOpenGlobalSearch?: (paste?: string) => void;
  onOpenSearchHit?: (hit: MessageSearchHit) => void;
  /** Connection Profile Message → Chats thread. */
  onMessageTrusted?: (peerPubkey: string) => void;
  /** U-demo — remaster stranger demo face. */
  demoFace?: boolean;
  /** Trusted DM carrier — group invite Accept/Decline fanout. */
  dmCarrier?: DmCarrierPort | null;
}>;

const STAGE_TITLES: Readonly<Record<NetworkDirectoryScopeId, string>> = {
  people: "Connections",
  groups: "Groups",
  discovery: "Discovery",
  invitations: "Invitations",
  blocked: "Blocked",
  manage: "Manage",
};

export function NetworkDoor(props: NetworkDoorProps) {
  const [scope, setScope] = useState<NetworkDirectoryScopeId>(
    props.initialScope ?? "people",
  );
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [shareMeRequestId, setShareMeRequestId] = useState(0);
  const [createGroupRequestId, setCreateGroupRequestId] = useState(0);
  const [joinStatus, setJoinStatus] = useState<string | null>(null);
  const [productStage, setProductStage] = useState<NetworkProductStageId>("directory");
  const [profilePeer, setProfilePeer] = useState<string | null>(null);

  useEffect(() => {
    if (props.initialScope === "discovery" && props.onOpenGlobalSearch) {
      props.onOpenGlobalSearch();
      setScope("people");
      return;
    }
    if (props.initialScope) {
      setScope(props.initialScope);
    }
  }, [props.initialScope, props.scopeNonce, props.onOpenGlobalSearch]);

  const scopes = useMemo(
    () => NETWORK_DIRECTORY_SCOPES.map((row) => ({
      id: row.id,
      label: row.label,
    })),
    [],
  );

  const trustScope: TrustScopeId = isNetworkTrustScope(scope) ? scope : "people";
  const stageTitle = networkProductStageTitle(productStage, STAGE_TITLES[scope]);
  const settingsResidue = readViteSettingsResidue(props.profileId ?? "default");
  const shareDisplayName = (
    viteSettingsDisplayName(settingsResidue)
    || settingsResidue.username.trim()
    || undefined
  );
  const shareAvatarUrl = settingsResidue.avatarUrl.trim() || undefined;

  const resetToDirectory = (): void => {
    setProductStage("directory");
    setProfilePeer(null);
  };

  const onAdd = (paste?: string) => {
    const seed = typeof paste === "string" ? paste.trim() : "";
    // Hex already resolved → Connection Profile on Network · all other lookup → Search.
    if (seed) {
      const classified = classifyAddPeerInput(seed);
      if (classified.kind === "hex" && classified.peerPubkey) {
        setScope("people");
        setProfilePeer(classified.peerPubkey);
        setProductStage("connection-profile");
        return;
      }
    }
    if (props.onOpenGlobalSearch) {
      props.onOpenGlobalSearch(seed || undefined);
      return;
    }
    setScope("people");
    setProfilePeer(null);
    if (productStage === "add-contact" || productStage === "connection-profile") {
      setProductStage("directory");
    }
  };

  const onShareMe = () => {
    setScope("people");
    setProfilePeer(null);
    setProductStage("share-me");
    setShareMeRequestId((value) => value + 1);
  };

  const onCreateGroup = () => {
    resetToDirectory();
    setScope("groups");
    setCreateGroupRequestId((value) => value + 1);
  };

  const onJoin = () => {
    resetToDirectory();
    setScope("groups");
    const softFace = props.demoFace !== false;
    setJoinStatus(
      softFace
        ? "Join uses an invite already on this device — paste or Accept from Invitations."
        : "Join uses a local group invite on this device · community directory Pass not claimed · ≠ Soft L3 invent",
    );
  };

  const onOpenTrustFromGroups = () => {
    resetToDirectory();
    setScope("people");
    props.onOpenTrustPeople?.();
  };

  const contactFocus = productStage === "connection-profile";
  const strangerFace = props.demoFace !== false;

  return (
    <section
      className={`network-door network-door--nvd1 network-door--sfi2 network-door--sfi7 network-door--nps1 network-door--nwp1 network-door--pb8v1 product-door product-door-surface${strangerFace ? " network-door--stranger" : ""}`}
      data-testid="network-door"
      data-obscur-visual={`${NETWORK_VISUAL_DONOR_WAVE1_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE2_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE7_STAMP} ${NETWORK_PRODUCT_STAGES_STAMP} ${NETWORK_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-network-visual={NETWORK_VISUAL_DONOR_WAVE1_STAMP}
      data-sfi2={STRANGER_FIRST_IMPRESSION_WAVE2_STAMP}
      data-sfi7={STRANGER_FIRST_IMPRESSION_WAVE7_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-network-stages={NETWORK_PRODUCT_STAGES_STAMP}
      data-nwp1={NETWORK_POLISH_WAVE1_STAMP}
      data-network-scope={scope}
      data-product-stage={productStage}
      data-contact-focus={contactFocus ? "true" : "false"}
    >
      <NetworkDirectoryChromeSurface
        scopes={scopes}
        activeScopeId={scope}
        onScopeChange={(id) => {
          setJoinStatus(null);
          resetToDirectory();
          // One find-people surface: Discovery scope hands off to Search (≠ second lookup invent).
          if (id === "discovery" && props.onOpenGlobalSearch) {
            props.onOpenGlobalSearch();
            setScope("people");
            return;
          }
          setScope(id);
        }}
        searchValue={search}
        onSearchChange={setSearch}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAdd={onAdd}
        onShareMe={onShareMe}
        onCreateGroup={onCreateGroup}
        onJoin={onJoin}
        addDisabled={!props.trustPorts}
        shareMeDisabled={!props.trustPorts || !(props.selfPubkey ?? "").trim()}
        createGroupDisabled={!props.groups?.joinedGroupsPorts}
      >
        <header className="network-stage-header network-stage-header--nwp1" data-testid="network-stage-header">
          <h3 data-testid="network-stage-title">{stageTitle}</h3>
          {productStage === "directory" ? (
            <p className="network-stage-lede muted" data-testid="network-stage-lede">
              {scope === "discovery"
                ? "Find people on Search — paste their OBSCUR friend code or Share Me card."
                : scope === "groups"
                  ? "Rooms and communities on this device."
                  : scope === "manage"
                    ? "Profiles open from the title bar."
                    : "People you trust on this device — not a mutual online roster."}
            </p>
          ) : null}
        </header>

        {isNetworkTrustScope(scope) || productStage !== "directory" ? (
          props.trustPorts ? (
            <>
              {scope === "invitations"
                && props.groups?.joinedGroupsPorts
                && (props.selfPubkey ?? "").trim()
                ? (
                  <GroupInvitePendingInbox
                    selfPubkey={(props.selfPubkey ?? "").trim()}
                    joinedGroupsPorts={props.groups.joinedGroupsPorts}
                    carrier={props.dmCarrier}
                    onChanged={props.onEdgesChanged}
                  />
                )
                : null}
              <TrustDoor
                ports={props.trustPorts}
                selfPubkey={props.selfPubkey}
                selfDisplayName={shareDisplayName}
                selfAvatarUrl={shareAvatarUrl}
                onEdgesChanged={props.onEdgesChanged}
                edgesRefreshRequestId={props.edgesRefreshRequestId}
                embedded
                demoFace={props.demoFace}
                scope={trustScope}
                searchQuery={search}
                onSearchQueryChange={setSearch}
                viewMode={viewMode}
                shareMeRequestId={shareMeRequestId}
                productStage={productStage}
                onProductStageChange={setProductStage}
                profilePeerExternal={profilePeer}
                onProfilePeerChange={setProfilePeer}
                onMessageTrusted={props.onMessageTrusted}
                onOpenGlobalSearch={props.onOpenGlobalSearch}
              />
            </>
          ) : (
            <p className="muted" data-testid="network-trust-missing">
              Trust ports unavailable
            </p>
          )
        ) : null}

        {scope === "groups" && productStage === "directory" ? (
          props.groups ? (
            <GroupsDoor
              {...props.groups}
              embedded
              createOpenRequestId={createGroupRequestId}
              searchQuery={search}
              onOpenTrust={onOpenTrustFromGroups}
            />
          ) : (
            <p className="muted" data-testid="network-groups-missing">
              Groups ports unavailable
            </p>
          )
        ) : null}

        {scope === "discovery" && productStage === "directory" ? (
          <div
            className="network-search-handoff network-honesty-empty"
            data-testid="network-search-handoff"
          >
            <EmptyState
              type="search"
              title="Find people on Search"
              description="Paste an OBSCUR friend code or Share Me card there — names are not a global directory. Messages and communities share the same Search page."
              className="network-search-handoff-empty min-h-[12rem] sm:min-h-[14rem] p-3 sm:p-4"
              actions={props.onOpenGlobalSearch
                ? [{
                  label: "Open Search",
                  onClick: () => props.onOpenGlobalSearch?.(),
                }]
                : undefined}
            />
            {props.onOpenGlobalSearch ? (
              <span className="sr-only" data-testid="network-open-global-search">
                Open Search
              </span>
            ) : null}
          </div>
        ) : null}

        {scope === "manage" && productStage === "directory" ? (
          <div
            className="network-manage-stage network-manage-stage--nwp1 network-honesty-empty"
            data-testid="network-manage-honesty"
            data-sfi2={STRANGER_FIRST_IMPRESSION_WAVE2_STAMP}
            data-obscur-visual={NETWORK_POLISH_WAVE1_STAMP}
          >
            <EmptyState
              type="contacts"
              title="Manage profiles elsewhere"
              description="Multi-profile cards open from the title bar. Advanced management opens from the Profile menu."
              className="network-manage-empty min-h-[12rem] sm:min-h-[14rem] p-3 sm:p-4"
            />
            <p
              className="sr-only"
              data-testid="network-manage-honesty-copy"
              data-lab-soak-panel="true"
            >
              Network manage Pass not claimed · Soft L3 invent not claimed.
            </p>
          </div>
        ) : null}

        {joinStatus ? (
          <p className="pt-status" data-testid="network-join-status" role="status">
            {joinStatus}
          </p>
        ) : null}
      </NetworkDirectoryChromeSurface>
    </section>
  );
}
