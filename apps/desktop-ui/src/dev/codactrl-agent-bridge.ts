/**
 * Remaster DEV-only CodaCtrl agent bridge (`window.__codactrlAgentBridge`).
 * Contract: CodaCtrl docs/templates/obscur-agent-bridge · dual-window boot.
 * ≠ Soft L3 Fixed · ≠ invent Pass · production builds leave bridge unset.
 */

import { resolveTauriInvoke } from "../shell/window-tauri";
import {
  PROFILES_ISOLATION_SNAPSHOT_CMD,
  PROFILES_LIST_CMD,
  PROFILES_OPEN_WINDOW_CMD,
  createNativeProfilesStorePorts,
} from "../profiles/native-profiles-store-ports";

const SCHEMA = "obscur.agent.bridge@0.1.0";

type ProfileRow = Readonly<{ profileId: string; label: string }>;

type SnapshotWire = Readonly<{
  currentWindow?: { windowLabel?: string; window_label?: string };
  current_window?: { windowLabel?: string; window_label?: string };
  windowBindings?: ReadonlyArray<{
    windowLabel?: string;
    window_label?: string;
    profileId?: string;
    profile_id?: string;
    profileLabel?: string;
    profile_label?: string;
  }>;
  window_bindings?: ReadonlyArray<{
    windowLabel?: string;
    window_label?: string;
    profileId?: string;
    profile_id?: string;
    profileLabel?: string;
    profile_label?: string;
  }>;
}>;

function readActiveTab(): {
  tab: "chats" | "network" | "settings" | "search" | "files" | "unknown";
  href: string;
} {
  const href = window.location.pathname + window.location.search;
  const selected = document.querySelector(
    '[data-testid="product-door-tab-network"][aria-selected="true"], [data-testid="product-door-tab-settings"][aria-selected="true"], [data-testid="product-door-tab-search"][aria-selected="true"], [data-testid="product-door-tab-files"][aria-selected="true"]',
  );
  const testId = selected?.getAttribute("data-testid") ?? "";
  if (testId.includes("network")) return { tab: "network", href };
  if (testId.includes("settings")) return { tab: "settings", href };
  if (testId.includes("search")) return { tab: "search", href };
  if (testId.includes("files")) return { tab: "files", href };
  const chatsPressed = document.querySelector(
    '[data-testid="shell-nav-chats"][aria-pressed="true"]',
  );
  if (chatsPressed) return { tab: "chats", href };
  return { tab: "unknown", href };
}

async function listWindows() {
  const invoke = resolveTauriInvoke();
  if (!invoke) {
    return [{ label: "main", focused: true, visible: true, title: document.title, reason: "no_tauri" }];
  }
  try {
    const wire = await invoke<SnapshotWire>(PROFILES_ISOLATION_SNAPSHOT_CMD);
    const bindings = wire?.windowBindings ?? wire?.window_bindings ?? [];
    const current =
      wire?.currentWindow?.windowLabel ??
      wire?.currentWindow?.window_label ??
      wire?.current_window?.windowLabel ??
      wire?.current_window?.window_label ??
      "main";
    if (bindings.length === 0) {
      return [{ label: current, focused: true, visible: true, title: document.title }];
    }
    return bindings.map((row) => {
      const label = (row.windowLabel ?? row.window_label ?? "main").trim() || "main";
      return {
        label,
        focused: label === current,
        visible: true,
        title: (row.profileLabel ?? row.profile_label ?? label).trim(),
        profileId: (row.profileId ?? row.profile_id ?? "").trim() || undefined,
      };
    });
  } catch (err) {
    return [{
      label: "main",
      focused: true,
      visible: true,
      title: document.title,
      reason: String(err),
    }];
  }
}

async function focusWindow(label: string) {
  const invoke = resolveTauriInvoke();
  if (!invoke) {
    return { ok: false, label, reason: "Tauri invoke unavailable" };
  }
  try {
    await invoke<void>("desktop_agent_focus_window", { label });
    return { ok: true, label, invoked: "desktop_agent_focus_window" };
  } catch (err) {
    return { ok: false, label, reason: String(err) };
  }
}

