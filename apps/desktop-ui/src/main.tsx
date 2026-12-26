import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { LAB_AUTH_DOOR_DEFAULTS } from "./auth/lab-device-unlock-port";
import { startFieldCwvCollection } from "./field-cwv";
import {
  resolveDesktopUiBootProfileId,
  revealSecondaryDesktopUiWindowIfNeeded,
} from "./shell/desktop-window-boot";
import {
  bootRemasterTheme,
  readRemasterThemePreference,
  watchRemasterSystemTheme,
} from "./shell/remaster-theme";
import { readViteSettingsResidue } from "./settings/vite-settings-residue";
import { installCodactrlAgentBridge } from "./dev/codactrl-agent-bridge";
import "./styles.css";

/** DEV-only CodaCtrl dual-window bridge — unset in production builds. */
installCodactrlAgentBridge();

/** CWV1 — field-shaped LCP/INP/CLS collectors before first paint work · ≠ CrUX Pass. */
startFieldCwvCollection();

/** Secondary profile windows stay hidden until reveal — do this before React paint. */
revealSecondaryDesktopUiWindowIfNeeded();

/** HFR10 — apply remaster theme before React paint · ≠ theme sync Pass. */
const bootProfileId = resolveDesktopUiBootProfileId(LAB_AUTH_DOOR_DEFAULTS.profileId);
bootRemasterTheme(bootProfileId);
watchRemasterSystemTheme(() => (
  readRemasterThemePreference(readViteSettingsResidue(bootProfileId))
));

const root = document.getElementById("root");
if (!root) {
  throw new Error("desktop-ui: #root missing");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
