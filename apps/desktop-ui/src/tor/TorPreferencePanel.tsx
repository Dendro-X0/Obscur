import { useEffect, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { GA1C_STAMP } from "../ga1c-settings-residual-headers";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import { SettingsActionDock } from "../settings/SettingsActionDock";
import { SettingsPreferenceToggle } from "../settings/SettingsPreferenceToggle";
import { SettingsSectionCard } from "../settings/SettingsSectionCard";
import { SettingsSectionProductHeader } from "../settings/SettingsSectionProductHeader";
import { SettingsSegmentedControl } from "../settings/SettingsSegmentedControl";
import type { TorPorts } from "./ports";
import {
  applyObfs4Preset,
  applySnowflakePreset,
  bridgesConfigToPaste,
  describeTorBridgesHonesty,
  normalizeBridgeLines,
  parseTorBrowserBridgeImport,
  type TorBridgesConfig,
} from "./tor-bridges";
import {
  cycleTorBridgeSet,
  readTorBridgeSetRegistry,
  selectTorBridgeSet,
  TOR_BRIDGE_SET_LABELS,
  TOR_BRIDGE_SET_ORDER,
  upsertTorBridgeSet,
  type TorBridgeSetId,
} from "./tor-bridge-sets";
import {
  advanceTorConnectionAssist,
  readTorAssistStep,
  writeTorAssistStep,
  type TorAssistStep,
} from "./tor-connection-assist";
import {
  readTorConfigMode,
  writeTorConfigMode,
  type TorConfigMode,
} from "./tor-config-mode";
import {
  describeTorAutomaticBridgesHonesty,
  readTorAutomaticBridges,
  writeTorAutomaticBridges,
} from "./tor-automatic-bridges";
import {
  armGatewayAwareAssistWatch,
  createGatewayAwareAssistApplyId,
  DEFAULT_GATEWAY_AWARE_POLL_MS,
  evaluateGatewayAwareAssist,
  markGatewayAwareAssistAdvanced,
  type GatewayAwareAssistWatch,
} from "./tor-gateway-aware-assist";
import {
  describeMoatGuideHonesty,
  describeMoatRequestHonesty,
  formatMoatGuideStepsPlaintext,
  MOAT_CLAIMABLE,
  MOAT_GUIDE_STEPS,
} from "./tor-moat-honesty";
import {
  requestMoatRdsysBridges,
  type MoatRdsysFetch,
} from "./tor-moat-rdsys-client";
import {
  describePluggableTransportGuideHonesty,
  describePtGuidePanelHonesty,
  formatPtGuideStepsPlaintext,
  PT_BUNDLE_CLAIMABLE,
  PT_GUIDE_STEPS,
} from "./tor-pt-guide-honesty";
import {
  describePtAcquireHonesty,
  ptAcquireCandidatesInDirectory,
  ptAcquireGatewayBody,
  resolvePtAcquireFromPickedPath,
} from "./tor-pt-acquire";
import { DEFAULT_TOR_GATEWAY_BASE_URL } from "./gateway-tor-status";

/**
 * R6d1 … R6m4 — Tor + Moat Rdsys + PT acquire pick · ≠ Tor Verified · ≠ Moat/PT Pass.
 */

export type TorPreferencePanelProps = Readonly<{
  ports: TorPorts;
  profileId: string;
  /** R6e2 test hooks — production uses defaults. */
  gatewayAware?: Readonly<{
    notReadyMs?: number;
    errorMs?: number;
    pollMs?: number;
  }>;
  /** R6l4 test hook — inject Moat fetch. */
  moatFetch?: MoatRdsysFetch;
}>;

export function TorPreferencePanel(props: TorPreferencePanelProps) {
  const { t } = useRemasterI18n();
  const [status, setStatus] = useState(() => props.ports.getStatus());
  const [note, setNote] = useState<string | null>(null);
  const initialBridges = props.ports.getBridges();
  const [useBridges, setUseBridges] = useState(initialBridges.useBridges);
  const [bridgeDraft, setBridgeDraft] = useState(() => bridgesConfigToPaste(initialBridges));
  const [bridgesNote, setBridgesNote] = useState<string | null>(null);
  const [importDraft, setImportDraft] = useState("");
  const [configMode, setConfigMode] = useState<TorConfigMode>(() => (
    readTorConfigMode(props.profileId)
  ));
  const [assistStep, setAssistStep] = useState<TorAssistStep>(() => (
    readTorAssistStep(props.profileId)
  ));
  const [bridgeSetActive, setBridgeSetActive] = useState<TorBridgeSetId>(() => (
    readTorBridgeSetRegistry(props.profileId).activeId
  ));
  const [autoWatch, setAutoWatch] = useState<GatewayAwareAssistWatch | null>(null);
  const [automaticBridges, setAutomaticBridges] = useState(() => (
    readTorAutomaticBridges(props.profileId)
  ));
  const [moatGuideOpen, setMoatGuideOpen] = useState(false);
  const [moatFetching, setMoatFetching] = useState(false);
  const [ptGuideOpen, setPtGuideOpen] = useState(false);
  const [ptAcquireStatus, setPtAcquireStatus] = useState<string | null>(null);
  const [ptAcquireBusy, setPtAcquireBusy] = useState(false);
  const assistStepRef = useRef(assistStep);
  const autoWatchRef = useRef(autoWatch);
  const automaticBridgesRef = useRef(automaticBridges);
  const advancingRef = useRef(false);
  assistStepRef.current = assistStep;
  autoWatchRef.current = autoWatch;
  automaticBridgesRef.current = automaticBridges;
  const isAdvanced = configMode === "advanced";
  const pollMs = props.gatewayAware?.pollMs ?? DEFAULT_GATEWAY_AWARE_POLL_MS;

  const applyBridgeConfig = (config: TorBridgesConfig, honesty?: string) => {
    const next = props.ports.setBridges(config);
    const registry = upsertTorBridgeSet(props.profileId, next);
    setBridgeSetActive(registry.activeId);
    setUseBridges(next.useBridges);
    setBridgeDraft(bridgesConfigToPaste(next));
    setBridgesNote(honesty ?? describeTorBridgesHonesty(next));
  };

  const onSelectBridgeSet = (id: TorBridgeSetId) => {
    const selected = selectTorBridgeSet(props.profileId, id);
    const next = props.ports.setBridges(selected.config);
    setBridgeSetActive(selected.registry.activeId);
    setUseBridges(next.useBridges);
    setBridgeDraft(bridgesConfigToPaste(next));
    setBridgesNote(selected.honesty);
  };

  const onCycleBridgeSet = (direction: -1 | 1) => {
    const selected = cycleTorBridgeSet(props.profileId, direction);
    const next = props.ports.setBridges(selected.config);
    setBridgeSetActive(selected.registry.activeId);
    setUseBridges(next.useBridges);
    setBridgeDraft(bridgesConfigToPaste(next));
    setBridgesNote(selected.honesty);
  };

  const onSetConfigMode = (mode: TorConfigMode) => {
    const next = writeTorConfigMode(props.profileId, mode);
    setConfigMode(next);
  };

  const runAssistAdvance = (opts?: Readonly<{ fromAuto?: boolean }>) => {
    const advanced = advanceTorConnectionAssist(assistStepRef.current);
    const nextStep = writeTorAssistStep(props.profileId, advanced.nextStep);
    setAssistStep(nextStep);
    assistStepRef.current = nextStep;
    const honesty = opts?.fromAuto
      ? `Auto-assist · ${advanced.honesty}`
      : advanced.honesty;
    if (advanced.bridges) {
      applyBridgeConfig(advanced.bridges, honesty);
      if (automaticBridgesRef.current) {
        const applyId = createGatewayAwareAssistApplyId();
        const nextWatch = armGatewayAwareAssistWatch({
          applyId,
          armedAtMs: Date.now(),
          assistStep: nextStep,
        });
        autoWatchRef.current = nextWatch;
        setAutoWatch(nextWatch);
      } else {
        autoWatchRef.current = null;
        setAutoWatch(null);
      }
    } else {
      setBridgesNote(honesty);
      autoWatchRef.current = null;
      setAutoWatch(null);
    }
    if (advanced.suggestAdvanced) {
      onSetConfigMode("advanced");
    }
  };

  const onAssistBridges = () => {
    runAssistAdvance({ fromAuto: false });
  };

  const onToggleAutomaticBridges = (enabled: boolean) => {
    const next = writeTorAutomaticBridges(props.profileId, enabled);
    automaticBridgesRef.current = next;
    setAutomaticBridges(next);
    if (!next) {
      autoWatchRef.current = null;
      setAutoWatch(null);
      setBridgesNote(describeTorAutomaticBridgesHonesty(false));
      return;
    }
    const snap = props.ports.setPreference("on");
    setStatus(snap);
    const idle = writeTorAssistStep(props.profileId, "idle");
    setAssistStep(idle);
    assistStepRef.current = idle;
    setBridgesNote(describeTorAutomaticBridgesHonesty(true));
    runAssistAdvance({ fromAuto: true });
  };

  useEffect(() => {
    if (!autoWatch || !automaticBridges) {
      return;
    }
    let cancelled = false;
    const tick = async () => {
      if (cancelled || advancingRef.current) {
        return;
      }
      const snap = await props.ports.refreshStatus();
      if (cancelled) {
        return;
      }
      setStatus(snap);
      const watch = autoWatchRef.current;
      const decision = evaluateGatewayAwareAssist({
        preference: snap.preference,
        phase: snap.phase,
        watch,
        nowMs: Date.now(),
        automaticBridgesEnabled: automaticBridgesRef.current,
        notReadyMs: props.gatewayAware?.notReadyMs,
        errorMs: props.gatewayAware?.errorMs,
      });
      if (decision.action === "clear") {
        autoWatchRef.current = null;
        setAutoWatch(null);
        setBridgesNote(decision.honesty);
        return;
      }
      if (decision.action === "advance" && watch) {
        advancingRef.current = true;
        const marked = markGatewayAwareAssistAdvanced(watch);
        autoWatchRef.current = marked;
        setAutoWatch(marked);
        setBridgesNote(decision.honesty);
        runAssistAdvance({ fromAuto: true });
        advancingRef.current = false;
        return;
      }
      if (decision.action === "wait") {
        setBridgesNote(decision.honesty);
      }
    };
    void tick();
    const timer = window.setInterval(() => {
      void tick();
    }, pollMs);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [
    autoWatch,
    automaticBridges,
    pollMs,
    props.ports,
    props.gatewayAware?.notReadyMs,
    props.gatewayAware?.errorMs,
  ]);

  const onRequestMoatHonesty = () => {
    setMoatGuideOpen(true);
    onSetConfigMode("advanced");
    setBridgesNote(`${describeMoatRequestHonesty()} · ${describeMoatGuideHonesty()}`);
    if (moatFetching) {
      return;
    }
    setMoatFetching(true);
    void (async () => {
      const result = await requestMoatRdsysBridges({
        fetchImpl: props.moatFetch,
      });
      setMoatFetching(false);
      if (result.ok) {
        applyBridgeConfig(result.config, result.honesty);
        return;
      }
      setBridgesNote(
        `${result.honesty} · ${describeMoatGuideHonesty()}`,
      );
    })();
  };

  const onCopyMoatGuide = () => {
    void (async () => {
      const ok = await copyMessagePlaintext(formatMoatGuideStepsPlaintext());
      setBridgesNote(
        ok
          ? `Copied Moat guide steps · moatClaimable true · ≠ Moat Pass · ≠ Tor Verified`
          : "Copy unavailable",
      );
    })();
  };

  const onPtGuideHonesty = () => {
    setPtGuideOpen(true);
    setBridgesNote(
      `${describePluggableTransportGuideHonesty()} · ${describePtGuidePanelHonesty()}`,
    );
  };

  const onCopyPtGuide = () => {
    void (async () => {
      const ok = await copyMessagePlaintext(formatPtGuideStepsPlaintext());
      setBridgesNote(
        ok
          ? "Copied PT guide steps · ptBundleClaimable true · ≠ PT install Pass · ≠ Tor Verified"
          : "Copy unavailable",
      );
    })();
  };

  const postPtAcquire = async (resolved: ReturnType<typeof resolvePtAcquireFromPickedPath>) => {
    if (!resolved.ok) {
      setBridgesNote(resolved.reason);
      return;
    }
    const body = ptAcquireGatewayBody(resolved);
    const res = await fetch(`${DEFAULT_TOR_GATEWAY_BASE_URL}/v1/tor/pt`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      setBridgesNote(
        `PT acquire gateway rejected · ${detail.slice(0, 200)} · ≠ PT install Pass`,
      );
      return;
    }
    const honesty = describePtAcquireHonesty(resolved);
    setPtAcquireStatus(honesty);
    setBridgesNote(honesty);
  };

  const onPtAcquirePick = () => {
    void (async () => {
      setPtAcquireBusy(true);
      try {
        const { open } = await import("@tauri-apps/plugin-dialog");
        const picked = await open({
          multiple: false,
          directory: false,
          title: "Choose lyrebird / obfs4proxy / snowflake-client",
          filters: [
            { name: "Pluggable transport", extensions: ["exe"] },
          ],
        });
        const path = typeof picked === "string"
          ? picked
          : Array.isArray(picked)
            ? picked[0]
            : null;
        if (!path) {
          setBridgesNote("PT acquire cancelled · ≠ PT install Pass");
          return;
        }
        await postPtAcquire(
          resolvePtAcquireFromPickedPath(path, { fileExists: () => true }),
        );
      } catch (error) {
        setBridgesNote(
          `PT acquire unavailable (${error instanceof Error ? error.message : "no dialog"}) · `
          + "use OBSCUR_OBFS4_BIN or ship layout · ≠ PT install Pass",
        );
      } finally {
        setPtAcquireBusy(false);
      }
    })();
  };

  const onPtAcquirePickFolder = () => {
    void (async () => {
      setPtAcquireBusy(true);
      try {
        const { open } = await import("@tauri-apps/plugin-dialog");
        const picked = await open({
          multiple: false,
          directory: true,
          title: "Choose PluggableTransports folder",
        });
        const dirPath = typeof picked === "string"
          ? picked
          : Array.isArray(picked)
            ? picked[0]
            : null;
        if (!dirPath) {
          setBridgesNote("PT acquire cancelled · ≠ PT install Pass");
          return;
        }
        let applied = false;
        for (const candidate of ptAcquireCandidatesInDirectory(dirPath)) {
          const attempt = resolvePtAcquireFromPickedPath(candidate, {
            fileExists: () => true,
          });
          if (!attempt.ok) {
            continue;
          }
          const body = ptAcquireGatewayBody(attempt);
          const res = await fetch(`${DEFAULT_TOR_GATEWAY_BASE_URL}/v1/tor/pt`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(body),
          });
          if (!res.ok) {
            continue;
          }
          const honesty = describePtAcquireHonesty(attempt);
          setPtAcquireStatus(honesty);
          setBridgesNote(honesty);
          applied = true;
          break;
        }
        if (!applied) {
          setBridgesNote(
            "No lyrebird/obfs4proxy/snowflake-client in folder · ≠ PT install Pass",
          );
        }
      } catch (error) {
        setBridgesNote(
          `PT folder pick unavailable (${error instanceof Error ? error.message : "no dialog"}) · `
          + "≠ PT install Pass",
        );
      } finally {
        setPtAcquireBusy(false);
      }
    })();
  };

  const onToggle = (enabled: boolean) => {
    const next = props.ports.setPreference(enabled ? "on" : "off");
    setStatus(next);
    if (!enabled) {
      autoWatchRef.current = null;
      setAutoWatch(null);
    }
    setNote(
      enabled
        ? "Tor preference on · remaster lab runtime may be unavailable · Tor Verified Pass retained (packaged A+B+C) · Ready alone ≠ re-prove"
        : "Tor preference off · clearnet default · Tor Verified Pass retained (packaged A+B+C)",
    );
  };

  const onSaveBridges = () => {
    applyBridgeConfig({
      useBridges,
      lines: normalizeBridgeLines(bridgeDraft),
      source: "custom",
    });
  };

  const onUseSnowflake = () => {
    applyBridgeConfig(applySnowflakePreset());
  };

  const onUseRecommendedObfs4 = () => {
    applyBridgeConfig(applyObfs4Preset());
  };

  const applyImportedText = (raw: string) => {
    const parsed = parseTorBrowserBridgeImport(raw);
    if (!parsed.ok) {
      setBridgesNote(parsed.reason);
      return;
    }
    setImportDraft(raw);
    applyBridgeConfig(parsed.config);
  };

  const onImportFromTorBrowser = () => {
    applyImportedText(importDraft);
  };

  const onImportFile = (file: File | undefined) => {
    if (!file) {
      return;
    }
    void file.text().then((text) => {
      setImportDraft(text);
      applyImportedText(text);
    });
  };

  const onRefresh = async () => {
    const next = await props.ports.refreshStatus();
    setStatus(next);
    setNote(`Refreshed · ${next.honesty.label} · ≠ Tor Verified`);
  };

  const statusChipLabel = (() => {
    switch (status.honesty.badge) {
      case "ready":
        return "Ready";
      case "not_ready":
        return "Starting";
      case "error":
        return "Error";
      case "unavailable":
        return "Unavailable";
      case "off":
      default:
        return "Off";
    }
  })();

  return (
    <div
      className={`tor-preference product-door-surface tor-preference--hfr23 tor-preference--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="tor-preference"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${GA1C_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <SettingsSectionProductHeader
        testId="tor-panel-header"
        title={t("settings.tor.title")}
        honesty={t("settings.tor.honesty")}
      />
      <h3 className="sr-only" data-testid="tor-panel-title">{t("settings.tor.title")}</h3>
      <p
        className="continuity-door-sub"
        data-testid="tor-preference-sub"
        data-lab-soak-panel="true"
      >
        Tor Verified Pass — packaged T5 A+B+C onion · stranger Settings face · tip retained · ≠ Moat · ≠ TB parity.
      </p>
      <div
        className="continuity-door-sub"
        data-testid="tor-verified-product-path"
        data-tor-verified-product-path="wired"
        data-lab-soak-panel="true"
      >
        <p data-testid="tor-verified-product-path-honesty">
          Tor Verified Pass · packaged A+B+C onion · tip retained · torVerifiedClaimable true · gateway Ready alone ≠ re-prove · ≠ Moat Pass · ≠ TB parity
        </p>
      </div>

      <SettingsSectionCard title="Status" testId="tor-status-card">
        <p
          className="tor-badge tor-status-chip"
          data-testid="tor-honesty-badge"
          data-badge={status.honesty.badge}
        >
          <strong data-testid="tor-honesty-label">{statusChipLabel}</strong>
          <span className="muted" data-testid="tor-honesty-detail">
            {" · "}
            {status.preference === "on"
              ? "Tor preference is on for this profile."
              : "Clearnet default — Tor is off."}
          </span>
        </p>
        <p className="muted" data-testid="tor-status-human">
          {status.honesty.label}
        </p>
      </SettingsSectionCard>

      <SettingsSectionCard title="Preference" testId="tor-preference-card">
        <div data-testid="tor-enable-label" className="settings-preference-row">
          <span className="settings-preference-copy">
            <span className="settings-preference-title">Enable Tor preference</span>
            <span className="muted settings-preference-help">
              Opt-in · not the same as Verified.
            </span>
          </span>
          <SettingsPreferenceToggle
            testId="tor-enable"
            ariaLabel="Enable Tor preference"
            checked={status.preference === "on"}
            onCheckedChange={onToggle}
          />
        </div>
      </SettingsSectionCard>

      <div className="tor-bridges" data-testid="tor-bridges">
        <div
          className="continuity-actions tor-config-mode-wrap"
          data-testid="tor-config-mode"
          data-mode={configMode}
        >
          <SettingsSegmentedControl
            ariaLabel="Tor configuration mode"
            testId="tor-config-mode-segmented"
            value={configMode}
            onChange={(value) => onSetConfigMode(value as TorConfigMode)}
            options={[
              { value: "basic", label: "Basic", testId: "tor-config-mode-basic" },
              { value: "advanced", label: "Advanced", testId: "tor-config-mode-advanced" },
            ]}
          />
        </div>
        <p className="continuity-door-sub" data-testid="tor-config-mode-help">
          {isAdvanced
            ? "Advanced — bridges, import, and operator PT tools."
            : "Basic — status and preference only. Open Advanced for bridges."}
        </p>

        {!isAdvanced ? (
          <SettingsSectionCard title="What this means" testId="tor-basic-explain-card">
            <p className="muted">
              Turning Tor on asks this profile to use the Tor transport when the gateway is available.
              Bridges and Tor Browser import stay in Advanced.
            </p>
            <div className="continuity-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="tor-bridges-assist"
                data-step={assistStep}
                onClick={onAssistBridges}
              >
                Try bridges for me
              </Button>
            </div>
          </SettingsSectionCard>
        ) : null}

        {isAdvanced ? (
          <div className="tor-advanced-stack" data-testid="tor-advanced-stack">
        <SettingsSectionCard title="Bridge sets" testId="tor-bridge-sets-card">
        <div
          className="tor-bridge-sets"
          data-testid="tor-bridge-sets"
          data-active={bridgeSetActive}
        >
          <p className="muted" data-testid="tor-bridge-sets-help">
            Switch set for blocked networks · ≠ Tor Verified.
          </p>
          <div className="tor-bridge-set-cycle continuity-actions">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="tor-bridge-set-prev"
              onClick={() => onCycleBridgeSet(-1)}
            >
              Previous set
            </Button>
            <strong data-testid="tor-bridge-set-active-label">
              {TOR_BRIDGE_SET_LABELS[bridgeSetActive]}
            </strong>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="tor-bridge-set-next"
              onClick={() => onCycleBridgeSet(1)}
            >
              Next set
            </Button>
          </div>
          <div className="tor-bridge-set-chips continuity-actions" role="group" aria-label="Bridge sets">
            {TOR_BRIDGE_SET_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                className="tor-bridge-set-chip"
                data-testid={`tor-bridge-set-${id}`}
                data-active={bridgeSetActive === id ? "true" : "false"}
                aria-pressed={bridgeSetActive === id}
                onClick={() => onSelectBridgeSet(id)}
              >
                {TOR_BRIDGE_SET_LABELS[id]}
              </button>
            ))}
          </div>
        </div>
        </SettingsSectionCard>
        <SettingsSectionCard title="Automatic bridges" testId="tor-bridges-auto-assist-card">
        <div
          className="tor-bridges-auto-assist"
          data-testid="tor-bridges-auto-assist"
          data-watching={autoWatch ? "true" : "false"}
          data-phase={status.phase}
          data-automatic={automaticBridges ? "true" : "false"}
        >
          <p className="muted" data-testid="tor-automatic-bridges-help">
            Try Recommended, then Snowflake if stuck · ≠ Tor Verified.
          </p>
          <div data-testid="tor-automatic-bridges-label" className="settings-preference-row">
            <span className="settings-preference-copy">
              <span className="settings-preference-title">Use automatic bridges</span>
            </span>
            <SettingsPreferenceToggle
              testId="tor-automatic-bridges"
              ariaLabel="Use automatic bridges"
              checked={automaticBridges}
              onCheckedChange={onToggleAutomaticBridges}
            />
          </div>
          <p className="muted" data-testid="tor-bridges-auto-assist-help">
            When on, Obscur advances once per apply if the gateway errors or stays stuck · ≠ Ready invent.
          </p>
        </div>
        </SettingsSectionCard>
        <SettingsSectionCard title="Get bridges" testId="tor-bridges-get-card">
        <div className="continuity-actions">
          <Button
            type="button"
            size="sm"
            data-testid="tor-bridges-request-moat"
            data-moat-fetching={moatFetching ? "true" : "false"}
            disabled={moatFetching}
            onClick={onRequestMoatHonesty}
          >
            {moatFetching ? "Requesting bridges…" : "Request bridges (Rdsys)"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="tor-pt-guide"
            onClick={onPtGuideHonesty}
          >
            How to get pluggable transports
          </Button>
        </div>
        {moatGuideOpen ? (
          <aside
            className="tor-moat-guide"
            data-testid="tor-moat-guide"
            data-moat-claimable={MOAT_CLAIMABLE ? "true" : "false"}
          >
            <h4 data-testid="tor-moat-guide-title">Moat guide · Tor Browser → Import</h4>
            <ol data-testid="tor-moat-guide-steps">
              {MOAT_GUIDE_STEPS.map((step) => (
                <li key={step.id} data-testid={`tor-moat-guide-step-${step.id}`}>
                  <strong>{step.title}</strong>
                  <span className="muted"> — {step.detail}</span>
                </li>
              ))}
            </ol>
            <p className="continuity-door-sub" data-testid="tor-moat-guide-honesty">
              {describeMoatGuideHonesty()}
            </p>
            <div className="continuity-actions">
              <Button
                type="button"
                size="sm"
                data-testid="tor-moat-guide-copy"
                onClick={onCopyMoatGuide}
              >
                Copy Moat steps
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="tor-moat-guide-dismiss"
                onClick={() => setMoatGuideOpen(false)}
              >
                Dismiss guide
              </Button>
            </div>
          </aside>
        ) : null}
        {ptGuideOpen ? (
          <aside
            className="tor-pt-guide-panel"
            data-testid="tor-pt-guide-panel"
            data-pt-bundle-claimable={PT_BUNDLE_CLAIMABLE ? "true" : "false"}
          >
            <h4 data-testid="tor-pt-guide-panel-title">PT guide · PluggableTransports</h4>
            <ol data-testid="tor-pt-guide-panel-steps">
              {PT_GUIDE_STEPS.map((step) => (
                <li key={step.id} data-testid={`tor-pt-guide-panel-step-${step.id}`}>
                  <strong>{step.title}</strong>
                  <span className="muted"> — {step.detail}</span>
                </li>
              ))}
            </ol>
            <p className="continuity-door-sub" data-testid="tor-pt-guide-panel-honesty">
              {describePtGuidePanelHonesty()}
            </p>
            <div className="continuity-actions">
              <Button
                type="button"
                size="sm"
                data-testid="tor-pt-acquire-pick"
                disabled={ptAcquireBusy}
                onClick={onPtAcquirePick}
              >
                {ptAcquireBusy ? "Applying PT…" : "Choose lyrebird / PT"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="tor-pt-acquire-pick-folder"
                disabled={ptAcquireBusy}
                onClick={onPtAcquirePickFolder}
              >
                Choose PluggableTransports folder
              </Button>
              <Button
                type="button"
                size="sm"
                data-testid="tor-pt-guide-panel-copy"
                onClick={onCopyPtGuide}
              >
                Copy PT steps
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="tor-pt-guide-panel-dismiss"
                onClick={() => setPtGuideOpen(false)}
              >
                Dismiss guide
              </Button>
            </div>
            {ptAcquireStatus ? (
              <p className="continuity-door-sub" data-testid="tor-pt-acquire-status">
                {ptAcquireStatus}
              </p>
            ) : null}
          </aside>
        ) : null}
        <p className="muted" data-testid="tor-bridges-obfs4-help">
          Recommended obfs4 (Tor Browser list) — needs lyrebird/obfs4proxy or OBSCUR_OBFS4_BIN · ≠ Tor Verified.
        </p>
        <div className="continuity-actions">
          <Button
            type="button"
            size="sm"
            data-testid="tor-bridges-obfs4"
            onClick={onUseRecommendedObfs4}
          >
            Use recommended bridges
          </Button>
        </div>
        <p className="muted" data-testid="tor-bridges-snowflake-help">
          Snowflake — needs snowflake-client / lyrebird or OBSCUR_SNOWFLAKE_BIN · ≠ Tor Verified.
        </p>
        <div className="continuity-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="tor-bridges-snowflake"
            onClick={onUseSnowflake}
          >
            Use Snowflake
          </Button>
        </div>
        </SettingsSectionCard>
        <SettingsSectionCard title="Import" testId="tor-bridges-import-card">
        <p className="muted" data-testid="tor-bridges-import-help">
          Paste prefs.js or torrc, or choose the file · no silent install scan · ≠ Tor Verified.
        </p>
        <textarea
          data-testid="tor-bridges-import-text"
          className="tor-bridge-lines"
          rows={3}
          spellCheck={false}
          placeholder={"user_pref(\"torbrowser.settings.bridges.bridge_strings.0\", \"obfs4 …\");"}
          value={importDraft}
          onChange={(event) => setImportDraft(event.target.value)}
        />
        <div className="continuity-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="tor-bridges-import-tb"
            onClick={onImportFromTorBrowser}
          >
            Import from Tor Browser
          </Button>
          <label
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium"
            data-testid="tor-bridges-import-file-label"
          >
            Choose prefs/torrc file
            <input
              type="file"
              data-testid="tor-bridges-import-file"
              accept=".js,.torrc,text/plain"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                onImportFile(file);
                event.target.value = "";
              }}
            />
          </label>
        </div>
        </SettingsSectionCard>
        <SettingsSectionCard title="Custom bridges" testId="tor-bridges-custom-card">
          <div data-testid="tor-bridges-advanced">
            <div data-testid="tor-use-bridges-label" className="settings-preference-row">
              <span className="settings-preference-copy">
                <span className="settings-preference-title">
                  Use bridges (for blocked networks · not Verified)
                </span>
              </span>
              <SettingsPreferenceToggle
                testId="tor-use-bridges"
                ariaLabel="Use bridges (for blocked networks · not Verified)"
                checked={useBridges}
                onCheckedChange={setUseBridges}
              />
            </div>
            <p className="muted" data-testid="tor-bridges-help">
              Paste custom bridge lines (one per line · obfs4 / snowflake). Save pushes to the gateway · ≠ Tor Verified.
            </p>
            <textarea
              data-testid="tor-bridge-lines"
              className="tor-bridge-lines"
              rows={4}
              spellCheck={false}
              placeholder={"obfs4 1.2.3.4:443 FINGERPRINT cert=… iat-mode=0"}
              value={bridgeDraft}
              onChange={(event) => setBridgeDraft(event.target.value)}
            />
            <div className="continuity-actions">
              <Button
                type="button"
                size="sm"
                data-testid="tor-bridges-save"
                onClick={onSaveBridges}
              >
                Save bridges
              </Button>
            </div>
          </div>
        {bridgesNote ? (
          <p className="continuity-status" data-testid="tor-bridges-status">{bridgesNote}</p>
        ) : null}
        </SettingsSectionCard>
          </div>
        ) : null}
      </div>
      <SettingsActionDock testId="tor-action-dock">
        <Button
          type="button"
          size="sm"
          data-testid="tor-refresh"
          onClick={() => void onRefresh()}
        >
          Refresh status
        </Button>
      </SettingsActionDock>
      {note ? (
        <p className="continuity-status muted" data-testid="tor-status" data-lab-soak-panel="true">{note}</p>
      ) : null}
      </div>
  );
}
