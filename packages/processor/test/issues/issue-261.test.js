import { describe, it } from "node:test";
import path from "node:path";

import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

import { Processor } from "../../processor.js";

describe("/issues", () => {
    describe("/261", () => {
        it("should allow colons in rules that also use :external()", async (t) => {
            const processor = new Processor();
            
            await processor.file(path.join(import.meta.dirname, "specimens/261/2.css"));

            const { css } = await processor.output();

            t.assert.snapshot(css, { serializers : stringSerializer });
        });
    });
});
