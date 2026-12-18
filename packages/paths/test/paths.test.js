import path from "node:path";
import { describe, it } from "node:test";

import dedent from "dedent";

import { Processor } from "@modular-css/processor";
import { namer } from "@modular-css/test-utils/namer.js";
import { pathResolver as paths } from "../paths.js";

describe("@modular-css/path-resolver", () => {
    it("should return a falsey value if a file isn't found", (t) => {
        const fn = paths({
            paths : [
                "./packages/paths/test/specimens",
            ],
        });

        t.assert.ok(!fn(".", "./fooga.css"));
    });

    it("should return the absolute path if a file is found", (t) => {
        const fn = paths({
            paths : [
                "./packages/paths/test/specimens/one",
            ],
        });

        t.assert.strictEqual(
            fn(".", "./one.css"),
            path.join(import.meta.dirname, "specimens/one/one.css"),
        );
    });

    it("should check multiple paths for files & return the first match", (t) => {
        const fn = paths({
            paths : [
                "./packages/paths/test/specimens/one",
                "./packages/paths/test/specimens/one/sub",
            ],
        });

        t.assert.strictEqual(
            fn(".", "./sub.css"),
            path.join(import.meta.dirname, "specimens/one/sub/sub.css"),
        );
    });

    it("should be usable as a modular-css resolver", async (t) => {
        const processor = new Processor({
            namer,
            resolvers : [
                paths({
                    paths : [
                        "./packages/paths/test/specimens/one/sub",
                        "./packages/paths/test/specimens/two",
                    ],
                }),
            ],
        });
        
        await processor.string(
            "./packages/paths/test/specimens/one/start.css",
            dedent(`
                @value sub from "./sub.css";
                
                .rule {
                    composes: two from "./two.css";
                }
            `)
        );

        const { compositions } = await processor.output();
        
        t.assert.snapshot(compositions);
    });
});
