import { describe, it } from "node:test";

import { rollup } from "rollup";

import { Processor } from "@modular-css/processor";

import { namer } from "@modular-css/test-utils/namer.js";
import { withPrefix } from "@modular-css/test-utils/prefix.js";
import { rollupBundle } from "@modular-css/test-utils/rollup.js";

import { mcssRollupPlugin } from "../rollup.js";

const prefix = withPrefix(import.meta.dirname);

function error(root) {
    throw root.error("boom");
}

error.postcssPlugin = "error-plugin";

const assetFileNames = "assets/[name][extname]";
const chunkFileNames = "[name].js";
const format = "es";
const map = false;
const sourcemap = false;
const json = true;

describe("/rollup.js code splitting", () => {
    const createPlugin = (opts = {}) => mcssRollupPlugin({
        namer,
        map,
        ...opts,
    });

    it("should support splitting up CSS files", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/simple.js"),
                prefix("./specimens/dependencies.js"),
            ],

            plugins : [
                createPlugin(),
            ],
        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    assetFileNames,
                    chunkFileNames,
                }),
                { assets : true, code : false },
            )
        );
    });

    it("should correctly chunk up CSS files", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/css-dependencies/a.js"),
                prefix("./specimens/css-dependencies/b.js"),
            ],

            plugins : [
                createPlugin(),
            ],
        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    assetFileNames,
                    chunkFileNames,
                }),
                { assets : true, code : false },
            )
        );
    });

    it("should support outputting metadata about CSS dependencies", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/metadata/a.js"),
                prefix("./specimens/metadata/b.js"),
            ],

            plugins : [
                createPlugin({
                    meta : true,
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
                }),
                { assets : true, code : false },
            )
        );
    });

    it("should output metadata successfully when unreferenced CSS is output to common", async (t) => {
        const processor = new Processor();

        await processor.string("./fake.css", ".fake { color: red; }");

        const bundle = await rollup({
            input : [
                prefix("./specimens/metadata/a.js"),
                prefix("./specimens/metadata/b.js"),
            ],

            plugins : [
                createPlugin({
                    processor,
                    meta : true,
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
                }),
                { assets : true, code : false },
            )
        );
    });

    it("should support outputting metadata about CSS dependencies to a named file", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/metadata/a.js"),
                prefix("./specimens/metadata/b.js"),
            ],

            plugins : [
                createPlugin({
                    meta : "chunks.json",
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
                }),
                { assets : true, code : false },
            )
        );
    });

    it("should support splitting up CSS files w/ shared assets", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/css-chunks/a.js"),
                prefix("./specimens/css-chunks/b.js"),
            ],

            plugins : [
                createPlugin(),
            ],
        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    assetFileNames,
                    chunkFileNames,
                }),
                { assets : true, code : false },
            )
        );
    });

    it("shouldn't put bundle-specific CSS in common.css", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/common-splitting/a.js"),
                prefix("./specimens/common-splitting/c.js"),
            ],

            plugins : [
                createPlugin(),
            ],
        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    assetFileNames,
                    chunkFileNames,
                }),
                { assets : true, code : false },
            )
        );
    });

    it("should support dynamic imports", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/dynamic-imports/a.js"),
                prefix("./specimens/dynamic-imports/b.js"),
            ],

            plugins : [
                createPlugin(),
            ],
        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    assetFileNames,
                    chunkFileNames,
                }),
                { assets : true, code : false },
            )
        );
    });

    it("shouldn't break when dynamic imports are tree-shaken away (rollup/rollup#2659)", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/stripped-dynamic-imports/a.js"),
            ],

            plugins : [
                createPlugin(),
            ],
        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    assetFileNames,
                    chunkFileNames,
                }),
                { assets : true, code : false },
            )
        );
    });

    it("should output only 1 JSON file", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/simple.js"),
                prefix("./specimens/dependencies.js"),
            ],

            plugins : [
                createPlugin({
                    json,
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
                }),
                { assets : true, code : false },
            )
        );
    });

    it("shouldn't use entry hashes as part of the CSS file names", async (t) => {
        const bundle = await rollup({
            input : [
                prefix("./specimens/simple.js"),
            ],

            plugins : [
                createPlugin(),
            ],

        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    entryFileNames : "[name].[hash].js",
                })
            )
        );
    });

    [
        [ "not hashed", { assetFileNames, chunkFileNames }],
        [ "hashed", {}],
    ].forEach(([ name, args ]) => {
        it(`should support deduping names via rollup (${name})`, async (t) => {
            const bundle = await rollup({
                input : [
                    prefix("./specimens/multiple-chunks/a.js"),
                    prefix("./specimens/multiple-chunks/b.js"),
                ],

                plugins : [
                    createPlugin({
                        map : false,
                    }),
                ],

            });

            t.assert.snapshot(
                rollupBundle(
                
                    await bundle.generate({
                        format,
                        sourcemap,

                    ...args,
                    }),
                    { assets : true, code : false },
                )
            );
        });
    });

    it("should support circular JS dependencies", async (t) => {
        const bundle = await rollup({
            onwarn(warning, handler) {
                if(warning.code === "CIRCULAR_DEPENDENCY") {
                    return;
                }

                handler(warning);
            },

            input : [
                prefix("./specimens/circular-dependencies/a.js"),
                prefix("./specimens/circular-dependencies/b.js"),
            ],

            plugins : [
                createPlugin(),
            ],
        });

        t.assert.snapshot(
            rollupBundle(
                await bundle.generate({
                    format,
                    sourcemap,

                    assetFileNames,
                    chunkFileNames,
                })
            )
        );
    });
});
