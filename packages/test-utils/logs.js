import path from "node:path";

import { spyOn } from "nanospy";

import { relative } from "./relative.js";

export const logSpy = (method = "log") => spyOn(global.console, method, () => { /* NO-OP */ });

export const logSpyCalls = (spy) => {
    if(!spy || !spy.calls) {
        throw new Error(`Invalid spy passed to logSpyCalls()`);
    }

    return spy.calls.map((call) =>
        call.map((arg) => {
            if(typeof arg !== "string") {
                return arg;
            }
            
            return arg
                .split(/\r?\n/)
                .map((line) => (path.isAbsolute(line.trim()) ?
                    relative([ line.trim() ])[0] :
                    line)
                )
                .join("\n");
        })
    );
};
