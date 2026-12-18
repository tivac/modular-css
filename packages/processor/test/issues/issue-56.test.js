import { describe, it } from "node:test";

import dedent from "dedent";

import { namer } from "@modular-css/test-utils/namer.js";
import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

import { Processor } from "../../processor.js";

describe("/issues", () => {
    describe("/56", () => {
        it("should prune rules that only compose, but leave them in the exports", async (t) => {
            const processor = new Processor({
                    namer,
                });
            
            const { exports } = await processor.string(
                "./packages/processor/test/specimens/issues/56.css",
                dedent(`
                    .booga { color: red }
                    .fooga { composes: booga }
                    .fooga:hover { color: blue }
                    .wooga { composes: booga }
                `)
            );

            t.assert.snapshot(exports);

            const { css } = await processor.output();
            
            t.assert.snapshot(css, { serializers : stringSerializer });
        });
    });
});
