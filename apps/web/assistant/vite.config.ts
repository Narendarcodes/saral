import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";

// The island is built on the host and committed under the Frappe app's public/ tree: the backend
// image has no Node, and the portal links the emitted files directly (no `bench build`).
const outDir = fileURLToPath(
  new URL("../../loan_advisory_portal/loan_advisory_portal/public/js/assistant", import.meta.url),
);

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: {
    // Library mode leaves dependency reads of `process.env.NODE_ENV` for the host to provide;
    // a browser has no `process`, so the bundle died before React mounted.
    "process.env.NODE_ENV": JSON.stringify(mode === "development" ? "development" : "production"),
  },
  build: {
    outDir,
    emptyOutDir: true,
    // Emit any asset as a file rather than inlining it into the stylesheet.
    assetsInlineLimit: 0,
    lib: {
      entry: fileURLToPath(new URL("./src/main.tsx", import.meta.url)),
      formats: ["es"],
      fileName: () => "assistant.js",
      cssFileName: "assistant",
    },
    rollupOptions: {
      output: {
        chunkFileNames: "chunks/[name]-[hash].js",
        // One deterministic stylesheet the Frappe template can link; everything else is hashed.
        assetFileNames: (asset) => {
          const names = asset.names ?? (asset.name ? [asset.name] : []);
          return names.some((name) => name.endsWith(".css")) ? "assistant.css" : "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    setupFiles: ["src/test-setup.ts"],
  },
}));
