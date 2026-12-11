import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = repository?.endsWith(".github.io") ? "/" : repository ? `/${repository}/` : "/";

// https://vite.dev/config/
export default defineConfig({
  base,
  css: {
    // Keep parent-directory PostCSS configuration out of this app.
    postcss: {
      plugins: [],
    },
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});
