import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import {
  resolvePeerDisplayLabel,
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
import { TrustEmptyState } from "./TrustEmptyState";
import { TrustProductHeader } from "./TrustProductHeader";
import { TrustSummaryStrip } from "./TrustSummaryStrip";

/**
 * PT1 / PT3 / M1a / R4 / R9 / R55 / R74 / R100 / R206 / S2 — Trust product door
 * (CRM + peer demote + local labels + filter + sort + edges count copy).
 * DM ≠ contact · Nostr non-owner · Remaster Soft L3 CRM sticky + R9a peer demote ≠ Soft L3 Fixed.
 * Local labels ≠ Continuity invent · ≠ Soft L3 invent · S2 stamp ≠ Soft L3 Fixed invent.
 */

export type TrustDoorProps = Readonly<{
  ports: TrustPorts;
  selfPubkey?: string;
  onEdgesChanged?: () => void;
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
  const [edges, setEdges] = useState<ReadonlyArray<TrustEdgeRow>>([]);
  const [peerPubkey, setPeerPubkey] = useState("");
  const [invitePaste, setInvitePaste] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [lastInvitePlaintext, setLastInvitePlaintext] = useState<string | null>(null);
  const [labelDrafts, setLabelDrafts] = useState<Record<string, string>>({});
  const [edgesFilter, setEdgesFilter] = useState("");
  const [edgesSort, setEdgesSort] = useState<TrustEdgesSort>("name-asc");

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

  const onAddTrusted = async (event: FormEvent) => {
    event.preventDefault();
    const peer = peerPubkey.trim();
    if (peer.length < 8) {
      setStatus("Peer pubkey required (hex)");
      return;
    }
    setBusy(true);
    try {
      await props.ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
      setPeerPubkey("");
      await afterMutate("Trusted peer added · local CRM (≠ Nostr auto-contact · ≠ Soft L3)");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Add failed");
    } finally {
      setBusy(false);
    }
  };

  const onSendInvite = async () => {
    const peer = peerPubkey.trim();
    if (peer.length < 8) {
      setStatus("Peer pubkey required (hex)");
      return;
    }
    setBusy(true);
    try {
      const result = await props.ports.sendTrustRequest(peer);
      setPeerPubkey("");
      setLastInvitePlaintext(result.plaintext ?? null);
      const delivery = result.deliveryStatus === "accepted"
        ? "H-dc home accepted (≠ delivered)"
        : result.deliveryStatus === "failed"
          ? "CRM pending · H-dc deliver failed"
          : "CRM pending · local invite";
      await afterMutate(`Trust invite sent · ${delivery} · Soft L3 paused`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Invite failed");
    } finally {
      setBusy(false);
    }
  };

  const onIngestInvite = async (event: FormEvent) => {
    event.preventDefault();
    if (!props.ports.ingestTrustInvitePlaintext) {
      setStatus("Invite ingest unavailable");
      return;
    }
    setBusy(true);
    try {
      const result = await props.ports.ingestTrustInvitePlaintext(invitePaste);
      if (!result) {
        // Lifecycle cancel applies demote and returns null (≠ trust invite).
        if (invitePaste.trim().startsWith("obscur.trust.lifecycle.v1:")) {
          setInvitePaste("");
          await afterMutate("Peer demote · lifecycle cancel applied · Soft L3 paused");
          return;
        }
        setStatus("Not a trust invite (chat text refused · DM ≠ contact)");
        return;
      }
      setInvitePaste("");
      await afterMutate(`Ingested invite · ${result.edge.state} · Soft L3 paused`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Ingest failed");
    } finally {
      setBusy(false);
    }
  };

  const onSaveLabel = (peerPubkey: string) => {
    if (!props.ports.setPeerLabel) {
      setStatus("Local labels unavailable");
      return;
    }
    const label = (labelDrafts[peerPubkey] ?? "").trim();
    setBusy(true);
    void (async () => {
      try {
        await props.ports.setPeerLabel!({ peerPubkey, label });
        await afterMutate(
          label
            ? `Label “${label}” saved locally · Soft L3 invent not claimed · ≠ Continuity invent`
            : `Label cleared · Soft L3 invent not claimed · ≠ Continuity invent`,
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Label save failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const renderRow = (row: TrustEdgeRow) => (
    <li key={row.peerPubkey} data-testid={`trust-edge-${row.peerPubkey}`}>
      <div className="trust-edge-main">

        <strong data-testid={`trust-edge-label-${row.peerPubkey}`}>
          {resolvePeerDisplayLabel(row.peerPubkey, row.displayLabel)}
        </strong>

        <span className="muted" data-testid="trust-edge-state"> ·{row.state}</span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-testid={`trust-copy-${row.peerPubkey}`}
          onClick={() => {
            void (async () => {
              const ok = await copyText(row.peerPubkey);
              setStatus(ok ? `Copied ${shortPeerLabel(row.peerPubkey)}` : "Copy unavailable");
            })();
          }}
        >
          Copy
        </Button>

      </div>
      {props.ports.setPeerLabel ? (
        <>
        <form
          className="auth-form trust-label-form"
          data-testid="trust-label-form"
          data-peer-pubkey={row.peerPubkey}
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            onSaveLabel(row.peerPubkey);
          }}
        >
          <div className="auth-field">
            <Label htmlFor={`trust-label-input-${row.peerPubkey}`} data-testid="trust-label-input-label">Local label</Label>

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
            />
            <span className="sr-only" data-testid="trust-label-input-placeholder">Display name on this device</span>
            </div>
          <div className="auth-actions">
            <Button
              type="submit"
              size="sm"
              data-testid="trust-label-submit"
              data-peer-pubkey={row.peerPubkey}
              disabled={busy}
            >
              Save label
            </Button>

          </div>
        </form></>
      ) : null}
      <div className="trust-edge-actions">
        {row.state === "pending" ? (
          <><Button
            type="button"
            size="sm"
            data-testid={`trust-accept-${row.peerPubkey}`}
            onClick={() => {
              void (async () => {
                const result = await props.ports.acceptTrustInvite(row.peerPubkey);
                setLastInvitePlaintext(result.plaintext ?? null);
                await afterMutate(`Accepted ${shortPeerLabel(row.peerPubkey)} · trusted`);
              })();
            }}
          >
            Accept
          </Button>

          </>
        ) : null}
        {row.state === "trusted" || row.state === "pending" ? (
          <><Button
            type="button"
            variant="outline"
            size="sm"
            data-testid={`trust-mute-${row.peerPubkey}`}
            onClick={() => {
              void (async () => {
                await props.ports.mutePeer(row.peerPubkey);
                await afterMutate(`Muted ${shortPeerLabel(row.peerPubkey)}`);
              })();
            }}
          >
            Mute
          </Button>

          </>
        ) : null}
        {row.state === "muted" ? (
          <><Button
            type="button"
            size="sm"
            data-testid={`trust-unmute-${row.peerPubkey}`}
            onClick={() => {
              void (async () => {
                await props.ports.unmutePeer(row.peerPubkey);
                await afterMutate(`Unmuted ${shortPeerLabel(row.peerPubkey)} · trusted`);
              })();
            }}
          >
            Unmute
          </Button>

          </>
        ) : null}
        {row.state !== "blocked" ? (
          <><Button
            type="button"
            variant="outline"
            size="sm"
            data-testid={`trust-block-${row.peerPubkey}`}
            onClick={() => {
              void (async () => {
                await props.ports.setBlocked(row.peerPubkey);
                await afterMutate(`Blocked ${shortPeerLabel(row.peerPubkey)}`);
              })();
            }}
          >
            Block
          </Button>

          </>
        ) : (
          <>
          <Button
            type="button"
            size="sm"
            data-testid={`trust-unblock-${row.peerPubkey}`}
            onClick={() => {
              void (async () => {
                await props.ports.unblockPeer(row.peerPubkey);
                await afterMutate(
                  `Unblocked ${shortPeerLabel(row.peerPubkey)} · not trusted (no auto-resurrect)`,
                );
              })();
            }}
          >
            Unblock
          </Button>

          </>
        )}
        {row.state === "trusted" ? (
          <><Button
            type="button"
            variant="outline"
            size="sm"
            data-testid={`trust-leave-${row.peerPubkey}`}
            onClick={() => {
              void (async () => {
                await props.ports.leavePeer(row.peerPubkey);
                await afterMutate(`Left ${shortPeerLabel(row.peerPubkey)} · reconnect via invite`);
              })();
            }}
          >
            Leave
          </Button>

          </>
        ) : null}
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-testid={`trust-remove-${row.peerPubkey}`}
          onClick={() => {
            void (async () => {
              await props.ports.removePeer(row.peerPubkey);
              await afterMutate(`Removed ${shortPeerLabel(row.peerPubkey)}`);
            })();
          }}
        >
          Remove
        </Button>

      </div>
    </li>
  );

  const renderSection = (
    id: string,
    title: string,
    rows: ReadonlyArray<TrustEdgeRow>,
  ) => (
    <div className="trust-section" data-testid={`trust-section-${id}`}>
      <h3>
        <span data-testid="trust-section-title">{title}</span> 
        <span className="muted" data-testid="trust-section-count">({rows.length})</span>
      </h3>
      <ul data-testid={`trust-edge-list-${id}`} className="trust-edge-list">
        {rows.length === 0 ? (
          <>
            <li className="muted" data-testid="trust-section-none">None</li>
            </>
        ) : (
          rows.map(renderRow)
        )}
      </ul>
    </div>
  );

  const showingCount = sections.pending.length
    + sections.trusted.length
    + sections.muted.length
    + sections.blocked.length;
  const filterActive = Boolean(edgesFilter.trim());
  const showTrustEmpty = edges.length === 0 || (filterActive && showingCount === 0);

  return (
    <section className="trust-door product-door product-door-surface" data-testid="trust-door" data-obscur-visual={S2_VISUAL_STAMP}>
      <TrustProductHeader />
      <TrustSummaryStrip
        edgeCount={edges.length}
        showingCount={showingCount}
        filterActive={filterActive}
      />

      <header>
        <h2 data-testid="trust-door-title">Trust</h2>
        <p className="lede" data-testid="trust-door-lede">
          People you trust live here — not everyone you message. Invite, block, and leave stick on
          this device. Messages never invent contacts.
        </p>
        </header>
      <SoftL3FixedReadinessPanel />
      <SoftL3ContactReadinessPanel />

      <div className="auth-actions">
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
          Refresh edges
        </Button>

      </div>
      <div className="auth-field">
        <Label htmlFor="trust-edges-filter" data-testid="trust-edges-filter-label">Filter contacts</Label>

        <Input
          id="trust-edges-filter"
          data-testid="trust-edges-filter"
          value={edgesFilter}
          onChange={(event) => setEdgesFilter(event.target.value)}
          placeholder="Label or pubkey…"
          disabled={busy}
          spellCheck={false}
        />
        <span className="sr-only" data-testid="trust-edges-filter-placeholder">Label or pubkey…</span>
        {edgesFilter.trim() ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="trust-edges-filter-clear"
            disabled={busy}
            onClick={() => setEdgesFilter("")}
          >
            Clear contacts filter
          </Button>
        ) : null}

        <p className="muted" data-testid="trust-edges-count">
          Showing:{" "}
          {sections.pending.length
            + sections.trusted.length
            + sections.muted.length
            + sections.blocked.length}
          {" · CRM edges only · invent contacts from messages not claimed"}
        </p>

      </div>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="trust-edges-sort"
          data-sort={edgesSort}
          disabled={busy}
          onClick={() => setEdgesSort((value) => nextTrustEdgesSort(value))}
        >
          Sort: {trustEdgesSortLabel(edgesSort)}
        </Button>

      </div>

      {selfPubkey ? (
        <div
          className="trust-self"
          data-testid="trust-self-pubkey"
          data-self-pubkey={selfPubkey}
        >

          <span className="muted" data-testid="trust-self-pubkey-caption">Your pubkey</span>
          <code data-testid="trust-self-pubkey-code">{shortPeerLabel(selfPubkey)}</code>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="trust-self-pubkey-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyText(selfPubkey);
                setStatus(ok ? "Copied your pubkey" : "Copy unavailable");
              })();
            }}
          >
            Copy pubkey
          </Button>
          </div>
      ) : null}

      <form className="auth-form" onSubmit={(event) => void onAddTrusted(event)}>
        <h3 data-testid="trust-add-peer-title">Add peer / invite</h3>
        <div className="auth-field">
          <Label htmlFor="trust-peer-pubkey" data-testid="trust-peer-pubkey-label">Peer public key (hex)</Label>

          <Input
            id="trust-peer-pubkey"
            data-testid="trust-peer-pubkey"
            value={peerPubkey}
            onChange={(event) => setPeerPubkey(event.target.value)}
            placeholder="64-char hex pubkey"
            disabled={busy}
            spellCheck={false}
          />
          <span className="sr-only" data-testid="trust-peer-pubkey-placeholder">64-char hex pubkey</span>
          </div>
        <div className="auth-actions">

          <Button type="submit" data-testid="trust-add-trusted" disabled={busy}>
            {busy ? "Saving…" : "Add as trusted"}
          </Button>

          <Button
            type="button"
            variant="outline"
            data-testid="trust-send-invite"
            disabled={busy}
            onClick={() => void onSendInvite()}
          >
            Send H-dc invite
          </Button>

        </div>
      </form>

      {props.ports.ingestTrustInvitePlaintext ? (
        <form className="auth-form" onSubmit={(event) => void onIngestInvite(event)}>
          <h3 data-testid="trust-paste-invite-title">Paste invite</h3>
          <div className="auth-field">
            <Label htmlFor="trust-invite-paste" data-testid="trust-invite-paste-label">Sealed invite plaintext</Label>

            <Input
              id="trust-invite-paste"
              data-testid="trust-invite-paste"
              value={invitePaste}
              onChange={(event) => setInvitePaste(event.target.value)}
              placeholder="obscur.trust.invite.v1:…"
              disabled={busy}
              spellCheck={false}
            />
            <span className="sr-only" data-testid="trust-invite-paste-placeholder">obscur.trust.invite.v1:…</span>
            </div>
          <div className="auth-actions">

<Button type="submit" variant="outline" data-testid="trust-ingest-invite" disabled={busy}>
              Ingest invite
            </Button>

          </div>
        </form>
      ) : null}

      {showTrustEmpty ? (
        <TrustEmptyState
          filterActive={filterActive && edges.length > 0}
          addPeerAvailable
          onFocusAddPeer={() => {
            const input = document.getElementById("trust-peer-pubkey");
            if (input instanceof HTMLElement) {
              input.focus();
              input.scrollIntoView({ block: "nearest", behavior: "smooth" });
            }
          }}
        />
      ) : (
        <>
          {renderSection("pending", "Pending", sections.pending)}
          {renderSection("trusted", "Trusted", sections.trusted)}
          {renderSection("muted", "Muted", sections.muted)}
          {renderSection("blocked", "Blocked", sections.blocked)}
        </>
      )}

      {status ? (
        <div className="auth-actions">
          <p className="pt-status" data-testid="trust-status">{status}</p>

        </div>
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
