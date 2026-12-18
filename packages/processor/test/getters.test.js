import { describe, it, beforeEach } from "node:test";

import { DepGraph } from "dependency-graph";

import { namer } from "@modular-css/test-utils/namer.js";
import { relative } from "@modular-css/test-utils/relative.js";
import { Processor } from "../processor.js";

describe("@modular-css/processor", () => {
    describe("getters", () => {
        let processor;
        
        beforeEach(() => {
            processor = new Processor({
                namer,
            });
        });
        
        describe(".file", () => {
            it("should return all the files that have been added", async (t) => {
                await processor.file("./packages/processor/test/specimens/start.css");
                await processor.file("./packages/processor/test/specimens/local.css");

                t.assert.snapshot(
                    relative(Object.keys(processor.files))
                );
            });
        });

        describe(".options", () => {
            it("should return the merged options object", (t) =>
                t.assert.strictEqual(typeof processor.options, "object")
            );
        });

        describe(".graph", () => {
            it("should return the dependency graph for added CSS files", async (t) => {
                await processor.file("./packages/processor/test/specimens/start.css");
                await processor.file("./packages/processor/test/specimens/local.css");

                t.assert.ok(processor.graph instanceof DepGraph);
            });
        });
    });
});
