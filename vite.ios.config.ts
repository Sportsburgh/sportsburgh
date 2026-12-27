import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const iosServerStub = resolve(import.meta.dirname, "src/lib/live-desk-server.ios.ts");

function iosLiveDeskServerStub(): Plugin {
  return {
    name: "sportsburgh-ios-live-desk-server",
    enforce: "pre",
    resolveId(id) {
      if (id.includes("live-desk-server") && !id.includes("live-desk-server.ios")) {
        return iosServerStub;
      }
      return null;
    },
  };
}

export default defineConfig({
  base: "./",
  publicDir: "public",
  resolve: {
    tsconfigPaths: true,
  },
  define: {
    "import.meta.env.VITE_IOS_SPA": JSON.stringify("1"),
  },
  plugins: [
    iosLiveDeskServerStub(),
    tanstackRouter({
      target: "react",
      routesDirectory: "./src/routes",
      generatedRouteTree: "./src/routeTree.gen.ts",
      enableRouteGeneration: false,
      autoCodeSplitting: true,
    }),
    tailwindcss(),
    viteReact(),
  ],
  build: {
    outDir: "apple/www",
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: resolve(import.meta.dirname, "index.ios.html"),
    },
  },
});
