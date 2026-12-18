import { init, parse } from "es-module-lexer";
import parseImports from "parse-es6-imports";

const scriptRegex = /<script[^>]*?>(?<contents>[\S\s]*?)<\/script[^>]*?>/gim;

export const extractImport = async ({
    source,
    filename,
    processor,
    log,
    filter,
// eslint-disable-next-line max-statements -- it's complicated, just deal
}) => {
    await init();

    const scripts = source.matchAll(scriptRegex);
    let href;
    let ident;

    for(const script of scripts) {
        const { contents } = script.groups;
        const [ imports ] = parse(contents);
    
        for(const { specifier, importStart, importEnd, type } of imports) {
            if(type !== "static" || !filter(specifier)) {
                continue;
            }
    
            const [ details ] = parseImports(contents.substring(importStart, importEnd));
    
            href = specifier;
            ident = details.defaultImport;
    
            break;
        }

        if(href) {
            break;
        }
    }

    if(!href) {
        return false;
    }

    const external = processor.resolve(filename, href);

    log("import", external, ident);

    if(processor.has(external)) {
        processor.invalidate(external);
    }

    let result;

    try {
        // Process the file
        result = await processor.file(external);
    } catch(e) {
        e.message = e.toString();

        throw e;
    }

    return {
        ident,
        source,
        result,
        css          : href,
        dependencies : [ ...processor.fileDependencies(external), external ],
    };
};
