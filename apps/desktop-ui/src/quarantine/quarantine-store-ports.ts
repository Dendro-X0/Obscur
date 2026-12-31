/**
 * K66 — remaster quarantine store ports (AppData index + content + export save-as).
 * AppDataFsPort only · ≠ Soft L3 invent · ≠ AV invent · ≠ system shell open · ≠ productionDhtPass.
 */

import type { QuarantineItem } from "./ports";

export type QuarantineStorePorts = Readonly<{
  isSupported: () => boolean;
  listItems: () => Promise<ReadonlyArray<QuarantineItem>>;
  writeItems: (items: ReadonlyArray<QuarantineItem>) => Promise<boolean>;
  writeContent: (relativePath: string, bytes: Uint8Array) => Promise<boolean>;
  readContent: (relativePath: string) => Promise<Uint8Array | null>;
  removeContent: (relativePath: string) => Promise<boolean>;
  ensureQuarantineDir: () => Promise<boolean>;
  pickSavePath: (defaultFileName: string) => Promise<string | null>;
  writeBytesAbsolute: (absolutePath: string, bytes: Uint8Array) => Promise<boolean>;
}>;
