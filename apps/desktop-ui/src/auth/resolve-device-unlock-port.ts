import type { DeviceUnlockPort } from "@dweb/auth/ports/device-unlock-port";
import type { DesktopUiAdapterSource } from "../runtime/desktop-ui-adapter-selection";

export type DeviceUnlockPortSource = DesktopUiAdapterSource;

export type ResolveDeviceUnlockPortParams = Readonly<{
  /** Retained for call-site compatibility · unlock selection ignores host (H1). */
  isNativeRuntime: boolean;
  /** Explicit CI/lab force — OBSCUR_DESKTOP_UI_LAB_STUBS=1 */
  forceLabStubs?: boolean;
  labPort: DeviceUnlockPort;
  nativePort: DeviceUnlockPort;
}>;

export type ResolvedDeviceUnlockPort = Readonly<{
  port: DeviceUnlockPort;
  source: DeviceUnlockPortSource;
}>;

/**
 * Cut 4.3 / H1 — prefer vite passphrase DeviceUnlockPort whenever lab stubs
 * are not forced. Handlers decrypt identity without Tauri (browser stranger
 * create→unlock). Lab unlock stubs only when OBSCUR_DESKTOP_UI_LAB_STUBS=1.
 * Other adapters may still use host-absent → lab selection.
 */
export const resolveDesktopUiDeviceUnlockPort = (
  params: ResolveDeviceUnlockPortParams,
): ResolvedDeviceUnlockPort => {
  const source: DeviceUnlockPortSource = params.forceLabStubs === true
    ? "lab"
    : "native";
  return {
    source,
    port: source === "lab" ? params.labPort : params.nativePort,
  };
};

export {
  readDesktopUiLabStubsForced,
} from "../runtime/desktop-ui-adapter-selection";
