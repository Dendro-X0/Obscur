/**
 * G4a — thin remaster AppData FS (S2b semantics).
 * Remaster-owned · no PWA feature imports · no shell open · Soft L3 / AV not claimed.
 */

export type AppDataFsPort = Readonly<{
  isSupported: () => boolean;
  ensureDirectory: (relativePath: string) => Promise<boolean>;
  writeBytes: (relativePath: string, bytes: Uint8Array) => Promise<boolean>;
  readBytes: (relativePath: string) => Promise<Uint8Array | null>;
  writeText: (relativePath: string, text: string) => Promise<boolean>;
  readText: (relativePath: string) => Promise<string | null>;
  /** R47 — delete AppData-relative file (quarantine discard). Missing path = ok. */
  removeRelative: (relativePath: string) => Promise<boolean>;
  /** Absolute or user-chosen path — export save-as only. */
  writeBytesAbsolute: (absolutePath: string, bytes: Uint8Array) => Promise<boolean>;
  pickSavePath: (defaultFileName: string) => Promise<string | null>;
}>;

const detectTauri = (): boolean => {
  if (typeof window === "undefined") {
    return false;
  }
  const w = window as Window & {
    __TAURI_INTERNALS__?: { invoke?: unknown };
    __TAURI__?: { core?: { invoke?: unknown } };
  };
  return typeof (w.__TAURI_INTERNALS__?.invoke ?? w.__TAURI__?.core?.invoke) === "function";
};

/**
 * Dynamic Tauri fs + dialog under BaseDirectory.AppData.
 * Save-as only — never OS shell open helpers.
 */
export const createTauriAppDataFs = (): AppDataFsPort => {
  const isSupported = (): boolean => detectTauri();

  const ensureDirectory = async (relativePath: string): Promise<boolean> => {
    if (!isSupported()) {
      return false;
    }
    try {
      const { mkdir } = await import("@tauri-apps/plugin-fs");
      const { BaseDirectory } = await import("@tauri-apps/api/path");
      await mkdir(relativePath, { baseDir: BaseDirectory.AppData, recursive: true });
      return true;
    } catch {
      return false;
    }
  };

  const writeBytes = async (relativePath: string, bytes: Uint8Array): Promise<boolean> => {
    if (!isSupported()) {
      return false;
    }
    try {
      const { writeFile } = await import("@tauri-apps/plugin-fs");
      const { BaseDirectory } = await import("@tauri-apps/api/path");
      await writeFile(relativePath, bytes, { baseDir: BaseDirectory.AppData, create: true });
      return true;
    } catch {
      return false;
    }
  };

  const readBytes = async (relativePath: string): Promise<Uint8Array | null> => {
    if (!isSupported()) {
      return null;
    }
    try {
      const { readFile } = await import("@tauri-apps/plugin-fs");
      const { BaseDirectory } = await import("@tauri-apps/api/path");
      const raw: unknown = await readFile(relativePath, { baseDir: BaseDirectory.AppData });
      if (raw instanceof Uint8Array) {
        return raw;
      }
      if (raw instanceof ArrayBuffer) {
        return new Uint8Array(raw);
      }
      return null;
    } catch {
      return null;
    }
  };

  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder();

  const writeText = async (relativePath: string, text: string): Promise<boolean> => (
    writeBytes(relativePath, textEncoder.encode(text))
  );

  const readText = async (relativePath: string): Promise<string | null> => {
    const bytes = await readBytes(relativePath);
    if (!bytes) {
      return null;
    }
    // readBytes normalizes to Uint8Array (Tauri may hand ArrayBuffer at the plugin edge).
    return textDecoder.decode(bytes);
  };

  const writeBytesAbsolute = async (absolutePath: string, bytes: Uint8Array): Promise<boolean> => {
    if (!isSupported()) {
      return false;
    }
    try {
      const { writeFile } = await import("@tauri-apps/plugin-fs");
      await writeFile(absolutePath, bytes, { create: true });
      return true;
    } catch {
      return false;
    }
  };

  const removeRelative = async (relativePath: string): Promise<boolean> => {
    if (!isSupported()) {
      return false;
    }
    try {
      const { remove, exists } = await import("@tauri-apps/plugin-fs");
      const { BaseDirectory } = await import("@tauri-apps/api/path");
      const present = await exists(relativePath, { baseDir: BaseDirectory.AppData });
      if (!present) {
        return true;
      }
      await remove(relativePath, { baseDir: BaseDirectory.AppData });
      return true;
    } catch {
      return false;
    }
  };

  const pickSavePath = async (defaultFileName: string): Promise<string | null> => {
    if (!isSupported()) {
      return null;
    }
    try {
      const { save } = await import("@tauri-apps/plugin-dialog");
      const selected = await save({ defaultPath: defaultFileName });
      return typeof selected === "string" && selected.trim().length > 0 ? selected : null;
    } catch {
      return null;
    }
  };

  return {
    isSupported,
    ensureDirectory,
    writeBytes,
    readBytes,
    writeText,
    readText,
    removeRelative,
    writeBytesAbsolute,
    pickSavePath,
  };
};

/** In-memory FS for L1 tests — mirrors AppData relative layout. */
export const createMemoryAppDataFs = (): AppDataFsPort & {
  files: Map<string, Uint8Array>;
  absoluteWrites: Map<string, Uint8Array>;
} => {
  const files = new Map<string, Uint8Array>();
  const absoluteWrites = new Map<string, Uint8Array>();
  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder();
  const normalize = (path: string): string => path.replace(/\\/g, "/").replace(/^\/+/, "");

  return {
    files,
    absoluteWrites,
    isSupported: () => true,
    ensureDirectory: async () => true,
    writeBytes: async (relativePath, bytes) => {
      files.set(normalize(relativePath), new Uint8Array(bytes));
      return true;
    },
    readBytes: async (relativePath) => {
      const hit = files.get(normalize(relativePath));
      return hit ? new Uint8Array(hit) : null;
    },
    writeText: async (relativePath, text) => {
      files.set(normalize(relativePath), textEncoder.encode(text));
      return true;
    },
    readText: async (relativePath) => {
      const hit = files.get(normalize(relativePath));
      return hit ? textDecoder.decode(hit) : null;
    },
    removeRelative: async (relativePath) => {
      files.delete(normalize(relativePath));
      return true;
    },
    writeBytesAbsolute: async (absolutePath, bytes) => {
      absoluteWrites.set(absolutePath, new Uint8Array(bytes));
      return true;
    },
    pickSavePath: async (defaultFileName) => `/tmp/export/${defaultFileName}`,
  };
};
