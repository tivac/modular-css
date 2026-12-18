import { parse } from "./generated.js";

// Share successful parses across plugins, but never across grammars.
const cachedParser = (startRule) => {
    const cache = new Map();
    const options = { startRule };

    return (input) => {
        let result = cache.get(input);

        if(!result) {
            result = parse(input, options);
            cache.set(input, result);
        }

        return result;
    };
};

export const parseAtComposes = cachedParser("atComposes");
export const parseComposes = cachedParser("composes");
export const parseExternal = cachedParser("external");
export const parseValues = cachedParser("values");
