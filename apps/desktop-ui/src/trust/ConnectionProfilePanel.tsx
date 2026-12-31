/**
 * NFW2 / pb8v1 — Connection Profile panel (contact page · stranger vs CRM edge).
 * Surface + Trust Safety densify · Soft L3 invent not claimed · ≠ SFU Pass invent · ≠ Search rewrite.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { ConnectionProfileSurface } from "../donor/ConnectionProfileSurface";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { DEFAULT_INVITATION_INTRO } from "../product-faces-wave1";
import {
  NATIVE_FACES_WAVE2_STAMP,
  resolveConnectionProfileCrmState,
  type ConnectionProfileCrmState,
} from "../native-faces-wave2";

/** Wave 12 host stamp · ConnectionProfileSurface already stamps panel chrome. */
export const CONNECTION_PROFILE_PANEL_PB8V1 = PRE_BETA8_VISUAL_PORT_STAMP;
import { RemasterConfirmDialog } from "../shell/RemasterConfirmDialog";
import { classifyAddPeerInput } from "./classify-add-peer-input";
import { ConnectionProfileTrustSafetyChrome } from "./ConnectionProfileTrustSafetyChrome";
import { formatSaveOnlyOutcomeStatus } from "./format-invite-outcome-status";
import { InvitationComposerDialog } from "./InvitationComposerDialog";
import { resolveConnectionProfileFace } from "./connection-profile-resolved-face";
import {
  normalizePeerPubkey,
  resolvePeerDisplayLabel,
  shortPeerLabel,
  type TrustEdgeRow,
  type TrustInviteResult,
  type TrustPorts,
} from "./ports";

const ManageIconBan = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="connection-profile-icon-svg">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.75" />
    <path d="M7 7l10 10" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

const ManageIconRemove = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="connection-profile-icon-svg">
    <path
      d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 11h5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type ConnectionProfilePanelProps = Readonly<{
  open: boolean;
  peerPubkey: string | null;
  /** Optional when opening unresolved vanity Contact (friend-code only). */
  ports?: TrustPorts | null;
  onClose: () => void;
  onChanged?: (status: string) => void;
  /** Invite composer result — plaintext for local dual-window ingest · ≠ Soft L3 Pass. */
  onInviteSent?: (status: string, result?: TrustInviteResult) => void;
  onMessageTrusted?: (peerPubkey: string) => void;
  /** Optional — only when voice stack is live for this peer. */
  onVoiceCallTrusted?: (peerPubkey: string) => void;
  /** nps1 — Network stage page vs overlay dialog. */
  layout?: "overlay" | "stage";
  /**
   * Device-local friend code without a resolved pubkey.
   * Honest stranger Contact · ≠ invent contacts from vanity alone.
   */
  unresolvedFriendCode?: string | null;
  /**
   * Discovery Exact Match / Share Me face hints before CRM edge exists.
   * Prefer edge.displayLabel / edge.avatarUrl when present · ≠ invent contacts.
   */
  resolvedDisplayLabel?: string | null;
  resolvedAvatarUrl?: string | null;
  onPasteDurableShare?: () => void;
  onOpenNetworkPeople?: () => void;
  /**
   * After Add contact resolves a durable share (or OOB-trusts a resolved key).
   * Parent should swap vanity → pubkey face · Soft L3 invent false.
   */
  onContactAdded?: (params: Readonly<{
    peerPubkey: string;
    displayLabel?: string | null;
    avatarUrl?: string | null;
  }>) => void;
  /** Donor Invite to Group — wire when Groups invite ports are live. */
  onInviteToGroup?: (peerPubkey: string) => void;
  /**
   * Optional activity crumb (TPS1 local presence / last-seen).
   * Empty ⇒ honest offline / unknown · Soft L3 invent false.
   */
  presenceLabel?: string | null;
  /**
   * WS1 — pending waiting lane.
   * `sent` (default): Resend · Open · Cancel — no invent Accept on outbound.
   * `received`: Accept primary (Invitations inbox).
   */
  pendingLane?: "sent" | "received";
}>;

