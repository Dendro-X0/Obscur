import { useCallback, useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { GA1C_STAMP } from "../ga1c-settings-residual-headers";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  STRANGER_FIRST_IMPRESSION_WAVE15_STAMP,
  demoteMatrixInventLaundry,
} from "../stranger-first-impression-wave15-matrix";
import {
  assessMatrixAccessTokenShape,
  formatMatrixLoginStatus,
} from "./matrix-auth-block-reason";
import { readMatrixLabEnvPrefill } from "./matrix-lab-env-prefill";
import type { MatrixPorts } from "./matrix-ports";

/**
 * MP1 / R38 / RP1 / GA1c / Phase N4 —
 * remaster Matrix session door · encrypted-face priority · cleartext = historical honesty only · ≠ Olm Pass invent.
 */

export type MatrixSessionDoorProps = Readonly<{
  ports: MatrixPorts;
  /** SFI15 — stranger face demotes Olm / Pass invent laundry. */
  demoFace?: boolean;
}>;

type MatrixRoomRowFace = Readonly<{
  id: string;
  title: string;
}>;

export function MatrixSessionDoor(props: MatrixSessionDoorProps) {
  const { t } = useRemasterI18n();
  const strangerFace = props.demoFace === true;
  const existing = props.ports.getSession();
  const labPrefill = readMatrixLabEnvPrefill();
  const [homeserverUrl, setHomeserverUrl] = useState(
    existing?.homeserverUrl ?? labPrefill.homeserverUrl,
  );
  const [userId, setUserId] = useState(existing?.userId ?? labPrefill.userId);
  const [password, setPassword] = useState("");
  const [accessToken, setAccessToken] = useState(
    existing ? "" : labPrefill.accessToken,
  );
  const [sessionPresent, setSessionPresent] = useState(() => props.ports.hasSession());
  const [sessionUserId, setSessionUserId] = useState(() => existing?.userId ?? null);
  const [status, setStatusRaw] = useState<string | null>(null);
  /** SFI15 — demote Olm / Pass invent laundry on stranger face. */
  const setStatus = useCallback((line: string | null) => {
    if (line === null) {
      setStatusRaw(null);
      return;
    }
    setStatusRaw(demoteMatrixInventLaundry(line, strangerFace));
  }, [strangerFace]);
  const [busy, setBusy] = useState(false);
  const [olmKeysReady, setOlmKeysReady] = useState<boolean | null>(null);
  const [rooms, setRooms] = useState<ReadonlyArray<MatrixRoomRowFace>>([]);
  const [probeRoomId, setProbeRoomId] = useState(labPrefill.roomId);
  const [probeBody, setProbeBody] = useState("obscur-pass-bar-probe");
  const olmPathWired = props.ports.olmProductPathWired();

  const refreshSessionFace = () => {
    const session = props.ports.getSession();
    const present = props.ports.hasSession();
    setSessionPresent(present);
    setSessionUserId(session?.userId ?? null);
    if (session?.homeserverUrl) {
      setHomeserverUrl(session.homeserverUrl);
    }
    if (session?.userId) {
      setUserId(session.userId);
    }
    return { present, userId: session?.userId ?? null };
  };

  const keysStatusSuffix = (): string => {
    const keys = props.ports.getLastKeysPublishResult();
    if (!keys) {
      return " · keys pending";
    }
    return keys.ok
      ? " · keys published · ≠ Olm Pass"
      : ` · keys publish failed (${keys.detail})`;
  };

  const onEnsureOlmDeviceKeys = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.ports.ensureOlmDeviceKeys();
      if (!result) {
        setOlmKeysReady(null);
        setStatus("Olm product path not wired · ≠ Olm Pass");
        return;
      }
      setOlmKeysReady(result.keysReady);
      setStatus(
        result.keysReady
          ? `Olm device keys ready · ${result.deviceId} · product path · ≠ Olm Pass`
          : `Olm device keys incomplete · ${result.deviceId} · ≠ Olm Pass`,
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(false);
    }
  };

  const onPasswordLogin = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setStatus(null);
    try {
      const session = await props.ports.loginPassword({
        homeserverUrl,
        userId,
        password,
      });
      setPassword("");
      refreshSessionFace();
      setStatus(
        `Signed in as ${session.userId} · dual_login product path · cleartext HS${keysStatusSuffix()} · ≠ dual_login Pass`,
      );
    } catch (error) {
      setStatus(formatMatrixLoginStatus(error));
    } finally {
      setBusy(false);
    }
  };

  const runTokenLogin = async (params: Readonly<{
    homeserverUrl: string;
    accessToken: string;
    userId?: string;
    fromLabEnv?: boolean;
  }>) => {
    setBusy(true);
    setStatus(null);
    try {
      const shape = assessMatrixAccessTokenShape(params.accessToken);
      if (!shape.ok) {
        setStatus(
          `${shape.hint ?? "Access token shape rejected"} · credential residual only · cleartext feasibility retained (MP2 Pass)`,
        );
        return;
      }
      const session = await props.ports.loginAccessToken({
        homeserverUrl: params.homeserverUrl,
        accessToken: params.accessToken,
        userId: params.userId || undefined,
      });
      setAccessToken("");
      setUserId(session.userId);
      setHomeserverUrl(session.homeserverUrl);
      refreshSessionFace();
      // Cleartext Pass retained · vodozemac wasm tip owns browser URL · ≠ Olm Pass.
      const keys = props.ports.getLastKeysPublishResult();
      const keysNote = keys?.ok
        ? " · keys published · ≠ Olm Pass"
        : keys
          ? ` · keys publish failed (${keys.detail}) · ≠ Olm Pass`
          : " · keys pending · ≠ Olm Pass";
      setStatus(
        params.fromLabEnv
          ? `Lab env session ${session.userId} · one-setup · cleartext HS${keysNote} · Matrix promote cleartext Pass`
          : `Token session ${session.userId} · single-session · dualLoginClaimable false · cleartext HS${keysNote} · ≠ dual_login Pass`,
      );
    } catch (error) {
      setStatus(formatMatrixLoginStatus(error));
    } finally {
      setBusy(false);
    }
  };

  const onTokenLogin = async (event: FormEvent) => {
    event.preventDefault();
    await runTokenLogin({
      homeserverUrl,
      accessToken,
      userId: userId || undefined,
    });
  };

  const onUseLabEnvSession = async () => {
    const prefill = readMatrixLabEnvPrefill();
    if (!prefill.present) {
      setStatus(
        "Lab env missing OBSCUR_MATRIX_HS_URL + ACCESS_TOKEN in apps/pwa/.env.local · restart vite after edit · ≠ invent infeasible",
      );
      return;
    }
    setHomeserverUrl(prefill.homeserverUrl);
    setUserId(prefill.userId);
    setAccessToken(prefill.accessToken);
    if (prefill.roomId) {
      setProbeRoomId(prefill.roomId);
    }
    await runTokenLogin({
      homeserverUrl: prefill.homeserverUrl,
      accessToken: prefill.accessToken,
      userId: prefill.userId || undefined,
      fromLabEnv: true,
    });
  };

  const onSyncRooms = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const listed = await props.ports.listRooms();
      const face = listed.map((room) => ({ id: room.id, title: room.title || room.id }));
      setRooms(face);
      if (!probeRoomId && face[0]?.id) {
        setProbeRoomId(face[0].id);
      }
      setStatus(
        face.length > 0
          ? `Synced ${face.length} room(s) · Matrix promote cleartext Pass · ≠ Olm Pass`
          : "Synced 0 rooms · join a room on HS first · ≠ Olm Pass",
      );
    } catch (error) {
      setStatus(formatMatrixLoginStatus(error));
    } finally {
      setBusy(false);
    }
  };

  const onSendProbe = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setStatus(null);
    try {
      const roomId = probeRoomId.trim();
      const body = probeBody.trim() || `obscur-pass-bar-${Date.now()}`;
      if (!roomId) {
        setStatus("Room id required for Pass bar send probe · ≠ Olm Pass");
        return;
      }
      const sent = await props.ports.sendText({ roomId, body });
      setStatus(`Sent probe ${sent.eventId} · Matrix promote cleartext Pass · ≠ Olm Pass`);
    } catch (error) {
      setStatus(formatMatrixLoginStatus(error));
    } finally {
      setBusy(false);
    }
  };

  const onLogout = () => {
    props.ports.logout();
    refreshSessionFace();
    setOlmKeysReady(null);
    setRooms([]);
    setStatus("Signed out · Matrix face needs session again");
  };

  return (
    <section
      className={`matrix-session-door matrix-session-door--sfi15 matrix-session-door--pb8v1 settings-section--hfr23 settings-section--hfr29 settings-section--hfr31${strangerFace ? " matrix-session-door--stranger" : ""}`}
      data-testid="matrix-session-door"
      data-obscur-visual={`${GA1C_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-sfi15={STRANGER_FIRST_IMPRESSION_WAVE15_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
    >
      <header className="settings-section-product-header" data-testid="matrix-session-product-header">
        <h3 data-testid="matrix-session-title">{t("settings.matrix.title")}</h3>
        <p className="muted" data-testid="matrix-session-lede">
          {t("settings.matrix.honesty")}
        </p>
        <p
          className="muted"
          data-testid="matrix-olm-ga-defer-honesty"
          data-ga4-olm-claimable="false"
          data-lab-soak-panel="true"
        >
          {t("settings.matrix.honestyLab")} · Encrypted promote · GA4 live PARKED · GA-defer (ACK) ·
          olmClaimable false · ≠ Olm Pass
        </p>
      </header>
      <p
        className="continuity-door-sub"
        data-testid="matrix-session-sub"
        data-lab-soak-panel={strangerFace ? undefined : "true"}
        data-encrypted-face-priority="true"
        data-cleartext-north-star="false"
      >
        {strangerFace
          ? "Homeservers and relays should carry ciphertext. Cleartext Matrix login is historical lab honesty — not the product north star. Live Olm promote stays PARKED."
          : "Encrypted-face priority · cleartext promote Pass = historical honesty only · Megolm L1 retained · live Olm GA-defer (ACK) · olmClaimable false · ≠ Olm Pass invent."}
      </p>
      <p
        className="sr-only"
        data-testid="matrix-encrypted-face-priority"
        data-cleartext-north-star="false"
        data-olm-claimable="false"
      >
        Phase N4 encrypted-face priority · hosts/relays carry ciphertext · cleartext ≠ north star
      </p>

      <div className="settings-section-card matrix-session-account-card" data-testid="matrix-session-account-card">
        <div className="matrix-account-toolbar">
          <div className="matrix-account-toolbar-copy">
            <p className="settings-section-card-title">Account</p>
            {sessionPresent ? (
              <p className="pt-status" data-testid="matrix-session-present">
                Signed in · {sessionUserId ?? "unknown"}
              </p>
            ) : (
              <p className="muted" data-testid="matrix-session-missing">Not signed in</p>
            )}
          </div>
          <div className="settings-action-dock settings-action-dock--inline">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="matrix-session-refresh"
              onClick={() => {
                const face = refreshSessionFace();
                setStatus(
                  face.present
                    ? `Session refreshed · ${face.userId ?? "unknown"}`
                    : "No Matrix session on this device",
                );
              }}
            >
              Refresh
            </Button>
            {sessionPresent ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="matrix-logout"
                onClick={onLogout}
              >
                Sign out
              </Button>
            ) : null}
          </div>
        </div>

        <form className="matrix-session-form" onSubmit={onPasswordLogin}>
          <div className="field">
            <Label htmlFor="matrix-homeserver" data-testid="matrix-homeserver-label">
              Homeserver URL
            </Label>
            <Input
              id="matrix-homeserver"
              data-testid="matrix-homeserver"
              value={homeserverUrl}
              onChange={(event) => setHomeserverUrl(event.target.value)}
              placeholder="https://matrix.example"
              autoComplete="url"
            />
            <span className="sr-only" data-testid="matrix-homeserver-placeholder">
              https://matrix.example
            </span>
          </div>
          <div className="field">
            <Label htmlFor="matrix-user" data-testid="matrix-user-label">
              User id
            </Label>
            <Input
              id="matrix-user"
              data-testid="matrix-user"
              value={userId}
              onChange={(event) => setUserId(event.target.value)}
              placeholder="@user:server"
              autoComplete="username"
            />
            <span className="sr-only" data-testid="matrix-user-placeholder">
              @user:server
            </span>
          </div>
          <div className="field">
            <Label htmlFor="matrix-password" data-testid="matrix-password-label">
              Password
            </Label>
            <Input
              id="matrix-password"
              type="password"
              data-testid="matrix-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </div>
          <div className="settings-action-dock">
            <Button type="submit" disabled={busy} data-testid="matrix-login-password">
              {busy ? "Signing in…" : "Sign in"}
            </Button>
          </div>
        </form>

        <form
          className="matrix-session-form matrix-session-form--secondary"
          onSubmit={onTokenLogin}
        >
          <div className="field">
            <Label htmlFor="matrix-token" data-testid="matrix-token-label">
              Access token
            </Label>
            <Input
              id="matrix-token"
              data-testid="matrix-token"
              value={accessToken}
              onChange={(event) => setAccessToken(event.target.value)}
              placeholder="Optional SSO / Element token"
              autoComplete="off"
            />
            <span className="sr-only" data-testid="matrix-token-placeholder">
              Optional SSO / Element token
            </span>
          </div>
          <div className="settings-action-dock">
            <Button
              type="submit"
              variant="outline"
              disabled={busy}
              data-testid="matrix-login-token"
            >
              Sign in with access token
            </Button>
          </div>
        </form>
      </div>

      <div data-lab-soak-panel="true" data-testid="matrix-session-lab-stack">
        {labPrefill.present ? (
          <div
            className="continuity-door-sub settings-section-card"
            data-testid="matrix-lab-env-prefill"
            data-matrix-lab-env="present"
          >
            <p data-testid="matrix-lab-env-prefill-honesty">
              Lab env prefill loaded from apps/pwa/.env.local · one-setup · local only · Matrix promote cleartext Pass
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="matrix-use-lab-env-session"
              disabled={busy}
              onClick={() => {
                void onUseLabEnvSession();
              }}
            >
              Use lab env session
            </Button>
          </div>
        ) : (
          <p className="muted" data-testid="matrix-lab-env-prefill-missing">
            Lab env prefill absent · set OBSCUR_MATRIX_HS_URL + ACCESS_TOKEN in apps/pwa/.env.local then restart vite
          </p>
        )}
        <div
          className="continuity-door-sub settings-section-card"
          data-testid="matrix-olm-product-path"
          data-olm-product-path={olmPathWired ? "wired" : "unwired"}
        >
          <p data-testid="matrix-olm-product-path-honesty">
            Olm product path {olmPathWired ? "wired" : "unwired"} · vodozemac remaster ports · ≠ Olm Pass · olmClaimable false
          </p>
          {olmKeysReady === true ? (
            <p className="pt-status" data-testid="matrix-olm-keys-ready">Device keys ready · ≠ Olm Pass</p>
          ) : null}
          {olmPathWired ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="matrix-olm-ensure-device-keys"
              disabled={busy}
              onClick={() => {
                void onEnsureOlmDeviceKeys();
              }}
            >
              Ensure Olm device keys
            </Button>
          ) : null}
        </div>
        <div
          className="continuity-door-sub settings-section-card"
          data-testid="matrix-dual-login-product-path"
          data-dual-login-product-path="wired"
        >
          <p data-testid="matrix-dual-login-product-path-honesty">
            dual_login product path · password = dual-device capable · token = single-session · OAuth park retained · dualLoginClaimable false · ≠ dual_login Pass
          </p>
        </div>
      </div>

      {sessionPresent ? (
        <div className="matrix-session-pass-bar settings-section-card" data-testid="matrix-session-pass-bar">
          <p className="settings-section-card-title">Rooms</p>
          <div className="settings-action-dock">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="matrix-sync-rooms"
              disabled={busy}
              onClick={() => {
                void onSyncRooms();
              }}
            >
              Sync rooms
            </Button>
          </div>
          {rooms.length > 0 ? (
            <ul data-testid="matrix-room-list">
              {rooms.map((room) => (
                <li key={room.id} data-testid={`matrix-room-row-${room.id}`}>
                  <button
                    type="button"
                    className="matrix-room-pick"
                    data-testid={`matrix-room-pick-${room.id}`}
                    onClick={() => setProbeRoomId(room.id)}
                  >
                    {room.title}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <div data-lab-soak-panel="true" data-testid="matrix-session-probe-lab">
            <form className="matrix-session-form" onSubmit={onSendProbe}>
              <div className="field">
                <Label htmlFor="matrix-probe-room" data-testid="matrix-probe-room-label">
                  Room id (send probe)
                </Label>
                <Input
                  id="matrix-probe-room"
                  data-testid="matrix-probe-room"
                  value={probeRoomId}
                  onChange={(event) => setProbeRoomId(event.target.value)}
                  placeholder="!room:server"
                  autoComplete="off"
                />
              </div>
              <div className="field">
                <Label htmlFor="matrix-probe-body" data-testid="matrix-probe-body-label">
                  Probe body
                </Label>
                <Input
                  id="matrix-probe-body"
                  data-testid="matrix-probe-body"
                  value={probeBody}
                  onChange={(event) => setProbeBody(event.target.value)}
                  autoComplete="off"
                />
              </div>
              <Button type="submit" disabled={busy} data-testid="matrix-send-probe">
                Send cleartext probe
              </Button>
            </form>
          </div>
        </div>
      ) : null}

      {status ? (
        <p className="pt-status" data-testid="matrix-status">{status}</p>
      ) : null}
    </section>
  );
}
