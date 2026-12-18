import { describe, it } from "node:test";

import { rollup } from "rollup";

import shell from "shelljs";

import { withPrefix } from "@modular-css/test-utils/prefix.js";
import { namer } from "@modular-css/test-utils/namer.js";
import { logSpy, logSpyCalls } from "@modular-css/test-utils/logs.js";
import { rollupBundle } from "@modular-css/test-utils/rollup.js";
import { rollupSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

import { mcssRollupPlugin } from "@modular-css/rollup";

import { mcssRollupRewriterPlugin } from "../rewriter.js";

const prefix = withPrefix(import.meta.dirname);

const assetFileNames = "assets/[name][extname]";
const chunkFileNames = "[name].js";
const map = false;
const sourcemap = false;

describe("@modular-css/rollup-rewriter", () => {
    shell.rm("-rf", prefix("./output/*"));

    it("should require a loadfn", async (t) => {
        await t.assert.rejects(async () => mcssRollupRewriterPlugin({}));
    });

    it("should error on unsupported formats (cjs)", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/dynamic-imports/a.js"),
                prefix("./specimens/dynamic-imports/b.js"),
            ],
            plugins : [
                mcssRollupPlugin({
                    namer,
                    map,
                }),
                mcssRollupRewriterPlugin({
                    loadfn : "lazyload",
                }),
            ],
        });

        try {
            await bundle.generate({
                format : "cjs",
                sourcemap,

                assetFileNames,
                chunkFileNames,
                exports : "auto",
            });
        } catch(e) {
            t.assert.snapshot(e.toString());
        }
    });

    [ "amd", "es", "esm", "system" ].forEach((format) => {
        it(`shouldn't require a loader (${format})`, async (t) => {
            const bundle = await rollup({
                input : [
                    prefix("./specimens/dynamic-imports/a.js"),
                    prefix("./specimens/dynamic-imports/b.js"),
                ],
                plugins : [
                    mcssRollupPlugin({
                        namer,
                        map,
                    }),
                    mcssRollupRewriterPlugin({
                        loadfn : "lazyload",
                    }),
                ],
            });

            t.assert.snapshot(
                rollupBundle(
                    await bundle.generate({
                        format,
                        sourcemap,

                        assetFileNames,
                        chunkFileNames,
                        exports : "auto",
                    })
                ),
                { serializers : rollupSerializer },
            );
        });

        it(`should support loader & loadfn (${format})`, async (t) => {
            const bundle = await rollup({
                input : [
                    prefix("./specimens/dynamic-imports/a.js"),
                    prefix("./specimens/dynamic-imports/b.js"),
                ],
                plugins : [
                    mcssRollupPlugin({
                        namer,
                        map,
                    }),
                    mcssRollupRewriterPlugin({
                        loader : `import lazyload from "./css.js";`,
                        loadfn : "lazyload",
                    }),
                ],
            });

            t.assert.snapshot(
                rollupBundle(
                    await bundle.generate({
                        format,
                        sourcemap,

                        assetFileNames,
                        chunkFileNames,
                        exports : "auto",
                    })
                ),
                { serializers : rollupSerializer },
            );
        });

        it(`should support loader being a function (${format})`, async (t) => {
            const bundle = await rollup({
                input : [
                    prefix("./specimens/dynamic-imports/a.js"),
                    prefix("./specimens/dynamic-imports/b.js"),
                ],
                plugins : [
                    mcssRollupPlugin({
                        namer,
                        map,
                    }),
                    mcssRollupRewriterPlugin({
                        loader : ({ chunks }) => `import chunkCountIs${Object.keys(chunks).length} from "./css.js";`,
                        loadfn : "lazyload",
                    }),
                ],
            });

            t.assert.snapshot(
                rollupBundle(
                    await bundle.generate({
                        format,
                        sourcemap,

                        assetFileNames,
                        chunkFileNames,
                        exports : "auto",
                    })
                ),
                { serializers : rollupSerializer },
            );
        });

        it(`should only rewrite when necessary (${format})`, async (t) => {
            const bundle = await rollup({
                input : [
                    prefix("./specimens/no-asset-imports/a.js"),
                    prefix("./specimens/no-asset-imports/b.js"),
                ],
                plugins : [
                    mcssRollupPlugin({
                        namer,
                        map,
                    }),
                    mcssRollupRewriterPlugin({
                        loadfn : "lazyload",
                    }),
                ],
            });

            t.assert.snapshot(
                rollupBundle(
                    await bundle.generate({
                        format,
                        sourcemap,

                        assetFileNames,
                        chunkFileNames,
                        exports : "auto",
                    })
                ),
                { serializers : rollupSerializer },
            );
        });

        it(`should ignore unknown imports (${format})`, async (t) => {
            const bundle = await rollup({
                input    : prefix("./specimens/external-import/a.js"),
                external : [ "external" ],
                plugins  : [
                    mcssRollupPlugin({
                        namer,
                        map,
                    }),
                    mcssRollupRewriterPlugin({
                        loadfn : "lazyload",
                    }),
                ],
            });

            t.assert.snapshot(
                rollupBundle(
                    await bundle.generate({
                        format,
                        sourcemap,

                        assetFileNames,
                        chunkFileNames,
                        exports : "auto",
                    })
                ),
                { serializers : rollupSerializer },
            );
        });

        it(`should include css for static imports used by a dynamic import (${format})`, async (t) => {
            const bundle = await rollup({
                input : [
                    prefix("./specimens/dynamic-shared-imports/entry1.js"),
                    prefix("./specimens/dynamic-shared-imports/entry2.js"),
                ],
                plugins : [
                    mcssRollupPlugin({
                        namer,
                        map,
                    }),
                    mcssRollupRewriterPlugin({
                        loadfn : "lazyload",
                    }),
                ],
            });

             t.assert.snapshot(
                rollupBundle(
                    await bundle.generate({
                        format,
                        sourcemap,

                        assetFileNames,
                        chunkFileNames,
                        exports : "auto",
                    })
                ),
                { serializers : rollupSerializer },
            );
        });
    });
     
    it("should log details in verbose mode", async (t) => {
        const spy = logSpy();

        const bundle = await rollup({
            input : [
                prefix("./specimens/dynamic-imports/a.js"),
                prefix("./specimens/dynamic-imports/b.js"),
            ],
            plugins : [
                mcssRollupPlugin({
                    namer,
                    map,
                }),
                mcssRollupRewriterPlugin({
                    loadfn  : "lazyload",
                    verbose : true,
                }),
            ],
        });

        await bundle.generate({
            format : "es",

            sourcemap,
            assetFileNames,
            chunkFileNames,
            exports : "auto",
        });

        t.assert.snapshot(logSpyCalls(spy));
    });
});
