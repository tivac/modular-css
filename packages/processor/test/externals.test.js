import { describe, it, beforeEach } from "node:test";
import path from "node:path";

import dedent from "dedent";

import { namer } from "@modular-css/test-utils/namer.js";
import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

import { Processor } from "../processor.js";

describe("@modular-css/processor", () => {
    describe("externals", () => {
        let processor;
        
        beforeEach(() => {
            processor = new Processor({
                namer,
            });
        });
        
        it("should fail if not a valid composition reference", async (t) => {
            await t.assert.rejects(
                async () => processor.string(
                    "./invalid-external.css",
                    dedent(`
                        :external(some garbage here) { }
                    `)
                ),
                `SyntaxError: Expected`
            );
        });

        it("should fail on bad class references", async (t) => {
            const invalid = path.join(import.meta.dirname, "specimens/externals-invalid.css");
            
            await t.assert.rejects(
                async () => processor.file(invalid),
                `Invalid external reference: nopenopenope`
            );
        });
        
        it("should support overriding external values", async (t) => {
            await processor.file(
                "./packages/processor/test/specimens/externals.css"
            );

            const { css } = await processor.output();
            
            t.assert.snapshot(css, { serializers : stringSerializer });
        });
    });
});