const statusCopy = (
  crm: ConnectionProfileCrmState,
  presenceLabel?: string | null,
): Readonly<{ title: string; body: string }> => {
  const activity = (presenceLabel ?? "").trim();
  switch (crm) {
    case "trusted":
      return activity
        ? {
          title: `On this device · ${activity}`,
          body: "Trusted here only. They see you after they Accept your invitation (or add you). Local activity crumbs are not online sync.",
        }
        : {
          title: "On this device · offline",
          body: "Trusted here only. They will not see you or your messages until they Accept an invitation (or add you).",
        };
    case "pending":
      return {
        title: "Invitation pending",
        body: "Waiting for their Accept. Until then they may not see you on their Network.",
      };
    case "muted":
      return {
        title: "Muted",
        body: "Unmute restores messaging on this device.",
      };
    case "blocked":
      return {
        title: "Blocked",
        body: "Unblock clears the gate. Messaging stays off until you connect again.",
      };
    default:
      return {
        title: "Not connected yet",
        body: "Send an invitation so they can Accept. Saving them here only updates this device — they will not see you yet.",
      };
  }
};

export function ConnectionProfilePanel(props: ConnectionProfilePanelProps) {
  const peer = (props.peerPubkey ?? "").trim().toLowerCase();
  const unresolvedFriendCode = (props.unresolvedFriendCode ?? "").trim();
  const isUnresolvedVanity = unresolvedFriendCode.length > 0 && peer.length < 8;
  const open = props.open && (peer.length >= 8 || isUnresolvedVanity);
  const ports = props.ports ?? null;
  const [busy, setBusy] = useState(false);
  const [edge, setEdge] = useState<TrustEdgeRow | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [blockConfirmOpen, setBlockConfirmOpen] = useState(false);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);
  const [localStatus, setLocalStatus] = useState<string | null>(null);
  const [durablePaste, setDurablePaste] = useState("");
  const durablePasteRef = useRef<HTMLTextAreaElement | null>(null);

  const refresh = async (): Promise<void> => {
    if (!peer || !ports) {
      setEdge(null);
      return;
    }
    const rows = await ports.listEdges();
    const match = rows.find((row) => row.peerPubkey.toLowerCase() === peer) ?? null;
    setEdge(match);
  };

  useEffect(() => {
    if (!open) {
      setComposerOpen(false);
      setBlockConfirmOpen(false);
      setLeaveConfirmOpen(false);
      setLocalStatus(null);
      return;
    }
    if (isUnresolvedVanity) {
      setEdge(null);
      setLocalStatus(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        await refresh();
      } catch (error) {
        if (!cancelled) {
          setEdge(null);
          setLocalStatus(error instanceof Error ? error.message : "Profile load failed");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, peer, ports, isUnresolvedVanity]);

  const crmState = isUnresolvedVanity
    ? "stranger"
    : resolveConnectionProfileCrmState(edge?.state);
  const face = useMemo(
    () => resolveConnectionProfileFace({
      edgeDisplayLabel: edge?.displayLabel,
      edgeAvatarUrl: edge?.avatarUrl,
      resolvedDisplayLabel: props.resolvedDisplayLabel,
      resolvedAvatarUrl: props.resolvedAvatarUrl,
    }),
    [
      edge?.displayLabel,
      edge?.avatarUrl,
      props.resolvedDisplayLabel,
      props.resolvedAvatarUrl,
    ],
  );
  const displayName = useMemo(
    () => (
      isUnresolvedVanity
        ? unresolvedFriendCode
        : resolvePeerDisplayLabel(peer, face.displayLabel)
    ),
    [isUnresolvedVanity, unresolvedFriendCode, peer, face.displayLabel],
  );
  const copy = isUnresolvedVanity
    ? {
      title: "Add this contact",
      body: "Friend codes stay local. Paste their Share Me OB2 / contact card / hex below, then Add contact — that resolves the key and trusts them on this device.",
    }
    : statusCopy(crmState, props.presenceLabel);

  useEffect(() => {
    if (!open || !isUnresolvedVanity) {
      setDurablePaste("");
    }
  }, [open, isUnresolvedVanity]);

  const run = async (action: () => Promise<void>, ok: string): Promise<void> => {
    if (!ports) {
      setLocalStatus("Trust ports unavailable");
      return;
    }
    setBusy(true);
    try {
      await action();
      await refresh();
      setLocalStatus(ok);
      props.onChanged?.(ok);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Action failed";
      setLocalStatus(message);
      props.onChanged?.(message);
    } finally {
      setBusy(false);
    }
  };

  const addTrustedContact = async (params: Readonly<{
    peerPubkey: string;
    displayLabel?: string | null;
    avatarUrl?: string | null;
  }>): Promise<void> => {
    if (!ports) {
      throw new Error("Trust ports unavailable");
    }
    const peerPubkey = normalizePeerPubkey(params.peerPubkey);
    if (peerPubkey.length < 8) {
      throw new Error("Durable share required (OB2 / card / hex)");
    }
    const label = (params.displayLabel ?? "").trim()
      || (isUnresolvedVanity ? unresolvedFriendCode : "");
    const avatarUrl = (params.avatarUrl ?? "").trim();
    await ports.upsertPeer({ peerPubkey, state: "trusted" });
    if (ports.setPeerLabel && (label || avatarUrl)) {
      await ports.setPeerLabel({
        peerPubkey,
        ...(label ? { label } : {}),
        ...(avatarUrl ? { avatarUrl } : { avatarUrl: null }),
      });
    }
    props.onContactAdded?.({
      peerPubkey,
      displayLabel: label || null,
      avatarUrl: avatarUrl || null,
    });
  };

  const focusDurablePaste = (status: string): void => {
    setLocalStatus(status);
    window.requestAnimationFrame(() => {
      durablePasteRef.current?.focus();
      durablePasteRef.current?.select();
    });
  };

  const addFromDurableText = (raw: string): "added" | "sealed" | "invalid" => {
    const classified = classifyAddPeerInput(raw);
    if (classified.kind === "sealed") {
      return "sealed";
    }
    if (classified.kind !== "hex" || !classified.peerPubkey) {
      return "invalid";
    }
    void run(async () => {
      await addTrustedContact({
        peerPubkey: classified.peerPubkey!,
        displayLabel: classified.peerLabel ?? unresolvedFriendCode,
        avatarUrl: classified.peerAvatarUrl,
      });
      setDurablePaste("");
    }, `Contact added · ${shortPeerLabel(classified.peerPubkey)}`);
    return "added";
  };

  const onAddContactFromDurablePaste = (): void => {
    if (!ports) {
      setLocalStatus("Trust ports unavailable");
      return;
    }
    const trimmed = durablePaste.trim();
    if (trimmed) {
      const outcome = addFromDurableText(trimmed);
      if (outcome === "added") {
        return;
      }
      focusDurablePaste(
        outcome === "sealed"
          ? "Paste a Share Me OB2 / card / hex here — sealed invites use Search ingest"
          : classifyAddPeerInput(trimmed).deferredHint === "vanity"
            ? "That is still a friend code — paste their Share Me OB2 / card / hex"
            : "Paste a valid Share Me OB2, contact card, or 64-char hex",
      );
      return;
    }
    // Empty field — pull Share Me from clipboard (Copy OB2 → Add contact).
    void (async () => {
      try {
        const clip = (await navigator.clipboard?.readText?.())?.trim() ?? "";
        if (clip) {
          const outcome = addFromDurableText(clip);
          if (outcome === "added") {
            setDurablePaste(clip);
            return;
          }
        }
      } catch {
        // clipboard permission / unavailable
      }
      focusDurablePaste(
        "Paste their Share Me OB2 / contact card / hex above, then Add contact",
      );
    })();
  };

  const primaryAction = (() => {
    if (isUnresolvedVanity) {
      return (
        <Button
          type="button"
          className="bg-gradient-primary connection-profile-cta"
          data-testid="connection-profile-add-contact"
          disabled={busy || !ports}
          onClick={onAddContactFromDurablePaste}
        >
          Add contact
        </Button>
      );
    }
    if (crmState === "stranger") {
      return (
        <Button
          type="button"
          className="bg-gradient-primary connection-profile-cta"
          data-testid="connection-profile-send-invitation"
          disabled={busy || !ports}
          onClick={() => setComposerOpen(true)}
        >
          Send invitation
        </Button>
      );
    }
    if (crmState === "pending") {
      const lane = props.pendingLane ?? "sent";
      if (lane === "received") {
        return (
          <Button
            type="button"
            className="bg-gradient-primary connection-profile-cta"
            data-testid="connection-profile-accept"
            disabled={busy}
            onClick={() => {
              void run(async () => {
                await ports!.acceptTrustInvite(peer);
              }, `Accepted ${shortPeerLabel(peer)} · trusted`);
            }}
          >
            Accept invitation
          </Button>
        );
      }
      return (
        <Button
          type="button"
          className="bg-gradient-primary connection-profile-cta"
          data-testid="connection-profile-resend-invitation"
          disabled={busy || !ports}
          onClick={() => setComposerOpen(true)}
        >
          Resend invitation
        </Button>
      );
    }
    if (crmState === "trusted" || crmState === "muted") {
      return (
        <Button
          type="button"
          className="bg-gradient-primary connection-profile-cta"
          data-testid="connection-profile-message"
          disabled={busy}
          onClick={() => {
            if (props.onMessageTrusted) {
              props.onMessageTrusted(peer);
              props.onClose();
              return;
            }
            props.onChanged?.("Open Chats to message this contact");
            props.onClose();
          }}
        >
          Message
        </Button>
      );
    }
    return (
      <Button
        type="button"
        className="bg-gradient-primary connection-profile-cta"
        data-testid="connection-profile-unblock"
        disabled={busy}
        onClick={() => {
          void run(async () => {
            await ports!.unblockPeer(peer);
          }, `Unblocked ${shortPeerLabel(peer)}`);
        }}
      >
        Unblock
      </Button>
    );
  })();

  const secondaryActions = isUnresolvedVanity ? (
    <>
      <Button
        type="button"
        variant="ghost"
        className="connection-profile-cta connection-profile-cta--secondary"
        data-testid="connection-profile-paste-durable"
        disabled={busy}
        onClick={() => {
          props.onClose();
          props.onPasteDurableShare?.();
        }}
      >
        Paste in Search
      </Button>
      <Button
        type="button"
        variant="ghost"
        className="connection-profile-cta connection-profile-cta--secondary"
        data-testid="connection-profile-open-network"
        disabled={busy}
        onClick={() => {
          props.onClose();
          props.onOpenNetworkPeople?.();
        }}
      >
        Open Network
      </Button>
    </>
  ) : (
    <>
      {crmState === "stranger" ? (
        <Button
          type="button"
          variant="ghost"
          className="connection-profile-cta connection-profile-cta--secondary"
          data-testid="connection-profile-add-contact"
          disabled={busy || !ports}
          title="Saves them on this device only — they will not see you until they Accept"
          onClick={() => {
            void run(async () => {
              await addTrustedContact({
                peerPubkey: peer,
                displayLabel: face.displayLabel,
                avatarUrl: face.avatarUrl,
              });
            }, formatSaveOnlyOutcomeStatus(
              face.displayLabel?.trim() || shortPeerLabel(peer),
            ));
          }}
        >
          Save on this device
        </Button>
      ) : null}
      {crmState === "pending" && (props.pendingLane ?? "sent") === "received" ? (
        <Button
          type="button"
          variant="ghost"
          className="connection-profile-cta connection-profile-cta--secondary"
          data-testid="connection-profile-resend-invitation"
          disabled={busy || !ports}
          onClick={() => setComposerOpen(true)}
        >
          Resend invitation
        </Button>
      ) : null}
      {crmState === "pending" && (props.pendingLane ?? "sent") === "sent" ? (
        <Button
          type="button"
          variant="outline"
          className="connection-profile-cta connection-profile-cta--secondary"
          data-testid="connection-profile-open-network"
          disabled={busy}
          onClick={() => {
            props.onClose();
            props.onOpenNetworkPeople?.();
          }}
        >
          Open Network
        </Button>
      ) : null}
      {crmState === "trusted" || crmState === "muted" ? (
        <>
          <Button
            type="button"
            variant="outline"
            className="connection-profile-cta connection-profile-cta--secondary"
            data-testid="connection-profile-send-invitation"
            disabled={busy || !ports}
            title="Invite them so they can Accept and see you on their device"
            onClick={() => setComposerOpen(true)}
          >
            Send invitation
          </Button>
          <Button
            type="button"
            variant="outline"
            className="connection-profile-cta connection-profile-cta--voice"
            data-testid="connection-profile-voice"
            disabled={busy || !props.onVoiceCallTrusted}
            title={
              props.onVoiceCallTrusted
                ? "Start a 1:1 voice call"
                : "Open the chat first to place a voice call"
            }
            onClick={() => {
              if (!props.onVoiceCallTrusted) {
                setLocalStatus("Open a chat first to place a voice call");
                return;
              }
              props.onVoiceCallTrusted(peer);
              props.onClose();
            }}
          >
            Voice call
          </Button>
          <Button
            type="button"
            variant="outline"
            className="connection-profile-cta connection-profile-cta--invite"
            data-testid="connection-profile-invite-group"
            disabled={busy || !props.onInviteToGroup}
            title={
              props.onInviteToGroup
                ? "Invite to a group on this device"
                : "Group invite opens when Groups invite is wired"
            }
            onClick={() => {
              if (!props.onInviteToGroup) {
                setLocalStatus("Group invite not wired on this face yet");
                return;
              }
              props.onInviteToGroup(peer);
            }}
          >
            Invite to Group
          </Button>
        </>
      ) : null}
      {crmState === "muted" ? (
        <Button
          type="button"
          variant="outline"
          className="connection-profile-cta"
          data-testid="connection-profile-unmute"
          disabled={busy || !ports}
          onClick={() => {
            void run(async () => {
              await ports!.unmutePeer(peer);
            }, `Unmuted ${shortPeerLabel(peer)} · trusted`);
          }}
        >
          Unmute
        </Button>
      ) : null}
    </>
  );

  const managementActions = isUnresolvedVanity ? (
    <p className="muted connection-profile-manage-empty" data-testid="connection-profile-manage-hint">
      Paste their current Share Me in the field above, then Add contact. Vanity alone never invents a key — after recreate, old keys stay dead until replaced.
    </p>
  ) : (
    <>
      {crmState !== "blocked" ? (
        <button
          type="button"
          className="connection-profile-manage-row"
          data-testid="connection-profile-block"
          disabled={busy || !ports}
          onClick={() => setBlockConfirmOpen(true)}
        >
          <span className="connection-profile-manage-icon" aria-hidden>
            <ManageIconBan />
          </span>
          <span className="connection-profile-manage-copy">
            <span className="connection-profile-manage-title">Block user</span>
            <span className="connection-profile-manage-body">
              Stop receiving messages from this user.
            </span>
          </span>
        </button>
      ) : null}
      {crmState === "trusted" || crmState === "muted" ? (
        <button
          type="button"
          className="connection-profile-manage-row"
          data-testid="connection-profile-leave"
          disabled={busy || !ports}
          onClick={() => setLeaveConfirmOpen(true)}
        >
          <span className="connection-profile-manage-icon" aria-hidden>
            <ManageIconRemove />
          </span>
          <span className="connection-profile-manage-copy">
            <span className="connection-profile-manage-title">Remove connection</span>
            <span className="connection-profile-manage-body">
              Clears them on this device and notifies theirs. Offline peers keep you until they remove you too.
            </span>
          </span>
        </button>
      ) : null}
      {crmState === "pending" ? (
        <button
          type="button"
          className="connection-profile-manage-row"
          data-testid="connection-profile-cancel-invite"
          disabled={busy || !ports}
          onClick={() => {
            void run(async () => {
              await ports!.removePeer(peer);
            }, (props.pendingLane ?? "sent") === "sent"
              ? `Cancelled invite to ${shortPeerLabel(peer)}`
              : `Ignored ${shortPeerLabel(peer)} · pending cleared`);
          }}
        >
          <span className="connection-profile-manage-icon" aria-hidden>
            <ManageIconRemove />
          </span>
          <span className="connection-profile-manage-copy">
            <span className="connection-profile-manage-title">
              {(props.pendingLane ?? "sent") === "sent" ? "Cancel invite" : "Ignore invitation"}
            </span>
            <span className="connection-profile-manage-body">
              {(props.pendingLane ?? "sent") === "sent"
                ? "Stops waiting on this device. They keep any request they already received until they clear it."
                : "Clear the request without blocking."}
            </span>
          </span>
        </button>
      ) : null}
      {crmState === "stranger" ? (
        <p className="muted connection-profile-manage-empty" data-testid="connection-profile-manage-hint">
          Send invitation is the mutual path — they Accept, then both sides see each other. Save on this device only updates your Network; they will not see you or your messages until they Accept (or add you).
        </p>
      ) : null}
      {crmState === "trusted" || crmState === "muted" ? (
        <p className="muted connection-profile-manage-empty" data-testid="connection-profile-local-trust-hint">
          Trusted on this device only until they Accept. Use Send invitation if they still do not see you.
        </p>
      ) : null}
    </>
  );

  return (
    <>
      <ConnectionProfileSurface
        open={open}
        busy={busy}
        displayName={displayName}
        peerPubkey={isUnresolvedVanity ? unresolvedFriendCode : peer}
        crmState={crmState}
        statusTitle={copy.title}
        statusBody={copy.body}
        layout={props.layout}
        identityMode={isUnresolvedVanity ? "friend-code" : "pubkey"}
        handleText={isUnresolvedVanity ? unresolvedFriendCode : undefined}
        avatarUrl={isUnresolvedVanity ? null : face.avatarUrl}
        onClose={props.onClose}
        onCopyPubkey={() => {
          void (async () => {
            const value = isUnresolvedVanity ? unresolvedFriendCode : peer;
            try {
              await navigator.clipboard?.writeText(value);
              setLocalStatus(isUnresolvedVanity ? "Copied friend code" : "Copied key");
            } catch {
              setLocalStatus("Copy unavailable");
            }
          })();
        }}
        onCopyLink={isUnresolvedVanity ? undefined : () => {
          void (async () => {
            try {
              await navigator.clipboard?.writeText(peer);
              setLocalStatus("Copied profile key as link seed");
            } catch {
              setLocalStatus("Copy unavailable");
            }
          })();
        }}
        trustSafety={isUnresolvedVanity ? undefined : (
          <ConnectionProfileTrustSafetyChrome
            peerPubkey={peer}
            crmState={crmState}
          />
        )}
        heroExtra={isUnresolvedVanity ? (
          <div
            className={`connection-profile-durable-slot connection-profile-durable-slot--${CONNECTION_PROFILE_PANEL_PB8V1}`}
            data-testid="connection-profile-durable-slot"
            data-pb8v1={CONNECTION_PROFILE_PANEL_PB8V1}
          >
            <p className="connection-profile-durable-label" id="connection-profile-durable-label">
              Their Share Me
            </p>
            <textarea
              ref={durablePasteRef}
              id="connection-profile-durable-paste"
              className="connection-profile-durable-paste"
              data-testid="connection-profile-durable-paste"
              aria-labelledby="connection-profile-durable-label"
              placeholder="Paste OB2 / contact card / hex…"
              value={durablePaste}
              disabled={busy || !ports}
              rows={3}
              onChange={(event) => setDurablePaste(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                  event.preventDefault();
                  onAddContactFromDurablePaste();
                }
              }}
            />
            <p className="connection-profile-durable-hint" data-testid="connection-profile-durable-hint">
              Ask them for Share Me → Copy OB2 or card. Ctrl/⌘+Enter adds.
            </p>
          </div>
        ) : undefined}
        primaryAction={primaryAction}
        secondaryActions={secondaryActions}
        managementActions={managementActions}
        footer={localStatus ? (
          <p
            className="muted connection-profile-footer-status"
            data-testid="connection-profile-footer-status"
            data-native-faces={NATIVE_FACES_WAVE2_STAMP}
            role="status"
          >
            {localStatus}
          </p>
        ) : null}
      />
      {ports && !isUnresolvedVanity ? (
        <InvitationComposerDialog
          open={composerOpen}
          ports={ports}
          recipientName={displayName}
          recipientPubkey={peer}
          resolvedVia={`Contact · ${crmState}`}
          defaultIntro={DEFAULT_INVITATION_INTRO}
          onClose={() => setComposerOpen(false)}
          onSent={(message, result) => {
            setComposerOpen(false);
            setLocalStatus(message);
            props.onInviteSent?.(message, result);
            props.onChanged?.(message);
            void refresh();
          }}
        />
      ) : null}
      {ports && !isUnresolvedVanity ? (
        <RemasterConfirmDialog
          isOpen={blockConfirmOpen}
          onClose={() => setBlockConfirmOpen(false)}
          onConfirm={async () => {
            setBlockConfirmOpen(false);
            await run(async () => {
              await ports.setBlocked(peer);
            }, `Blocked ${shortPeerLabel(peer)}`);
          }}
          title="Block this contact?"
          description="They will not be able to message you on this device until you unblock."
          confirmLabel="Block"
          cancelLabel="Cancel"
          variant="danger"
          isLoading={busy}
          contentTestId="connection-profile-block-confirm"
          titleTestId="connection-profile-block-confirm-title"
          descriptionTestId="connection-profile-block-confirm-body"
          confirmTestId="connection-profile-block-confirm-yes"
          cancelTestId="connection-profile-block-confirm-no"
        />
      ) : null}
      {ports && !isUnresolvedVanity ? (
        <RemasterConfirmDialog
          isOpen={leaveConfirmOpen}
          onClose={() => setLeaveConfirmOpen(false)}
          onConfirm={async () => {
            setLeaveConfirmOpen(false);
            await run(async () => {
              await ports.leavePeer(peer);
            }, `Removed ${shortPeerLabel(peer)} · notified their device`);
            props.onClose();
          }}
          title="Remove this connection?"
          description="Removes them from this device and notifies theirs to drop you. If they are offline, they keep you until they remove you too — both sides must clear for a full break."
          confirmLabel="Remove"
          cancelLabel="Cancel"
          variant="danger"
          isLoading={busy}
          contentTestId="connection-profile-leave-confirm"
          titleTestId="connection-profile-leave-confirm-title"
          descriptionTestId="connection-profile-leave-confirm-body"
          confirmTestId="connection-profile-leave-confirm-yes"
          cancelTestId="connection-profile-leave-confirm-no"
        />
      ) : null}
    </>
  );
}
