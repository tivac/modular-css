import { describe, it } from "node:test";

import { namer } from "@modular-css/test-utils/namer.js";
import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

import { glob } from "../glob.js";

describe("@modular-css/glob", () => {
    it("should be a function", (t) => {
        t.assert.strictEqual(typeof glob, "function");
    });

    it("should use a default search", async (t) => {
        const processor = await glob({
            namer,
            cwd : "./packages/glob/test/specimens",
        });
        
        const { css } = await processor.output();

        t.assert.snapshot(css, { serializers : stringSerializer });
    });

    it("should find files on disk & output css", async (t) => {
        const processor = await glob({
            namer,
            cwd    : "./packages/glob/test/specimens",
            search : [
                "**/*.css",
            ],
        });
        
        const { css } = await processor.output();

        t.assert.snapshot(css, { serializers : stringSerializer });
    });

    it("should support exclusion patterns", async (t) => {
        const processor = await glob({
            namer,
            cwd    : "./packages/glob/test/specimens",
            search : [
                "**/*.css",
                "!**/exclude/**",
            ],
        });
        
        const { css } = await processor.output();

        t.assert.snapshot(css, { serializers : stringSerializer });
    });
});
