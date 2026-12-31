import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const HERE = dirname(fileURLToPath(import.meta.url));
/** G4a — reuse PWA-installed Tauri plugins (no duplicate desktop-ui registry install). */
const pwaTauri = (pkg: string) => resolve(HERE, `../pwa/node_modules/${pkg}`);

/** vodozemac wasm tip — pkg-web .wasm (package exports block deep import). */
const vodozemacWasmBg = resolve(
  HERE,
  "node_modules/@kinsh/vodozemac-wasm/pkg-web/kinsh_vodozemac_wasm_bg.wasm",
);

/**
 * Alias alone drops `?url` before resolve. Own both bare + `?url` ids so
 * `loadVodozemac` never hits `.vite/deps` sibling HTML fallback.
 */
const vodozemacWasmUrlPlugin = (): Plugin => ({
  name: "obscur-vodozemac-wasm-url",
  enforce: "pre",
  resolveId(id) {
    if (id === "@obscur/vodozemac-wasm-bg" || id === "@obscur/vodozemac-wasm-bg?url") {
      return `${vodozemacWasmBg}?url`;
    }
    return null;
  },
});

/** Cut 3.1 — Vite remaster face. Port 3350 avoids Next static-dev on 3340. */
export default defineConfig({
  plugins: [react(), tailwindcss(), vodozemacWasmUrlPlugin()],
  // Matrix promote lab: one-setup prefill from apps/pwa/.env.local (local only · not a Pass claim).
  envDir: resolve(HERE, "../pwa"),
  // OBSCUR_DESKTOP_UI_* — LAB_STUBS / WEBRTC_VOICE (vite-env.d.ts); MATRIX_* from PWA .env.local.
  envPrefix: ["VITE_", "OBSCUR_MATRIX_", "OBSCUR_DESKTOP_UI_"],
  // vodozemac wasm tip — treat .wasm as asset; never let deps prebundle break sibling fetch.
  assetsInclude: ["**/*.wasm"],
  optimizeDeps: {
    // HFR23 ProfilesManage DropdownMenu — pin so first Settings/Profiles visit does not
    // trigger "optimized dependencies changed. reloading" mid-session under Tauri WebView.
    include: ["@radix-ui/react-dropdown-menu"],
    exclude: ["@kinsh/vodozemac-wasm"],
  },
  resolve: {
    alias: {
      "@tauri-apps/plugin-fs": pwaTauri("@tauri-apps/plugin-fs"),
      "@tauri-apps/api": pwaTauri("@tauri-apps/api"),
      "@tauri-apps/plugin-dialog": pwaTauri("@tauri-apps/plugin-dialog"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 3350,
    strictPort: true,
    // Soft L3 Fixed Pass / remaster lab: retired Copy cue-mine trees flood Windows
    // file watchers (EMFILE) and stall AuthDoor reload under Tauri WebView2 CDP.
    watch: {
      ignored: [
        "**/private-trust/chrome/**",
        "**/_cue_retired*/**",
        "**/src/_cue_retired*/**",
      ],
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 3350,
    strictPort: true,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, "/");
          if (norm.includes("/node_modules/react/") || norm.includes("/node_modules/react-dom/")) {
            return "react-vendor";
          }
          if (
            norm.includes("/packages/ui-kit/")
            || norm.includes("/node_modules/@dweb/ui-kit/")
            || norm.includes("/node_modules/@obscur/ui-kit/")
          ) {
            return "ui-kit";
          }
          return undefined;
        },
      },
    },
  },
});
