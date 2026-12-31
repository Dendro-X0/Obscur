import { useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { STRANGER_FIRST_IMPRESSION_WAVE14_STAMP } from "../stranger-first-impression-wave14-product-i18n";
import { copyMessagePlaintext } from "./copy-message-plaintext";
import {
  clearVitePrivateDcSession,
  readVitePrivateDcSession,
  writeVitePrivateDcSession,
} from "./vite-private-dc-session";

/**
 * Cut 11.3 / R39 / R167 / RF2 — private home session face · ui-kit Buttons/Inputs.
 * Functional Copy base URL kept (operator action ≠ Copy theater).
 * ≠ Continuity Pass · Soft L3 paused · ≠ P4i live · ≠ MainShell.
 */

export type PrivateHomeSessionDoorProps = Readonly<{
  profileId: string;
  /** M1b — hide outer header when composed inside Settings. */
  embedded?: boolean;
}>;

export function PrivateHomeSessionDoor(props: PrivateHomeSessionDoorProps) {
  const { t } = useRemasterI18n();
  const existing = readVitePrivateDcSession(props.profileId);
  const [baseUrl, setBaseUrl] = useState(existing?.baseUrl ?? "");
  const [bearerToken, setBearerToken] = useState(existing?.bearerToken ?? "");
  const [status, setStatus] = useState<string | null>(null);

  const reloadFromResidue = () => {
    const next = readVitePrivateDcSession(props.profileId);
    setBaseUrl(next?.baseUrl ?? "");
    setBearerToken(next?.bearerToken ?? "");
    setStatus(
      next?.baseUrl
        ? t("home.status.reloaded").replace("{url}", next.baseUrl)
        : t("home.status.none"),
    );
  };

  const onSave = (event: FormEvent) => {
    event.preventDefault();
    try {
      const saved = writeVitePrivateDcSession(props.profileId, {
        baseUrl,
        bearerToken: bearerToken.trim() || undefined,
      });
      setBaseUrl(saved.baseUrl);
      setBearerToken(saved.bearerToken ?? "");
      setStatus(t("home.status.saved").replace("{url}", saved.baseUrl));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("home.status.saveFailed"));
    }
  };

  const onClear = () => {
    clearVitePrivateDcSession(props.profileId);
    setBaseUrl("");
    setBearerToken("");
    setStatus(t("home.status.cleared"));
  };

  return (
    <section
      className={`home-session-door home-session-door--sfi14 home-session-door--pb8v1${props.embedded ? "" : " product-door-surface"} settings-section-card`}
      data-testid="private-home-session-door"
      data-obscur-visual={`hfr31 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-sfi14={STRANGER_FIRST_IMPRESSION_WAVE14_STAMP}
      data-embedded={props.embedded === true ? "true" : "false"}
    >
      {props.embedded ? null : (
        <header className="home-session-header">
          <h2 data-testid="private-home-title">{t("home.title")}</h2>
          <p className="lede" data-testid="private-home-lede">
            {t("home.lede")}
          </p>
        </header>
      )}
      <p className="home-session-purpose" data-testid="private-home-purpose">
        {t("home.purpose")}
      </p>
      <p
        className="muted"
        data-testid="private-home-invent-honesty"
        data-lab-soak-panel="true"
      >
        {t("home.honestyLab")}
      </p>
      <form className="auth-form flex flex-col gap-3" onSubmit={onSave}>
        <label className="auth-label" data-testid="home-session-base-url-label">
          {t("home.baseUrl")}
          <Input
            type="url"
            data-testid="home-session-base-url"
            placeholder="http://127.0.0.1:8791"
            value={baseUrl}
            onChange={(event) => setBaseUrl(event.target.value)}
            required
          />
          <span className="sr-only" data-testid="home-session-base-url-placeholder">
            http://127.0.0.1:8791
          </span>
        </label>
        <label className="auth-label" data-testid="home-session-bearer-label">
          {t("home.bearer")}
          <Input
            type="password"
            data-testid="home-session-bearer"
            value={bearerToken}
            onChange={(event) => setBearerToken(event.target.value)}
            autoComplete="off"
          />
        </label>
        <div className="settings-action-dock settings-action-dock--inline">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="home-session-base-url-copy"
            disabled={!baseUrl.trim()}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(baseUrl);
                setStatus(ok ? t("home.status.copyOk") : t("home.status.copyFail"));
              })();
            }}
          >
            {t("home.copyUrl")}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="home-session-reload"
            onClick={reloadFromResidue}
          >
            {t("home.reload")}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="home-session-clear"
            onClick={onClear}
          >
            {t("home.clear")}
          </Button>
          <Button type="submit" size="sm" data-testid="home-session-save">
            {t("home.save")}
          </Button>
        </div>
      </form>
      {status ? (
        <p className="pt-status muted" data-testid="home-session-status">{status}</p>
      ) : null}
    </section>
  );
}
