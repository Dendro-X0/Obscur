import { useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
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
        ? `Reloaded home residue · ${next.baseUrl} · ≠ Continuity Pass · ≠ P4i live`
        : "No home session residue · ≠ Continuity Pass · ≠ P4i live",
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
      setStatus(`Home saved · ${saved.baseUrl}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Save failed");
    }
  };

  const onClear = () => {
    clearVitePrivateDcSession(props.profileId);
    setBaseUrl("");
    setBearerToken("");
    setStatus("Home session cleared");
  };

  return (
    <section
      className="home-session-door product-door-surface"
      data-testid="private-home-session-door"
      data-obscur-visual="rf2"
    >
      {props.embedded ? null : (
        <header>
          <h2 data-testid="private-home-title">Private home</h2>
          <p className="lede" data-testid="private-home-lede">
            Configure your private home for sealed send and Continuity publish — transport
            only · ≠ Continuity Pass.
          </p>
        </header>
      )}
      <form className="auth-form flex flex-col gap-3" onSubmit={onSave}>
        <label className="auth-label" data-testid="home-session-base-url-label">
          Base URL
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
          Bearer token (optional)
          <Input
            type="password"
            data-testid="home-session-bearer"
            value={bearerToken}
            onChange={(event) => setBearerToken(event.target.value)}
            autoComplete="off"
          />
        </label>
        <div className="continuity-actions flex flex-wrap gap-2">
          <Button type="submit" size="sm" data-testid="home-session-save">
            Save home session
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="home-session-base-url-copy"
            disabled={!baseUrl.trim()}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(baseUrl);
                setStatus(ok ? "Copied home base URL" : "Copy unavailable");
              })();
            }}
          >
            Copy base URL
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="home-session-reload"
            onClick={reloadFromResidue}
          >
            Reload from residue
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="home-session-clear"
            onClick={onClear}
          >
            Clear
          </Button>
        </div>
      </form>
      {status ? (
        <p className="pt-status muted" data-testid="home-session-status">{status}</p>
      ) : null}
    </section>
  );
}
