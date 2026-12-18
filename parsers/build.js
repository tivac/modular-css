"use strict";

const { readFileSync, writeFileSync } = require("node:fs");
const path = require("node:path");
const { generate } = require("peggy");

const dest = path.resolve(__dirname, "../packages/processor/parsers");
const grammar = (name) => {
    const source = path.join(__dirname, `${name}.pegjs`);

    return { source, text : readFileSync(source, "utf8") };
};

const parser = generate([
    grammar("at-composes"),
    grammar("composes"),
    grammar("external"),
    grammar("values"),
    grammar("shared"),
], {
    output            : "source",
    format            : "es",
    allowedStartRules : [ "atComposes", "composes", "external", "values" ],
});

writeFileSync(path.join(dest, "generated.js"), parser);
