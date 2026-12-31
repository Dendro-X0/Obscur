/**
 * G4-core — remaster file transfer honesty (Files / Storage door).
 * Memory CAS · productionDhtPass false · DHT unsupported this release.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import {
  createRemasterFileTransferWire,
  runRemasterFileTransferWireSoak,
  type RemasterFileTransferWire,
  type RemasterFileTransferWireSoakResult,
} from "./remaster-file-transfer-wire";

export type FileTransferHonestyPanelProps = Readonly<{
  wire?: RemasterFileTransferWire;
}>;

export function FileTransferHonestyPanel(props: FileTransferHonestyPanelProps) {
  const [wire] = useState(() => props.wire ?? createRemasterFileTransferWire());
  const [result, setResult] = useState<RemasterFileTransferWireSoakResult | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <aside
      className="file-transfer-honesty-panel"
      data-testid="file-transfer-honesty-panel"
      data-lab-soak-panel="true"
      data-production-dht-pass="false"
      data-dht-unsupported="true"
      data-file-transfer-wire-ok={result?.ok === true ? "true" : result ? "false" : "idle"}
    >
      <h3 data-testid="file-transfer-honesty-title">File transfer (remaster wire L1)</h3>
      <p className="muted" data-testid="file-transfer-honesty-copy">
        Memory CAS stranger path · production DHT unsupported this release · productionDhtPass false
      </p>
      <Button
        type="button"
        size="sm"
        data-testid="file-transfer-run-wire-soak"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          void (async () => {
            try {
              const next = await runRemasterFileTransferWireSoak(wire);
              setResult(next);
            } finally {
              setBusy(false);
            }
          })();
        }}
      >
        {busy ? "Running…" : "Run remaster file-transfer soak"}
      </Button>
      {result ? (
        <p className="muted" data-testid="file-transfer-honesty-status">
          {result.detail}
        </p>
      ) : null}
    </aside>
  );
}
