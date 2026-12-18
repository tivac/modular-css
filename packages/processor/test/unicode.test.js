import { describe, it, beforeEach } from "node:test";
import path from "node:path";

import { namer } from "@modular-css/test-utils/namer.js";
import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

import { Processor } from "../processor.js";

describe("@modular-css/processor", () => {
    describe("unicode", () => {
        let processor;
        
        beforeEach(() => {
            processor = new Processor({
                namer,
            });
        });

        it("should support unicode classes & ids", async (t) => {
            await processor.file(path.join(import.meta.dirname, "specimens/unicode.css"));

            const { css } = await processor.output({
                to : "./packages/processor/test/output/unicode.css",
            });

            t.assert.snapshot(css, { serializers : stringSerializer });
        });
    });
});
