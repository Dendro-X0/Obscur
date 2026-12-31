/**
 * R6k / Cut C — Tor connection-assist step machine (Basic).
 * Applies presets in order · prompts Import/Advanced · ≠ Tor Verified · ≠ Ready invent.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
} from "../settings/vite-settings-residue";
import {
  applyObfs4Preset,
  applySnowflakePreset,
  type TorBridgesConfig,
} from "./tor-bridges";

export type TorAssistStep = "idle" | "obfs4" | "snowflake" | "prompt_import";

export type TorAssistAdvanceResult = Readonly<{
  nextStep: TorAssistStep;
  bridges?: TorBridgesConfig;
  honesty: string;
  suggestAdvanced: boolean;
}>;

export const parseTorAssistStep = (value: unknown): TorAssistStep => {
  if (value === "obfs4" || value === "snowflake" || value === "prompt_import") {
    return value;
  }
  return "idle";
};

export const readTorAssistStep = (profileId: string): TorAssistStep => {
  const residue = readViteSettingsResidue(profileId);
  return parseTorAssistStep(residue.uiSettings.torAssistStep);
};

export const writeTorAssistStep = (
  profileId: string,
  step: TorAssistStep,
): TorAssistStep => {
  const next = parseTorAssistStep(step);
  const residue = readViteSettingsResidue(profileId);
  writeViteSettingsResidue(profileId, {
    ...residue,
    uiSettings: {
      ...residue.uiSettings,
      torAssistStep: next,
    },
  });
  return next;
};

/**
 * Advance one assist step. Does not probe gateway · ≠ Tor Verified · ≠ Ready.
 */
export const advanceTorConnectionAssist = (
  step: TorAssistStep,
): TorAssistAdvanceResult => {
  const current = parseTorAssistStep(step);
  if (current === "idle") {
    return {
      nextStep: "obfs4",
      bridges: applyObfs4Preset(),
      honesty: (
        "Assist · tried recommended obfs4 · if blocked, click again for Snowflake · "
        + "≠ Tor Verified · ≠ Ready"
      ),
      suggestAdvanced: false,
    };
  }
  if (current === "obfs4") {
    return {
      nextStep: "snowflake",
      bridges: applySnowflakePreset(),
      honesty: (
        "Assist · tried Snowflake · if still blocked, click again for Import/Advanced · "
        + "≠ Tor Verified · ≠ Ready"
      ),
      suggestAdvanced: false,
    };
  }
  if (current === "snowflake") {
    return {
      nextStep: "prompt_import",
      honesty: (
        "Assist · presets exhausted · Import from Tor Browser or open Advanced to paste · "
        + "≠ Tor Verified · ≠ Ready · ≠ Moat"
      ),
      suggestAdvanced: true,
    };
  }
  return {
    nextStep: "obfs4",
    bridges: applyObfs4Preset(),
    honesty: (
      "Assist · restarted at recommended obfs4 · ≠ Tor Verified · ≠ Ready"
    ),
    suggestAdvanced: false,
  };
};
