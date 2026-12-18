import globule from "globule";
import { Processor } from "@modular-css/processor";

export const glob = async (
    /* node:coverage ignore next */
    opts = {}
) => {
    const options = {
        __proto__ : null,
        
        search : [ "**/*.css" ],
        ...opts,
    };

    const processor = new Processor(options);

    await Promise.all(
        globule.find({
            src        : options.search,
            cwd        : processor.options.cwd,
            prefixBase : true,
        })
        .map((file) => processor.file(file))
    );

    return processor;
};
