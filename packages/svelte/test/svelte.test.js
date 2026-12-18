import { describe, it, afterEach } from "node:test";

import fs from "node:fs";
import path from "node:path";

import { preprocess as preprocessSvelte } from "svelte/compiler";
import dedent from "dedent";
import shell from "shelljs";

import { Processor } from "@modular-css/processor";
import { namer } from "@modular-css/test-utils/namer.js";
import { logSpy, logSpyCalls } from "@modular-css/test-utils/logs.js";
import { stringSerializer } from "@modular-css/test-utils/snapshot-serializers.js";

import { mcssSveltePlugin } from "../svelte.js";

const prefix = (file) => path.join(import.meta.dirname, file);

describe("@modular-css/svelte", () => {
    afterEach(() => shell.rm("-rf", "./packages/svelte/test/output/*"));

    [
        [ "<style>", "style.svelte" ],
        [ "<script>", "script.svelte" ],
        [ "<link> no script", "link.svelte" ],
        [ "<link> existing script", "link-script.svelte" ],
        [ "<link> single quotes", "link-single.svelte" ],
        [ "<link> unquoted", "link-unquoted.svelte" ],
        [ "<link> values", "link-values.svelte" ],
    ].forEach(async ([ type, file ]) => {
        it(`should extract CSS - ${type}`, async (t) => {
            const filename = prefix(`./specimens/${file}`);
            const { processor, preprocess } = mcssSveltePlugin({
                namer,
                values : true,
            });
    
            const processed = await preprocessSvelte(
                fs.readFileSync(filename, "utf8"),
                {
                    ...preprocess,
                    filename,
                },
            );
    
            t.assert.snapshot(processed.toString(), { serializers : stringSerializer });
    
            const output = await processor.output();
    
            t.assert.snapshot(output.css, { serializers : stringSerializer });
        });
    });


    it("should replace unquoted class attributes correctly", async (t) => {
        const filename = prefix("./specimens/unquoted.svelte");
        const { processor, preprocess } = mcssSveltePlugin({
            namer,
            values : true,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    it("should ignore <style> tags without the text/m-css attribute", async (t) => {
        const filename = prefix("./specimens/style-no-attribute.svelte");
        const { processor, preprocess } = mcssSveltePlugin({
            namer,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    [
        "style",
        "link",
        "script",
    ].forEach((type) => {
        it(`should expose CSS errors in a useful way (<${type}>)`, async (t) => {
            const filename = prefix(`./specimens/error-${type}.svelte`);
            const { preprocess } = mcssSveltePlugin({
                namer,
            });
    
            await t.assert.rejects(async () =>
                preprocessSvelte(
                    fs.readFileSync(filename, "utf8"),
                    {
                        ...preprocess,
                        filename,
                    },
                ),
                /\.wooga/,
            );
        });
    });

    it("should expose CSS errors in a useful way (non-css file)", async (t) => {
        const spy = logSpy("warn");

        const filename = prefix("./specimens/error-link-non-css.svelte");
        const { preprocess } = mcssSveltePlugin({
            namer,
        });

        await t.assert.rejects(() =>
            preprocessSvelte(
                fs.readFileSync(filename, "utf8"),
                {
                    ...preprocess,
                    filename,
                },
            ),
            "error-link.svelte:1:1: Unknown word"
        );

        t.assert.ok(spy.calls.length > 0);
        t.assert.snapshot(logSpyCalls(spy));
    });

    it("should ignore <links> that reference a URL", async (t) => {
        const filename = prefix("./specimens/url.svelte");
        const { preprocess, processor } = mcssSveltePlugin({
            namer,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    it("should use an already-created processor", async (t) => {
        const processor = new Processor({ namer });

        await processor.string(
            "./fake.css",
            ".fake { color: #F00; }"
        );

        const filename = prefix("./specimens/url.svelte");
        const { preprocess } = mcssSveltePlugin({
            processor,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    it("should ignore files without <style> blocks", async (t) => {
        const { processor, preprocess } = mcssSveltePlugin();

        const processed = await preprocessSvelte(
            dedent(`
                <h1>Hello</h1>
                <script>console.log("output")</script>
            `),
            preprocess
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    [
        [ "invalid reference <script> - <style>", "invalid-style-script.svelte" ],
        [ "invalid reference template - <style>", "invalid-style-template.svelte" ],
        [ "invalid reference <script> - <link>", "invalid-link-script.svelte" ],
        [ "invalid reference template - <link>", "invalid-link-template.svelte" ],
        [ "invalid reference <script> - <script>", "invalid-script-script.svelte" ],
        [ "invalid reference template - <script>", "invalid-script-template.svelte" ],
        [ "empty css file - <style>", "invalid-style-empty.svelte" ],
        [ "empty css file - <link>", "invalid-link-empty.svelte" ],
        [ "empty css file - <script>", "invalid-script-empty.svelte" ],
    ].forEach(([ title, specimen ]) => {
        it(`should handle errors: ${title}`, async (t) => {
            const filename = prefix(`./specimens/${specimen}`);
    
            const spy = logSpy("warn");
    
            // Set up strict plugin
            const { preprocess : strict } = mcssSveltePlugin({
                namer,
                strict : true,
            });
    
            try {
                await preprocessSvelte(
                    fs.readFileSync(filename, "utf8"),
                    {
                        ...strict,
                        filename,
                    }
                );
            } catch(e) {
                t.assert.snapshot(e.toString());
            }
    
            // Now the loose plugin
            const { preprocess : loose } = mcssSveltePlugin({
                namer,
            });
    
            const processed = await preprocessSvelte(
                fs.readFileSync(filename, "utf8"),
                {
                    ...loose,
                    filename,
                }
            );
    
            t.assert.ok(spy.calls.length > 0);
            t.assert.snapshot(logSpyCalls(spy));
    
            t.assert.snapshot(processed.toString(), { serializers : stringSerializer });
        });
    });


    [
        [ "<style>", "style.svelte" ],
        [ "<link>", "link.svelte" ],
        [ "<script>", "script.svelte" ],
    ].forEach(([ title, specimen ]) => {
        it(`should support verbose output: ${title}`, async (t) => {
            const spy = logSpy();

            const filename = prefix(`./specimens/${specimen}`);

            const { processor, preprocess } = mcssSveltePlugin({
                namer,
                verbose : true,
                values  : true,
            });

            await preprocessSvelte(
                fs.readFileSync(filename, "utf8"),
                {
                    ...preprocess,
                    filename,
                },
            );

            await processor.output();

            t.assert.snapshot(logSpyCalls(spy));
        });
    });

    it("should warn when multiple <link> elements are in the html", async (t) => {
        const filename = prefix("./specimens/multiple-link.svelte");

        const spy = logSpy("warn");

        const { processor, preprocess } = mcssSveltePlugin({
            namer,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });

         t.assert.ok(spy.calls.length > 0);
            t.assert.snapshot(logSpyCalls(spy));
    });

    it("should no-op if all <link>s reference a URL", async (t) => {
        const filename = prefix("./specimens/multiple-url.svelte");

        const { preprocess } = mcssSveltePlugin({
            namer,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });
    });

    [
        [ "<link>",
            `<link rel="stylesheet" href="./source.css" />
            <div class="{css.source}">Source</div>`,
        ],
        [ "<script>",
            `<div class="{css.source}">Source</div>
            <script>import css from "./source.css";</script>`,
        ],
    ].forEach(([ type, source ]) => {
        it(`should invalidate files before reprocessing (${type})`, async (t) => {
            // V1 of files
            fs.writeFileSync(prefix("./output/source.svelte"), dedent(source));

            fs.writeFileSync(prefix("./output/source.css"), dedent(`
                .source {
                    color: red;
                }
            `));

            const filename = prefix("./output/source.svelte");
            const { processor, preprocess } = mcssSveltePlugin({
                namer,
            });

            let processed = await preprocessSvelte(
                fs.readFileSync(filename, "utf8"),
                {
                    ...preprocess,
                    filename,
                },
            );

            t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

            let output = await processor.output();

            t.assert.snapshot(output.css, { serializers : stringSerializer });

            // V2 of CSS
            fs.writeFileSync(prefix("./output/source.css"), dedent(`
                .source {
                    color: blue;
                }
            `));

            processed = await preprocessSvelte(
                fs.readFileSync(filename, "utf8"),
                {
                    ...preprocess,
                    filename,
                },
            );

            t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

            output = await processor.output();

            t.assert.snapshot(output.css, { serializers : stringSerializer });
        });
    });

    it("should invalidate files before reprocessing (<style>)", async (t) => {
        // V1 of files
        fs.writeFileSync(prefix("./output/source.svelte"), dedent(`
            <style type="text/m-css">.source { color: red; }</style>
            <div class="{css.source}">Source</div>
        `));

        const filename = prefix("./output/source.svelte");
        const { processor, preprocess } = mcssSveltePlugin({
            namer,
        });

        let processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        let output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });

        // V2 of CSS
        fs.writeFileSync(prefix("./output/source.svelte"), dedent(`
            <style type="text/m-css">.source { color: blue; }</style>
            <div class="{css.source}">Source</div>
        `));

        processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    it("should wait for files to finish", async (t) => {
        const { preprocess } = mcssSveltePlugin({
            namer,
        });

        const results = await Promise.all(
            [
                prefix("./specimens/overlapping/entry1.svelte"),
                prefix("./specimens/overlapping/entry2.svelte"),
            ]
            .map((filename) => preprocessSvelte(
                fs.readFileSync(filename, "utf8"),
                {
                    ...preprocess,
                    filename,
                },
            ))
        );

        t.assert.snapshot(results.map((result) => result.toString()));
    });

    it("should use modular-css's file resolver", async (t) => {
        const processor = new Processor({
            namer,
            resolvers : [
                // Force all paths to resolve to a different file
                () => prefix("./specimens/simple.css"),
            ],
        });

        const filename = prefix("./specimens/link-resolving.svelte");
        const { preprocess } = mcssSveltePlugin({
            processor,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    it("should ignore <Link />", async (t) => {
        const spy = logSpy("warn");

        const filename = prefix("./specimens/link-component.svelte");
        const { preprocess } = mcssSveltePlugin({
            namer,
        });

        await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.ok(spy.calls.length === 0);
    });

    it("should ignore imports that don't match the filter", async (t) => {
        const filename = prefix("./specimens/script-unmatched.svelte");
        const { processor, preprocess } = mcssSveltePlugin({
            namer,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });

    it("should find imports in any <script> tag", async (t) => {
        const filename = prefix("./specimens/script-multiple.svelte");
        const { processor, preprocess } = mcssSveltePlugin({
            namer,
        });

        const processed = await preprocessSvelte(
            fs.readFileSync(filename, "utf8"),
            {
                ...preprocess,
                filename,
            },
        );

        t.assert.snapshot(processed.toString(), { serializers : stringSerializer });

        const output = await processor.output();

        t.assert.snapshot(output.css, { serializers : stringSerializer });
    });
});
