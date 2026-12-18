import { describe, it, beforeEach } from "node:test";

import path from "node:path";
import dedent from "dedent";
import { namer } from "@modular-css/test-utils/namer.js";
import { Processor } from "../processor.js";
import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

const specimen = (file) => path.join(import.meta.dirname, "specimens", file);

describe("@modular-css/processor", () => {
    describe("values", () => {
        let processor;

        beforeEach(() => {
            processor = new Processor({
                namer,
            });
        });

        it("should fail on invalid value syntax", async (t) => {
            await t.assert.rejects(
                async () => processor.string(
                    "./invalid/value.css",
                    "@value foo, bar from nowhere.css"
                ),
                `SyntaxError: Expected source or whitespace but "n" found.`
            );
        });

        it("should not reuse a composes result when parsing an invalid @value", async (t) => {
            await processor.string("./classes.css", ".foo { color: red; } .bar { composes: foo; }");

            await t.assert.rejects(processor.string("./values.css", "@value foo;"), {
                name   : "CssSyntaxError",
                plugin : "modular-css-graph-nodes",
                line   : 1,
            });
        });

        it("should fail if a value imports a non-existant reference", async (t) => {
            await t.assert.rejects(
                async () => processor.string(
                    "./invalid/value.css",
                    "@value not-real from \"../local.css\";"
                ),
                `Unable to locate "../local.css" from "${path.resolve("invalid/value.css")}"`
            );
        });

        it("should fail if a value imports a non-existant value", async (t) => {
            await t.assert.rejects(
                async () => processor.string(
                    "./packages/processor/test/specimens/simple.css",
                    "@value not-real from \"./local.css\";"
                ),
                `Could not find @value not-real in "./local.css"`
            );
        });
        
        it("should fail if a value aliases a non-existant value", async (t) => {
            await t.assert.rejects(
                async () => processor.string(
                    "./packages/processor/test/specimens/simple.css",
                    "@value not-real as stil-no from \"./local.css\";"
                ),
                `Could not find @value not-real in "./local.css"`
            );
        });

        it("shouldn't replace values unless they're safe", async (t) => {
            await processor.string(
                "./values.css",
                dedent(`
                    @value a: red;
                    @value c: foo-a;
                    @value d:a;

                    .a {
                        color: foo-a;
                        color: foo(a);
                        color: foo_a;
                        color: fooa;
                        color: foo, a;
                        color: foo, a, woo;
                        width: foopx;
                        color:a;
                        color:foo-a;
                        color: d;
                    }

                    @media a { }
                    @media a, b {}
                    @media foo-a, b {}
                    @media foo-a { }
                    @media (min-width: a) { }
                    @media (min-width: foo-a) { }
                    @media not a {}
                    @media not (a) {}
                    @media not foo-a {}
                    @media not (foo-a) {}
                `)
            );

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support simple values", async (t) => {
            await processor.string(
                "./values.css",
                dedent(`
                    @value a: red;
                    @value b:
                        Segoe UI
                        sans-serif;

                    .a {
                        color: a;
                        font-family: b;
                    }
                `)
            );

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support local values in value composition", async (t) => {
            await processor.string(
                "./packages/processor/test/specimens/simple.css",
                dedent(`
                    @value o: one;
                    @value local: './local.css';
                    @value o from local;
                    .fooga { background: one; }
                `)
            );

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support importing variables from a file", async (t) => {
            await processor.file(specimen("value-import.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support exporting imported variables", async (t) => {
            await processor.file(specimen("value-export.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support value composition", async (t) => {
            await processor.file(specimen("value-composition.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support value namespaces", async (t) => {
            await processor.file(specimen("value-namespace.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support value replacement in @value", async (t) => {
            await processor.string(
                "./packages/processor/test/specimens/simple.css",
                dedent(`
                    @value calcAlias from './values.css';
                    
                    .fooga { width: calcAlias; }
                `)
            );

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support value replacement in :external(...)", async (t) => {
            await processor.file(specimen("externals.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support value aliasing", async (t) => {
            await processor.file(specimen("value-alias.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support several layers of value references", async (t) => {
            await processor.file(specimen("value-references.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });

        it("should support layers of namespaced value references", async (t) => {
            await processor.file(specimen("deep-namespace/a.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });
        
        it("should expand namespaced value references (#1020)", async (t) => {
            await processor.file(specimen("namespace-expansion/a.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });
    });
});
