@modular-css/shortnames [![NPM Version](https://img.shields.io/npm/v/@modular-css/shortnames.svg)](https://www.npmjs.com/package/@modular-css/shortnames) [![NPM License](https://img.shields.io/npm/l/@modular-css/shortnames.svg)](https://www.npmjs.com/package/@modular-css/shortnames) [![NPM Downloads](https://img.shields.io/npm/dm/@modular-css/shortnames.svg)](https://www.npmjs.com/package/@modular-css/shortnames)
=================

Tiny classnames for [`modular-css`](https://github.com/tivac/modular-css) production builds!

- [Install](#install)
- [Usage](#usage)

## Install

```bash
> npm install @modular-css/shortnames
```

## Usage

### JS API

```js
import { Processor } from "@modular-css/processor";
import { shortnames } from "@modular-css/shortnames";

const processor = new Processor({
    namer : shortnames()
});
    
// ...
```

### Rollup

```js
import { rollup } from "rollup";
import { mcssRollupPlugin } from "@modular-css/rollup";
import { shortnames } from "@modular-css/shortnames";

const bundle = await rollup({
    input   : "./index.js",
    plugins : [
        mcssRollupPlugin({
            namer : shortnames()
        })
    ]
});
```

## Example output

```css
/* one.css */
.alert {}
.notification {}

/* two.css */
.title {}
.heading .subheading {}
```

becomes

```css
/* output.css */
.AA {}
.AB {}

.BA {}
.BB .BC {}
```
