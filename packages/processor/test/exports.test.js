import { describe, it, beforeEach } from "node:test";

import dedent from "dedent";

import { namer } from "@modular-css/test-utils/namer.js";
import { Processor } from "../processor.js";

describe("@modular-css/processor", () => {
    describe("exports", () => {
        let processor;
        
        beforeEach(() => {
            processor = new Processor({
                namer,
            });
        });
        
        it("should export an object of arrays containing strings", async (t) => {
            const { exports } = await processor.string(
                "./simple.css",
                dedent(`
                    .red { color: red; }
                    .black { background: #000; }
                    .one, .two { composes: red, black; }
                `)
            );

            t.assert.snapshot(exports);
        });

        it("should export identifiers and their classes", async (t) => {
            await processor.file(
                "./packages/processor/test/specimens/start.css"
            );

            const { compositions } = await processor.output();
            
            t.assert.snapshot(compositions);
        });
    });
});
