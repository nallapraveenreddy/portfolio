import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import process from "node:process";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = repository?.endsWith(".github.io")
  ? "/"
  : repository
    ? `/${repository}/`
    : "/";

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
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    {
      name: "github-pages-route-fallback",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Opening portfolio</title>
    <script>
      const home = new URL(${JSON.stringify(base)}, window.location.origin);
      home.searchParams.set("__pages_route", window.location.pathname + window.location.search + window.location.hash);
      window.location.replace(home.href);
    </script>
  </head>
  <body><p>Opening portfolio...</p><noscript>Enable JavaScript to open this application.</noscript></body>
</html>`,
        });
      },
    },
  ],
});
