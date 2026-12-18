#!/usr/bin/env node
/* eslint-disable no-console -- CLIs can write to console! */

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import meow from "meow";
import { glob } from "@modular-css/glob";
import { json } from "@modular-css/processor/lib/output.js";

const cli = meow(`
    Usage
    $ modular-css [options] <glob>...

    Options
    --dir,     -d <dir>    Directory to search from [process cwd]
    --out,     -o <file>   File to write output CSS to [stdout]
    --json,    -j <file>   File to write output compositions JSON to
    --map,     -m          Include inline source map in output
    --rewrite, -r          Control rewriting of url() references in CSS
    --help                 Show this help
`, {
    importMeta : import.meta,
    flags : {
        dir     : { type : "string", shortFlag : "d" },
        out     : { type : "string", shortFlag : "o" },
        json    : { type : "string", shortFlag : "j" },
        map     : { type : "boolean", shortFlag : "m" },
        rewrite : { type : "boolean", shortFlag : "r", default : true },
    },
});

// It's not immediately obvious, but this ends the program too...
if(!cli.input.length) {
    cli.showHelp();
}

// Processor expects cwd but CLI takes --dir, so translate
const { dir : cwd } = cli.flags;

glob({
    __proto__ : null,

    ...cli.flags,
    cwd,
    
    search : cli.input,
})
.then((processor) => processor.output({ to : cli.flags.out }))
.then(({ compositions, css }) => {
    if(cli.flags.json) {
        mkdirSync(path.dirname(cli.flags.json), { recursive : true });
        
        writeFileSync(
            cli.flags.json,
            JSON.stringify(json(compositions), null, 4),
            "utf8"
        );
    }

    if(cli.flags.out) {
        mkdirSync(path.dirname(cli.flags.out), { recursive : true });
        
        return writeFileSync(cli.flags.out, css, "utf8");
    }

    return process.stdout.write(`${css}\n`);
})
.catch((error) => {
    console.log(error);

    process.stderr.write(error.toString());

    process.exit(1);
});