async function navigateRoute(href: string) {
  const target = href.startsWith("/") ? href : `/${href}`;
  const map: Record<string, string> = {
    "/": '[data-testid="shell-nav-chats"]',
    "/chats": '[data-testid="shell-nav-chats"]',
    "/network": '[data-testid="product-door-tab-network"]',
    "/settings": '[data-testid="product-door-tab-settings"]',
    "/search": '[data-testid="product-door-tab-search"]',
    "/files": '[data-testid="product-door-tab-files"]',
  };
  const selector = map[target] ?? map["/"];
  const el = document.querySelector(selector);
  if (!(el instanceof HTMLElement)) {
    return { ok: false, href: target, reason: `selector missing: ${selector}` };
  }
  el.click();
  return { ok: true, href: target, tab: readActiveTab().tab, invoked: "product_door_click" };
}

async function resolveProfileForSlot(slot: 1 | 2): Promise<
  | { ok: true; profileId: string; label: string }
  | { ok: false; reason: string }
> {
  const invoke = resolveTauriInvoke();
  if (!invoke) {
    return { ok: false, reason: "Tauri invoke unavailable" };
  }
  const ports = createNativeProfilesStorePorts({ invoke });
  const profiles = await ports.listProfiles();
  if (profiles.length === 0) {
    return { ok: false, reason: "no profiles registered on device" };
  }
  const byLabel = profiles.find((row) =>
    slot === 2
      ? /profile\s*2|tester\s*2/i.test(row.label)
      : /default|tester\s*1/i.test(row.label),
  );
  if (byLabel) {
    return { ok: true, profileId: byLabel.profileId, label: byLabel.label };
  }
  const index = slot === 1 ? 0 : 1;
  const profile = profiles[index] as ProfileRow | undefined;
  if (!profile) {
    return {
      ok: false,
      reason: `profile slot ${slot} not configured — create a second profile`,
    };
  }
  return { ok: true, profileId: profile.profileId, label: profile.label };
}

async function openProfileSlot(slot: 1 | 2) {
  const invoke = resolveTauriInvoke();
  if (!invoke) {
    return { ok: false, slot, reason: "native runtime required for openProfileSlot" };
  }
  const resolved = await resolveProfileForSlot(slot);
  if (!resolved.ok) {
    return { ok: false, slot, reason: resolved.reason };
  }
  try {
    await invoke<void>(PROFILES_OPEN_WINDOW_CMD, { profileId: resolved.profileId });
    return {
      ok: true,
      slot,
      profileId: resolved.profileId,
      profileLabel: resolved.label,
      label: slot === 2 ? "profile-2" : "main",
      invoked: PROFILES_OPEN_WINDOW_CMD,
    };
  } catch (err) {
    return { ok: false, slot, reason: String(err) };
  }
}

async function captureJson(limit = 300) {
  const w = window as Window & {
    obscurM0Triage?: { captureJson?: (n: number) => unknown };
  };
  if (typeof w.obscurM0Triage?.captureJson === "function") {
    return w.obscurM0Triage.captureJson(limit);
  }
  return {
    schema: "codactrl.runtime.digest@1.0.0",
    error: "obscurM0Triage.captureJson missing",
    symptomIds: [],
    limit,
  };
}

export const codactrlAgentBridge = {
  schema: SCHEMA,
  listWindows,
  focusWindow,
  navigateRoute,
  activeTab: readActiveTab,
  openProfileSlot,
  captureJson,
  /** Honesty stamp for tips */
  surface: "desktop-ui-remaster" as const,
};

declare global {
  interface Window {
    __codactrlAgentBridge?: typeof codactrlAgentBridge;
  }
}

/** Install only in Vite DEV — never on production remaster face. */
export const installCodactrlAgentBridge = (): void => {
  if (typeof window === "undefined") return;
  if (!import.meta.env.DEV) return;
  window.__codactrlAgentBridge = codactrlAgentBridge;
  console.info(`[agent-bridge] ${SCHEMA} remaster ready`);
};

/** Test helper */
export const __test = {
  SCHEMA,
  PROFILES_LIST_CMD,
  PROFILES_OPEN_WINDOW_CMD,
  PROFILES_ISOLATION_SNAPSHOT_CMD,
};
