/**
 * R5h / R5n / Wave 14 — remaster small-group voice conference face (Settings Calls).
 * Lab ConferenceRoomPorts + optional SFU video attach wire · pb8v1 soak densify ·
 * ≠ SFU video Pass · ≠ E2EE invent · Soft L3 invent false.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  conferenceClaimableFromRoom,
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { createLabSfuPorts, type SfuPorts } from "./sfu-ports";
import { attachConferencePeersToSfuVideo } from "./conference-sfu-video-wire";

export type ConferenceRoomPanelProps = Readonly<{
  ports?: ConferenceRoomPorts;
  /** R5n — optional SFU ports for conference→video attach wire. */
  sfuPorts?: SfuPorts;
}>;

const defaultPeer = (n: number): string => `${"abc"[n] ?? "d"}${"0".repeat(63)}`.slice(0, 64);

export function ConferenceRoomPanel(props: ConferenceRoomPanelProps) {
  const [ports] = useState(() => props.ports ?? createLabConferenceRoomPorts());
  const [sfuPorts] = useState(() => props.sfuPorts ?? createLabSfuPorts());
  const [status, setStatus] = useState<ConferenceRoomStatus | null>(() => ports.getStatus());
  const [roomId, setRoomId] = useState("conf-remaster");
  const [hostPeerId, setHostPeerId] = useState(defaultPeer(0));
  const [joinPeerId, setJoinPeerId] = useState(defaultPeer(1));
  const [message, setMessage] = useState<string | null>(null);
  const [sfuReady, setSfuReady] = useState(false);

  const claimable = conferenceClaimableFromRoom(status);

  const sync = (next: ConferenceRoomStatus | null, note: string) => {
    setStatus(next);
    setMessage(note);
  };

  return (
    <aside
      className={`conference-room-panel conference-room-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="conference-room-panel"
      data-lab-soak-panel="true"
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-conference-claimable={claimable ? "true" : "false"}
      data-sfu-video="false"
      data-sfu-video-claimable="false"
      data-sfu-video-session-ready={sfuReady ? "true" : "false"}
      data-phase={status?.phase ?? "idle"}
    >
      <h3 data-testid="conference-room-title">Small-group voice conference</h3>
      <p className="muted" data-testid="conference-room-honesty">
        {claimable
          ? "Conference Pass (small-group voice) · SFU video not claimed · E2EE conference not claimed"
          : "Conference room lab · create ≥3 members + mesh · SFU video not claimed"}
      </p>
      <div className="auth-actions">
        <div>
          <Label htmlFor="conference-room-id">Room id</Label>
          <Input
            id="conference-room-id"
            data-testid="conference-room-id"
            value={roomId}
            onChange={(event) => setRoomId(event.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="conference-host-peer">Host peer</Label>
          <Input
            id="conference-host-peer"
            data-testid="conference-host-peer"
            value={hostPeerId}
            onChange={(event) => setHostPeerId(event.target.value)}
          />
        </div>
        <Button
          type="button"
          size="sm"
          data-testid="conference-create"
          onClick={() => {
            try {
              const next = ports.createRoom({ roomId, hostPeerId });
              sync(next, `Room open · members ${next.memberPeerIds.length}`);
            } catch (error) {
              setMessage(error instanceof Error ? error.message : "create failed");
            }
          }}
        >
          Create room
        </Button>
      </div>
      <div className="auth-actions">
        <div>
          <Label htmlFor="conference-join-peer">Join peer</Label>
          <Input
            id="conference-join-peer"
            data-testid="conference-join-peer"
            value={joinPeerId}
            onChange={(event) => setJoinPeerId(event.target.value)}
          />
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="conference-join"
          onClick={() => {
            try {
              const next = ports.join({ peerId: joinPeerId });
              sync(next, `Joined · members ${next.memberPeerIds.length}`);
            } catch (error) {
              setMessage(error instanceof Error ? error.message : "join failed");
            }
          }}
        >
          Join
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="conference-mark-mesh"
          onClick={() => {
            try {
              const next = ports.setMediaMeshOk(true);
              sync(
                next,
                conferenceClaimableFromRoom(next)
                  ? "Conference Pass (small-group voice) · SFU video not claimed"
                  : "Mesh marked · need ≥3 members",
              );
            } catch (error) {
              setMessage(error instanceof Error ? error.message : "mesh failed");
            }
          }}
        >
          Mark mesh ok
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="conference-end"
          onClick={() => {
            ports.endRoom();
            setSfuReady(false);
            sync(ports.getStatus(), "Room ended · SFU video not claimed");
          }}
        >
          End room
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="conference-attach-sfu-video"
          onClick={() => {
            const result = attachConferencePeersToSfuVideo({
              conference: ports,
              sfu: sfuPorts,
              operatorUrl: sfuPorts.getStatus().operatorUrl ?? "https://sfu.lab.local",
            });
            setSfuReady(result.sfu.videoSessionReady === true);
            setStatus(ports.getStatus());
            setMessage(result.detail);
          }}
        >
          Attach SFU video session (lab)
        </Button>
      </div>
      <p className="muted" data-testid="conference-room-members">
        Members: {status?.memberPeerIds.join(", ") || "(none)"}
      </p>
      {message ? (
        <p className="muted" data-testid="conference-room-status">{message}</p>
      ) : null}
      <p className="muted" data-testid="conference-sfu-video-status">
        SFU videoSessionReady {sfuReady ? "yes" : "no"} · sfuVideoClaimable false · SFU video Pass
        not claimed
      </p>
    </aside>
  );
}
