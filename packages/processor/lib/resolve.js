import path from "path";

import resolveFrom from "resolve-from";

export const resolve = (src, file) => resolveFrom.silent(path.dirname(src), file);

export const resolvers = (resolvers) => {
    resolvers.push(resolve);
    
    return (src, file) => {
        let result;

        resolvers.some((fn) =>
            (result = fn(src, file, resolve))
        );
        
        return result;
    };
};
