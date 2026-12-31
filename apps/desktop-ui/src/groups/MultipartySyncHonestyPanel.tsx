/**
 * R5m — remaster multiparty wire honesty (Groups door).
 * Run wire soak · multipartySyncClaimable always false · ≠ live mesh invent.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import {
  createRemasterMultipartyWire,
  runRemasterMultipartyWireSoak,
  type RemasterMultipartyWire,
  type RemasterMultipartyWireSoakResult,
} from "./remaster-multiparty-wire";

export type MultipartySyncHonestyPanelProps = Readonly<{
  wire?: RemasterMultipartyWire;
}>;

export function MultipartySyncHonestyPanel(props: MultipartySyncHonestyPanelProps) {
  const [wire] = useState(() => props.wire ?? createRemasterMultipartyWire());
  const [result, setResult] = useState<RemasterMultipartyWireSoakResult | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <aside
      className="multiparty-sync-honesty-panel"
      data-testid="multiparty-sync-honesty-panel"
      data-lab-soak-panel="true"
      data-multiparty-sync-claimable="false"
      data-multiparty-wire-ok={result?.ok === true ? "true" : result ? "false" : "idle"}
    >
      <h3 data-testid="multiparty-sync-honesty-title">Multiparty sync (remaster wire L1)</h3>
      <p className="muted" data-testid="multiparty-sync-honesty-copy">
        Remaster shared-store wire · Pass not claimed · ≠ live mesh · Tor/DHT unsupported this release
      </p>
      <Button
        type="button"
        size="sm"
        data-testid="multiparty-sync-run-wire-soak"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          void (async () => {
            try {
              const next = await runRemasterMultipartyWireSoak(wire);
              setResult(next);
            } finally {
              setBusy(false);
            }
          })();
        }}
      >
        {busy ? "Running…" : "Run remaster wire soak"}
      </Button>
      {result ? (
        <p className="muted" data-testid="multiparty-sync-honesty-status">
          {result.detail}
        </p>
      ) : null}
    </aside>
  );
}
