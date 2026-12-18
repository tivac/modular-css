### sveltekit

Use `@modular-css/vite` with [SvelteKit](https://svelte.dev/docs/kit). Name your stylesheets `.mcss` so Vite leaves `.css` files to its built-in CSS handling. You can change the extension with [`include`](#bundlers-vite-options-includeexclude).

#### Install

```shell
> npm i @modular-css/vite --save-dev
```

#### Usage

Add `mcssVitePlugin()` alongside `sveltekit()` in your existing Vite config.

```javascript
// vite.config.js
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { mcssVitePlugin } from "@modular-css/vite";

export default defineConfig({
    plugins : [
        sveltekit(),
        mcssVitePlugin(),
    ],
});
```

To use the [Svelte preprocessor](#other-tools-svelte-preprocessor) with SvelteKit 3, install `@modular-css/svelte` and share its processor with the Vite plugin:

```javascript
// vite.config.js
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { mcssSveltePlugin } from "@modular-css/svelte";
import { mcssVitePlugin } from "@modular-css/vite";

const { preprocess, processor } = mcssSveltePlugin({ include : /\.mcss$/i });

export default defineConfig({
    plugins : [
        sveltekit({ preprocess }),
        mcssVitePlugin({ processor }),
    ],
});
```

#### Options

See the [`vite` options](#bundlers-vite-options).
