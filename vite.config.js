import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { NodeGlobalsPolyfillPlugin } from "@esbuild-plugins/node-globals-polyfill";
import { NodeModulesPolyfillPlugin } from "@esbuild-plugins/node-modules-polyfill";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      crypto: "crypto-browserify",
      stream: "stream-browserify",
      assert: "assert",
      http: "stream-http",
      https: "https-browserify",
      os: "os-browserify/browser",
      url: "url",
      buffer: "buffer",
      path: "path-browserify",
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: "globalThis",
      },
      plugins: [
        NodeGlobalsPolyfillPlugin({
          process: true,
          buffer: true,
        }),
        NodeModulesPolyfillPlugin(),
      ],
    },
  },
  server: {
    port: 3000,
    host: true, // allow external access
    fs: {
      strict: true,
    },
  },
  build: {
    outDir: resolve(__dirname, "dist"), // build output directory
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"), // ✅ only index.html
      },
    },
  },
  define: {
    global: "globalThis",
    "process.env": {}, // prevent process.env undefined errors
  },
});
