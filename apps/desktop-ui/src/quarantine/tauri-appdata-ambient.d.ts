/**
 * G4a — ambient types for dynamic Tauri AppData imports.
 * Runtime modules come from the desktop webview / aliased PWA install.
 * No shell-open APIs declared here.
 */

declare module "@tauri-apps/plugin-fs" {
  export function mkdir(
    path: string,
    options?: Readonly<{ baseDir?: unknown; recursive?: boolean }>,
  ): Promise<void>;
  export function writeFile(
    path: string,
    data: Uint8Array,
    options?: Readonly<{ baseDir?: unknown; create?: boolean }>,
  ): Promise<void>;
  export function readFile(
    path: string,
    options?: Readonly<{ baseDir?: unknown }>,
  ): Promise<Uint8Array>;
  export function exists(
    path: string,
    options?: Readonly<{ baseDir?: unknown }>,
  ): Promise<boolean>;
  export function remove(
    path: string,
    options?: Readonly<{ baseDir?: unknown }>,
  ): Promise<void>;
}

declare module "@tauri-apps/api/path" {
  export const BaseDirectory: Readonly<{ AppData: unknown }>;
}

declare module "@tauri-apps/api/event" {
  export function emit(event: string, payload?: unknown): Promise<void>;
  export function listen(
    event: string,
    handler: (event: Readonly<{ payload: unknown }>) => void,
  ): Promise<() => void>;
}

declare module "@tauri-apps/plugin-dialog" {
  export function save(
    options?: Readonly<{ defaultPath?: string }>,
  ): Promise<string | null>;
  export function open(
    options?: Readonly<{
      multiple?: boolean;
      directory?: boolean;
      title?: string;
      filters?: ReadonlyArray<Readonly<{ name: string; extensions: ReadonlyArray<string> }>>;
    }>,
  ): Promise<string | string[] | null>;
}
