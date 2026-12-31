/**
 * K66 — native QuarantineStore via AppDataFsPort.
 * Soft L3 invent / AV invent / productionDhtPass / system shell open not claimed.
 */

import type { AppDataFsPort } from "./appdata-fs";
import { createTauriAppDataFs } from "./appdata-fs";
import { buildProfileQuarantineRelativeDir } from "./inbound-media-quarantine";
import type { QuarantineItem } from "./ports";
import type { QuarantineStorePorts } from "./quarantine-store-ports";

const INDEX_FILE = "index.v1.json";

const indexRelativePath = (profileId: string): string => (
  `${buildProfileQuarantineRelativeDir(profileId)}/${INDEX_FILE}`
);

const parseIndex = (raw: string | null): QuarantineItem[] => {
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((row): row is QuarantineItem => (
      row != null
      && typeof row === "object"
      && typeof (row as QuarantineItem).id === "string"
      && typeof (row as QuarantineItem).quarantineRelativePath === "string"
    ));
  } catch {
    return [];
  }
};

export const createNativeQuarantineStorePorts = (params: Readonly<{
  profileId: string;
  fs?: AppDataFsPort;
}>): QuarantineStorePorts => {
  const profileId = params.profileId.trim() || "default";
  const fs = params.fs ?? createTauriAppDataFs();
  const dir = buildProfileQuarantineRelativeDir(profileId);

  return {
    isSupported: () => fs.isSupported(),

    listItems: async () => parseIndex(await fs.readText(indexRelativePath(profileId))),

    writeItems: async (items) => {
      if (!(await fs.ensureDirectory(dir))) {
        return false;
      }
      return fs.writeText(indexRelativePath(profileId), JSON.stringify([...items]));
    },

    writeContent: async (relativePath, bytes) => {
      if (!(await fs.ensureDirectory(dir))) {
        return false;
      }
      return fs.writeBytes(relativePath, bytes);
    },

    readContent: async (relativePath) => fs.readBytes(relativePath),

    removeContent: async (relativePath) => fs.removeRelative(relativePath),

    ensureQuarantineDir: async () => fs.ensureDirectory(dir),

    pickSavePath: async (defaultFileName) => fs.pickSavePath(defaultFileName),

    writeBytesAbsolute: async (absolutePath, bytes) => (
      fs.writeBytesAbsolute(absolutePath, bytes)
    ),
  };
};
