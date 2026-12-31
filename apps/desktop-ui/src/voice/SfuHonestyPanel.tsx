/**
 * R5j / R5l + SFU video tip / Pass bar + camera/live SFU L3 tip + Pass claim —
 * Health + ACL + video session slots · lab prove + L3 camera/live prove ·
 * Pass claim Incomplete (refused) · sfuVideoClaimable always false · ≠ E2EE invent.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { useRemasterI18n } from "../i18n";
import { runConferenceSfuVideoWireSoak } from "./conference-sfu-video-wire";
import { createLabSfuPorts, type SfuPorts, type SfuStatus } from "./sfu-ports";
import { runSfuL3CameraLiveProve } from "./sfu-l3-camera-live-prove";
import type { SfuL3Classification } from "./sfu-l3-camera-live-readiness";

export type SfuHonestyPanelProps = Readonly<{
  ports?: SfuPorts;
}>;

export function SfuHonestyPanel(props: SfuHonestyPanelProps) {
  const { t } = useRemasterI18n();
  const [ports] = useState(() => props.ports ?? createLabSfuPorts());
  const [status, setStatus] = useState<SfuStatus>(() => ports.getStatus());
  const [url, setUrl] = useState(status.operatorUrl ?? "");
  const [note, setNote] = useState<string | null>(null);
  const [l3Class, setL3Class] = useState<SfuL3Classification>("Incomplete");
  const [provingL3, setProvingL3] = useState(false);

  const refresh = (message: string) => {
    setStatus(ports.getStatus());
    setNote(message);
  };

  return (
    <aside
      className="sfu-honesty-panel"
      data-testid="sfu-honesty-panel"
      data-lab-soak-panel="true"
      data-sfu-health={status.health}
      data-sfu-video-session-ready={status.videoSessionReady ? "true" : "false"}
      data-sfu-video-claimable="false"
      data-sfu-l3-classification={l3Class}
    >
      <h3 data-testid="sfu-honesty-title">{t("sfu.title")}</h3>
      <p className="muted" data-testid="sfu-honesty-copy">
        SFU video Pass bar — tip retained · Health {status.health} · hard cap{" "}
        {status.hardCap} · videoAttached {status.videoAttachedPeerIds.length} · videoSessionReady{" "}
        {status.videoSessionReady ? "yes" : "no"} · Pass claim Incomplete (refused · no live
        operator L3) · sfuVideoClaimable false · ≠ invent SFU video Pass · ≠ E2EE conference
      </p>
      <p
        className="muted"
        data-testid="sfu-ga5-ga-defer-honesty"
        data-ga5-sfu-claimable="false"
      >
        SFU video · GA5 live PARKED · GA-defer (ACK) · sfuVideoClaimable false · ≠ invent SFU video Pass
      </p>
      <div
        className="continuity-door-sub"
        data-testid="sfu-video-product-path"
        data-sfu-video-product-path="wired"
      >
        <p data-testid="sfu-video-product-path-honesty">
          SFU video Pass bar · R5j–R5o L1 retained · tip retained · lab attach may set videoSessionReady ·
          sfuVideoClaimable false · Pass claim Incomplete · ≠ invent SFU video Pass · ≠ E2EE conference
        </p>
      </div>
      <div
        className="continuity-door-sub"
        data-testid="sfu-l3-camera-live-path"
        data-sfu-l3-camera-live-path="wired"
        data-sfu-l3-pass-claimable="false"
      >
        <p data-testid="sfu-l3-camera-live-honesty">
          camera/live SFU L3 tip · path wired · classification {l3Class} · camera acquire + live
          operator probe (lab.local ≠ live) · sfuVideoClaimable false · Pass invent false
        </p>
      </div>
      <div
        className="continuity-door-sub"
        data-testid="sfu-video-pass-claim"
        data-sfu-video-pass-claim="incomplete"
        data-sfu-video-claimable="false"
      >
        <p data-testid="sfu-video-pass-claim-honesty">
          Pass claim Incomplete (refused) · live operator SFU L3 absent · tip path ≠ Pass evidence ·
          sfuVideoClaimable false · ≠ invent SFU video Pass
        </p>
      </div>
      <div className="auth-actions">
        <div>
          <Label htmlFor="sfu-operator-url">{t("sfu.operatorUrl")}</Label>
          <Input
            id="sfu-operator-url"
            data-testid="sfu-operator-url"
            value={url}
            placeholder="https://sfu.operator.example"
            onChange={(event) => setUrl(event.target.value)}
          />
        </div>
        <Button
          type="button"
          size="sm"
          data-testid="sfu-apply-url"
          onClick={() => {
            ports.setOperatorUrl(url);
            refresh(
              url.trim()
                ? `Operator URL set · health ${ports.getHealth()} · SFU video Pass not claimed`
                : "Operator URL cleared · offline · SFU video Pass not claimed",
            );
          }}
        >
          {t("sfu.applyUrl")}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="sfu-refresh-health"
          onClick={() => {
            refresh(
              `Health ${ports.getHealth()} · videoSessionReady ${
                ports.getStatus().videoSessionReady ? "yes" : "no"
              } · SFU video Pass not claimed`,
            );
          }}
        >
          {t("sfu.refreshHealth")}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="sfu-video-lab-prove"
          onClick={() => {
            const proved = runConferenceSfuVideoWireSoak({ sfu: ports });
            refresh(
              proved.ok
                ? `Lab prove Landed · videoSessionReady ${proved.videoSessionReady ? "yes" : "no"} · sfuVideoClaimable false · ≠ invent SFU video Pass`
                : `Lab prove Blocked · ${proved.detail} · sfuVideoClaimable false`,
            );
          }}
        >
          {t("sfu.proveLab")}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="sfu-l3-camera-live-prove"
          disabled={provingL3}
          onClick={() => {
            setProvingL3(true);
            void (async () => {
              try {
                ports.setOperatorUrl(url);
                const proved = await runSfuL3CameraLiveProve({ ports });
                setL3Class(proved.readiness.classification);
                setStatus(ports.getStatus());
                setNote(
                  `L3 prove ${proved.readiness.classification} · camera=${proved.cameraAcquireOk} · live=${proved.live.live} · session=${proved.videoSessionReady} · sfuVideoClaimable false · ≠ invent SFU video Pass · ${proved.readiness.detail}`,
                );
              } catch (error) {
                setL3Class("Blocked");
                setNote(
                  `L3 prove Blocked · ${error instanceof Error ? error.message : "error"} · sfuVideoClaimable false · ≠ invent SFU video Pass`,
                );
              } finally {
                setProvingL3(false);
              }
            })();
          }}
        >
          {t("sfu.proveL3")}
        </Button>
      </div>
      {note ? (
        <p className="muted" data-testid="sfu-honesty-status">{note}</p>
      ) : null}
    </aside>
  );
}
