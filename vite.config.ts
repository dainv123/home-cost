import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { siteHtmlPlugin } from "./vite-plugin-site";

export default defineConfig({
  plugins: [react(), tailwindcss(), siteHtmlPlugin()],
  server: { allowedHosts: true },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
