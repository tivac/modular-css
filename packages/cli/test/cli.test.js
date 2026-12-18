import path from "node:path";
import { describe, it } from "node:test";

import tester from "cli-tester";
import shell from "shelljs";

import { reader } from "@modular-css/test-utils/read.js";
import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

const read = reader(import.meta.dirname);
const cli = path.join(import.meta.dirname, "../cli.js");

describe("@modular-css/cli", () => {
    shell.rm("-rf", "./packages/cli/test/output");

    it("should show help with no args", async (t) => {
        const out = await tester(
            cli
        );

        t.assert.strictEqual(out.code, 2);
        t.assert.snapshot(out.stdout, { serializers : stringSerializer });
    });

    it("should default to outputting to stdout", async (t) => {
        const out = await tester(
            cli,
            "./packages/cli/test/specimens/simple.css"
        );

        t.assert.strictEqual(out.code, 0);
        t.assert.snapshot(out.stdout, { serializers : stringSerializer });
    });

    for(const [ flag, dir ] of [
        [ "--dir", "./packages/cli/test/specimens" ],
        [ "-d", path.join(import.meta.dirname, "specimens") ],
    ]) {
        it(`should search relative to ${flag}`, async (t) => {
            const out = await tester(cli, flag, dir, "simple.css");

            t.assert.strictEqual(out.code, 0);
            t.assert.ok(out.stdout.startsWith("/* simple.css */"));
            t.assert.match(out.stdout, /color: red/);
        });
    }

    it("should support outputting to a file (--out)", async (t) => {
        const out = await tester(
            cli,
            "--out=./packages/cli/test/output/simple.css",
            "./packages/cli/test/specimens/simple.css"
        );

        t.assert.strictEqual(out.code, 0);
        t.assert.snapshot(read("simple.css"), { serializers : stringSerializer });
    });

    it("should support outputting compositions to a file (--json)", async (t) => {
        const out = await tester(
            cli,
            "--json=./packages/cli/test/output/classes.json",
            "./packages/cli/test/specimens/simple.css"
        );

        t.assert.strictEqual(out.code, 0);
        t.assert.snapshot(read("classes.json"), { serializers : stringSerializer });
    });

    it("should return the correct error code on invalid CSS", async (t) => {
        const out = await tester(
            cli,
            "./packages/cli/test/specimens/invalid.css"
        );

        t.assert.strictEqual(out.code, 1);
        t.assert.match(out.stderr, /Invalid composes reference/);
    });

    it("should support disabling url() rewriting (--no-rewrite)", async (t) => {
        const out = await tester(
            cli,
            "--no-rewrite",
            "--out=./packages/cli/test/output/no-rewrite.css",
            "./packages/cli/test/specimens/no-rewrite.css"
        );

        t.assert.strictEqual(out.code, 0);
        t.assert.snapshot(read("no-rewrite.css"), { serializers : stringSerializer });
    });
});
