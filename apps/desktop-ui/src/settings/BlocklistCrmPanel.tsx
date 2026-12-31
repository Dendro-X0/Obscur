/**
 * NFW3 / Phase N3 — Settings blocklist CRM face (Trust ports · protocol-agnostic).
 * Device-local bar · global bot / shared farm Pass not offered · Soft L3 invent false.
 */

import { useCallback, useEffect, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { NATIVE_FACES_WAVE3_STAMP } from "../native-faces-wave3";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  resolvePeerDisplayLabel,
  shortPeerLabel,
  type TrustEdgeRow,
  type TrustPorts,
} from "../trust/ports";
import { SettingsSectionCard } from "./SettingsSectionCard";

export type BlocklistCrmPanelProps = Readonly<{
  ports: TrustPorts;
}>;

export function BlocklistCrmPanel(props: BlocklistCrmPanelProps) {
  const [rows, setRows] = useState<ReadonlyArray<TrustEdgeRow>>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const refresh = useCallback(async (): Promise<void> => {
    const edges = await props.ports.listEdges();
    setRows(edges.filter((row) => row.state === "blocked"));
  }, [props.ports]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        await refresh();
        if (!cancelled) {
          setStatus(null);
        }
      } catch (error) {
        if (!cancelled) {
          setRows([]);
          setStatus(error instanceof Error ? error.message : "Blocklist load failed");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh]);

  return (
    <SettingsSectionCard
      title="Blocklist"
      testId="settings-blocklist-crm"
      titleTestId="settings-blocklist-crm-title"
    >
      <div
        className={`settings-blocklist-crm settings-blocklist-crm--nfw3 settings-blocklist-crm--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-testid="settings-blocklist-crm-panel"
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
        data-native-faces={NATIVE_FACES_WAVE3_STAMP}
      >
        <p className="muted settings-theme-lede" data-testid="settings-blocklist-crm-lede">
          Device-local blocks — part of the local anti-abuse bar. Unblock clears the gate without resurrecting trusted.
          Global shared blocklist / bot farm Pass is not offered.
        </p>
        <p
          className="muted"
          data-testid="settings-blocklist-crm-honesty"
          data-lab-soak-panel="true"
        >
          Messages never invent contacts · Soft L3 invent not claimed · protocol-agnostic · global bot Pass not offered
        </p>

        {rows.length === 0 ? (
          <p className="muted" data-testid="settings-blocklist-crm-empty">
            No blocked peers on this device.
          </p>
        ) : (
          <ul className="settings-blocklist-crm-list" data-testid="settings-blocklist-crm-list">
            {rows.map((row) => {
              const label = resolvePeerDisplayLabel(row.peerPubkey, row.displayLabel);
              return (
                <li
                  key={row.peerPubkey}
                  className="settings-blocklist-crm-row"
                  data-testid="settings-blocklist-crm-row"
                  data-peer-pubkey={row.peerPubkey}
                >
                  <div className="settings-blocklist-crm-row-copy">
                    <strong data-testid="settings-blocklist-crm-label">{label}</strong>
                    <span className="muted" data-testid="settings-blocklist-crm-pubkey">
                      {shortPeerLabel(row.peerPubkey)}
                    </span>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid={`settings-blocklist-unblock-${row.peerPubkey}`}
                    disabled={busy}
                    onClick={() => {
                      void (async () => {
                        setBusy(true);
                        try {
                          await props.ports.unblockPeer(row.peerPubkey);
                          await refresh();
                          setStatus(
                            `Unblocked ${shortPeerLabel(row.peerPubkey)} · not trusted (no auto-resurrect)`,
                          );
                        } catch (error) {
                          setStatus(
                            error instanceof Error ? error.message : "Unblock failed",
                          );
                        } finally {
                          setBusy(false);
                        }
                      })();
                    }}
                  >
                    Unblock
                  </Button>
                </li>
              );
            })}
          </ul>
        )}

        {status ? (
          <p className="muted" data-testid="settings-blocklist-crm-status" role="status">
            {status}
          </p>
        ) : null}
      </div>
    </SettingsSectionCard>
  );
}
