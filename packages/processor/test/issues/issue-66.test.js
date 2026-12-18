import { describe, it } from "node:test";

import { Processor } from "../../processor.js";

describe("/issues", () => {
    describe("/66", () => {
        it("should ignore remove calls for unknown files", async (t) => {
            const processor = new Processor();

            await processor.string(
                "./packages/processor/test/specimens/a.css",
                ".aooga { }"
            );

            t.assert.doesNotThrow(() => processor.remove("./fooga.js"));
        });
    });
});
