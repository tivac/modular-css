import staticAdapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { mcssVitePlugin } from "@modular-css/vite";
import nodePolyfills from "rollup-plugin-polyfill-node";

import viteMd from "./build/vite-md.js";
import { preprocess, processor } from "./build/mcss-setup.js";

/** @type {import('vite').UserConfig} */ const config = {
  plugins: [
    sveltekit({
      // Pass the svelte preprocessor from @modular-css/svelte into sveltekit
      // so that it can make most CSS classes static and shrink the compiled
      // component code way down
      preprocess,

      // Default is "build" but I'm particular and prefer "dist"
      adapter: staticAdapter({ pages: "dist" }),

      prerender: {
        handleMissingId({ path, message }) {
          if (path === "/repl/") {
            return;
          }

          // eslint-disable-next-line no-console
          console.warn(path, message);
        },
      },
    }),

    // The REPL runs the processor in the browser.
    {
      ...nodePolyfills({ include: /\.js$/ }),
      enforce: "pre",
      apply: "build",
      applyToEnvironment: (env) => env.name === "client",
    },

    // Bundle markdown documents
    viteMd(),

    // Bundle .mcss files
    mcssVitePlugin({
      processor,
    }),
  ],

  optimizeDeps: {
    include: ["@modular-css/processor"],
    rolldownOptions: {
      plugins: [nodePolyfills({ include: null })],
    },
  },
};

export default config;
