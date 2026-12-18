import { readFileSync, writeFileSync } from "node:fs";

import { test, expect } from "@playwright/test";
import { build } from "vite";

import { mcssVitePlugin } from "../vite.js";

const nextBuild = (watcher) => new Promise((resolve, reject) => {
    const onEvent = ({ code, error }) => {
        if(code !== "END" && code !== "ERROR") {
            return;
        }

        watcher.off("event", onEvent);

        if(code === "ERROR") {
            reject(error);
        } else {
            resolve();
        }
    };

    watcher.on("event", onEvent);
});

test("build watch updates CSS when a composed dependency changes", async () => {
    const testInfo = test.info();
    const input = testInfo.outputPath("entry.js");
    const dependency = testInfo.outputPath("base.mcss");
    const output = testInfo.outputPath("dist", "bundle.css");

    writeFileSync(input, `import "./entry.mcss";`);
    writeFileSync(testInfo.outputPath("entry.mcss"), `.entry { composes: base from "./base.mcss"; }`);
    writeFileSync(dependency, ".base { color: blue; }");

    const watcher = await build({
        root       : testInfo.outputDir,
        configFile : false,
        logLevel   : "silent",
        plugins    : [ mcssVitePlugin() ],
        build      : {
            watch           : {},
            cssMinify       : false,
            rolldownOptions : {
                input,
                output : { assetFileNames : "bundle[extname]" },
            },
        },
    });

    try {
        await nextBuild(watcher);
        expect(readFileSync(output, "utf8")).toContain("color: blue");

        const rebuilt = nextBuild(watcher);

        writeFileSync(dependency, ".base { color: orange; }");
        await rebuilt;

        const css = readFileSync(output, "utf8");

        expect(css).toContain("color: orange");
        expect(css).not.toContain("color: blue");
    } finally {
        await watcher.close();
    }
});
